export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Only POST allowed");
  }

  const orderData = req.body;

  const username = "fw_api_h3osn5lvsdeniz2zpoat@fourthwall.com";
  const password = "Ye0C8pRvdxt5k5N55eKEIxvnlaCBDmT0iGo4jcgW";
  const base64Credentials = Buffer.from(`${username}:${password}`).toString('base64');

  try {
    const fwRes = await fetch(`https://api.fourthwall.com/open-api/v1/order/${orderData.id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${base64Credentials}`,
        'Content-Type': 'application/json'
      }
    });

    const fwData = await fwRes.json();
    console.log("رد Fourthwall:", fwData);

    res.status(200).json({ message: "تم إرسال الطلب", fourthwall: fwData });
  } catch (err) {
    console.error("خطأ:", err);
    res.status(500).send("خطأ في الاتصال بـ Fourthwall");
  }
}
