const teacher = {
  id: "t1",
  name: "Alex Morgan",
  role: "teacher",
  email: "alex.morgan@lern-training.com",
};

const students = [
  {
    id: "s1",
    name: "Jordan Lee",
    role: "student",
    department: "Warehouse Operations",
    enrolledCourseIds: ["c1", "c2", "c3"],
  },
  {
    id: "s2",
    name: "Priya Patel",
    role: "student",
    department: "Retail Sales",
    enrolledCourseIds: ["c1", "c2", "c3"],
  },
];

const courses = [
  {
    id: "c1",
    title: "Industrial Safety Fundamentals",
    estimatedMinutes: 20,
    description:
      "Mitigate hazards on the warehouse floor by recognizing risk, using protective equipment, and following reporting procedures.",
    objectives: [
      "Identify the top five OSHA injury categories",
      "Demonstrate proper PPE selection for common warehouse tasks",
      "Apply a 3-step escalation plan when a hazard is spotted",
    ],
    videoId: "rD1vJ1Cznm8",
    teacherId: teacher.id,
    quiz: [
      {
        id: "q1",
        question:
          "What is the first action when you notice a hydraulic fluid spill on the floor?",
        options: [
          "Continue working and clean it during scheduled maintenance",
          "Report it immediately and block off the area",
          "Post it in the team chat and wait for a response",
          "Ignore it if no one is nearby",
        ],
        answerIndex: 1,
      },
      {
        id: "q2",
        question: "Which PPE is critical when operating a pallet jack?",
        options: [
          "Safety gloves and safety-toe footwear",
          "Hard hat and high-visibility vest only",
          "Respirator only",
          "Wrist guards",
        ],
        answerIndex: 0,
      },
    ],
    feedback: [
      {
        studentId: "s1",
        studentName: "Jordan Lee",
        comment:
          "The hazard reporting flowchart was clear and the 60-second drill helped a lot.",
        rating: 5,
      },
    ],
    resources: [
      {
        label: "OSHA 10 Pocket Guide (PDF)",
        url: "https://www.osha.gov/sites/default/files/publications/osha3309.pdf",
      },
    ],
  },
  {
    id: "c2",
    title: "CPR & Emergency Response Basics",
    estimatedMinutes: 20,
    description:
      "Learn to respond confidently to respiratory and cardiac emergencies with hands-only CPR and AED basics.",
    objectives: [
      "Recall the CHECK-CALL-CARE sequence",
      "Perform 30:2 compression-to-breath ratio with proper depth",
      "Locate and deploy an AED within 3 minutes",
    ],
    videoId: "XYQbg9J8v08",
    teacherId: teacher.id,
    quiz: [
      {
        id: "q1",
        question: "What is the correct rate of chest compressions per minute?",
        options: ["60-80", "80-100", "100-120", "140-160"],
        answerIndex: 2,
      },
      {
        id: "q2",
        question:
          "You are alone and witness a collapse. What is your first step?",
        options: [
          "Deliver two rescue breaths immediately",
          "Call 911 or activate emergency response",
          "Begin chest compressions without checking responsiveness",
          "Search for an AED before taking any action",
        ],
        answerIndex: 1,
      },
    ],
    feedback: [
      {
        studentId: "s2",
        studentName: "Priya Patel",
        comment:
          "Loved the practical demo video; I'd like a printable quick reference card.",
        rating: 4,
      },
    ],
    resources: [
      {
        label: "American Red Cross: Hands-Only CPR",
        url: "https://www.redcross.org/take-a-class/cpr/performing-cpr/hands-only-cpr",
      },
    ],
  },
  {
    id: "c3",
    title: "Start Selling FDA Approved Drugs",
    estimatedMinutes: 20,
    description:
      "Build compliant sales conversations by understanding FDA labeling rules, handling objections, and documenting interactions.",
    objectives: [
      "Explain the difference between on-label and off-label promotion",
      "Use the FAIR framework when discussing benefits and risks",
      "Document customer interactions to meet FDA record-keeping standards",
    ],
    videoId: "kN51g9fF4Ns",
    teacherId: teacher.id,
    quiz: [
      {
        id: "q1",
        question:
          "Which statement is compliant when describing a newly approved medication?",
        options: [
          "Highlight its off-label potential if the customer asks",
          "Share only indications and dosing from the FDA label",
          "Offer testimonials from online forums",
          "Compare it to competitors based on anecdotal evidence",
        ],
        answerIndex: 1,
      },
      {
        id: "q2",
        question:
          "What should be documented after every sales call involving prescription drugs?",
        options: [
          "Only if a sale was made",
          "Customer objections that felt challenging",
          "Key discussion points, data shared, and commitments made",
          "Any gossip about competitors",
        ],
        answerIndex: 2,
      },
    ],
    feedback: [
      {
        studentId: "s1",
        studentName: "Jordan Lee",
        comment:
          "Great role-play scenarios. Could use more examples of acceptable risk language.",
        rating: 4,
      },
      {
        studentId: "s2",
        studentName: "Priya Patel",
        comment:
          "Appreciated the FAIR structure recap. The objection handling tips were realistic.",
        rating: 5,
      },
    ],
    resources: [
      {
        label: "FDA: Prescription Drug Advertising",
        url: "https://www.fda.gov/drugs/prescription-drug-advertising",
      },
    ],
  },
];

