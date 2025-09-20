const surnames = ["李", "王", "赵", "刘", "张", "杨", "陈", "徐", "孙", "周"];
const femaleNames = ["如烟", "清雅", "若华", "倩影", "如梦", "玉兰", "雪晴", "明月", "秋水", "梦瑶"];
const maleNames = ["天辰", "承恩", "弘图", "逸风", "云泽", "寒山", "风霖", "子墨", "玉泽", "星辰"];

let money = 1000;
let reputation = 5;
let emotion = 0;
let currentStory = "欢迎来到翠华楼，今天将是一个充满挑战与机遇的日子。";
let choices = ["展示琴艺", "与顾文远对话", "举办群芳宴"];
let npcName = "";

function getRandomName(gender) {
  let surname = surnames[Math.floor(Math.random() * surnames.length)];
  let name = "";
  
  if (gender === "female") {
    name = femaleNames[Math.floor(Math.random() * femaleNames.length)];
  } else if (gender === "male") {
    name = maleNames[Math.floor(Math.random() * maleNames.length)];
  }
  
  return surname + name;
}

function generateNPC() {
  npcName = getRandomName("female"); // 假设为女性角色
  document.getElementById("npc-name").innerText = npcName;
}

function updateStory() {
  document.getElementById('story').innerText = currentStory;
  document.getElementById('choices').innerHTML = "";
  choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.innerText = choice;
    button.onclick = () => makeChoice(index);
    document.getElementById('choices').appendChild(button);
  });
}

function makeChoice(choiceIndex) {
  if (choiceIndex === 0) {
    currentStory = "梅如烟开始弹奏《阳关三叠》，琴音悠扬，吸引了顾文远的目光。";
    money += 50;
    reputation += 5;
    emotion += 5;
  } else if (choiceIndex === 1) {
    currentStory = "梅如烟与顾文远开始深入交谈，气氛渐渐变得温暖。";
    emotion += 10;
  } else if (choiceIndex === 2) {
    currentStory = "群芳宴的盛大场面吸引了众多贵宾，青楼声望大增。";
    money += 200;
    reputation += 10;
  }
  updateGameStats();
  updateStory();
}

function updateGameStats() {
  document.getElementById('money').innerText = money;
  document.getElementById('reputation').innerText = reputation;
  document.getElementById('emotion').innerText = emotion;
}

document.getElementById('save-button').addEventListener('click', () => {
  const gameProgress = { money, reputation, emotion, currentStory };
  localStorage.setItem('gameProgress', JSON.stringify(gameProgress));
  alert("进度已保存！");
});

function loadGameProgress() {
  const savedProgress = localStorage.getItem('gameProgress');
  if (savedProgress) {
    const progress = JSON.parse(savedProgress);
    money = progress.money;
    reputation = progress.reputation;
    emotion = progress.emotion;
    currentStory = progress.currentStory;
    updateGameStats();
    updateStory();
  } else {
    updateStory();
  }
}

loadGameProgress();
generateNPC();
updateStory();