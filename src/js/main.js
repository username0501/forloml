const sections = document.querySelectorAll(".section");
const heartColors = ["#DB247C", "#EB709E", "#F9B9CD", "#8C1750", "#E65B92"];
const flowerColors = ["#7290E9", "#FF5CB0", "#FFFF8A", "#8AFFC6", "#FF8AFF"];
const envelopeScreen = document.querySelector("#envelope-screen");
const firstButton = document.querySelector("#first-button");
const envelope = document.querySelector("#envelope");
const flowerScreen = document.querySelector("#flower-screen");
const finalText = document.getElementById("final-text");
const envText = document.getElementById("continue-text");
const clickText = document.getElementById("click-text");
const initialScreen = document.getElementById("initial-screen");
finalText.hidden = true;
envText.style.color = "transparent";
let activeHearts = 0;
let drawnFlowers = 0;

function colorPicker(arrayOfColors){
    let randomIndex = Math.floor(Math.random() * arrayOfColors.length);
    return arrayOfColors[randomIndex];
};

function switchScene(sectionId) {
    sections.forEach(section => {
        section.classList.remove("active");
    });

    const targetSection = document.getElementById(sectionId);

    if (targetSection) {
        targetSection.classList.add("active");
    }
}

function showHeart(heart, mx, my){
    heart.classList.add("floating-heart");
    document.getElementById("initial-screen").appendChild(heart);
    heart.style.setProperty("--fx", mx -10 + "px");
    heart.style.setProperty("--fy", my -10 + "px");
    heart.style.setProperty("--deg", Math.random()*360 + "deg");
    heart.addEventListener("animationend", () => {
        heart.remove();
    });
}

function drawHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            for (let j = 0; j < 4; j++) {
                animateHeart();
            }
        }, i * 200);
    }
}
function animateHeart() {
    activeHearts++;

    const heart = createHeart();
    heart.classList.add("flying-heart");
    document.getElementById("hearts-container").appendChild(heart);

    const rect = envelope.getBoundingClientRect();

    const left = rect.left + rect.width / 2;
    const right = window.innerWidth - left;
    const top = rect.top + rect.height / 2;
    const bottom = window.innerHeight - top;

    const randomX = Math.random() * 2 - 1;
    const randomY = Math.random() * 2 - 1;

    if (randomX < 0) {
        heart.style.setProperty("--x", randomX * left + "px");
    } else {
        heart.style.setProperty("--x", randomX * right + "px");
    }

    if (randomY < 0) {
        heart.style.setProperty("--y", randomY * top + "px");
    } else {
        heart.style.setProperty("--y", randomY * bottom + "px");
    }

    heart.addEventListener("animationend", () => {
        heart.remove();
        envText.style.color = "var(--text-main)"
        activeHearts--;
    });

    return heart;
}
/**
 * creates and returns an SVGSVGElement in a shape of a heart
 * 
 * @returns SVGSVGElement
 */
function createHeart() {
    const svgNS = "http://www.w3.org/2000/svg";

    const heart = document.createElementNS(svgNS, "svg");
    const path = document.createElementNS(svgNS, "path");

    path.setAttribute("d", "M 65,29 C 59,19 49,12 37,12 20,12 7,25 7,42 7,75 25,80 65,118 105,80 123,75 123,42 123,25 110,12 93,12 81,12 71,19 65,29 z");

    path.setAttribute("fill", colorPicker(heartColors));

    heart.appendChild(path);
    heart.setAttribute("viewBox", "0 0 135 125");

    return heart;
};
/**
 * creates and returns an SVGSVGElement in a shape of a flower
 * 
 * @returns SVGSVGElement
 */