const allUsers = [teacher, ...students];

let currentUser = null;
let selectedCourseId = null;

const userSelect = document.getElementById("user-select");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const dashboard = document.getElementById("dashboard");
const authSection = document.getElementById("auth-section");
const welcomeMessage = document.getElementById("welcome-message");
const roleMessage = document.getElementById("role-message");
const courseList = document.getElementById("course-list");
const courseDetail = document.getElementById("course-detail");
const courseIntro = document.getElementById("course-intro");
const totalDuration = document.getElementById("total-duration");
const courseCount = document.getElementById("course-count");
const enrollmentCount = document.getElementById("enrollment-count");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatLog = document.getElementById("chat-log");

function init() {
  populateUserSelect();
  updateSummaryCard();
  attachEventListeners();
  appendAgentMessage(
    "Hi there! I'm your Training Assistant. Ask about course topics, timing, quizzes, or feedback any time."
  );
}

function populateUserSelect() {
  userSelect.innerHTML = `<option value="">Choose a user</option>`;
  allUsers.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = `${user.name} (${user.role})`;
    userSelect.appendChild(option);
  });
}

function attachEventListeners() {
  loginBtn.addEventListener("click", handleLogin);
  logoutBtn.addEventListener("click", resetToAuth);
  chatForm.addEventListener("submit", handleChatSubmit);
}

function handleLogin() {
  const selectedId = userSelect.value;
  if (!selectedId) {
    alert("Please choose a user to continue.");
    return;
  }

  currentUser = allUsers.find((user) => user.id === selectedId) || null;
  selectedCourseId = null;
  renderDashboard();
}

function resetToAuth() {
  currentUser = null;
  selectedCourseId = null;
  dashboard.classList.add("hidden");
  authSection.classList.remove("hidden");
  courseList.innerHTML = "";
  courseDetail.innerHTML = `<div id="course-intro" class="placeholder"><p>Select a course to begin.</p></div>`;
}

function renderDashboard() {
  if (!currentUser) return;

  welcomeMessage.textContent = `Welcome, ${currentUser.name}`;
  roleMessage.textContent =
    currentUser.role === "teacher"
      ? "You can review course structures, student feedback, and quiz performance."
      : "Start a course to watch the video, complete the quiz, and share feedback.";

  authSection.classList.add("hidden");
  dashboard.classList.remove("hidden");

  renderCourseList();
  renderCourseDetail(null);
  updateEnrollmentCount();
}

function renderCourseList() {
  courseList.innerHTML = "";
  courses.forEach((course) => {
    const li = document.createElement("li");
    li.textContent = `${course.title} (${course.estimatedMinutes} min)`;
    li.dataset.courseId = course.id;
    if (course.id === selectedCourseId) {
      li.classList.add("active");
    }
    li.addEventListener("click", () => {
      selectedCourseId = course.id;
      renderCourseList();
      renderCourseDetail(course.id);
    });
    courseList.appendChild(li);
  });
}

