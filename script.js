document.addEventListener('DOMContentLoaded', function() {
   

    // --- 植物日记页面交互 ---
    const diaryFormMain = document.getElementById('diary-form');
    const diaryList = document.getElementById('diary-list');
    const imageInput = document.getElementById('diary-images');
    const imagePreview = document.getElementById('image-preview');

    // 日记发布功能（编辑页）
    const diaryFormEdit = document.getElementById('diary-edit-form');
    if (diaryFormEdit) {
        diaryFormEdit.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('日记发布成功！');
            window.location.href = 'diary.html';
        });
    }

    // 初始化日记时间为当前日期
    const diaryTime = document.getElementById('diary-time');
    if (diaryTime) {
        const today = new Date().toISOString().split('T')[0];
        diaryTime.value = today;
    }

    // 仅在日记页面执行
    if (diaryFormMain && diaryList) {
        diaryFormMain.addEventListener('submit', function(event) {
            event.preventDefault(); // 阻止表单默认提交

            // 1. 获取用户输入
            const title = document.getElementById('diary-title').value;
            const content = document.getElementById('diary-content').value;
            const currentDate = new Date().toLocaleDateString();

            // 2. 创建新的日记卡片元素
            const newDiaryCard = document.createElement('div');
            newDiaryCard.className = 'card';

            const cardTitle = document.createElement('h3');
            cardTitle.textContent = title;

            const cardContent = document.createElement('p');
            cardContent.textContent = `${currentDate}：${content}`;

            // 3. 组合元素并添加到页面
            newDiaryCard.appendChild(cardTitle);
            newDiaryCard.appendChild(cardContent);
            diaryList.appendChild(newDiaryCard);

            // 4. 重置表单
            diaryFormMain.reset();
        });
    }
});
   // 植物养护标签切换
const careTabs = document.querySelectorAll('.care-tab');
const careContents = document.querySelectorAll('.care-content');

careTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // 移除所有标签的active类
    careTabs.forEach(t => t.classList.remove('active'));
    // 给当前标签添加active类
    tab.classList.add('active');
    
    // 隐藏所有内容
    careContents.forEach(content => {
      content.style.display = 'none';
    });
    
    // 显示对应内容
    const target = tab.getAttribute('data-target');
    document.getElementById(target).style.display = 'block';
  });
});

    // --- 市集页面交互 ---
    const marketButtons = document.querySelectorAll('.market-section .btn');
    marketButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            alert('正在跳转到商品详情页...（此为模拟功能）');
        });
    });



// 按时间倒序排序
diaries.sort((a, b) => new Date(b.time) - new Date(a.time));

// 渲染到页面
const diaryList = document.getElementById('diary-list');
diaries.forEach(diary => {
  const diaryItem = document.createElement('div');
  diaryItem.className = 'diary-item';
  diaryItem.innerHTML = `
    < img src="${diary.img}" alt="${diary.title}">
    <div class="info">
      <h4>${diary.title}</h4>
      <p>${diary.time}</p >
    </div>
  `;
  diaryList.appendChild(diaryItem);
});