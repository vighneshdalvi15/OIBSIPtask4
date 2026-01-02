const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const dashboard = document.getElementById("dashboard");
const userText = document.getElementById("userText");

function showRegister() {
  loginBox.classList.add("d-none");
  registerBox.classList.remove("d-none");
}

function showLogin() {
  registerBox.classList.add("d-none");
  loginBox.classList.remove("d-none");
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function passwordStrength(pass) {
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  return score;
}

document.getElementById("regPass").addEventListener("input", e => {
  const bar = document.getElementById("strengthBar");
  const strength = passwordStrength(e.target.value);
  bar.style.background =
    strength === 1 ? "red" :
    strength === 2 ? "orange" :
    strength === 3 ? "lime" : "transparent";
});

function register() {
  const email = regEmail.value;
  const pass = regPass.value;

  if (!validEmail(email)) return regEmailErr.textContent = "Invalid email";
  if (pass.length < 8) return regPassErr.textContent = "Min 8 characters";

  let users = getUsers();
  if (users.find(u => u.email === email))
    return regEmailErr.textContent = "User already exists";

  users.push({ email, pass });
  saveUsers(users);
  alert("Registration successful!");
  showLogin();
}

function login() {
  const email = loginEmail.value;
  const pass = loginPass.value;
  const users = getUsers();

  const user = users.find(u => u.email === email && u.pass === pass);
  if (!user) return loginPassErr.textContent = "Invalid credentials";

  sessionStorage.setItem("user", email);
  loginBox.classList.add("d-none");
  dashboard.classList.remove("d-none");
  userText.textContent = `Welcome ${email}`;
}

function logout() {
  sessionStorage.clear();
  dashboard.classList.add("d-none");
  showLogin();
}
