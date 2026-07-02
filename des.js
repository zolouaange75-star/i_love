const heartContainer = document.getElementById("heart");

let points = [];
let delay = 0;

for(let t = 0; t < Math.PI * 2; t += 0.12){

    let x = 16 * Math.pow(Math.sin(t),3);
    let y = 13 * Math.cos(t)
          - 5 * Math.cos(2*t)
          - 2 * Math.cos(3*t)
          - Math.cos(4*t);

    points.push({
        x: x * 12 + 230,
        y: -y * 12 + 180
    });
}

points.forEach((point,index)=>{

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = point.x + "px";
    heart.style.top = point.y + "px";

    heart.style.animationDelay = `${index * 0.05}s`;

    heartContainer.appendChild(heart);
});