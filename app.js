// ====== Drop your voice memo file next to this folder and update path ======
const VOICE_MEMO_SRC = "voice-memo.m4a";
const RECIPIENT_NAME = "MERA VEENU"; // change to her name

// ===== Opening sequence =====
document.getElementById("openName").textContent = RECIPIENT_NAME;

const stars = document.getElementById("stars");
for (let i = 0; i < 80; i++) {
  const s = document.createElement("span");
  s.className = "star";
  const sz = Math.random() * 3 + 1;
  s.style.width = sz + "px";
  s.style.height = sz + "px";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.animationDelay = Math.random() * 4 + "s";
  s.style.animationDuration = (2 + Math.random() * 3) + "s";
  stars.appendChild(s);
}

const LINES = document.querySelectorAll(".opening-line");
const openName = document.getElementById("openName");
const openReveal = document.getElementById("openReveal");
const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const main = document.getElementById("main");

setTimeout(() => openName.classList.add("show"), 400);
const linesStart = 3200;
LINES.forEach((el, i) => setTimeout(() => el.classList.add("show"), linesStart + i * 2200));
setTimeout(() => openReveal.classList.add("show"), linesStart + LINES.length * 2200 + 800);
setTimeout(() => { openBtn.style.display = "inline-block"; }, linesStart + LINES.length * 2200 + 2400);

openBtn.addEventListener("click", () => {
  opening.classList.add("hidden");
  main.classList.add("shown");
  setTimeout(() => opening.remove(), 1000);
});

// ===== Floating background =====
const bg = document.getElementById("floatingBg");
const HEART = `<svg viewBox="0 0 24 24" fill="currentColor" style="width:100%;height:100%"><path d="M12 21s-7.5-4.7-9.5-9.4C1 7.7 3.4 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.6 0 6 3.7 4.5 7.6C19.5 16.3 12 21 12 21z"/></svg>`;
const PAW = `<svg viewBox="0 0 24 24" fill="currentColor" style="width:100%;height:100%"><circle cx="6" cy="9" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="9" r="1.8"/><path d="M12 11c-3 0-5.5 2.4-5.5 5 0 1.7 1.4 3 3.2 3 .9 0 1.5-.3 2.3-.3s1.4.3 2.3.3c1.8 0 3.2-1.3 3.2-3 0-2.6-2.5-5-5.5-5z"/></svg>`;
for (let i = 0; i < 22; i++) {
  const b = document.createElement("span");
  b.className = "bit";
  const heart = Math.random() > 0.45;
  const sz = 12 + Math.random() * 22;
  b.style.left = Math.random() * 100 + "%";
  b.style.width = sz + "px";
  b.style.height = sz + "px";
  b.style.animationDelay = Math.random() * 15 + "s";
  b.style.animationDuration = (14 + Math.random() * 18) + "s";
  b.style.color = heart ? "oklch(0.82 0.1 15 / .55)" : "oklch(0.7 0.08 305 / .45)";
  b.innerHTML = heart ? HEART : PAW;
  bg.appendChild(b);
}

// ===== Music toggle (voice memo) =====
const musicAudio = new Audio(VOICE_MEMO_SRC);
musicAudio.loop = true;
musicAudio.volume = 0.85;
const musicBtn = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
let musicOn = false;
musicBtn.addEventListener("click", async () => {
  if (musicOn) { musicAudio.pause(); musicOn = false; musicBtn.classList.remove("on"); musicLabel.textContent = "Play voice memo"; }
  else { try { await musicAudio.play(); musicOn = true; musicBtn.classList.add("on"); musicLabel.textContent = "Playing voice memo"; } catch(e){ console.error(e); } }
});

// ===== Cat =====
const CAT_MSGS = [
  "Mom, I'm waiting for cuddles. 🐾","I checked your spot today. 🐾","Dad talks about you all the time. 🐾",
  "You deserve a nap. 🐾","One meeting closer to coming home. 🐾","You are my favorite human. 🐾","I miss you too. 🐾"
];
const cat = document.getElementById("cat");
const catMsg = document.getElementById("catMsg");
const catBtn = document.getElementById("catBtn");
let cx = window.innerWidth - 140, cy = window.innerHeight - 160;
let tx = cx, ty = cy;
cat.style.left = cx + "px"; cat.style.top = cy + "px";
window.addEventListener("mousemove", (e) => { tx = e.clientX + 30; ty = e.clientY + 30; });
function tick(){ cx += (tx - cx) * .04; cy += (ty - cy) * .04; cat.style.left = cx + "px"; cat.style.top = cy + "px"; requestAnimationFrame(tick); }
tick();
catBtn.addEventListener("click", () => {
  catMsg.textContent = CAT_MSGS[Math.floor(Math.random() * CAT_MSGS.length)];
  catMsg.style.display = "block";
  setTimeout(() => catMsg.style.display = "none", 3200);
});