function renderCourseDetail(courseId) {
  courseDetail.innerHTML = "";

  if (!courseId) {
    courseDetail.appendChild(courseIntro);
    return;
  }

  const course = courses.find((c) => c.id === courseId);
  if (!course) return;

  const header = document.createElement("div");
  header.innerHTML = `
    <h2>${course.title}</h2>
    <div class="course-meta">
      <span>${course.estimatedMinutes} minutes</span>
      <span>Instructor: ${teacher.name}</span>
      <span>Focus: ${course.description.split(".")[0]}</span>
    </div>
  `;

  const descriptionBlock = document.createElement("div");
  descriptionBlock.innerHTML = `
    <h3>Overview</h3>
    <p>${course.description}</p>
    <h4>Learning Objectives</h4>
    <ul>${course.objectives.map((obj) => `<li>${obj}</li>`).join("")}</ul>
  `;

  const videoBlock = document.createElement("div");
  videoBlock.classList.add("video-wrapper");
  videoBlock.innerHTML = `
    <iframe src="https://www.youtube.com/embed/${course.videoId}" allowfullscreen title="${course.title} video lesson"></iframe>
  `;

  const resourceBlock = document.createElement("div");
  resourceBlock.innerHTML = `
    <h4>Supplemental Resources</h4>
    <ul>
      ${course.resources
        .map(
          (res) =>
            `<li><a href="${res.url}" target="_blank" rel="noopener">${res.label}</a></li>`
        )
        .join("")}
    </ul>
  `;

  courseDetail.appendChild(header);
  courseDetail.appendChild(descriptionBlock);
  courseDetail.appendChild(videoBlock);
  courseDetail.appendChild(resourceBlock);

  if (currentUser.role === "student") {
    courseDetail.appendChild(renderQuizBlock(course));
    courseDetail.appendChild(renderFeedbackBlock(course, true));
  } else if (currentUser.role === "teacher") {
    courseDetail.appendChild(renderQuizInsights(course));
    courseDetail.appendChild(renderFeedbackBlock(course, false));
  }
}

function renderQuizBlock(course) {
  const quizWrapper = document.createElement("div");
  quizWrapper.className = "quiz-block";
  quizWrapper.innerHTML = `<h3>Knowledge Check</h3>`;

  const form = document.createElement("form");
  form.dataset.courseId = course.id;

  course.quiz.forEach((question, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "quiz-question";
    questionDiv.innerHTML = `
      <p><strong>Q${index + 1}.</strong> ${question.question}</p>
      <div class="quiz-options">
        ${question.options
          .map(
            (option, optionIndex) => `
              <label>
                <input type="radio" name="${question.id}" value="${optionIndex}" required />
                ${option}
              </label>
            `
          )
          .join("")}
      </div>
    `;
    form.appendChild(questionDiv);
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit Answers";
  form.appendChild(submitBtn);

  const resultPara = document.createElement("p");
  resultPara.className = "quiz-result";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const score = evaluateQuiz(form, course);
    resultPara.textContent = score.message;
    resultPara.style.color = score.correct === course.quiz.length ? "#15803d" : "#b91c1c";
  });

  quizWrapper.appendChild(form);
  quizWrapper.appendChild(resultPara);
  return quizWrapper;
}

function evaluateQuiz(form, course) {
  let correct = 0;

  course.quiz.forEach((question) => {
    const selected = form.querySelector(
      `input[name="${question.id}"]:checked`
    );
    if (selected && Number(selected.value) === question.answerIndex) {
      correct += 1;
    }
  });

  const total = course.quiz.length;
  const message =
    correct === total
      ? `Excellent! You scored ${correct}/${total}.`
      : `You scored ${correct}/${total}. Review the course objectives and try again.`;

  return { correct, total, message };
}

function renderQuizInsights(course) {
  const wrapper = document.createElement("div");
  wrapper.className = "quiz-block";
  wrapper.innerHTML = `
    <h3>Quiz Insights</h3>
    <p>Suggest learners retake the quiz until they achieve a perfect score.</p>
    <ul>
      ${course.quiz
        .map(
          (question, index) =>
            `<li><strong>Q${index + 1}:</strong> ${question.question}</li>`
        )
        .join("")}
    </ul>
  `;
  return wrapper;
}

function renderFeedbackBlock(course, allowSubmission) {
  const wrapper = document.createElement("div");
  wrapper.className = "feedback-block";
  wrapper.innerHTML = `<h3>Learner Feedback</h3>`;

  const feedbackList = document.createElement("div");
  feedbackList.className = "feedback-list";
  if (!course.feedback.length) {
    feedbackList.innerHTML = `<p class="placeholder">No feedback yet. Be the first to share what worked well.</p>`;
  } else {
    feedbackList.innerHTML = course.feedback
      .map(
        (entry) => `
        <div class="feedback-item">
          <strong>${entry.studentName}</strong> · ${entry.rating}/5<br />
          ${entry.comment}
        </div>
      `
      )
      .join("");
  }

  wrapper.appendChild(feedbackList);

  if (allowSubmission) {
    const form = document.createElement("form");
    form.innerHTML = `
      <h4>Add Your Thoughts</h4>
      <label for="feedback-text">Feedback</label>
      <textarea id="feedback-text" rows="3" placeholder="What resonated? What could improve?" required></textarea>
      <label for="feedback-rating">Rating (1-5)</label>
      <input type="number" id="feedback-rating" min="1" max="5" value="5" required />
      <button type="submit">Submit Feedback</button>
    `;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const comment = form.querySelector("#feedback-text").value.trim();
      const rating = Number(form.querySelector("#feedback-rating").value);

      if (!comment || rating < 1 || rating > 5) {
        alert("Please add feedback and choose a rating between 1 and 5.");
        return;
      }

      course.feedback.push({
        studentId: currentUser.id,
        studentName: currentUser.name,
        comment,
        rating,
      });

      renderCourseDetail(course.id);
      appendAgentMessage(
        `Thanks for sharing feedback on ${course.title}! I'll surface it for Alex Morgan.`
      );
    });

    wrapper.appendChild(form);
  } else {
    const summary = summarizeFeedback(course.feedback);
    const summaryBlock = document.createElement("p");
    summaryBlock.innerHTML = `<strong>Snapshot:</strong> ${summary}`;
    wrapper.appendChild(summaryBlock);
  }

  return wrapper;
}

