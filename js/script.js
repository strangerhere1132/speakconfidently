(function () {
  "use strict";

  const pageIds = ["homePage", "explorePage", "teachersPage", "teacherProfilePage"];
  const header = document.getElementById("siteHeader");
  const teacherGrid = document.getElementById("teacherGrid");
  const config = window.SUPABASE_CONFIG || {};
  const WHATSAPP_NUMBER = (config.whatsappNumber || "919209691486").replace(/[^0-9]/g, "");

  const teachers = [
    {
      name: "monika mam",
      age: 25,
      image: "images/monika.png",
      qualification: "M.A. English, B.Ed.",
      experience: "3 Years",
      specialization: "Spoken English, Grammar & Communication",
      timing: "9:00 AM – 1:00 PM",
      days: "Monday – Saturday",
      focus: "Friendly, practical lessons to help learners speak naturally, improve pronunciation and express their thoughts confidently.",
      quote: "प्रत्येक नवीन शब्दासोबत आत्मविश्वास वाढतो; फक्त बोलायला सुरुवात करा!",
      tagline: "YOUR VOICE, YOUR CONFIDENCE"
    },
    {
      name: "Rinku Jivrag",
      age: 25,
      image: "images/rinkujivrag.png",
      qualification: "M.A. English, B.Ed.",
      experience: "3 Years",
      specialization: "Vocabulary, Grammar & Daily Conversation",
      timing: "10:00 AM – 2:00 PM",
      days: "Monday – Saturday",
      focus: "Interactive learning with useful vocabulary, sentence building and everyday conversation practice.",
      quote: "चुका होणं म्हणजे शिकण्याची सुरुवात; प्रयत्न करत राहणं हीच खरी प्रगती!",
      tagline: "LEARN WITH A SMILE"
    },
    {
      name: "Rahul Pratap Sir",
      age: 50,
      image: "images/rahulpratapsir.png",
      qualification: "M.A. English, B.Ed.",
      experience: "22 Years",
      specialization: "Grammar, Communication & Public Speaking",
      timing: "8:00 AM – 12:00 PM",
      days: "Monday – Saturday",
      focus: "A senior educator with a fictional demo background of 18 years teaching at a government school, followed by English communication training.",
      quote: "भक्कम पाया आणि नियमित सराव असेल, तर आत्मविश्वासाने इंग्रजी बोलणं नक्कीच शक्य आहे!",
      tagline: "EXPERIENCE THAT INSPIRES"
    },
    {
      name: "Radhika Sharma",
      age: 32,
      image: "images/radhikasharma.png",
      qualification: "M.A. English, B.Ed.",
      experience: "7 Years",
      specialization: "Speaking Activities, Presentations & Confidence",
      timing: "12:00 PM – 4:00 PM",
      days: "Monday – Saturday",
      focus: "Activity-based learning through group conversations, presentations and supportive speaking exercises.",
      quote: "तुमचे विचार महत्त्वाचे आहेत; इंग्रजी ही ते व्यक्त करण्याची आणखी एक सुंदर संधी आहे!",
      tagline: "EXPRESS YOURSELF"
    }
  ];

  function showPage(id) {
    if (!pageIds.includes(id)) return;
    document.querySelectorAll(".page").forEach(function (page) {
      page.style.display = "none";
    });
    const target = document.getElementById(id);
    if (target) {
      target.style.display = id === "homePage" ? "flex" : "block";
    }
    if (header) {
      header.style.display = "flex";
      header.style.position = id === "homePage" ? "absolute" : "relative";
      header.style.background = id === "homePage" ? "transparent" : "var(--green)";
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  window.showPage = showPage;

  function openTeacher(index) {
    const teacher = teachers[index];
    if (!teacher) return;
    document.getElementById("profileName").textContent = teacher.name;
    document.getElementById("profileIntro").textContent = teacher.focus;
    const photo = document.getElementById("profileImage");
    photo.onerror = function () {
      this.onerror = null;
      this.src = "images/Teacherteam.png";
    };
    photo.src = teacher.image;
    photo.alt = teacher.name;

    const oldQuote = document.getElementById("teacherQuote");
    if (oldQuote) oldQuote.remove();

    const quote = document.createElement("div");
    quote.id = "teacherQuote";
    quote.className = "teacher-quote";

    const quoteText = document.createElement("p");
    quoteText.lang = "mr";
    quoteText.textContent = "“" + teacher.quote + "”";

    const quoteTag = document.createElement("span");
    quoteTag.textContent = teacher.tagline;

    quote.append(quoteText, quoteTag);
    document.getElementById("profileIntro").insertAdjacentElement("afterend", quote);

    const facts = [
      ["Age", teacher.age + " years"],
      ["Qualification", teacher.qualification],
      ["Experience", teacher.experience],
      ["Specialization", teacher.specialization],
      ["Class Timings", teacher.timing],
      ["Working Days", teacher.days]
    ];
    document.getElementById("profileFacts").innerHTML = facts.map(function (fact) {
      return "<div class=\"profile-fact\"><span>" + fact[0] + "</span><strong>" + fact[1] + "</strong></div>";
    }).join("");
    showPage("teacherProfilePage");
  }

  if (teacherGrid) {
    teacherGrid.innerHTML = teachers.map(function (teacher, index) {
      return "<article class=\"teacher-card\"><div class=\"teacher-photo\"><img src=\"" + teacher.image + "\" alt=\"" + teacher.name + "\" onerror=\"this.onerror=null;this.src='images/Teacherteam.png'\"></div><div class=\"card-body\"><div class=\"card-number\">TEACHER 0" + (index + 1) + "</div><h3>" + teacher.name + "</h3><p>" + teacher.specialization + ".</p><button type=\"button\" class=\"action-btn\" data-profile=\"" + index + "\">Meet " + (index === 2 ? "Sir" : "Teacher") + " ↗</button></div></article>";
    }).join("");
  }

  document.addEventListener("click", function (event) {
    const navigation = event.target.closest("[data-go]");
    if (navigation) {
      event.preventDefault();
      showPage(navigation.dataset.go);
      return;
    }
    const profileButton = event.target.closest("[data-profile]");
    if (profileButton) openTeacher(Number(profileButton.dataset.profile));
  });

  const brandHome = document.getElementById("brandHome");
  if (brandHome) {
    brandHome.addEventListener("click", function () {
      showPage("homePage");
    });
  }

  showPage("homePage");

  /* Home WhatsApp Button */
  const heroActions = document.querySelector("#homePage .hero-actions");
  if (heroActions) {
    let whatsapp = heroActions.querySelector(".whatsapp-home");
    if (!whatsapp) {
      whatsapp = document.createElement("a");
      whatsapp.className = "primary-btn whatsapp-home";
      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";
      whatsapp.innerHTML = "Chat on WhatsApp <span>↗</span>";
      heroActions.appendChild(whatsapp);
    }
    whatsapp.href = "https://wa.me/" + WHATSAPP_NUMBER;
  }

  /* Course Page Navigation & Quiz */
  const coursePage = document.getElementById("coursePage");
  const explorePage = document.getElementById("explorePage");
  const quizForm = document.getElementById("courseQuizForm");
  const quizResult = document.getElementById("courseQuizResult");

  if (coursePage && explorePage) {
    explorePage.querySelectorAll(".explore-card").forEach(function (card) {
      const title = card.querySelector("h3");
      if (title && title.textContent.trim() === "Our Course") {
        const button = card.querySelector("button");
        if (button) {
          button.disabled = false;
          button.removeAttribute("disabled");
          button.textContent = "Explore Our Course ↗";
          button.setAttribute("data-open-course", "");
        }
      }
    });

    function openCourse() {
      document.querySelectorAll(".page").forEach(function (page) {
        page.style.display = "none";
      });
      coursePage.style.display = "block";
      if (header) header.style.display = "none";
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    function backToExploreFromCourse() {
      coursePage.style.display = "none";
      explorePage.style.display = "block";
      if (header) {
        header.style.display = "flex";
        header.style.position = "relative";
        header.style.background = "var(--green)";
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    document.addEventListener("click", function (event) {
      const openButton = event.target.closest("[data-open-course]");
      if (openButton) {
        event.preventDefault();
        openCourse();
        return;
      }
      const backButton = event.target.closest("[data-course-back]");
      if (backButton) {
        event.preventDefault();
        backToExploreFromCourse();
      }
    });

    if (quizForm && quizResult) {
      quizForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const answers = new FormData(quizForm);
        let score = 0;
        ["q1", "q2", "q3"].forEach(function (question) {
          if (answers.get(question) === "1") score++;
        });
        let message;
        if (score === 3) {
          message = "Excellent! 🎉 All answers are correct!";
        } else if (score === 2) {
          message = "Great work! 🌟 Just one more to practise.";
        } else {
          message = "Good try! 💚 Keep practising and try again.";
        }
        quizResult.textContent = "Your Score: " + score + "/3 — " + message;
      });
    }
  }

  /* Facilities Navigation */
  function hideAllPages() {
    document.querySelectorAll(".page").forEach(function (page) {
      page.style.display = "none";
    });
  }

  function openFacilities() {
    const facilityPage = document.getElementById("facilitiesPage");
    if (!facilityPage) return;
    hideAllPages();
    facilityPage.style.display = "block";
    if (header) header.style.display = "none";
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openExplore() {
    const exp = document.getElementById("explorePage");
    if (!exp) return;
    hideAllPages();
    exp.style.display = "block";
    if (header) {
      header.style.display = "flex";
      header.style.position = "relative";
      header.style.background = "var(--green)";
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  document.querySelectorAll("#explorePage .explore-card").forEach(function (card) {
    const heading = card.querySelector("h3");
    if (!heading) return;
    const title = heading.textContent.trim();
    const button = card.querySelector("button");
    if (!button) return;

    if (title === "Facilities") {
      button.disabled = false;
      button.removeAttribute("data-go");
      button.textContent = "Explore Facilities ↗";
      button.onclick = function (e) {
        e.preventDefault();
        openFacilities();
      };
    } else if (title === "About Us") {
      button.disabled = false;
      button.removeAttribute("data-go");
      button.textContent = "Discover Our Story ↗";
      button.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const about = document.getElementById("aboutUsPage");
        if (!about) return;
        hideAllPages();
        about.style.display = "block";
        if (header) header.style.display = "none";
        window.scrollTo(0, 0);
      };
    } else if (title === "Apply for Course") {
      button.disabled = false;
      button.removeAttribute("data-go");
      button.textContent = "Apply for Course ↗";
      button.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const apply = document.getElementById("applyCoursePage");
        if (!apply) return;
        hideAllPages();
        apply.style.display = "block";
        if (header) header.style.display = "none";
        window.scrollTo(0, 0);
      };
    }
  });

  const facilitiesBackBtn = document.getElementById("facilitiesBackBtn");
  if (facilitiesBackBtn) {
    facilitiesBackBtn.onclick = function (e) {
      e.preventDefault();
      openExplore();
    };
  }

  const aboutUsBackBtn = document.getElementById("aboutUsBackBtn");
  if (aboutUsBackBtn) {
    aboutUsBackBtn.onclick = function (e) {
      e.preventDefault();
      openExplore();
    };
  }

  const acBackBtn = document.getElementById("acBackBtn");
  if (acBackBtn) {
    acBackBtn.onclick = function (e) {
      e.preventDefault();
      openExplore();
    };
  }

  /* ============================================================
     SUPABASE CONNECTION + RESILIENT WHATSAPP FORM SUBMISSION
     ============================================================ */
  var client = null;
  var applications = [];

  if (
    window.supabase &&
    config.url &&
    config.publishableKey &&
    !config.url.includes("YOUR_") &&
    !config.publishableKey.includes("YOUR_")
  ) {
    try {
      client = window.supabase.createClient(config.url, config.publishableKey);
    } catch (_e) {
      client = null;
    }
  }
  window.speakUpSupabase = client;

  function byId(id) {
    return document.getElementById(id);
  }

  function safe(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function showLoginMessage(message) {
    var node = byId("adminLoginMsg");
    if (node) node.textContent = message;
  }

  var admissionForm = byId("acAdmissionForm");
  if (admissionForm) {
    admissionForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();

      if (!admissionForm.reportValidity()) return;

      var value = function (id) {
        var field = byId(id);
        return field ? field.value.trim() : "";
      };

      var row = {
        student_name: value("acName"),
        phone: value("acPhone"),
        age: Number(value("acAge")),
        education: value("acEducation"),
        english_level: value("acLevel"),
        learning_goal: value("acGoal"),
        preferred_time: value("acTime") || null,
        additional_message: value("acMessage") || null,
        status: "New"
      };

      var message = [
        "🎓 *SPEAK UP ENGLISH ACADEMY — ADMISSION APPLICATION*",
        "",
        "*Student Name:* " + row.student_name,
        "*Mobile Number:* " + row.phone,
        "*Age:* " + row.age,
        "*Education:* " + row.education,
        "*Current English Level:* " + row.english_level,
        "*Learning Goal:* " + row.learning_goal,
        "*Preferred Class Time:* " + (row.preferred_time || "Not specified"),
        "*Additional Message:* " + (row.additional_message || "None"),
        "",
        "Hello, I would like to enquire about admission to Speak Up English Academy."
      ].join("\n");

      var whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      var whatsappTab = window.open("about:blank", "_blank");
      var success = byId("acSuccess");

      if (success) {
        success.style.display = "block";
        success.textContent = "Submitting application and opening WhatsApp...";
      }

      var savedToDb = false;
      if (client) {
        try {
          var result = await client.from("admission_applications").insert([row]);
          if (!result.error) {
            savedToDb = true;
          }
        } catch (_fetchErr) {
          savedToDb = false;
        }
      }

      if (whatsappTab) {
        whatsappTab.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }

      if (success) {
        success.textContent = savedToDb
          ? "तुमचा अर्ज सेव्ह झाला आहे. WhatsApp उघडत आहे — कृपया माहिती तपासून Send बटण दाबा."
          : "तुमचा अर्ज तयार आहे. WhatsApp उघडत आहे — कृपया माहिती तपासून Send बटण दाबा.";
      }

      admissionForm.reset();
    }, true);
  }

  function isConfiguredAdmin(user) {
    return !!(
      user &&
      user.email &&
      config.adminEmail &&
      user.email.toLowerCase() === String(config.adminEmail).trim().toLowerCase()
    );
  }

  function showAdminLogin() {
    if (byId("adminDashboard")) byId("adminDashboard").style.display = "none";
    if (byId("adminLoginBox")) byId("adminLoginBox").style.display = "block";
  }

  window.adminLogin = async function () {
    var username = ((byId("adminEmail") && byId("adminEmail").value) || "").trim();
    var password = (byId("adminPassword") && byId("adminPassword").value) || "";

    showAdminLogin();

    if (username !== "admin" || !password) {
      showLoginMessage("Incorrect username or password.");
      return;
    }
    if (!client || !config.adminEmail) {
      showLoginMessage("Supabase is not configured. Check supabase-config.js.");
      return;
    }

    showLoginMessage("Signing in...");
    try {
      var auth = await client.auth.signInWithPassword({
        email: String(config.adminEmail).trim(),
        password: password
      });

      if (auth.error || !isConfiguredAdmin(auth.data && auth.data.user)) {
        await client.auth.signOut();
        showLoginMessage("Incorrect username or password.");
        showAdminLogin();
        return;
      }

      if (byId("adminLoginBox")) byId("adminLoginBox").style.display = "none";
      if (byId("adminDashboard")) byId("adminDashboard").style.display = "block";
      if (byId("adminPassword")) byId("adminPassword").value = "";
      await window.adminLoadApplications();
    } catch (_error) {
      showAdminLogin();
      showLoginMessage("Login could not be completed. Please check network or Supabase settings.");
    }
  };

  window.adminLogout = async function () {
    if (client) {
      try {
        await client.auth.signOut();
      } catch (_e) {}
    }
    showAdminLogin();
    if (byId("adminPassword")) byId("adminPassword").value = "";
    showLoginMessage("You have been logged out.");
  };

  window.adminLoadApplications = async function () {
    var list = byId("adminApplications");
    if (!client) {
      if (list) list.innerHTML = '<p class="admin-app-card">Supabase is not configured. Add the project details first.</p>';
      return;
    }

    try {
      var sessionResult = await client.auth.getSession();
      var currentUser = sessionResult.data && sessionResult.data.session && sessionResult.data.session.user;
      if (!isConfiguredAdmin(currentUser)) {
        showAdminLogin();
        if (list) list.textContent = "Please sign in as admin to view applications.";
        return;
      }

      if (list) list.innerHTML = '<p class="admin-app-card">Loading applications...</p>';
      var result = await client
        .from("admission_applications")
        .select("*")
        .order("created_at", { ascending: false });

      if (result.error) {
        if (list) list.innerHTML = '<p class="admin-app-card">Could not load applications: ' + safe(result.error.message) + "</p>";
        return;
      }

      applications = result.data || [];
      window.adminRenderApplications();
      var total = applications.length;
      var fresh = applications.filter(function (x) { return x.status === "New"; }).length;
      var reviewed = applications.filter(function (x) { return x.status === "Reviewed"; }).length;
      if (byId("adminTotal")) byId("adminTotal").textContent = total;
      if (byId("adminNew")) byId("adminNew").textContent = fresh;
      if (byId("adminReviewed")) byId("adminReviewed").textContent = reviewed;
    } catch (_err) {
      if (list) list.innerHTML = '<p class="admin-app-card">Network error while loading applications.</p>';
    }
  };

  window.adminRenderApplications = function () {
    var list = byId("adminApplications");
    if (!list) return;

    var search = ((byId("adminSearch") && byId("adminSearch").value) || "").toLowerCase().trim();
    var status = (byId("adminStatusFilter") && byId("adminStatusFilter").value) || "All";
    var filtered = applications.filter(function (app) {
      var matchesSearch =
        (app.student_name || "").toLowerCase().includes(search) ||
        (app.phone || "").toLowerCase().includes(search);
      var matchesStatus = status === "All" || app.status === status;
      return matchesSearch && matchesStatus;
    });

    if (!filtered.length) {
      list.innerHTML = '<p class="admin-app-card">No matching applications found.</p>';
      return;
    }

    list.innerHTML = filtered
      .map(function (app) {
        var created = app.created_at ? new Date(app.created_at).toLocaleString() : "";
        return (
          '<article class="admin-app-card">' +
          "<h3>" + safe(app.student_name) + "</h3>" +
          "<p><b>Mobile:</b> " + safe(app.phone) + "</p>" +
          "<p><b>Age:</b> " + safe(app.age) + " &nbsp; <b>Education:</b> " + safe(app.education) + "</p>" +
          "<p><b>English level:</b> " + safe(app.english_level) + "</p>" +
          "<p><b>Learning goal:</b> " + safe(app.learning_goal) + "</p>" +
          "<p><b>Preferred time:</b> " + safe(app.preferred_time || "Not specified") + "</p>" +
          "<p><b>Message:</b> " + safe(app.additional_message || "None") + "</p>" +
          "<p><b>Received:</b> " + safe(created) + "</p>" +
          "<label>Application status: </label>" +
          '<select data-app-status="' + safe(app.id) + '" class="admin-app-status">' +
          ["New", "Reviewed", "Contacted"]
            .map(function (s) {
              return '<option value="' + s + '"' + (app.status === s ? " selected" : "") + ">" + s + "</option>";
            })
            .join("") +
          "</select></article>"
        );
      })
      .join("");

    list.querySelectorAll("[data-app-status]").forEach(function (select) {
      select.addEventListener("change", async function () {
        var sessionResult = await client.auth.getSession();
        var currentUser = sessionResult.data && sessionResult.data.session && sessionResult.data.session.user;
        if (!isConfiguredAdmin(currentUser)) {
          showAdminLogin();
          return;
        }
        var id = select.getAttribute("data-app-status");
        var update = await client
          .from("admission_applications")
          .update({ status: select.value })
          .eq("id", id);
        if (update.error) {
          alert("Could not update status: " + update.error.message);
          return;
        }
        var item = applications.find(function (x) {
          return String(x.id) === String(id);
        });
        if (item) item.status = select.value;
        window.adminLoadApplications();
      });
    });
  };

  if (client) {
    client.auth
      .getSession()
      .then(async function (response) {
        var user = response.data && response.data.session && response.data.session.user;
        if (isConfiguredAdmin(user)) {
          if (byId("adminLoginBox")) byId("adminLoginBox").style.display = "none";
          if (byId("adminDashboard")) byId("adminDashboard").style.display = "block";
          await window.adminLoadApplications();
        } else {
          await client.auth.signOut();
          showAdminLogin();
        }
      })
      .catch(function () {
        showAdminLogin();
      });
  } else {
    showAdminLogin();
  }
})();
```[cite: 2, 3, 4]

### Note on `hud.js` & Supabase `Failed to fetch`:
* `hud.js` Netlify ka HUD script hai jisme koi bug nahi hai; use change karne ki zaroorat nahi hai[cite: 3].
* Agar Supabase dashboard mein bhi row save karwana zaroori hai toh Supabase project active hona chahiye aur `admission_applications` table + RLS insert policy enabled honi chahiye; lekin ab fetch fail hone par bhi form error throw nahi karega aur `+919209691486` par WhatsApp open kar dega[cite: 2, 4].