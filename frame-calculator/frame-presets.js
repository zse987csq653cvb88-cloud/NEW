// 裁框算法（全部用公分）：裁框尺寸 ＝ 板子公分 ＋ add，長、寬各算一次。
// 算料工作台（index.html）與裁框計算機（124-silver.html）共用這一份，要調整數字只需改這裡。
// aliases：在算料工作台的「框款」欄寫到這些字，就會自動套用該款算法。
window.FRAME_PRESETS = {
  silver: {name: '124銀', add: 3.136, aliases: ['124銀', '124']},
  gold:   {name: '小麻金', add: 5.051, aliases: ['小麻金']},
  coffee: {name: '241咖', add: 3.536, aliases: ['241咖', '241']},
  c202:   {name: '202咖', add: 3.8, aliases: ['202咖', '202']}
};