function createFlower(){
    const svgNS = "http://www.w3.org/2000/svg";

    const flower = document.createElementNS(svgNS, "svg");
    const path = document.createElementNS(svgNS, "path");
    const path2 = document.createElementNS(svgNS, "path");
    const color = colorPicker(flowerColors);
    
    path.setAttribute("d", "M268.5 0.07C272.02 0.07 275.54 0.07 279.06 0.07C279.73 1.01 289.54 3.06 291.62 4.08C297.22"+
        " 6.81 313.51 16.47 316.86 21.4C322.8 30.16 323.88 46.73 322.19 56.92C318.12 81.47 306.56 104.05 292.94 124.66C289.08 130.5"+
        " 285.37 136.49 281.89 142.56C280.43 145.12 277.24 148.48 277.21 151.44C279.35 152.9 283.65 149.27 285.55 148.21C294 143.5 302.34 138.35 310.56 133.29C330.31 121.13 358.43 107.91 382.03 107.91C390.93 107.91"+
        " 407.13 111.23 412.94 118.77C416.8 123.77 418.77 129.81 421.22 135.49C422.78 139.12 423.68 142.8 424.13 146.76C427.24 174.05 405.15 187.75 383 196.41C375.3 199.41 367.44 202.64 359.29 204.28C352.79 205.59 346.47 207.98 339.95 209.27C331.51"+
        " 210.93 323.29 213.68 314.89 215.54C318.61 218.51 330.96 220.45 335.9 221.14C341.4 221.9 347.06 223.59 352.42 224.97C364.29 228 376.37 229.85 387.79 234.27C399.05 238.63 411.63 244.06 418.81 254.38C420.87 257.35 423 261.38 423.98 264.79C424.5 266.58 424.48 270.37 425.93 271.56C425.93 277.96 425.93 284.36 425.93 290.76C424.86 291.48 422.47 302.54 420.9 304.96C413.24 316.78 403.7 323.5 389.46 325.23C381.68 326.18 372.67 323.93 365.52 321.41C346.55 314.71 330.23 305.7 312.55 296.11C305.34"+
        " 292.19 298.59 287.34 291.03 284.04C289 283.15 286.32 281.08 284.14 281.59C300.56 304.22 322.1 328.42 331.25 354.87C335.98 368.56 338.45 383.05 332.01 396.69C329.21 402.62 322.81 407.3 317.95 411.55C312.94 415.91 306.47 420.32 300.15 422.28C262.39 434.05 240.96 384.61 232.82 356.29C230.91 349.65 228.53 343.15"
        +" 227.07 336.35C225.52 329.11 223.99 321.93 222.1 314.81C221.33 311.91 221.19 308.27 219.45 305.76C217.76 307.76 218.32 310.46 217.9 312.86C216.9 318.45 216.56 324.01 215.94 329.66C213.85 348.88 212.27 368.82 206.97 387.31C203.14 400.64 196.38 414.89 184.55 423.14C181.77 425.07 177.82 "
        +"427.51 174.53 428.28C172.97 428.65 168.36 429.06 167.62 430.23C163.22 430.23 158.82 430.23 154.43 430.23C153.64 429.04 151.73 429.45 150.43 428.96C146.33 427.41 142.16 426.39 138.28 424.27C121.89 415.3 113.43 404.39 113.65 385.16C113.9 362.17 128.86 336.02 140.05 316.47C143.53 310.39 146.63 303.98 149.07 297.41C149.85 295.33 151.38 292.81 150.43 290.58C147.17 289.09 143 292.37 140.48 294.22C133.31 299.49 125.73 304.28 118.33 309.21C92.26 326.59 49.75 350.63 23.72 319.61C20.56 315.84 18.05 311.42 16.18 306.88C14.27 302.21 13.38 297.3 12.71 292.29C8.01 257.22 48.84 240.83 75.33 232.31C80.3 230.71 85.46 229.73 90.48 228.28C96.84 226.44 109.79 223.72 116.28 223.17C118.51 222.99 124.6 222.87 125.37 220.62C116.4 218.39 106.68 217.27 97.49 216.15C91.42 215.4 84.87 214.02 79 212.4C76.51 211.72 73.84 211.63 71.33 211.08C54.29 207.4 32.62 201.24 18.79 190.14C12.13 184.8 6.75 178.64 3.14 170.94C2.26 169.07 1.03 161.32 0.07 160.62C0.07 156.31 0.07 152.01 0.07 147.7C1.38 146.54 1.65 141.59 1.92 139.73C2.53 135.53 4.7 131.15 7.01 127.61C18.67 109.71 42.76 110.1 61.16 115.2C81.92 120.95 101.83 130.54 120.56 141.07C124.11 143.06 135.88 152.26 139.6 149.96C142.77 147.99 137.88 141.24 136.56 139.16C129.99 128.86 120.58 120.39 114.21 109.93C98.68 84.47 79.82 49.65 106.37 24.12C110.95 19.72 117.46 16.97 123 14.18C126.14 12.59 129.62 12.3 133.02 11.57C158.87 6.03 180.16 34.61 189.96 54.54C192.77 60.25 194.24 66.53 196.78 72.32C199.47 78.47 201.2 85.56 202.96 92.04C205.36 100.89 206.98 110.5 210.84 118.83C211.91 121.16 212.35 124.97 214.58 126.43C215.71 123.36 214.91 118.81 215.08 115.49C215.43 108.62 216.18 101.59 217.05 94.78C219.87 72.76 224.85 49.67 235.08 30.04C239.96 20.66 246.45 11.06 255.63 5.32C257.53 4.14 268.38 0.23 268.5 0.07ZM212.44 163.13C187.42 165.29 166.33 189.97 167.23 214.76C168.17 240.51 195.47 268.34 222.18 264.72C255.97 260.15 283.12 222.91 264.18 190.52C261.23 185.48 258.05 180.09 253.3"+
        " 176.42C247.63 172.04 242.33 168.43 235.58 165.94C228.18 163.22 220.38 162.45 212.44 163.13Z");
    
    path.setAttribute("fill", color);
    path2.setAttribute("d", "M212.44 163.13C220.38 162.45 228.18 163.22 235.58 165.94C242.33 168.43 247.63 172.04 253.3 176.42C258.05 180.09 261.23 185.48 264.18 190.52C283.12 222.91 255.97 260.15 222.18 264.72C195.47 268.34 168.17 240.51 167.23 214.76C166.33 189.97 187.42 165.29 212.44 163.13Z");
    path2.setAttribute("fill", "#eae20d");
    path2.setAttribute("fill-rule", "evenodd");
    path2.setAttribute("stroke", "#eae20d");
    path2.setAttribute("stroke-width", "0.25");
    path2.setAttribute("stroke-linejoin", "round");
    flower.appendChild(path);
    flower.appendChild(path2);
    flower.setAttribute("viewBox", "0 0 440 440");
    flower.classList.add("growing-flower");

    return flower;
};
function drawFlower(mx, my) {
    const flower = createFlower();
    document.getElementById("flower-container").appendChild(flower);
    drawnFlowers++;
    flower.style.setProperty("--fx", mx - 10 + "px");
    flower.style.setProperty("--fy", my - 10 + "px");
    flower.addEventListener("animationend", () => {
        flower.remove();
    });
    if(drawnFlowers>=3){
        finalText.hidden = false
    }
}
initialScreen.addEventListener("click", (event)=>{    
    const heart = createHeart();
    showHeart(heart, event.clientX, event.clientY);
});

firstButton.addEventListener("click", () => {
    switchScene("envelope-screen");
});
envelope.addEventListener("click", (e) => {
    e.stopPropagation();
    envelope.classList.add("open");
    drawHearts();
});   
envelopeScreen.addEventListener("click", () => {
    if (!envelope.classList.contains("open")) {
        return;
    }
    if (activeHearts === 0) {
        switchScene("flower-screen");
}
});

flowerScreen.addEventListener("click", (event) => {

    clickText.hidden = true;
    drawFlower(event.clientX, event.clientY);
});