// ===== Wish cards =====
const WISH = [
  { t: "The woman I see is brave.", b: "You keep going even when you're tired." },
  { t: "The woman I see is strong.", b: "You handle things that would overwhelm many people." },
  { t: "The woman I see is loved.", b: "Far more than you realize." },
  { t: "The woman I see is home.", b: "No matter where you are." },
];
const HEART_ICON = `<svg class="heart" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.5-9.4C1 7.7 3.4 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.6 0 6 3.7 4.5 7.6C19.5 16.3 12 21 12 21z"/></svg>`;
const wishGrid = document.getElementById("wishGrid");
WISH.forEach((c, i) => {
  const d = document.createElement("div");
  d.className = "paper-card wish-card fade-up";
  d.style.transitionDelay = (i * 120) + "ms";
  d.innerHTML = `${HEART_ICON}<h3>${c.t}</h3><p>${c.b}</p>`;
  wishGrid.appendChild(d);
});

// ===== Timeline =====
const MILESTONES = [
  { t: "The day we met, the first sound of you", b: "The world quietly shifted into place." },
  { t: "The first time we met in office", b: "The sound of your sandal's tuk tuk." },
  { t: "Our first photo", b: "Both grinning like we knew something the camera didn't." },
  { t: "The first time we held our hands", b: "I felt like I was home." },
  { t: "The first time you said I love you", b: "I felt like I was in a dream." },
  { t: "The memories we celebrated together in high and low times", b: "It is like we are together in every part of life." },
  { t: "The day our cat came home", b: "Three heartbeats under one roof." },
  { t: "A funny memory", b: "That one thing you still bring up to make me smile." },
  { t: "A future adventure waiting", b: "Already written. Just waiting for us." },
];
const tl = document.getElementById("timeline");
MILESTONES.forEach((m, i) => {
  const btn = document.createElement("button");
  btn.className = "paper-card tl-card";
  btn.innerHTML = `<span class="moment">moment ${i+1}</span><h3>${m.t}</h3><div class="body"><p>${m.b}</p></div>`;
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tl-card").forEach(c => c !== btn && c.classList.remove("open"));
    btn.classList.toggle("open");
  });
  tl.appendChild(btn);
});

// ===== Voice note (in-section player) =====
const voice = new Audio(VOICE_MEMO_SRC);
voice.preload = "auto"; voice.volume = 0.95;
const voiceBtn = document.getElementById("voiceBtn");
const voiceIcon = document.getElementById("voiceIcon");
const wave = document.getElementById("wave");
for (let i = 0; i < 28; i++) {
  const s = document.createElement("span");
  s.style.animationDelay = (i * 0.05) + "s";
  wave.appendChild(s);
}
let playing = false;
const PLAY_ICON = `<polygon points="6 4 20 12 6 20 6 4"/>`;
const PAUSE_ICON = `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`;
voiceBtn.addEventListener("click", async () => {
  if (playing) { voice.pause(); playing = false; voiceIcon.innerHTML = PLAY_ICON; wave.classList.remove("playing"); }
  else { try { voice.currentTime = 0; await voice.play(); playing = true; voiceIcon.innerHTML = PAUSE_ICON; wave.classList.add("playing"); } catch(e){ console.error(e); } }
});
voice.addEventListener("ended", () => { playing = false; voiceIcon.innerHTML = PLAY_ICON; wave.classList.remove("playing"); });