function summarizeFeedback(feedback) {
  if (!feedback.length) return "No feedback received yet.";
  const avg =
    feedback.reduce((total, entry) => total + entry.rating, 0) /
    feedback.length;
  const rounded = Math.round(avg * 10) / 10;
  return `Average rating ${rounded}/5 across ${feedback.length} responses. Notable theme: ${feedback[0].comment}`;
}

function updateSummaryCard() {
  const totalMinutes = courses.reduce(
    (sum, course) => sum + course.estimatedMinutes,
    0
  );
  totalDuration.textContent = `Total runtime: ${totalMinutes} minutes (~1 hour).`;
  courseCount.textContent = `Courses available: ${courses.length}`;
}

function updateEnrollmentCount() {
  if (currentUser?.role === "teacher") {
    const totalEnrollments = students.reduce(
      (sum, student) => sum + student.enrolledCourseIds.length,
      0
    );
    enrollmentCount.textContent = `Student enrollments: ${totalEnrollments} (2 learners enrolled in all tracks).`;
  } else {
    enrollmentCount.textContent = `You are enrolled in ${currentUser.enrolledCourseIds.length} courses.`;
  }
}

function handleChatSubmit(event) {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  appendUserMessage(text);
  chatInput.value = "";

  setTimeout(() => {
    const response = generateChatResponse(text);
    appendAgentMessage(response);
  }, 250);
}

function appendUserMessage(text) {
  const message = document.createElement("div");
  message.className = "chat-message user";
  message.textContent = text;
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function appendAgentMessage(text) {
  const message = document.createElement("div");
  message.className = "chat-message agent";
  message.textContent = text;
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function generateChatResponse(input) {
  const text = input.toLowerCase();

  if (text.includes("industrial")) {
    return "Industrial Safety focuses on hazard recognition, PPE selection, and escalation steps. Expect the walkthrough video plus a 2-question quiz.";
  }

  if (text.includes("cpr") || text.includes("emergency")) {
    return "The CPR module covers CHECK-CALL-CARE, compression depth, and AED basics. Plan about 20 minutes and take the knowledge check to confirm readiness.";
  }

  if (text.includes("fda") || text.includes("selling")) {
    return "The FDA sales course emphasizes compliant messaging, FAIR framework, and documentation. Review the resources before your customer calls.";
  }

  if (text.includes("duration") || text.includes("long") || text.includes("time")) {
    return "Each course takes about 20 minutes. Completing Industrial Safety, CPR, and FDA Sales back-to-back will take roughly one hour.";
  }

  if (text.includes("quiz")) {
    return "Each course includes a short quiz. Aim for 100%. If you miss a question, replay the video segments that map to the learning objective.";
  }

  if (text.includes("feedback")) {
    return "Share feedback in the course panel. Alex Morgan reviews every comment to tailor refreshers and reinforce strong behaviors.";
  }

  if (text.includes("teacher") || text.includes("alex")) {
    return "All sessions are facilitated by Alex Morgan. Alex monitors quiz completion and learner feedback to plan live follow-ups.";
  }

  if (text.includes("resources") || text.includes("pdf")) {
    return "Open the Supplemental Resources under each course for OSHA references, Red Cross guides, and FDA advertising rules.";
  }

  if (text.includes("help")) {
    return "I'm here to help! Ask about course content, time commitments, quizzes, or how to record feedback.";
  }

  return "Great question! Review the course overview and supplemental resources. If you still need support, flag Alex Morgan for a live follow-up.";
}

document.addEventListener("DOMContentLoaded", init);

