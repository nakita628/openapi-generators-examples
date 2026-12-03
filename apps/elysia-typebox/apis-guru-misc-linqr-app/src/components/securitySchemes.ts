export const ByvalueSecurityScheme = {
  description:
    'Connection to LinQR can be made through the <a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" >Byvalue proxy</a>. The use of LinQR API is billed based on actual consumption and price per 1,000 requests. Using Byvalue gives you access to all API functionalities without the need to purchase any subscription. After registering in the Byvalue, an access key is generated that is used to connect to the API. More information about this connection method or pricing can be found directly in the <a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" >LinQR listing in Byvalue</a>.\n\n<a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" ><img width="215" alt="Checkout with Byvalue" src="https://byvalue-static-resources.s3.eu-central-1.amazonaws.com/byvalue-badges/bvlu_btn_dark.png"></a>',
  in: 'header',
  name: 'Byvalue-Token',
  type: 'apiKey',
} as const

export const RapidAPISecurityScheme = {
  description:
    'The connection to LinQR can be made through a <a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" >RapidAPI proxy</a>. RapidAPI is a service that manages the use of API and keys while being an API load balancer. Access is granted on a subscription basis. LinQR subscriptions have different plans: `BASIC`, `PRO`, `ULTRA` and `MEGA`. They differ in the number of available functionalities and can be adjusted to the expected level of service usage. After registering at the RapidAPI, you can generate a key that will be used to authorize the client in the LinQR. More details on usage limits or pricing can be found directly on the <a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" >LinQR listing at the RapidAPI Hub</a>.\n\nIf you do not find a plan tailored to your needs in RapidAPI, contact us directly: we can prepare a custom subscription plan according to your needs.\n\n<a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" ><img width="215" alt="Connect on RapidAPI" src="https://files.readme.io/7002e7f-c563a12-rapidapi-badge-dark.png"></a>',
  in: 'header',
  name: 'X-RapidAPI-Key',
  type: 'apiKey',
} as const