// ===== Love Jar =====
const NOTES = [
  "I still smile when I think about you.","You make ordinary days special.","I am proud of you.",
  "You are doing better than you think.","The world is better because you're in it.",
  "Our cat and I are your biggest fans.","You never need to earn my love.","I choose you every day.",
];
const jarSvg = document.getElementById("jarSvg");
let jarMarkup = `
  <defs><linearGradient id="glass" x1="0" x2="1">
    <stop offset="0" stop-color="oklch(0.95 0.03 200 / .4)"/>
    <stop offset=".5" stop-color="oklch(0.98 0.02 200 / .7)"/>
    <stop offset="1" stop-color="oklch(0.9 0.04 200 / .5)"/>
  </linearGradient></defs>
  <rect x="55" y="20" width="90" height="22" rx="5" fill="oklch(0.7 0.06 30)"/>
  <rect x="50" y="35" width="100" height="14" rx="3" fill="oklch(0.6 0.05 30)"/>
  <path d="M40 60 Q40 50 55 50 L145 50 Q160 50 160 60 L160 215 Q160 225 150 225 L50 225 Q40 225 40 215 Z" fill="url(#glass)" stroke="oklch(0.8 0.03 200)" stroke-width="2"/>`;
for (let i = 0; i < 40; i++) {
  const x = 55 + Math.random()*90, y = 80 + Math.random()*130;
  const s = 0.4 + Math.random()*0.7, hue = 10 + Math.random()*30;
  jarMarkup += `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 4 C-6 -4 -14 0 -10 8 L0 18 L10 8 C14 0 6 -4 0 4 Z" fill="oklch(0.82 0.1 ${hue})"/></g>`;
}
jarMarkup += `<path d="M50 65 Q48 130 55 200" stroke="oklch(1 0 0 / .5)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
jarSvg.innerHTML = jarMarkup;

const jarBtn = document.getElementById("jarBtn");
const jarNote = document.getElementById("jarNote");
jarBtn.addEventListener("click", () => {
  jarNote.querySelector("p").textContent = NOTES[Math.floor(Math.random()*NOTES.length)];
  jarNote.style.display = "block";
  jarNote.style.animation = "none"; void jarNote.offsetWidth; jarNote.style.animation = "fadeUp .8s";
});

// ===== Comfort overlay =====
const comfortBtn = document.getElementById("comfortBtn");
const overlay = document.getElementById("comfortOverlay");
const cContent = document.getElementById("comfortContent");
function renderStage(stage){
  cContent.innerHTML = "";
  const lines1 = ["Then don't think about tomorrow.","Don't think about next week.","Don't think about the whole project."];
  const lines2 = ["You are loved.","You are missed.","You are wanted."];
  if (stage === 0) {
    lines1.forEach((l,i) => { const p=document.createElement("p"); p.textContent=l; p.style.animationDelay=(0.2 + i*0.7)+"s"; cContent.appendChild(p); });
    const q = document.createElement("p"); q.className = "big"; q.textContent = "Just breathe through today. Just one day. That is enough."; q.style.animationDelay = "2.3s"; cContent.appendChild(q);
  } else {
    lines2.forEach((l,i) => { const p=document.createElement("p"); p.textContent=l; p.style.animationDelay=(i*0.5)+"s"; cContent.appendChild(p); });
    const q = document.createElement("p"); q.className = "big"; q.style.fontSize="36px"; q.textContent = "You are not alone."; q.style.animationDelay = "1.5s"; cContent.appendChild(q);
  }
  const close = document.createElement("button"); close.className = "close-btn"; close.textContent = "I can breathe now";
  close.addEventListener("click", () => overlay.classList.remove("show"));
  cContent.appendChild(close);
}
comfortBtn.addEventListener("click", () => {
  overlay.classList.add("show"); renderStage(0);
  setTimeout(() => { if (overlay.classList.contains("show")) renderStage(1); }, 3500);
});

// ===== Waiting =====
const WAITING = ["Our next hug","Our next movie night","Our next lazy morning","Our next cat cuddle","Our next adventure","Coming home"];
const wg = document.getElementById("waitingGrid");
WAITING.forEach((w, i) => {
  const d = document.createElement("div");
  d.className = "paper-card waiting-item fade-up";
  d.style.transitionDelay = (i*100)+"ms";
  d.innerHTML = `<svg class="heart" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.5-9.4C1 7.7 3.4 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.6 0 6 3.7 4.5 7.6C19.5 16.3 12 21 12 21z"/></svg><p>${w}</p>`;
  wg.appendChild(d);
});

// ===== Fade-up observer =====
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("shown"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".fade-up").forEach(el => io.observe(el));
