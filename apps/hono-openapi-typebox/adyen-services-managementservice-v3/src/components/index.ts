import { Type, type Static } from 'typebox'

export const TransactionDescriptionInfoSchema = Type.Object(
  {
    doingBusinessAsName: Type.Optional(
      Type.String({
        maxLength: 22,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('append'), Type.Literal('dynamic'), Type.Literal('fixed')], {
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
        default: 'dynamic',
      }),
    ),
  },
  { ref: 'TransactionDescriptionInfo', additionalProperties: false },
)

export type TransactionDescriptionInfo = Static<typeof TransactionDescriptionInfoSchema>

export const AccelInfoSchema = Type.Object(
  {
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'AccelInfo', additionalProperties: false },
)

export type AccelInfo = Static<typeof AccelInfoSchema>

export const TransactionDescriptionResponseInfoSchema = Type.Object(
  {
    doingBusinessAsName: Type.Optional(
      Type.String({
        maxLength: 22,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('append'), Type.Literal('dynamic'), Type.Literal('fixed')], {
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
        default: 'dynamic',
      }),
    ),
  },
  { ref: 'TransactionDescriptionResponseInfo', additionalProperties: false },
)

export type TransactionDescriptionResponseInfo = Static<
  typeof TransactionDescriptionResponseInfoSchema
>

export const AccelResponseInfoSchema = Type.Object(
  {
    networkProcessingMode: Type.Optional(
      Type.Union([Type.Literal('auth'), Type.Literal('sale')], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'AccelResponseInfo', additionalProperties: false },
)

export type AccelResponseInfo = Static<typeof AccelResponseInfoSchema>

export const AccelUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'AccelUpdateInfo', additionalProperties: false },
)

export type AccelUpdateInfo = Static<typeof AccelUpdateInfoSchema>

export const AdditionalCommissionSchema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the balance account to which the additional commission is booked.',
      }),
    ),
    fixedAmount: Type.Optional(
      Type.Integer({ description: 'A fixed commission fee, in minor units.' }),
    ),
    variablePercentage: Type.Optional(
      Type.Integer({ description: 'A variable commission fee, in basis points.' }),
    ),
  },
  { ref: 'AdditionalCommission', additionalProperties: false },
)

export type AdditionalCommission = Static<typeof AdditionalCommissionSchema>

export const AdditionalSettingsSchema = Type.Object(
  {
    includeEventCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  },
  { ref: 'AdditionalSettings', additionalProperties: false },
)

export type AdditionalSettings = Static<typeof AdditionalSettingsSchema>

export const AdditionalSettingsResponseSchema = Type.Object(
  {
    excludeEventCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Object containing list of event codes for which the notification will not be sent. ',
      }),
    ),
    includeEventCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  },
  { ref: 'AdditionalSettingsResponse', additionalProperties: false },
)

export type AdditionalSettingsResponse = Static<typeof AdditionalSettingsResponseSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The name of the city.' })),
    companyName: Type.Optional(Type.String({ description: 'The name of the company.' })),
    country: Type.Optional(
      Type.String({
        description:
          'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'The postal code.' })),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
    streetAddress: Type.Optional(
      Type.String({ description: 'The name of the street, and the house or building number.' }),
    ),
    streetAddress2: Type.Optional(
      Type.String({ description: 'Additional address details, if any.' }),
    ),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const AffirmInfoSchema = Type.Object(
  {
    pricePlan: Type.Optional(
      Type.String({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
    supportEmail: Type.String({ description: 'Merchant support email used to manage disputes.' }),
  },
  { ref: 'AffirmInfo', additionalProperties: false },
)

export type AffirmInfo = Static<typeof AffirmInfoSchema>

export const AffirmResponseInfoSchema = Type.Object(
  { publicApiKey: Type.Optional(Type.String({ description: 'Affirm public API key' })) },
  { ref: 'AffirmResponseInfo', additionalProperties: false },
)

export type AffirmResponseInfo = Static<typeof AffirmResponseInfoSchema>

export const AffirmUpdateInfoSchema = Type.Object(
  {
    pricePlan: Type.Optional(
      Type.String({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
  },
  { ref: 'AffirmUpdateInfo', additionalProperties: false },
)

export type AffirmUpdateInfo = Static<typeof AffirmUpdateInfoSchema>

export const AfterpayTouchInfoSchema = Type.Object(
  {
    supportEmail: Type.Optional(Type.String({ description: 'Support Email' })),
    supportUrl: Type.String({ description: 'Support Url' }),
  },
  { ref: 'AfterpayTouchInfo', additionalProperties: false },
)

export type AfterpayTouchInfo = Static<typeof AfterpayTouchInfoSchema>

export const AfterpayTouchResponseInfoSchema = Type.Object(
  {
    supportEmail: Type.Optional(Type.String({ description: 'Support Email' })),
    supportUrl: Type.Optional(Type.String({ description: 'Support Url' })),
  },
  { ref: 'AfterpayTouchResponseInfo', additionalProperties: false },
)

export type AfterpayTouchResponseInfo = Static<typeof AfterpayTouchResponseInfoSchema>

export const AlipayPlusInfoSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.String({ description: 'The name of the company branch. Required for TrueMoney.' }),
    ),
    merchantMobileAppName: Type.Optional(
      Type.String({ description: 'The name of your mobile app. Required for TrueMoney.' }),
    ),
    productServiceDescription: Type.Optional(
      Type.String({
        description: 'The description of the product or service. Required for TrueMoney.',
      }),
    ),
    settlementCurrencyCode: Type.Optional(
      Type.String({ description: 'The currency used for settlement. Defaults to USD.' }),
    ),
  },
  { ref: 'AlipayPlusInfo', additionalProperties: false },
)

export type AlipayPlusInfo = Static<typeof AlipayPlusInfoSchema>

export const AlipayPlusResponseInfoSchema = Type.Object(
  {
    settlementCurrencyCode: Type.Optional(
      Type.String({ description: 'The currency used for settlement.' }),
    ),
  },
  { ref: 'AlipayPlusResponseInfo', additionalProperties: false },
)

export type AlipayPlusResponseInfo = Static<typeof AlipayPlusResponseInfoSchema>

export const LinksElementSchema = Type.Object(
  { href: Type.Optional(Type.String()) },
  { ref: 'LinksElement' },
)

export type LinksElement = Static<typeof LinksElementSchema>

export const LinksSchema = Type.Object(
  { self: LinksElementSchema },
  { ref: 'Links', additionalProperties: false },
)

export type Links = Static<typeof LinksSchema>

export const AllowedOriginSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    domain: Type.String({
      description: 'Domain of the allowed origin.',
      examples: ['https://adyen.com'],
    }),
    id: Type.Optional(Type.String({ description: 'Unique identifier of the allowed origin.' })),
  },
  { ref: 'AllowedOrigin', additionalProperties: false },
)

export type AllowedOrigin = Static<typeof AllowedOriginSchema>

export const AllowedOriginsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(AllowedOriginSchema, { description: 'List of allowed origins.' }),
    ),
  },
  { ref: 'AllowedOriginsResponse', additionalProperties: false },
)

export type AllowedOriginsResponse = Static<typeof AllowedOriginsResponseSchema>

export const AmexInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
      }),
    ),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
        default: false,
      }),
    ),
    serviceLevel: Type.Union(
      [
        Type.Literal('noContract'),
        Type.Literal('gatewayContract'),
        Type.Literal('paymentDesignatorContract'),
      ],
      {
        description:
          'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      },
    ),
  },
  { ref: 'AmexInfo', additionalProperties: false },
)

export type AmexInfo = Static<typeof AmexInfoSchema>

export const AmexResponseInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(Type.String({ description: 'Merchant ID (MID) number.' })),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
      }),
    ),
    serviceLevel: Type.Optional(
      Type.String({
        description:
          ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      }),
    ),
  },
  { ref: 'AmexResponseInfo', additionalProperties: false },
)

export type AmexResponseInfo = Static<typeof AmexResponseInfoSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const AncvInfoSchema = Type.Object(
  {
    shopId: Type.String({
      pattern: '^[19][0-9]{7}$',
      minLength: 8,
      maxLength: 8,
      description:
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    }),
  },
  { ref: 'AncvInfo', additionalProperties: false },
)

export type AncvInfo = Static<typeof AncvInfoSchema>

export const AncvResponseInfoSchema = Type.Object(
  {
    shopId: Type.Optional(
      Type.String({
        description:
          'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
      }),
    ),
  },
  { ref: 'AncvResponseInfo', additionalProperties: false },
)

export type AncvResponseInfo = Static<typeof AncvResponseInfoSchema>

export const AndroidAppErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
      }),
    ),
    terminalModels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of payment terminal models to which the returned `errorCode` applies.',
      }),
    ),
  },
  { ref: 'AndroidAppError', additionalProperties: false },
)

export type AndroidAppError = Static<typeof AndroidAppErrorSchema>

export const AndroidAppSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description that was provided when uploading the app. The description is not shown on the terminal.',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
        deprecated: true,
      }),
    ),
    errors: Type.Optional(
      Type.Array(AndroidAppErrorSchema, { description: 'The list of errors of the Android app.' }),
    ),
    id: Type.String({ description: 'The unique identifier of the app.' }),
    label: Type.Optional(
      Type.String({ description: 'The app name that is shown on the terminal.' }),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'The package name that uniquely identifies the Android app.' }),
    ),
    status: Type.Union(
      [
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('invalid'),
        Type.Literal('processing'),
        Type.Literal('ready'),
      ],
      {
        description:
          'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
      },
    ),
    versionCode: Type.Optional(Type.Integer({ description: 'The version number of the app.' })),
    versionName: Type.Optional(
      Type.String({ description: 'The app version number that is shown on the terminal.' }),
    ),
  },
  { ref: 'AndroidApp', additionalProperties: false },
)

export type AndroidApp = Static<typeof AndroidAppSchema>

export const AndroidAppsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(AndroidAppSchema, { description: 'Apps uploaded for Android payment terminals.' }),
    ),
  },
  { ref: 'AndroidAppsResponse', additionalProperties: false },
)

export type AndroidAppsResponse = Static<typeof AndroidAppsResponseSchema>

export const AndroidCertificateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description that was provided when uploading the certificate.',
      }),
    ),
    extension: Type.Optional(
      Type.String({
        description:
          'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
      }),
    ),
    id: Type.String({ description: 'The unique identifier of the certificate.' }),
    name: Type.Optional(
      Type.String({ description: 'The file name of the certificate. For example, **mycert**.' }),
    ),
    notAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the certificate stops to be valid.',
      }),
    ),
    notBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the certificate starts to be valid.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'The status of the certificate.' })),
  },
  { ref: 'AndroidCertificate', additionalProperties: false },
)

export type AndroidCertificate = Static<typeof AndroidCertificateSchema>

export const AndroidCertificatesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(AndroidCertificateSchema, {
        description: 'Uploaded Android certificates for Android payment terminals.',
      }),
    ),
  },
  { ref: 'AndroidCertificatesResponse', additionalProperties: false },
)

export type AndroidCertificatesResponse = Static<typeof AndroidCertificatesResponseSchema>

export const ApiCredentialLinksSchema = Type.Object(
  {
    allowedOrigins: Type.Optional(LinksElementSchema),
    company: Type.Optional(LinksElementSchema),
    generateApiKey: Type.Optional(LinksElementSchema),
    generateClientKey: Type.Optional(LinksElementSchema),
    merchant: Type.Optional(LinksElementSchema),
    self: LinksElementSchema,
  },
  { ref: 'ApiCredentialLinks', additionalProperties: false },
)

export type ApiCredentialLinks = Static<typeof ApiCredentialLinksSchema>

export const ApiCredentialSchema = Type.Object(
  {
    _links: Type.Optional(ApiCredentialLinksSchema),
    active: Type.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Type.Array(Type.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: Type.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Type.Optional(
      Type.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the API credential.' }),
    roles: Type.Array(Type.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Type.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { ref: 'ApiCredential', additionalProperties: false },
)

export type ApiCredential = Static<typeof ApiCredentialSchema>

export const ApplePayInfoSchema = Type.Object(
  {
    domains: Type.Array(Type.String(), {
      description:
        'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    }),
  },
  { ref: 'ApplePayInfo', additionalProperties: false },
)

export type ApplePayInfo = Static<typeof ApplePayInfoSchema>

export const ApplePayResponseInfoSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
      }),
    ),
  },
  { ref: 'ApplePayResponseInfo', additionalProperties: false },
)

export type ApplePayResponseInfo = Static<typeof ApplePayResponseInfoSchema>

export const AssociatedPaymentMethodSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    }),
    id: Type.String({ description: 'The identifier of the payment method.' }),
    type: Type.String({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    }),
  },
  { ref: 'AssociatedPaymentMethod', additionalProperties: false },
)

export type AssociatedPaymentMethod = Static<typeof AssociatedPaymentMethodSchema>

export const BcmcInfoSchema = Type.Object(
  {
    enableBcmcMobile: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
  },
  { ref: 'BcmcInfo', additionalProperties: false },
)

export type BcmcInfo = Static<typeof BcmcInfoSchema>

export const BcmcResponseInfoSchema = Type.Object(
  {
    enableBcmcMobile: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'BcmcResponseInfo', additionalProperties: false },
)

export type BcmcResponseInfo = Static<typeof BcmcResponseInfoSchema>

export const BcmcUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'BcmcUpdateInfo', additionalProperties: false },
)

export type BcmcUpdateInfo = Static<typeof BcmcUpdateInfoSchema>

export const BoncardInfoSchema = Type.Object(
  {
    terminalId: Type.String({
      pattern: '^[A-Za-z0-9]{6,10}$',
      minLength: 6,
      maxLength: 10,
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    }),
  },
  { ref: 'BoncardInfo', additionalProperties: false },
)

export type BoncardInfo = Static<typeof BoncardInfoSchema>

export const BoncardResponseInfoSchema = Type.Object(
  {
    terminalId: Type.Optional(
      Type.String({
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  },
  { ref: 'BoncardResponseInfo', additionalProperties: false },
)

export type BoncardResponseInfo = Static<typeof BoncardResponseInfoSchema>

export const BoncardUpdateInfoSchema = Type.Object(
  {
    terminalId: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]{6,10}$',
        minLength: 6,
        maxLength: 10,
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  },
  { ref: 'BoncardUpdateInfo', additionalProperties: false },
)

export type BoncardUpdateInfo = Static<typeof BoncardUpdateInfoSchema>

export const BillingEntitySchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    email: Type.Optional(Type.String({ description: 'The email address of the billing entity.' })),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The unique name of the billing entity.' })),
    taxId: Type.Optional(Type.String({ description: 'The tax number of the billing entity.' })),
  },
  { ref: 'BillingEntity', additionalProperties: false },
)

export type BillingEntity = Static<typeof BillingEntitySchema>

export const BillingEntitiesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(BillingEntitySchema, {
        description: 'List of legal entities that can be used for the billing of orders.',
      }),
    ),
  },
  { ref: 'BillingEntitiesResponse', additionalProperties: false },
)

export type BillingEntitiesResponse = Static<typeof BillingEntitiesResponseSchema>

export const CardholderReceiptSchema = Type.Object(
  {
    headerForAuthorizedReceipt: Type.Optional(
      Type.String({
        description:
          'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
      }),
    ),
  },
  { ref: 'CardholderReceipt', additionalProperties: false },
)

export type CardholderReceipt = Static<typeof CardholderReceiptSchema>

export const CarnetInfoSchema = Type.Object(
  {
    addMccAcronym: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'CarnetInfo', additionalProperties: false },
)

export type CarnetInfo = Static<typeof CarnetInfoSchema>

export const CarnetResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'CarnetResponseInfo', additionalProperties: false },
)

export type CarnetResponseInfo = Static<typeof CarnetResponseInfoSchema>

export const CartesBancairesInfoSchema = Type.Object(
  {
    siret: Type.String({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'CartesBancairesInfo', additionalProperties: false },
)

export type CartesBancairesInfo = Static<typeof CartesBancairesInfoSchema>

export const CartesBancairesResponseInfoSchema = Type.Object(
  {
    siret: Type.Optional(
      Type.String({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'CartesBancairesResponseInfo', additionalProperties: false },
)

export type CartesBancairesResponseInfo = Static<typeof CartesBancairesResponseInfoSchema>

export const CartesBancairesUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'CartesBancairesUpdateInfo', additionalProperties: false },
)

export type CartesBancairesUpdateInfo = Static<typeof CartesBancairesUpdateInfoSchema>

export const CashAppUpdateInfoSchema = Type.Object(
  {
    logoUrl: Type.Optional(
      Type.String({
        description: 'The URL of the logo image shown in Cash App checkout next to payments.',
      }),
    ),
    merchantName: Type.Optional(
      Type.String({ description: 'The merchant display name shown in Cash App checkout.' }),
    ),
  },
  { ref: 'CashAppUpdateInfo', additionalProperties: false },
)

export type CashAppUpdateInfo = Static<typeof CashAppUpdateInfoSchema>

export const ClearpayInfoSchema = Type.Object(
  { supportUrl: Type.String({ description: 'Support Url' }) },
  { ref: 'ClearpayInfo', additionalProperties: false },
)

export type ClearpayInfo = Static<typeof ClearpayInfoSchema>

export const ClearpayResponseInfoSchema = Type.Object(
  { supportUrl: Type.Optional(Type.String({ description: 'Support Url' })) },
  { ref: 'ClearpayResponseInfo', additionalProperties: false },
)

export type ClearpayResponseInfo = Static<typeof ClearpayResponseInfoSchema>

export const CommissionSchema = Type.Object(
  {
    fixedAmount: Type.Optional(
      Type.Integer({ description: 'A fixed commission fee, in minor units.' }),
    ),
    variablePercentage: Type.Optional(
      Type.Integer({ description: 'A variable commission fee, in basis points.' }),
    ),
  },
  { ref: 'Commission', additionalProperties: false },
)

export type Commission = Static<typeof CommissionSchema>

export const CompanyLinksSchema = Type.Object(
  {
    apiCredentials: Type.Optional(LinksElementSchema),
    self: LinksElementSchema,
    users: Type.Optional(LinksElementSchema),
    webhooks: Type.Optional(LinksElementSchema),
  },
  { ref: 'CompanyLinks', additionalProperties: false },
)

export type CompanyLinks = Static<typeof CompanyLinksSchema>

export const DataCenterSchema = Type.Object(
  {
    livePrefix: Type.Optional(
      Type.String({
        description:
          'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
      }),
    ),
  },
  { ref: 'DataCenter', additionalProperties: false },
)

export type DataCenter = Static<typeof DataCenterSchema>

export const CompanySchema = Type.Object(
  {
    _links: Type.Optional(CompanyLinksSchema),
    dataCenters: Type.Optional(
      Type.Array(DataCenterSchema, {
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Your description for the company account, maximum 300 characters',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the company account.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The legal or trading name of the company.' })),
    reference: Type.Optional(Type.String({ description: 'Your reference to the account' })),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  },
  { ref: 'Company', additionalProperties: false },
)

export type Company = Static<typeof CompanySchema>

export const CompanyApiCredentialSchema = Type.Object(
  {
    _links: Type.Optional(ApiCredentialLinksSchema),
    active: Type.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Type.Array(Type.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
      }),
    ),
    clientKey: Type.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Type.Optional(
      Type.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the API credential.' }),
    roles: Type.Array(Type.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Type.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { ref: 'CompanyApiCredential', additionalProperties: false },
)

export type CompanyApiCredential = Static<typeof CompanyApiCredentialSchema>

export const NameSchema = Type.Object(
  {
    firstName: Type.String({ maxLength: 80, description: 'The first name.' }),
    lastName: Type.String({ maxLength: 80, description: 'The last name.' }),
  },
  { ref: 'Name', additionalProperties: false },
)

export type Name = Static<typeof NameSchema>

export const CompanyUserSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: Type.Optional(
      Type.Array(Type.String(), { description: 'Set of apps available to this user' }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    name: Type.Optional(NameSchema),
    roles: Type.Array(Type.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Type.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { ref: 'CompanyUser', additionalProperties: false },
)

export type CompanyUser = Static<typeof CompanyUserSchema>

export const CurrencySchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: Type.String({
      description:
        'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
    }),
    maxAmount: Type.Optional(
      Type.Integer({
        description:
          'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    percentage: Type.Optional(
      Type.Number({
        description:
          'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
      }),
    ),
  },
  { ref: 'Currency', additionalProperties: false },
)

export type Currency = Static<typeof CurrencySchema>

export const ConfigurationSchema = Type.Object(
  {
    brand: Type.String({
      description:
        'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
    }),
    commercial: Type.Optional(
      Type.Boolean({
        description: 'Set to **true** to apply surcharges only to commercial/business cards.',
      }),
    ),
    country: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
      }),
    ),
    currencies: Type.Array(CurrencySchema, {
      description: 'Currency and percentage or amount of the surcharge.',
    }),
    sources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Funding source. Possible values:\n* **Credit**\n* **Debit**',
      }),
    ),
  },
  { ref: 'Configuration', additionalProperties: false },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const UrlSchema = Type.Object(
  {
    encrypted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the message sent to this URL should be encrypted.',
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for authentication of the notifications.' }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL in the format: http(s)://domain.com.' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The username for authentication of the notifications.' }),
    ),
  },
  { ref: 'Url', additionalProperties: false },
)

export type Url = Static<typeof UrlSchema>

export const EventUrlSchema = Type.Object(
  {
    eventLocalUrls: Type.Optional(
      Type.Array(UrlSchema, {
        description:
          'One or more local URLs to send event notifications to when using Terminal API.',
      }),
    ),
    eventPublicUrls: Type.Optional(
      Type.Array(UrlSchema, {
        description:
          'One or more public URLs to send event notifications to when using Terminal API.',
      }),
    ),
  },
  { ref: 'EventUrl', additionalProperties: false },
)

export type EventUrl = Static<typeof EventUrlSchema>

export const ConnectivitySchema = Type.Object(
  {
    simcardStatus: Type.Optional(
      Type.Union([Type.Literal('ACTIVATED'), Type.Literal('INVENTORY')], {
        description:
          "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
      }),
    ),
    terminalIPAddressURL: Type.Optional(EventUrlSchema),
  },
  { ref: 'Connectivity', additionalProperties: false },
)

export type Connectivity = Static<typeof ConnectivitySchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: "The individual's email address." })),
    firstName: Type.Optional(Type.String({ description: "The individual's first name." })),
    infix: Type.Optional(
      Type.String({ description: "The infix in the individual's name, if any." }),
    ),
    lastName: Type.Optional(Type.String({ description: "The individual's last name." })),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
      }),
    ),
  },
  { ref: 'Contact', additionalProperties: false },
)

export type Contact = Static<typeof ContactSchema>

export const CreateAllowedOriginRequestSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    domain: Type.String({
      description: 'Domain of the allowed origin.',
      examples: ['https://adyen.com'],
    }),
    id: Type.Optional(Type.String({ description: 'Unique identifier of the allowed origin.' })),
  },
  { ref: 'CreateAllowedOriginRequest', additionalProperties: false },
)

export type CreateAllowedOriginRequest = Static<typeof CreateAllowedOriginRequestSchema>

export const CreateApiCredentialResponseSchema = Type.Object(
  {
    _links: Type.Optional(ApiCredentialLinksSchema),
    active: Type.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Type.Array(Type.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: Type.String({ description: 'The API key for the API credential that was created.' }),
    clientKey: Type.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Type.Optional(
      Type.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the API credential.' }),
    password: Type.String({ description: 'The password for the API credential that was created.' }),
    roles: Type.Array(Type.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Type.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { ref: 'CreateApiCredentialResponse', additionalProperties: false },
)

export type CreateApiCredentialResponse = Static<typeof CreateApiCredentialResponseSchema>

export const CreateCompanyApiCredentialRequestSchema = Type.Object(
  {
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the API credential.' })),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  },
  { ref: 'CreateCompanyApiCredentialRequest', additionalProperties: false },
)

export type CreateCompanyApiCredentialRequest = Static<
  typeof CreateCompanyApiCredentialRequestSchema
>

export const CreateCompanyApiCredentialResponseSchema = Type.Object(
  {
    _links: Type.Optional(ApiCredentialLinksSchema),
    active: Type.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Type.Array(Type.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: Type.String({ description: 'The API key for the API credential that was created.' }),
    associatedMerchantAccounts: Type.Array(Type.String(), {
      description: 'List of merchant accounts that the API credential has access to.',
    }),
    clientKey: Type.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Type.Optional(
      Type.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the API credential.' }),
    password: Type.String({ description: 'The password for the API credential that was created.' }),
    roles: Type.Array(Type.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Type.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { ref: 'CreateCompanyApiCredentialResponse', additionalProperties: false },
)

export type CreateCompanyApiCredentialResponse = Static<
  typeof CreateCompanyApiCredentialResponseSchema
>

export const CreateCompanyUserRequestSchema = Type.Object(
  {
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    loginMethod: Type.Optional(
      Type.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema,
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Type.Optional(
      Type.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  },
  { ref: 'CreateCompanyUserRequest', additionalProperties: false },
)

export type CreateCompanyUserRequest = Static<typeof CreateCompanyUserRequestSchema>

export const CreateCompanyUserResponseSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: Type.Optional(
      Type.Array(Type.String(), { description: 'Set of apps available to this user' }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    name: Type.Optional(NameSchema),
    roles: Type.Array(Type.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Type.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { ref: 'CreateCompanyUserResponse', additionalProperties: false },
)

export type CreateCompanyUserResponse = Static<typeof CreateCompanyUserResponseSchema>

export const CreateCompanyWebhookRequestSchema = Type.Object(
  {
    acceptsExpiredCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Type.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: Type.Optional(AdditionalSettingsSchema),
    communicationFormat: Type.Union(
      [Type.Literal('http'), Type.Literal('json'), Type.Literal('soap')],
      {
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        examples: ['soap'],
      },
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Type.Optional(
      Type.Union([Type.Literal('HTTP'), Type.Literal('TLSv1.2'), Type.Literal('TLSv1.3')], {
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        examples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Type.Union(
      [
        Type.Literal('allAccounts'),
        Type.Literal('excludeAccounts'),
        Type.Literal('includeAccounts'),
      ],
      {
        description:
          'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
      },
    ),
    filterMerchantAccounts: Type.Array(Type.String(), {
      description:
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
    }),
    networkType: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('public')], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Type.String({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Type.String({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      examples: ['http://www.adyen.com'],
    }),
    username: Type.Optional(
      Type.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { ref: 'CreateCompanyWebhookRequest', additionalProperties: false },
)

export type CreateCompanyWebhookRequest = Static<typeof CreateCompanyWebhookRequestSchema>

export const CreateMerchantApiCredentialRequestSchema = Type.Object(
  {
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the API credential.' })),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  },
  { ref: 'CreateMerchantApiCredentialRequest', additionalProperties: false },
)

export type CreateMerchantApiCredentialRequest = Static<
  typeof CreateMerchantApiCredentialRequestSchema
>

export const CreateMerchantRequestSchema = Type.Object(
  {
    businessLineId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    companyId: Type.String({ description: 'The unique identifier of the company account.' }),
    description: Type.Optional(
      Type.String({
        maxLength: 300,
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    legalEntityId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    pricingPlan: Type.Optional(
      Type.String({
        description:
          'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
      }),
    ),
    salesChannels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of sales channels that the merchant will process payments with',
      }),
    ),
  },
  { ref: 'CreateMerchantRequest', additionalProperties: false },
)

export type CreateMerchantRequest = Static<typeof CreateMerchantRequestSchema>

export const CreateMerchantResponseSchema = Type.Object(
  {
    businessLineId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
      }),
    ),
    companyId: Type.Optional(
      Type.String({ description: 'The unique identifier of the company account.' }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 300,
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
      }),
    ),
    legalEntityId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
      }),
    ),
    pricingPlan: Type.Optional(
      Type.String({
        description:
          'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
      }),
    ),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the merchant account.' }),
    ),
  },
  { ref: 'CreateMerchantResponse', additionalProperties: false },
)

export type CreateMerchantResponse = Static<typeof CreateMerchantResponseSchema>

export const CreateMerchantUserRequestSchema = Type.Object(
  {
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    loginMethod: Type.Optional(
      Type.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema,
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Type.Optional(
      Type.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  },
  { ref: 'CreateMerchantUserRequest', additionalProperties: false },
)

export type CreateMerchantUserRequest = Static<typeof CreateMerchantUserRequestSchema>

export const CreateMerchantWebhookRequestSchema = Type.Object(
  {
    acceptsExpiredCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Type.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: Type.Optional(AdditionalSettingsSchema),
    communicationFormat: Type.Union(
      [Type.Literal('http'), Type.Literal('json'), Type.Literal('soap')],
      {
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        examples: ['soap'],
      },
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Type.Optional(
      Type.Union([Type.Literal('HTTP'), Type.Literal('TLSv1.2'), Type.Literal('TLSv1.3')], {
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        examples: ['TLSv1.2'],
      }),
    ),
    networkType: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('public')], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Type.String({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Type.String({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      examples: ['http://www.adyen.com'],
    }),
    username: Type.Optional(
      Type.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { ref: 'CreateMerchantWebhookRequest', additionalProperties: false },
)

export type CreateMerchantWebhookRequest = Static<typeof CreateMerchantWebhookRequestSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: Type.Optional(
      Type.Array(Type.String(), { description: 'Set of apps available to this user' }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    name: Type.Optional(NameSchema),
    roles: Type.Array(Type.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Type.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { ref: 'CreateUserResponse', additionalProperties: false },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const CupResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'CupResponseInfo', additionalProperties: false },
)

export type CupResponseInfo = Static<typeof CupResponseInfoSchema>

export const CustomNotificationSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    eventCode: Type.Optional(
      Type.String({
        description:
          'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
      }),
    ),
    eventDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({ description: 'Your reference for the custom test notification.' }),
    ),
    paymentMethod: Type.Optional(
      Type.String({
        description:
          'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'A description of what caused the notification.' }),
    ),
    success: Type.Optional(
      Type.Boolean({
        description:
          'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
      }),
    ),
  },
  { ref: 'CustomNotification', additionalProperties: false },
)

export type CustomNotification = Static<typeof CustomNotificationSchema>

export const DccSchema = Type.Object(
  {
    enableDcc: Type.Optional(
      Type.Boolean({
        description:
          'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
      }),
    ),
  },
  { ref: 'Dcc', additionalProperties: false },
)

export type Dcc = Static<typeof DccSchema>

export const DinersInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(
      Type.String({
        maxLength: 14,
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
      }),
    ),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
        default: false,
      }),
    ),
    serviceLevel: Type.Optional(
      Type.Union([Type.Literal('noContract'), Type.Literal('gatewayContract')], {
        description:
          'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'DinersInfo', additionalProperties: false },
)

export type DinersInfo = Static<typeof DinersInfoSchema>

export const DinersResponseInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(Type.String({ description: 'MID (Merchant ID) number.' })),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
      }),
    ),
    serviceLevel: Type.Optional(
      Type.String({
        description:
          'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'DinersResponseInfo', additionalProperties: false },
)

export type DinersResponseInfo = Static<typeof DinersResponseInfoSchema>

export const DiscoverResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'DiscoverResponseInfo', additionalProperties: false },
)

export type DiscoverResponseInfo = Static<typeof DiscoverResponseInfoSchema>

export const EFTDirectDebitCAResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'EFTDirectDebitCAResponseInfo', additionalProperties: false },
)

export type EFTDirectDebitCAResponseInfo = Static<typeof EFTDirectDebitCAResponseInfoSchema>

export const EbtInfoSchema = Type.Object(
  {
    fnaNumber: Type.String({
      pattern: '^[0-9]{7}$',
      maxLength: 7,
      description: 'Food and Nutrition Administration (FNA) number for EBT.',
    }),
  },
  { ref: 'EbtInfo', additionalProperties: false },
)

export type EbtInfo = Static<typeof EbtInfoSchema>

export const EbtResponseInfoSchema = Type.Object(
  {
    fnaNumber: Type.Optional(
      Type.String({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
    ),
  },
  { ref: 'EbtResponseInfo', additionalProperties: false },
)

export type EbtResponseInfo = Static<typeof EbtResponseInfoSchema>

export const EbtUpdateInfoSchema = Type.Object(
  {
    fnaNumber: Type.String({
      pattern: '^[0-9]{7}$',
      maxLength: 7,
      description: 'Food and Nutrition Administration (FNA) number for EBT.',
    }),
  },
  { ref: 'EbtUpdateInfo', additionalProperties: false },
)

export type EbtUpdateInfo = Static<typeof EbtUpdateInfoSchema>

export const EftPosAustraliaResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'EftPosAustraliaResponseInfo', additionalProperties: false },
)

export type EftPosAustraliaResponseInfo = Static<typeof EftPosAustraliaResponseInfoSchema>

export const ExternalTerminalActionSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.String({
        description:
          'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
      }),
    ),
    config: Type.Optional(
      Type.String({ description: 'Technical information about the terminal action.' }),
    ),
    confirmedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the action was carried out.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of the terminal action.' })),
    result: Type.Optional(Type.String({ description: 'The result message for the action.' })),
    scheduledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the action was scheduled to happen.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
      }),
    ),
    terminalId: Type.Optional(
      Type.String({ description: 'The unique ID of the terminal that the action applies to.' }),
    ),
  },
  { ref: 'ExternalTerminalAction', additionalProperties: false },
)

export type ExternalTerminalAction = Static<typeof ExternalTerminalActionSchema>

export const FileSchema = Type.Object(
  {
    data: Type.String({
      description: 'The certificate content converted to a Base64-encoded string.',
    }),
    name: Type.String({
      description: 'The name of the certificate. Must be unique across Wi-Fi profiles.',
    }),
  },
  { ref: 'File', additionalProperties: false },
)

export type File = Static<typeof FileSchema>

export const ForceRebootDetailsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ForceReboot', {
        description:
          'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
        default: 'ForceReboot',
      }),
    ),
  },
  { ref: 'ForceRebootDetails', additionalProperties: false },
)

export type ForceRebootDetails = Static<typeof ForceRebootDetailsSchema>

export const GenerateApiKeyResponseSchema = Type.Object(
  { apiKey: Type.String({ description: 'The generated API key.' }) },
  { ref: 'GenerateApiKeyResponse', additionalProperties: false },
)

export type GenerateApiKeyResponse = Static<typeof GenerateApiKeyResponseSchema>

export const GenerateClientKeyResponseSchema = Type.Object(
  { clientKey: Type.String({ description: 'Generated client key' }) },
  { ref: 'GenerateClientKeyResponse', additionalProperties: false },
)

export type GenerateClientKeyResponse = Static<typeof GenerateClientKeyResponseSchema>

export const GenerateHmacKeyResponseSchema = Type.Object(
  { hmacKey: Type.String({ description: 'The HMAC key generated for this webhook.' }) },
  { ref: 'GenerateHmacKeyResponse', additionalProperties: false },
)

export type GenerateHmacKeyResponse = Static<typeof GenerateHmacKeyResponseSchema>

export const GenericPmWithTdiInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'GenericPmWithTdiInfo', additionalProperties: false },
)

export type GenericPmWithTdiInfo = Static<typeof GenericPmWithTdiInfoSchema>

export const GenericPmWithTdiUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'GenericPmWithTdiUpdateInfo', additionalProperties: false },
)

export type GenericPmWithTdiUpdateInfo = Static<typeof GenericPmWithTdiUpdateInfoSchema>

export const GirocardResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'GirocardResponseInfo', additionalProperties: false },
)

export type GirocardResponseInfo = Static<typeof GirocardResponseInfoSchema>

export const GivexInfoSchema = Type.Object(
  {
    currencyCode: Type.String({
      description: 'The three-character ISO currency code, such as **EUR**.',
    }),
    password: Type.String({ description: 'The password provided by the acquirer.' }),
    paymentFlow: Type.Union([Type.Literal('Ecommerce'), Type.Literal('POS')], {
      description: 'The sales channel used for the payment.',
    }),
    username: Type.String({ description: 'The username provided by the acquirer.' }),
  },
  { ref: 'GivexInfo', additionalProperties: false },
)

export type GivexInfo = Static<typeof GivexInfoSchema>

export const GivexResponseInfoSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-character ISO currency code' }),
    ),
    password: Type.Optional(Type.String({ description: 'The password provided by the acquirer.' })),
    paymentFlow: Type.Optional(
      Type.String({ description: 'The sales channel used for the payment.' }),
    ),
    username: Type.Optional(Type.String({ description: 'The username provided by the acquirer.' })),
  },
  { ref: 'GivexResponseInfo', additionalProperties: false },
)

export type GivexResponseInfo = Static<typeof GivexResponseInfoSchema>

export const GooglePayInfoSchema = Type.Object(
  {
    merchantId: Type.String({
      minLength: 16,
      maxLength: 20,
      description:
        'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    }),
    reuseMerchantId: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
      }),
    ),
  },
  { ref: 'GooglePayInfo', additionalProperties: false },
)

export type GooglePayInfo = Static<typeof GooglePayInfoSchema>

export const GooglePayResponseInfoSchema = Type.Object(
  {
    merchantId: Type.Optional(Type.String({ description: 'Google Pay [Merchant ID]' })),
    reuseMerchantId: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
      }),
    ),
  },
  { ref: 'GooglePayResponseInfo', additionalProperties: false },
)

export type GooglePayResponseInfo = Static<typeof GooglePayResponseInfoSchema>

export const GratuitySchema = Type.Object(
  {
    allowCustomAmount: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency that the tipping settings apply to.' }),
    ),
    predefinedTipEntries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
      }),
    ),
    usePredefinedTipEntries: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
      }),
    ),
  },
  { ref: 'Gratuity', additionalProperties: false },
)

export type Gratuity = Static<typeof GratuitySchema>

export const HardwareSchema = Type.Object(
  {
    displayMaximumBackLight: Type.Optional(
      Type.Integer({
        description:
          'The brightness of the display when the terminal is being used, expressed as a percentage.',
      }),
    ),
    resetTotalsHour: Type.Optional(
      Type.Integer({
        description:
          'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
    restartHour: Type.Optional(
      Type.Integer({
        description:
          'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
  },
  { ref: 'Hardware', additionalProperties: false },
)

export type Hardware = Static<typeof HardwareSchema>

export const HomeScreenSettingsSchema = Type.Object(
  {
    hideNavigationBar: Type.Optional(
      Type.Boolean({ description: 'Hide/show the navigation bar.' }),
    ),
    showPaymentsMenu: Type.Optional(Type.Boolean({ description: 'Show/hide the payments menu.' })),
    showSettingsMenu: Type.Optional(Type.Boolean({ description: 'Show/hide the settings menu.' })),
  },
  { ref: 'HomeScreenSettings', additionalProperties: false },
)

export type HomeScreenSettings = Static<typeof HomeScreenSettingsSchema>

export const IdNameSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The identifier of the terminal model.' })),
    name: Type.Optional(Type.String({ description: 'The name of the terminal model.' })),
  },
  { ref: 'IdName', additionalProperties: false },
)

export type IdName = Static<typeof IdNameSchema>

export const IdealResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'IdealResponseInfo', additionalProperties: false },
)

export type IdealResponseInfo = Static<typeof IdealResponseInfoSchema>

export const InstallAndroidAppDetailsSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({ description: 'The unique identifier of the app to be installed.' }),
    ),
    type: Type.Optional(
      Type.Literal('InstallAndroidApp', {
        description: 'Type of terminal action: Install an Android app.',
        default: 'InstallAndroidApp',
      }),
    ),
  },
  { ref: 'InstallAndroidAppDetails', additionalProperties: false },
)

export type InstallAndroidAppDetails = Static<typeof InstallAndroidAppDetailsSchema>

export const InstallAndroidCertificateDetailsSchema = Type.Object(
  {
    certificateId: Type.Optional(
      Type.String({ description: 'The unique identifier of the certificate to be installed.' }),
    ),
    type: Type.Optional(
      Type.Literal('InstallAndroidCertificate', {
        description: 'Type of terminal action: Install an Android certificate.',
        default: 'InstallAndroidCertificate',
      }),
    ),
  },
  { ref: 'InstallAndroidCertificateDetails', additionalProperties: false },
)

export type InstallAndroidCertificateDetails = Static<typeof InstallAndroidCertificateDetailsSchema>

export const InstalledAPKsSchema = Type.Object(
  {
    confirmationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the app was installed.',
      }),
    ),
    packageName: Type.Optional(Type.String({ description: 'The package name of the app.' })),
    versionName: Type.Optional(Type.String({ description: 'The version name of the app.' })),
  },
  { ref: 'InstalledAPKs', additionalProperties: false },
)

export type InstalledAPKs = Static<typeof InstalledAPKsSchema>

export const InteracCardResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'InteracCardResponseInfo', additionalProperties: false },
)

export type InteracCardResponseInfo = Static<typeof InteracCardResponseInfoSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const JCBInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(
      Type.String({
        maxLength: 14,
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
      }),
    ),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
        default: false,
      }),
    ),
    serviceLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('noContract'),
          Type.Literal('gatewayContract'),
          Type.Literal('paymentDesignatorContract'),
        ],
        {
          description:
            'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
        },
      ),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'JCBInfo', additionalProperties: false },
)

export type JCBInfo = Static<typeof JCBInfoSchema>

export const JCBResponseInfoSchema = Type.Object(
  {
    midNumber: Type.Optional(Type.String({ description: 'MID (Merchant ID) number.' })),
    reuseMidNumber: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
      }),
    ),
    serviceLevel: Type.Optional(
      Type.String({
        description: 'Specifies the service level (settlement type) of this payment method.',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'JCBResponseInfo', additionalProperties: false },
)

export type JCBResponseInfo = Static<typeof JCBResponseInfoSchema>

export const JSONObjectSchema = Type.Object({}, { ref: 'JSONObject' })

export type JSONObject = Static<typeof JSONObjectSchema>

export const JapaneseLocalizedAddressFieldsSchema = Type.Object(
  {
    building: Type.Optional(
      Type.String({
        description: 'The building name, floor, and room number (建物名・階・部屋番号).',
      }),
    ),
    city: Type.String({
      description: 'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    district: Type.Optional(Type.String({ description: 'The town or locality  (町域 / 町名).' })),
    line1: Type.String({
      description:
        'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
      }),
    ),
    prefecture: Type.String({
      description:
        'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
  },
  { ref: 'JapaneseLocalizedAddressFields', additionalProperties: false },
)

export type JapaneseLocalizedAddressFields = Static<typeof JapaneseLocalizedAddressFieldsSchema>

export const JapaneseLocalizedAddressSchema = Type.Object(
  {
    fields: JapaneseLocalizedAddressFieldsSchema,
    script: Type.Optional(
      Type.Union([Type.Literal('ja-Kana'), Type.Literal('ja-Hani')], {
        description:
          'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
        default: 'ja-Kana',
      }),
    ),
  },
  { ref: 'JapaneseLocalizedAddress', additionalProperties: false },
)

export type JapaneseLocalizedAddress = Static<typeof JapaneseLocalizedAddressSchema>

export const KeySchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({ description: 'The unique identifier of the shared key.' }),
    ),
    passphrase: Type.Optional(
      Type.String({
        description:
          'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
      }),
    ),
    version: Type.Optional(Type.Integer({ description: 'The version number of the shared key.' })),
  },
  { ref: 'Key', additionalProperties: false },
)

export type Key = Static<typeof KeySchema>

export const KioskModeSettingsSchema = Type.Object(
  {
    allowedAppsInKioskMode: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of package names for apps allowed to run in kiosk mode.',
      }),
    ),
    kioskAppOnStartup: Type.Optional(
      Type.String({
        description:
          'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
      }),
    ),
  },
  { ref: 'KioskModeSettings', additionalProperties: false },
)

export type KioskModeSettings = Static<typeof KioskModeSettingsSchema>

export const KlarnaInfoSchema = Type.Object(
  {
    autoCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
      }),
    ),
    disputeEmail: Type.String({ description: 'The email address for disputes.' }),
    region: Type.Union(
      [Type.Literal('NA'), Type.Literal('EU'), Type.Literal('CH'), Type.Literal('AU')],
      { description: 'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.' },
    ),
    supportEmail: Type.String({ description: 'The email address of merchant support.' }),
  },
  { ref: 'KlarnaInfo', additionalProperties: false },
)

export type KlarnaInfo = Static<typeof KlarnaInfoSchema>

export const KlarnaResponseInfoSchema = Type.Object(
  {
    autoCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
      }),
    ),
    disputeEmail: Type.Optional(Type.String({ description: 'The email address for disputes.' })),
    region: Type.Optional(
      Type.Union([Type.Literal('AU'), Type.Literal('CH'), Type.Literal('EU'), Type.Literal('NA')], {
        description: 'The region of operation.',
      }),
    ),
    supportEmail: Type.Optional(
      Type.String({ description: 'The email address of merchant support.' }),
    ),
  },
  { ref: 'KlarnaResponseInfo', additionalProperties: false },
)

export type KlarnaResponseInfo = Static<typeof KlarnaResponseInfoSchema>

export const PaginationLinksSchema = Type.Object(
  {
    first: LinksElementSchema,
    last: LinksElementSchema,
    next: Type.Optional(LinksElementSchema),
    prev: Type.Optional(LinksElementSchema),
    self: LinksElementSchema,
  },
  { ref: 'PaginationLinks' },
)

export type PaginationLinks = Static<typeof PaginationLinksSchema>

export const ListCompanyApiCredentialsResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(
      Type.Array(CompanyApiCredentialSchema, { description: 'The list of API credentials.' }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListCompanyApiCredentialsResponse', additionalProperties: false },
)

export type ListCompanyApiCredentialsResponse = Static<
  typeof ListCompanyApiCredentialsResponseSchema
>

export const ListCompanyResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(Type.Array(CompanySchema, { description: 'The list of companies.' })),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListCompanyResponse', additionalProperties: false },
)

export type ListCompanyResponse = Static<typeof ListCompanyResponseSchema>

export const ListCompanyUsersResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(Type.Array(CompanyUserSchema, { description: 'The list of users.' })),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListCompanyUsersResponse', additionalProperties: false },
)

export type ListCompanyUsersResponse = Static<typeof ListCompanyUsersResponseSchema>

export const ListExternalTerminalActionsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ExternalTerminalActionSchema, { description: 'The list of terminal actions.' }),
    ),
  },
  { ref: 'ListExternalTerminalActionsResponse', additionalProperties: false },
)

export type ListExternalTerminalActionsResponse = Static<
  typeof ListExternalTerminalActionsResponseSchema
>

export const ListMerchantApiCredentialsResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(
      Type.Array(ApiCredentialSchema, { description: 'The list of API credentials.' }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListMerchantApiCredentialsResponse', additionalProperties: false },
)

export type ListMerchantApiCredentialsResponse = Static<
  typeof ListMerchantApiCredentialsResponseSchema
>

export const MerchantLinksSchema = Type.Object(
  {
    apiCredentials: Type.Optional(LinksElementSchema),
    self: LinksElementSchema,
    users: Type.Optional(LinksElementSchema),
    webhooks: Type.Optional(LinksElementSchema),
  },
  { ref: 'MerchantLinks', additionalProperties: false },
)

export type MerchantLinks = Static<typeof MerchantLinksSchema>

export const MerchantSchema = Type.Object(
  {
    _links: Type.Optional(MerchantLinksSchema),
    captureDelay: Type.Optional(
      Type.String({
        description:
          'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
      }),
    ),
    companyId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the company account this merchant belongs to',
      }),
    ),
    dataCenters: Type.Optional(
      Type.Array(DataCenterSchema, {
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    defaultShopperInteraction: Type.Optional(
      Type.String({
        description:
          'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Your description for the merchant account, maximum 300 characters',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the merchant account.' }),
    ),
    merchantCity: Type.Optional(
      Type.String({
        description: 'The city where the legal entity of this merchant account is registered.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the legal entity associated with the merchant account.',
      }),
    ),
    pricingPlan: Type.Optional(
      Type.String({
        description:
          "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
      }),
    ),
    primarySettlementCurrency: Type.Optional(
      Type.String({
        description:
          'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
      }),
    ),
    reference: Type.Optional(Type.String({ description: 'Reference of the merchant account.' })),
    shopWebAddress: Type.Optional(
      Type.String({
        description: 'The URL for the ecommerce website used with this merchant account.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  },
  { ref: 'Merchant', additionalProperties: false },
)

export type Merchant = Static<typeof MerchantSchema>

export const ListMerchantResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(
      Type.Array(MerchantSchema, { description: 'The list of merchant accounts.' }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListMerchantResponse', additionalProperties: false },
)

export type ListMerchantResponse = Static<typeof ListMerchantResponseSchema>

export const UserSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: Type.Optional(
      Type.Array(Type.String(), { description: 'Set of apps available to this user' }),
    ),
    email: Type.String({ description: 'The email address of the user.' }),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    name: Type.Optional(NameSchema),
    roles: Type.Array(Type.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Type.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { ref: 'User', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const ListMerchantUsersResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(Type.Array(UserSchema, { description: 'The list of users.' })),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListMerchantUsersResponse', additionalProperties: false },
)

export type ListMerchantUsersResponse = Static<typeof ListMerchantUsersResponseSchema>

export const StoreLocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The name of the city.' })),
    country: Type.String({
      description:
        'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    line1: Type.Optional(Type.String({ description: 'The street address.' })),
    line2: Type.Optional(Type.String({ description: 'Second address line.' })),
    line3: Type.Optional(Type.String({ description: 'Third address line.' })),
    postalCode: Type.Optional(Type.String({ description: 'The postal code.' })),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  },
  { ref: 'StoreLocation', additionalProperties: false },
)

export type StoreLocation = Static<typeof StoreLocationSchema>

export const LocalShopperStatementSchema = Type.Object(
  {
    script: Type.String({
      description:
        'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: Type.String({
      description:
        'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
    }),
  },
  { ref: 'LocalShopperStatement', additionalProperties: false },
)

export type LocalShopperStatement = Static<typeof LocalShopperStatementSchema>

export const LocalStoreNameSchema = Type.Object(
  {
    script: Type.String({
      description:
        'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: Type.String({
      description:
        'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
    }),
  },
  { ref: 'LocalStoreName', additionalProperties: false },
)

export type LocalStoreName = Static<typeof LocalStoreNameSchema>

export const LocalizedInformationSchema = Type.Object(
  {
    localShopperStatement: Type.Array(LocalShopperStatementSchema, {
      description:
        'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    }),
    localStoreName: Type.Optional(
      Type.Array(LocalStoreNameSchema, {
        description:
          'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
      }),
    ),
    localizedAddress: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            JapaneseLocalizedAddressSchema,
            Type.Object({ script: Type.Union([Type.Literal('ja-Kana'), Type.Literal('ja-Hani')]) }),
          ]),
        ]),
        {
          description:
            'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
        },
      ),
    ),
  },
  { ref: 'LocalizedInformation', additionalProperties: false },
)

export type LocalizedInformation = Static<typeof LocalizedInformationSchema>

export const StoreSplitConfigurationSchema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
      }),
    ),
    splitConfigurationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
      }),
    ),
  },
  { ref: 'StoreSplitConfiguration', additionalProperties: false },
)

export type StoreSplitConfiguration = Static<typeof StoreSplitConfigurationSchema>

export const SubMerchantDataSchema = Type.Object(
  {
    email: Type.String({
      maxLength: 320,
      description: "The email associated with the sub-merchant's account.",
    }),
    id: Type.String({
      description:
        'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
    }),
    mcc: Type.String({
      description:
        "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
    }),
    name: Type.String({
      description:
        'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
    }),
  },
  { ref: 'SubMerchantData', additionalProperties: false },
)

export type SubMerchantData = Static<typeof SubMerchantDataSchema>

export const StoreSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    address: Type.Optional(StoreLocationSchema),
    businessLineIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the store.' })),
    externalReferenceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the store. This value is generated by Adyen.',
      }),
    ),
    localizedInformation: Type.Optional(LocalizedInformationSchema),
    merchantId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the merchant account that the store belongs to.',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        description:
          "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
      }),
    ),
    splitConfiguration: Type.Optional(StoreSplitConfigurationSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('closed'), Type.Literal('inactive')], {
        description:
          'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
      }),
    ),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'Store', additionalProperties: false },
)

export type Store = Static<typeof StoreSchema>

export const ListStoresResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(Type.Array(StoreSchema, { description: 'List of stores' })),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListStoresResponse', additionalProperties: false },
)

export type ListStoresResponse = Static<typeof ListStoresResponseSchema>

export const TerminalReassignmentTargetSchema = Type.Object(
  {
    companyId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: Type.Boolean({
      description:
        'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
    }),
    merchantId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  },
  { ref: 'TerminalReassignmentTarget', additionalProperties: false },
)

export type TerminalReassignmentTarget = Static<typeof TerminalReassignmentTargetSchema>

export const TerminalAssignmentSchema = Type.Object(
  {
    companyId: Type.String({
      description: 'The unique identifier of the company account to which terminal is assigned.',
    }),
    merchantId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the merchant account to which terminal is assigned.',
      }),
    ),
    reassignmentTarget: Type.Optional(TerminalReassignmentTargetSchema),
    status: Type.Union(
      [
        Type.Literal('boarded'),
        Type.Literal('deployed'),
        Type.Literal('inventory'),
        Type.Literal('reassignmentInProgress'),
      ],
      {
        description:
          'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
      },
    ),
    storeId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the store to which terminal is assigned.',
      }),
    ),
  },
  { ref: 'TerminalAssignment', additionalProperties: false },
)

export type TerminalAssignment = Static<typeof TerminalAssignmentSchema>

export const TerminalConnectivityBluetoothSchema = Type.Object(
  {
    ipAddress: Type.Optional(Type.String({ description: "The terminal's Bluetooth IP address." })),
    macAddress: Type.Optional(
      Type.String({ description: "The terminal's Bluetooth MAC address." }),
    ),
  },
  { ref: 'TerminalConnectivityBluetooth', additionalProperties: false },
)

export type TerminalConnectivityBluetooth = Static<typeof TerminalConnectivityBluetoothSchema>

export const TerminalConnectivityCellularSchema = Type.Object(
  {
    iccid: Type.Optional(
      Type.String({
        description:
          'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
      }),
    ),
    iccid2: Type.Optional(
      Type.String({
        description:
          'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('activated'),
          Type.Literal('deactivated'),
          Type.Literal('deprecated'),
          Type.Literal('inventory'),
          Type.Literal('readyForActivation'),
        ],
        {
          description:
            'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
        },
      ),
    ),
  },
  { ref: 'TerminalConnectivityCellular', additionalProperties: false },
)

export type TerminalConnectivityCellular = Static<typeof TerminalConnectivityCellularSchema>

export const TerminalConnectivityEthernetSchema = Type.Object(
  {
    ipAddress: Type.Optional(Type.String({ description: "The terminal's ethernet IP address." })),
    linkNegotiation: Type.Optional(
      Type.String({ description: 'The ethernet link negotiation that the terminal uses.' }),
    ),
    macAddress: Type.Optional(Type.String({ description: "The terminal's ethernet MAC address." })),
  },
  { ref: 'TerminalConnectivityEthernet', additionalProperties: false },
)

export type TerminalConnectivityEthernet = Static<typeof TerminalConnectivityEthernetSchema>

export const TerminalConnectivityWifiSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.String({ description: "The terminal's IP address in the Wi-Fi network." }),
    ),
    macAddress: Type.Optional(
      Type.String({ description: "The terminal's MAC address in the Wi-Fi network." }),
    ),
    ssid: Type.Optional(
      Type.String({
        description: 'The SSID of the Wi-Fi network that the terminal is connected to.',
      }),
    ),
  },
  { ref: 'TerminalConnectivityWifi', additionalProperties: false },
)

export type TerminalConnectivityWifi = Static<typeof TerminalConnectivityWifiSchema>

export const TerminalConnectivitySchema = Type.Object(
  {
    bluetooth: Type.Optional(TerminalConnectivityBluetoothSchema),
    cellular: Type.Optional(TerminalConnectivityCellularSchema),
    ethernet: Type.Optional(TerminalConnectivityEthernetSchema),
    wifi: Type.Optional(TerminalConnectivityWifiSchema),
  },
  { ref: 'TerminalConnectivity', additionalProperties: false },
)

export type TerminalConnectivity = Static<typeof TerminalConnectivitySchema>

export const TerminalSchema = Type.Object(
  {
    assignment: Type.Optional(TerminalAssignmentSchema),
    cloudDeviceApiEndpoint: Type.Optional(
      Type.String({
        description:
          'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
      }),
    ),
    connectivity: Type.Optional(TerminalConnectivitySchema),
    countryCode: Type.Optional(
      Type.String({
        description: 'The country code of the country where the terminal is located.',
      }),
    ),
    firmwareVersion: Type.Optional(
      Type.String({ description: 'The software release currently in use on the terminal.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the terminal.' })),
    installedAPKs: Type.Optional(
      Type.Array(InstalledAPKsSchema, {
        description: 'A list of Android apps installed on the terminal.',
      }),
    ),
    lastActivityAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
      }),
    ),
    lastTransactionAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'The model name of the terminal.' })),
    restartLocalTime: Type.Optional(
      Type.String({
        description:
          'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
      }),
    ),
    serialNumber: Type.Optional(Type.String({ description: 'The serial number of the terminal.' })),
  },
  { ref: 'Terminal', additionalProperties: false },
)

export type Terminal = Static<typeof TerminalSchema>

export const ListTerminalsResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(
      Type.Array(TerminalSchema, { description: 'The list of terminals and their details.' }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListTerminalsResponse', additionalProperties: false },
)

export type ListTerminalsResponse = Static<typeof ListTerminalsResponseSchema>

export const WebhookLinksSchema = Type.Object(
  {
    company: Type.Optional(LinksElementSchema),
    generateHmac: LinksElementSchema,
    merchant: Type.Optional(LinksElementSchema),
    self: LinksElementSchema,
    testWebhook: LinksElementSchema,
  },
  { ref: 'WebhookLinks', additionalProperties: false },
)

export type WebhookLinks = Static<typeof WebhookLinksSchema>

export const WebhookSchema = Type.Object(
  {
    _links: Type.Optional(WebhookLinksSchema),
    acceptsExpiredCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    accountReference: Type.Optional(
      Type.String({ description: 'Reference to the account the webook is set on.' }),
    ),
    active: Type.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
    }),
    additionalSettings: Type.Optional(AdditionalSettingsResponseSchema),
    certificateAlias: Type.Optional(
      Type.String({
        description:
          'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
      }),
    ),
    communicationFormat: Type.Union(
      [Type.Literal('http'), Type.Literal('json'), Type.Literal('soap')],
      {
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        examples: ['soap'],
      },
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Type.Optional(
      Type.Union([Type.Literal('HTTP'), Type.Literal('TLSv1.2'), Type.Literal('TLSv1.3')], {
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        examples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('allAccounts'),
          Type.Literal('excludeAccounts'),
          Type.Literal('includeAccounts'),
        ],
        {
          description:
            'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
        },
      ),
    ),
    filterMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    hasError: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
      }),
    ),
    hasPassword: Type.Optional(
      Type.Boolean({ description: 'Indicates if the webhook is password protected.' }),
    ),
    hmacKeyCheckValue: Type.Optional(
      Type.String({
        description:
          'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for this webhook.' })),
    networkType: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('public')], {
        description: 'Network type for Terminal API details webhooks.',
      }),
    ),
    populateSoapActionHeader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Type.String({
      description:
        'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Type.String({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      examples: ['http://www.adyen.com'],
    }),
    username: Type.Optional(Type.String({ description: 'Username to access the webhook URL.' })),
  },
  { ref: 'Webhook', additionalProperties: false },
)

export type Webhook = Static<typeof WebhookSchema>

export const ListWebhooksResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    accountReference: Type.Optional(Type.String({ description: 'Reference to the account.' })),
    data: Type.Optional(
      Type.Array(WebhookSchema, {
        description: 'The list of webhooks configured for this account.',
      }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListWebhooksResponse', additionalProperties: false },
)

export type ListWebhooksResponse = Static<typeof ListWebhooksResponseSchema>

export const LocalizationSchema = Type.Object(
  {
    language: Type.Optional(Type.String({ description: 'Language of the terminal.' })),
    secondaryLanguage: Type.Optional(
      Type.String({ description: 'Secondary language of the terminal.' }),
    ),
    timezone: Type.Optional(Type.String({ description: 'The time zone of the terminal.' })),
  },
  { ref: 'Localization', additionalProperties: false },
)

export type Localization = Static<typeof LocalizationSchema>

export const LogoSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        maxLength: 350000,
        description:
          'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
      }),
    ),
  },
  { ref: 'Logo', additionalProperties: false },
)

export type Logo = Static<typeof LogoSchema>

export const MCResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'MCResponseInfo', additionalProperties: false },
)

export type MCResponseInfo = Static<typeof MCResponseInfoSchema>

export const MaestroResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'MaestroResponseInfo', additionalProperties: false },
)

export type MaestroResponseInfo = Static<typeof MaestroResponseInfoSchema>

export const MaestroUSAResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'MaestroUSAResponseInfo', additionalProperties: false },
)

export type MaestroUSAResponseInfo = Static<typeof MaestroUSAResponseInfoSchema>

export const MeApiCredentialSchema = Type.Object(
  {
    _links: Type.Optional(ApiCredentialLinksSchema),
    active: Type.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Type.Array(Type.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: Type.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    companyName: Type.Optional(
      Type.String({ description: 'Name of the company linked to the API credential.' }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the API credential.' }),
    roles: Type.Array(Type.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Type.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { ref: 'MeApiCredential', additionalProperties: false },
)

export type MeApiCredential = Static<typeof MeApiCredentialSchema>

export const MealVoucherFRInfoSchema = Type.Object(
  {
    conecsId: Type.String({ description: 'Meal Voucher conecsId. Format: digits only' }),
    siret: Type.String({
      minLength: 14,
      maxLength: 14,
      description: 'Meal Voucher siret. Format: 14 digits.',
    }),
    subTypes: Type.Array(Type.String(), {
      description:
        'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
    }),
  },
  { ref: 'MealVoucherFRInfo', additionalProperties: false },
)

export type MealVoucherFRInfo = Static<typeof MealVoucherFRInfoSchema>

export const MealVoucherFRResponseInfoSchema = Type.Object(
  {
    conecsId: Type.Optional(Type.String({ description: 'Meal Voucher conecsId.' })),
    siret: Type.Optional(Type.String({ description: 'Meal Voucher siret.' })),
    subTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of additional payment methods.' }),
    ),
  },
  { ref: 'MealVoucherFRResponseInfo', additionalProperties: false },
)

export type MealVoucherFRResponseInfo = Static<typeof MealVoucherFRResponseInfoSchema>

export const MinorUnitsMonetaryValueSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  },
  { ref: 'MinorUnitsMonetaryValue', additionalProperties: false },
)

export type MinorUnitsMonetaryValue = Static<typeof MinorUnitsMonetaryValueSchema>

export const MotoSchema = Type.Object(
  {
    enableMoto: Type.Optional(Type.Boolean({ description: 'Enable MOTO transactions.' })),
    maxAmount: Type.Optional(
      Type.Integer({
        description:
          'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
      }),
    ),
  },
  { ref: 'Moto', additionalProperties: false },
)

export type Moto = Static<typeof MotoSchema>

export const Name2Schema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ maxLength: 80, description: 'The first name.' })),
    lastName: Type.Optional(Type.String({ maxLength: 80, description: 'The last name.' })),
  },
  { ref: 'Name2', additionalProperties: false },
)

export type Name2 = Static<typeof Name2Schema>

export const NotificationUrlSchema = Type.Object(
  {
    localUrls: Type.Optional(
      Type.Array(UrlSchema, {
        description: 'One or more local URLs to send notifications to when using Terminal API.',
      }),
    ),
    publicUrls: Type.Optional(
      Type.Array(UrlSchema, {
        description: 'One or more public URLs to send notifications to when using Terminal API.',
      }),
    ),
  },
  { ref: 'NotificationUrl', additionalProperties: false },
)

export type NotificationUrl = Static<typeof NotificationUrlSchema>

export const NotificationSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union([Type.Literal('SaleWakeUp'), Type.Literal('KeyPressed'), Type.Literal('')], {
        description: 'The type of event notification sent when you select the notification button.',
      }),
    ),
    details: Type.Optional(
      Type.String({
        description:
          'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
      }),
    ),
    showButton: Type.Optional(
      Type.Boolean({
        description:
          'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The name of the notification button on the terminal screen.' }),
    ),
  },
  { ref: 'Notification', additionalProperties: false },
)

export type Notification = Static<typeof NotificationSchema>

export const NexoSchema = Type.Object(
  {
    displayUrls: Type.Optional(NotificationUrlSchema),
    encryptionKey: Type.Optional(KeySchema),
    eventUrls: Type.Optional(EventUrlSchema),
    nexoEventUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'One or more URLs to send event messages to when using Terminal API.',
        deprecated: true,
      }),
    ),
    notification: Type.Optional(NotificationSchema),
  },
  { ref: 'Nexo', additionalProperties: false },
)

export type Nexo = Static<typeof NexoSchema>

export const NyceInfoSchema = Type.Object(
  {
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'NyceInfo', additionalProperties: false },
)

export type NyceInfo = Static<typeof NyceInfoSchema>

export const NyceResponseInfoSchema = Type.Object(
  {
    networkProcessingMode: Type.Optional(
      Type.Union([Type.Literal('auth'), Type.Literal('sale')], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'NyceResponseInfo', additionalProperties: false },
)

export type NyceResponseInfo = Static<typeof NyceResponseInfoSchema>

export const NyceUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'NyceUpdateInfo', additionalProperties: false },
)

export type NyceUpdateInfo = Static<typeof NyceUpdateInfoSchema>

export const OfflineProcessingSchema = Type.Object(
  {
    chipFloorLimit: Type.Optional(
      Type.Integer({
        description:
          'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  },
  { ref: 'OfflineProcessing', additionalProperties: false },
)

export type OfflineProcessing = Static<typeof OfflineProcessingSchema>

export const OpiSchema = Type.Object(
  {
    enablePayAtTable: Type.Optional(
      Type.Boolean({ description: 'Indicates if Pay at table is enabled.' }),
    ),
    payAtTableStoreNumber: Type.Optional(
      Type.String({ description: 'The store number to use for Pay at Table.' }),
    ),
    payAtTableURL: Type.Optional(
      Type.String({ description: 'The URL and port number used for Pay at Table communication.' }),
    ),
  },
  { ref: 'Opi', additionalProperties: false },
)

export type Opi = Static<typeof OpiSchema>

export const OrderItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the product.' })),
    installments: Type.Optional(
      Type.Integer({ description: 'The number of installments for the specified product `id`.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the product.' })),
    quantity: Type.Optional(
      Type.Integer({
        description: 'The number of items with the specified product `id` included in the order.',
      }),
    ),
  },
  { ref: 'OrderItem', additionalProperties: false },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const PasscodesSchema = Type.Object(
  {
    adminMenuPin: Type.Optional(
      Type.String({
        maxLength: 6,
        description: 'The passcode for the Admin menu and the Settings menu.',
      }),
    ),
    refundPin: Type.Optional(
      Type.String({
        maxLength: 6,
        description:
          'The passcode for referenced and unreferenced refunds on standalone terminals.',
      }),
    ),
    screenLockPin: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 6,
        description: 'The passcode to unlock the terminal screen after a timeout.',
      }),
    ),
    txMenuPin: Type.Optional(
      Type.String({ maxLength: 6, description: 'The passcode for the Transactions menu.' }),
    ),
  },
  { ref: 'Passcodes', additionalProperties: false },
)

export type Passcodes = Static<typeof PasscodesSchema>

export const PayAtTableSchema = Type.Object(
  {
    authenticationMethod: Type.Optional(
      Type.Union([Type.Literal('MAGSWIPE'), Type.Literal('MKE')], {
        description: 'Allowed authentication methods: Magswipe, Manual Entry.',
      }),
    ),
    enablePayAtTable: Type.Optional(Type.Boolean({ description: 'Enable Pay at table.' })),
    paymentInstrument: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Cash'), Type.Literal('Card')], {
          description:
            'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PayAtTable', additionalProperties: false },
)

export type PayAtTable = Static<typeof PayAtTableSchema>

export const PayByBankPlaidInfoSchema = Type.Object(
  {
    logo: Type.Optional(
      Type.String({
        description: 'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
        deprecated: true,
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'PayByBankPlaidInfo', additionalProperties: false },
)

export type PayByBankPlaidInfo = Static<typeof PayByBankPlaidInfoSchema>

export const PayByBankPlaidResponseInfoSchema = Type.Object(
  {
    logo: Type.Optional(Type.String({ description: 'Merchant logo', deprecated: true })),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'PayByBankPlaidResponseInfo', additionalProperties: false },
)

export type PayByBankPlaidResponseInfo = Static<typeof PayByBankPlaidResponseInfoSchema>

export const PayByBankPlaidUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'PayByBankPlaidUpdateInfo', additionalProperties: false },
)

export type PayByBankPlaidUpdateInfo = Static<typeof PayByBankPlaidUpdateInfoSchema>

export const PayMeInfoSchema = Type.Object(
  {
    displayName: Type.String({ description: 'Merchant display name' }),
    logo: Type.String({ description: 'Merchant logo. Format: Base64-encoded string.' }),
    supportEmail: Type.String({ description: 'The email address of merchant support.' }),
  },
  { ref: 'PayMeInfo', additionalProperties: false },
)

export type PayMeInfo = Static<typeof PayMeInfoSchema>

export const PayMeResponseInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Merchant display name' })),
    logo: Type.Optional(
      Type.String({ description: 'Merchant logo. Format: Base64-encoded string.' }),
    ),
    supportEmail: Type.Optional(
      Type.String({ description: 'The email address of merchant support.' }),
    ),
  },
  { ref: 'PayMeResponseInfo', additionalProperties: false },
)

export type PayMeResponseInfo = Static<typeof PayMeResponseInfoSchema>

export const PayPalInfoSchema = Type.Object(
  {
    directCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: Type.String({
      minLength: 13,
      maxLength: 13,
      description:
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    }),
    subject: Type.String({ description: 'Your business email address.' }),
  },
  { ref: 'PayPalInfo', additionalProperties: false },
)

export type PayPalInfo = Static<typeof PayPalInfoSchema>

export const PayPalResponseInfoSchema = Type.Object(
  {
    directCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: Type.Optional(
      Type.String({
        minLength: 13,
        maxLength: 13,
        description:
          'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Your business email address.' })),
  },
  { ref: 'PayPalResponseInfo', additionalProperties: false },
)

export type PayPalResponseInfo = Static<typeof PayPalResponseInfoSchema>

export const PayToInfoSchema = Type.Object(
  {
    merchantName: Type.String({
      description: 'Merchant name displayed to the shopper in the Agreements',
    }),
    payToPurpose: Type.String({
      description:
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    }),
  },
  { ref: 'PayToInfo', additionalProperties: false },
)

export type PayToInfo = Static<typeof PayToInfoSchema>

export const PayToResponseInfoSchema = Type.Object(
  {
    merchantName: Type.Optional(
      Type.String({ description: 'Merchant name displayed to the shopper in the Agreements' }),
    ),
    payToPurpose: Type.Optional(
      Type.String({
        description:
          'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
      }),
    ),
  },
  { ref: 'PayToResponseInfo', additionalProperties: false },
)

export type PayToResponseInfo = Static<typeof PayToResponseInfoSchema>

export const PaymentSchema = Type.Object(
  {
    contactlessCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
      }),
    ),
    hideMinorUnitsInCurrencies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
  },
  { ref: 'Payment', additionalProperties: false },
)

export type Payment = Static<typeof PaymentSchema>

export const PixResponseInfoSchema = Type.Object(
  {
    allowRecurring: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
      }),
    ),
    allowPayByBank: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
      }),
    ),
  },
  { ref: 'PixResponseInfo', additionalProperties: false },
)

export type PixResponseInfo = Static<typeof PixResponseInfoSchema>

export const PulseResponseInfoSchema = Type.Object(
  {
    networkProcessingMode: Type.Optional(
      Type.Union([Type.Literal('auth'), Type.Literal('sale')], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'PulseResponseInfo', additionalProperties: false },
)

export type PulseResponseInfo = Static<typeof PulseResponseInfoSchema>

export const SepaDirectDebitResponseInfoSchema = Type.Object(
  {
    creditorId: Type.Optional(Type.String({ description: 'Creditor id' })),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'SepaDirectDebitResponseInfo', additionalProperties: false },
)

export type SepaDirectDebitResponseInfo = Static<typeof SepaDirectDebitResponseInfoSchema>

export const SodexoResponseInfoSchema = Type.Object(
  {
    merchantContactPhone: Type.Optional(
      Type.String({ description: 'Sodexo merchantContactPhone' }),
    ),
  },
  { ref: 'SodexoResponseInfo', additionalProperties: false },
)

export type SodexoResponseInfo = Static<typeof SodexoResponseInfoSchema>

export const SofortResponseInfoSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'Sofort currency code. For example, **EUR**.' }),
    ),
    logo: Type.Optional(
      Type.String({ description: 'Sofort logo. Format: Base64-encoded string.' }),
    ),
  },
  { ref: 'SofortResponseInfo', additionalProperties: false },
)

export type SofortResponseInfo = Static<typeof SofortResponseInfoSchema>

export const StarResponseInfoSchema = Type.Object(
  {
    networkProcessingMode: Type.Optional(
      Type.Union([Type.Literal('auth'), Type.Literal('sale')], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { ref: 'StarResponseInfo', additionalProperties: false },
)

export type StarResponseInfo = Static<typeof StarResponseInfoSchema>

export const SvsResponseInfoSchema = Type.Object(
  {
    authorisationMid: Type.Optional(
      Type.String({ description: 'The merchant ID (MID) that the acquirer recognizes you by.' }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-character ISO currency code, example **USD**' }),
    ),
  },
  { ref: 'SvsResponseInfo', additionalProperties: false },
)

export type SvsResponseInfo = Static<typeof SvsResponseInfoSchema>

export const SwishResponseInfoSchema = Type.Object(
  {
    swishNumber: Type.Optional(
      Type.String({
        minLength: 10,
        maxLength: 10,
        description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
      }),
    ),
  },
  { ref: 'SwishResponseInfo', additionalProperties: false },
)

export type SwishResponseInfo = Static<typeof SwishResponseInfoSchema>

export const TicketResponseInfoSchema = Type.Object(
  { requestorId: Type.Optional(Type.String({ description: 'Ticket requestorId' })) },
  { ref: 'TicketResponseInfo', additionalProperties: false },
)

export type TicketResponseInfo = Static<typeof TicketResponseInfoSchema>

export const TwintResponseInfoSchema = Type.Object(
  {
    logo: Type.Optional(Type.String({ description: 'Twint logo. Format: Base64-encoded string.' })),
  },
  { ref: 'TwintResponseInfo', additionalProperties: false },
)

export type TwintResponseInfo = Static<typeof TwintResponseInfoSchema>

export const ValuelinkResponseInfoSchema = Type.Object(
  {
    alternateMerchantNumber: Type.Optional(
      Type.String({ description: 'Alternate Merchant Number' }),
    ),
    authorisationMid: Type.Optional(Type.String({ description: 'Authorisation Mid' })),
    pinSupport: Type.Optional(
      Type.Union([Type.Literal('PIN'), Type.Literal('NO PIN')], {
        description: 'PIN Support. For ecommerce, PIN is required.',
      }),
    ),
    terminalId: Type.Optional(Type.String({ description: 'Terminal ID' })),
  },
  { ref: 'ValuelinkResponseInfo', additionalProperties: false },
)

export type ValuelinkResponseInfo = Static<typeof ValuelinkResponseInfoSchema>

export const VippsResponseInfoSchema = Type.Object(
  {
    logo: Type.Optional(Type.String({ description: 'Vipps logo. Format: Base64-encoded string.' })),
    subscriptionCancelUrl: Type.Optional(
      Type.String({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  },
  { ref: 'VippsResponseInfo', additionalProperties: false },
)

export type VippsResponseInfo = Static<typeof VippsResponseInfoSchema>

export const VisaResponseInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionResponseInfoSchema) },
  { ref: 'VisaResponseInfo', additionalProperties: false },
)

export type VisaResponseInfo = Static<typeof VisaResponseInfoSchema>

export const WeChatPayResponseInfoSchema = Type.Object(
  {
    contactPersonName: Type.Optional(
      Type.String({ description: 'The name of the contact person from merchant support.' }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of merchant support.' })),
  },
  { ref: 'WeChatPayResponseInfo', additionalProperties: false },
)

export type WeChatPayResponseInfo = Static<typeof WeChatPayResponseInfoSchema>

export const WeChatPayPosResponseInfoSchema = Type.Object(
  {
    contactPersonName: Type.Optional(
      Type.String({ description: 'The name of the contact person from merchant support.' }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of merchant support.' })),
  },
  { ref: 'WeChatPayPosResponseInfo', additionalProperties: false },
)

export type WeChatPayPosResponseInfo = Static<typeof WeChatPayPosResponseInfoSchema>

export const PaymentMethodSchema = Type.Object(
  {
    accel: Type.Optional(AccelResponseInfoSchema),
    affirm: Type.Optional(AffirmResponseInfoSchema),
    afterpayTouch: Type.Optional(AfterpayTouchResponseInfoSchema),
    alipayPlus: Type.Optional(AlipayPlusResponseInfoSchema),
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
      }),
    ),
    amex: Type.Optional(AmexResponseInfoSchema),
    ancv: Type.Optional(AncvResponseInfoSchema),
    applePay: Type.Optional(ApplePayResponseInfoSchema),
    associatedPaymentMethods: Type.Optional(
      Type.Array(AssociatedPaymentMethodSchema, {
        description: 'Payment methods that were also updated as part of an associated transition.',
      }),
    ),
    bcmc: Type.Optional(BcmcResponseInfoSchema),
    boncard: Type.Optional(BoncardResponseInfoSchema),
    businessLineId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: Type.Optional(CarnetResponseInfoSchema),
    cartesBancaires: Type.Optional(CartesBancairesResponseInfoSchema),
    clearpay: Type.Optional(ClearpayResponseInfoSchema),
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Type.Optional(CupResponseInfoSchema),
    currencies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: Type.Optional(DinersResponseInfoSchema),
    discover: Type.Optional(DiscoverResponseInfoSchema),
    ebt: Type.Optional(EbtResponseInfoSchema),
    eft_directdebit_CA: Type.Optional(EFTDirectDebitCAResponseInfoSchema),
    eftpos_australia: Type.Optional(EftPosAustraliaResponseInfoSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: Type.Optional(GirocardResponseInfoSchema),
    givex: Type.Optional(GivexResponseInfoSchema),
    googlePay: Type.Optional(GooglePayResponseInfoSchema),
    id: Type.String({ description: 'The identifier of the resource.' }),
    ideal: Type.Optional(IdealResponseInfoSchema),
    interac_card: Type.Optional(InteracCardResponseInfoSchema),
    jcb: Type.Optional(JCBResponseInfoSchema),
    klarna: Type.Optional(KlarnaResponseInfoSchema),
    maestro: Type.Optional(MaestroResponseInfoSchema),
    maestro_usa: Type.Optional(MaestroUSAResponseInfoSchema),
    mc: Type.Optional(MCResponseInfoSchema),
    mealVoucher_FR: Type.Optional(MealVoucherFRResponseInfoSchema),
    merchantCategoryCode: Type.Optional(
      Type.String({
        description: 'The Merchant Category Code (MCC) associated with the payment method.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description: 'The Merchant Identifier (MID) associated with the payment method.',
      }),
    ),
    nyce: Type.Optional(NyceResponseInfoSchema),
    paybybank_plaid: Type.Optional(PayByBankPlaidResponseInfoSchema),
    paybybank_plaid_ca: Type.Optional(PayByBankPlaidResponseInfoSchema),
    payme: Type.Optional(PayMeResponseInfoSchema),
    paypal: Type.Optional(PayPalResponseInfoSchema),
    payto: Type.Optional(PayToResponseInfoSchema),
    pix: Type.Optional(PixResponseInfoSchema),
    pulse: Type.Optional(PulseResponseInfoSchema),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: Type.Optional(SepaDirectDebitResponseInfoSchema),
    shopperInteraction: Type.Optional(Type.String({ description: 'The sales channel.' })),
    sodexo: Type.Optional(SodexoResponseInfoSchema),
    sofort: Type.Optional(SofortResponseInfoSchema),
    star: Type.Optional(StarResponseInfoSchema),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: Type.Optional(SvsResponseInfoSchema),
    swish: Type.Optional(SwishResponseInfoSchema),
    ticket: Type.Optional(TicketResponseInfoSchema),
    twint: Type.Optional(TwintResponseInfoSchema),
    type: Type.Optional(
      Type.String({
        description:
          'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
      }),
    ),
    valuelink: Type.Optional(ValuelinkResponseInfoSchema),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('valid'),
          Type.Literal('pending'),
          Type.Literal('invalid'),
          Type.Literal('rejected'),
        ],
        {
          description:
            'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
        },
      ),
    ),
    vipps: Type.Optional(VippsResponseInfoSchema),
    visa: Type.Optional(VisaResponseInfoSchema),
    wechatpay: Type.Optional(WeChatPayResponseInfoSchema),
    wechatpay_pos: Type.Optional(WeChatPayPosResponseInfoSchema),
  },
  { ref: 'PaymentMethod', additionalProperties: false },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentMethodResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    data: Type.Optional(
      Type.Array(PaymentMethodSchema, {
        description: 'The list of supported payment methods and their details.',
      }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
    typesWithErrors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('abrapetite'),
          Type.Literal('abrapetite_credit'),
          Type.Literal('abrapetite_debit'),
          Type.Literal('abrapetite_prepaid'),
          Type.Literal('accel'),
          Type.Literal('ach'),
          Type.Literal('affirm'),
          Type.Literal('afterpaytouch'),
          Type.Literal('alelo'),
          Type.Literal('alipay'),
          Type.Literal('alipay_hk'),
          Type.Literal('alipay_plus'),
          Type.Literal('alipay_plus_alipay_cn'),
          Type.Literal('alipay_plus_alipay_hk'),
          Type.Literal('alipay_plus_dana'),
          Type.Literal('alipay_plus_gcash'),
          Type.Literal('alipay_plus_kakaopay'),
          Type.Literal('alipay_plus_kplus'),
          Type.Literal('alipay_plus_naverpay'),
          Type.Literal('alipay_plus_rabbitlinepay'),
          Type.Literal('alipay_plus_tosspay'),
          Type.Literal('alipay_plus_touchngo'),
          Type.Literal('alipay_plus_truemoney'),
          Type.Literal('alipay_wap'),
          Type.Literal('amex'),
          Type.Literal('ancv'),
          Type.Literal('applepay'),
          Type.Literal('avancard'),
          Type.Literal('avancard_credit'),
          Type.Literal('avancard_debit'),
          Type.Literal('banese_card'),
          Type.Literal('banese_card_credit'),
          Type.Literal('banese_card_debit'),
          Type.Literal('banese_card_prepaid'),
          Type.Literal('bcmc'),
          Type.Literal('blik'),
          Type.Literal('blik_pos'),
          Type.Literal('boncard'),
          Type.Literal('br_schemes'),
          Type.Literal('carnet'),
          Type.Literal('cartebancaire'),
          Type.Literal('cashapp'),
          Type.Literal('clearpay'),
          Type.Literal('clicktopay'),
          Type.Literal('cooper'),
          Type.Literal('cooper_credit'),
          Type.Literal('cooper_debit'),
          Type.Literal('cooper_food_debit'),
          Type.Literal('cooper_meal_debit'),
          Type.Literal('cooper_prepaid'),
          Type.Literal('cooper_private_credit'),
          Type.Literal('cooper_retail_credit'),
          Type.Literal('credtodos'),
          Type.Literal('credtodos_private_credit'),
          Type.Literal('credtodos_private_debit'),
          Type.Literal('cup'),
          Type.Literal('diners'),
          Type.Literal('directdebit_GB'),
          Type.Literal('discover'),
          Type.Literal('ebanking_FI'),
          Type.Literal('ebt'),
          Type.Literal('eft_directdebit_CA'),
          Type.Literal('eftpos_australia'),
          Type.Literal('elo'),
          Type.Literal('elocredit'),
          Type.Literal('elodebit'),
          Type.Literal('girocard'),
          Type.Literal('givex'),
          Type.Literal('googlepay'),
          Type.Literal('green_card'),
          Type.Literal('green_card_credit'),
          Type.Literal('green_card_debit'),
          Type.Literal('green_card_food_prepaid'),
          Type.Literal('green_card_meal_prepaid'),
          Type.Literal('green_card_prepaid'),
          Type.Literal('hiper'),
          Type.Literal('hipercard'),
          Type.Literal('ideal'),
          Type.Literal('interac_card'),
          Type.Literal('jcb'),
          Type.Literal('klarna'),
          Type.Literal('klarna_account'),
          Type.Literal('klarna_b2b'),
          Type.Literal('klarna_paynow'),
          Type.Literal('le_card'),
          Type.Literal('le_card_credit'),
          Type.Literal('le_card_debit'),
          Type.Literal('maestro'),
          Type.Literal('maestro_usa'),
          Type.Literal('maxifrota'),
          Type.Literal('maxifrota_prepaid'),
          Type.Literal('mbway'),
          Type.Literal('mc'),
          Type.Literal('mcdebit'),
          Type.Literal('mealVoucher_FR'),
          Type.Literal('megaleve'),
          Type.Literal('megaleve_credit'),
          Type.Literal('megaleve_debit'),
          Type.Literal('mobilepay'),
          Type.Literal('multibanco'),
          Type.Literal('nutricash'),
          Type.Literal('nutricash_prepaid'),
          Type.Literal('nyce'),
          Type.Literal('onlineBanking_PL'),
          Type.Literal('paybybank'),
          Type.Literal('paybybank_plaid'),
          Type.Literal('paybybank_plaid_ca'),
          Type.Literal('payme'),
          Type.Literal('payme_pos'),
          Type.Literal('paynow'),
          Type.Literal('paynow_pos'),
          Type.Literal('paypal'),
          Type.Literal('payto'),
          Type.Literal('personal_card'),
          Type.Literal('personal_card_credit'),
          Type.Literal('personal_card_debit'),
          Type.Literal('pix'),
          Type.Literal('pulse'),
          Type.Literal('romcard'),
          Type.Literal('romcard_credit'),
          Type.Literal('romcard_debit'),
          Type.Literal('senff'),
          Type.Literal('senff_credit'),
          Type.Literal('sepadirectdebit'),
          Type.Literal('sodexo'),
          Type.Literal('star'),
          Type.Literal('svs'),
          Type.Literal('swish'),
          Type.Literal('ticket'),
          Type.Literal('todo_giftcard'),
          Type.Literal('trustly'),
          Type.Literal('twint'),
          Type.Literal('twint_pos'),
          Type.Literal('up_brazil'),
          Type.Literal('up_brazil_credit'),
          Type.Literal('up_brazil_debit'),
          Type.Literal('up_brazil_prepaid'),
          Type.Literal('vale_refeicao'),
          Type.Literal('vale_refeicao_prepaid'),
          Type.Literal('valuelink'),
          Type.Literal('vegas_card'),
          Type.Literal('vegas_card_credit'),
          Type.Literal('vegas_card_debit'),
          Type.Literal('vero_card'),
          Type.Literal('vero_card_credit'),
          Type.Literal('vero_card_debit'),
          Type.Literal('vero_card_prepaid'),
          Type.Literal('vipps'),
          Type.Literal('visa'),
          Type.Literal('visadebit'),
          Type.Literal('vpay'),
          Type.Literal('wechatpay'),
          Type.Literal('wechatpay_pos'),
          Type.Literal('wero'),
        ]),
        {
          description:
            'The payment method types that were not successfully requested and their corresponding errors.',
        },
      ),
    ),
  },
  { ref: 'PaymentMethodResponse', additionalProperties: false },
)

export type PaymentMethodResponse = Static<typeof PaymentMethodResponseSchema>

export const PixInfoSchema = Type.Object(
  {
    allowRecurring: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
        default: false,
      }),
    ),
    allowPayByBank: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
        default: false,
      }),
    ),
  },
  { ref: 'PixInfo', additionalProperties: false },
)

export type PixInfo = Static<typeof PixInfoSchema>

export const PulseInfoSchema = Type.Object(
  {
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'PulseInfo', additionalProperties: false },
)

export type PulseInfo = Static<typeof PulseInfoSchema>

export const SepaDirectDebitInfoSchema = Type.Object(
  {
    creditorId: Type.Optional(Type.String({ description: 'Creditor id' })),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'SepaDirectDebitInfo', additionalProperties: false },
)

export type SepaDirectDebitInfo = Static<typeof SepaDirectDebitInfoSchema>

export const SodexoInfoSchema = Type.Object(
  { merchantContactPhone: Type.String({ description: 'Sodexo merchantContactPhone' }) },
  { ref: 'SodexoInfo', additionalProperties: false },
)

export type SodexoInfo = Static<typeof SodexoInfoSchema>

export const SofortInfoSchema = Type.Object(
  {
    currencyCode: Type.String({ description: 'Sofort currency code. For example, **EUR**.' }),
    logo: Type.String({ description: 'Sofort logo. Format: Base64-encoded string.' }),
  },
  { ref: 'SofortInfo', additionalProperties: false },
)

export type SofortInfo = Static<typeof SofortInfoSchema>

export const StarInfoSchema = Type.Object(
  {
    processingType: Type.Optional(
      Type.Union([Type.Literal('billpay'), Type.Literal('ecom'), Type.Literal('pos')], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Type.Optional(TransactionDescriptionInfoSchema),
  },
  { ref: 'StarInfo', additionalProperties: false },
)

export type StarInfo = Static<typeof StarInfoSchema>

export const SvsInfoSchema = Type.Object(
  {
    authorisationMid: Type.String({
      description: 'The merchant ID (MID) that the acquirer recognizes you by.',
    }),
    currencyCode: Type.String({
      description: 'The three-character ISO currency code, example **USD**',
    }),
  },
  { ref: 'SvsInfo', additionalProperties: false },
)

export type SvsInfo = Static<typeof SvsInfoSchema>

export const SwishInfoSchema = Type.Object(
  {
    swishNumber: Type.String({
      minLength: 10,
      maxLength: 10,
      description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
    }),
  },
  { ref: 'SwishInfo', additionalProperties: false },
)

export type SwishInfo = Static<typeof SwishInfoSchema>

export const TicketInfoSchema = Type.Object(
  { requestorId: Type.Optional(Type.String({ description: 'Ticket requestorId' })) },
  { ref: 'TicketInfo', additionalProperties: false },
)

export type TicketInfo = Static<typeof TicketInfoSchema>

export const TwintInfoSchema = Type.Object(
  { logo: Type.String({ description: 'Twint logo. Format: Base64-encoded string.' }) },
  { ref: 'TwintInfo', additionalProperties: false },
)

export type TwintInfo = Static<typeof TwintInfoSchema>

export const ValuelinkInfoSchema = Type.Object(
  {
    alternateMerchantNumber: Type.Optional(
      Type.String({ description: 'Alternate Merchant Number' }),
    ),
    authorisationMid: Type.String({ description: 'Authorisation Mid' }),
    pinSupport: Type.Union([Type.Literal('PIN'), Type.Literal('NO PIN')], {
      description: 'PIN Support. For ecommerce, PIN is required.',
    }),
    terminalId: Type.Optional(Type.String({ description: 'Terminal ID' })),
  },
  { ref: 'ValuelinkInfo', additionalProperties: false },
)

export type ValuelinkInfo = Static<typeof ValuelinkInfoSchema>

export const VippsInfoSchema = Type.Object(
  {
    logo: Type.String({ description: 'Vipps logo. Format: Base64-encoded string.' }),
    subscriptionCancelUrl: Type.Optional(
      Type.String({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  },
  { ref: 'VippsInfo', additionalProperties: false },
)

export type VippsInfo = Static<typeof VippsInfoSchema>

export const WeChatPayInfoSchema = Type.Object(
  {
    contactPersonName: Type.String({
      description: 'The name of the contact person from merchant support.',
    }),
    email: Type.String({ description: 'The email address of merchant support.' }),
  },
  { ref: 'WeChatPayInfo', additionalProperties: false },
)

export type WeChatPayInfo = Static<typeof WeChatPayInfoSchema>

export const WeChatPayPosInfoSchema = Type.Object(
  {
    contactPersonName: Type.String({
      description: 'The name of the contact person from merchant support.',
    }),
    email: Type.String({ description: 'The email address of merchant support.' }),
  },
  { ref: 'WeChatPayPosInfo', additionalProperties: false },
)

export type WeChatPayPosInfo = Static<typeof WeChatPayPosInfoSchema>

export const PaymentMethodSetupInfoSchema = Type.Object(
  {
    accel: Type.Optional(AccelInfoSchema),
    affirm: Type.Optional(AffirmInfoSchema),
    afterpayTouch: Type.Optional(AfterpayTouchInfoSchema),
    alipayPlus: Type.Optional(AlipayPlusInfoSchema),
    amex: Type.Optional(AmexInfoSchema),
    ancv: Type.Optional(AncvInfoSchema),
    applePay: Type.Optional(ApplePayInfoSchema),
    bcmc: Type.Optional(BcmcInfoSchema),
    boncard: Type.Optional(BoncardInfoSchema),
    businessLineId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: Type.Optional(CarnetInfoSchema),
    cartesBancaires: Type.Optional(CartesBancairesInfoSchema),
    clearpay: Type.Optional(ClearpayInfoSchema),
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Type.Optional(GenericPmWithTdiInfoSchema),
    currencies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: Type.Optional(DinersInfoSchema),
    discover: Type.Optional(GenericPmWithTdiInfoSchema),
    ebt: Type.Optional(EbtInfoSchema),
    eft_directdebit_CA: Type.Optional(GenericPmWithTdiInfoSchema),
    eftpos_australia: Type.Optional(GenericPmWithTdiInfoSchema),
    girocard: Type.Optional(GenericPmWithTdiInfoSchema),
    givex: Type.Optional(GivexInfoSchema),
    googlePay: Type.Optional(GooglePayInfoSchema),
    ideal: Type.Optional(GenericPmWithTdiInfoSchema),
    interac_card: Type.Optional(GenericPmWithTdiInfoSchema),
    jcb: Type.Optional(JCBInfoSchema),
    klarna: Type.Optional(KlarnaInfoSchema),
    maestro: Type.Optional(GenericPmWithTdiInfoSchema),
    maestro_usa: Type.Optional(GenericPmWithTdiInfoSchema),
    mc: Type.Optional(GenericPmWithTdiInfoSchema),
    mealVoucher_FR: Type.Optional(MealVoucherFRInfoSchema),
    nyce: Type.Optional(NyceInfoSchema),
    paybybank_plaid: Type.Optional(PayByBankPlaidInfoSchema),
    paybybank_plaid_ca: Type.Optional(PayByBankPlaidInfoSchema),
    payme: Type.Optional(PayMeInfoSchema),
    paypal: Type.Optional(PayPalInfoSchema),
    payto: Type.Optional(PayToInfoSchema),
    pix: Type.Optional(PixInfoSchema),
    pulse: Type.Optional(PulseInfoSchema),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: Type.Optional(SepaDirectDebitInfoSchema),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('eCommerce'),
          Type.Literal('pos'),
          Type.Literal('moto'),
          Type.Literal('contAuth'),
        ],
        {
          description:
            'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
        },
      ),
    ),
    sodexo: Type.Optional(SodexoInfoSchema),
    sofort: Type.Optional(SofortInfoSchema),
    star: Type.Optional(StarInfoSchema),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: Type.Optional(SvsInfoSchema),
    swish: Type.Optional(SwishInfoSchema),
    ticket: Type.Optional(TicketInfoSchema),
    twint: Type.Optional(TwintInfoSchema),
    type: Type.Union(
      [
        Type.Literal('abrapetite'),
        Type.Literal('abrapetite_credit'),
        Type.Literal('abrapetite_debit'),
        Type.Literal('abrapetite_prepaid'),
        Type.Literal('accel'),
        Type.Literal('ach'),
        Type.Literal('affirm'),
        Type.Literal('afterpaytouch'),
        Type.Literal('alelo'),
        Type.Literal('alipay'),
        Type.Literal('alipay_hk'),
        Type.Literal('alipay_plus'),
        Type.Literal('alipay_plus_alipay_cn'),
        Type.Literal('alipay_plus_alipay_hk'),
        Type.Literal('alipay_plus_dana'),
        Type.Literal('alipay_plus_gcash'),
        Type.Literal('alipay_plus_kakaopay'),
        Type.Literal('alipay_plus_kplus'),
        Type.Literal('alipay_plus_naverpay'),
        Type.Literal('alipay_plus_rabbitlinepay'),
        Type.Literal('alipay_plus_tosspay'),
        Type.Literal('alipay_plus_touchngo'),
        Type.Literal('alipay_plus_truemoney'),
        Type.Literal('alipay_wap'),
        Type.Literal('amex'),
        Type.Literal('ancv'),
        Type.Literal('applepay'),
        Type.Literal('avancard'),
        Type.Literal('avancard_credit'),
        Type.Literal('avancard_debit'),
        Type.Literal('banese_card'),
        Type.Literal('banese_card_credit'),
        Type.Literal('banese_card_debit'),
        Type.Literal('banese_card_prepaid'),
        Type.Literal('bcmc'),
        Type.Literal('blik'),
        Type.Literal('blik_pos'),
        Type.Literal('boncard'),
        Type.Literal('br_schemes'),
        Type.Literal('carnet'),
        Type.Literal('cartebancaire'),
        Type.Literal('cashapp'),
        Type.Literal('clearpay'),
        Type.Literal('clicktopay'),
        Type.Literal('cooper'),
        Type.Literal('cooper_credit'),
        Type.Literal('cooper_debit'),
        Type.Literal('cooper_food_debit'),
        Type.Literal('cooper_meal_debit'),
        Type.Literal('cooper_prepaid'),
        Type.Literal('cooper_private_credit'),
        Type.Literal('cooper_retail_credit'),
        Type.Literal('credtodos'),
        Type.Literal('credtodos_private_credit'),
        Type.Literal('credtodos_private_debit'),
        Type.Literal('cup'),
        Type.Literal('diners'),
        Type.Literal('directdebit_GB'),
        Type.Literal('discover'),
        Type.Literal('ebanking_FI'),
        Type.Literal('ebt'),
        Type.Literal('eft_directdebit_CA'),
        Type.Literal('eftpos_australia'),
        Type.Literal('elo'),
        Type.Literal('elocredit'),
        Type.Literal('elodebit'),
        Type.Literal('girocard'),
        Type.Literal('givex'),
        Type.Literal('googlepay'),
        Type.Literal('green_card'),
        Type.Literal('green_card_credit'),
        Type.Literal('green_card_debit'),
        Type.Literal('green_card_food_prepaid'),
        Type.Literal('green_card_meal_prepaid'),
        Type.Literal('green_card_prepaid'),
        Type.Literal('hiper'),
        Type.Literal('hipercard'),
        Type.Literal('ideal'),
        Type.Literal('interac_card'),
        Type.Literal('jcb'),
        Type.Literal('klarna'),
        Type.Literal('klarna_account'),
        Type.Literal('klarna_b2b'),
        Type.Literal('klarna_paynow'),
        Type.Literal('le_card'),
        Type.Literal('le_card_credit'),
        Type.Literal('le_card_debit'),
        Type.Literal('maestro'),
        Type.Literal('maestro_usa'),
        Type.Literal('maxifrota'),
        Type.Literal('maxifrota_prepaid'),
        Type.Literal('mbway'),
        Type.Literal('mc'),
        Type.Literal('mcdebit'),
        Type.Literal('mealVoucher_FR'),
        Type.Literal('megaleve'),
        Type.Literal('megaleve_credit'),
        Type.Literal('megaleve_debit'),
        Type.Literal('mobilepay'),
        Type.Literal('multibanco'),
        Type.Literal('nutricash'),
        Type.Literal('nutricash_prepaid'),
        Type.Literal('nyce'),
        Type.Literal('onlineBanking_PL'),
        Type.Literal('paybybank'),
        Type.Literal('paybybank_plaid'),
        Type.Literal('paybybank_plaid_ca'),
        Type.Literal('payme'),
        Type.Literal('payme_pos'),
        Type.Literal('paynow'),
        Type.Literal('paynow_pos'),
        Type.Literal('paypal'),
        Type.Literal('payto'),
        Type.Literal('personal_card'),
        Type.Literal('personal_card_credit'),
        Type.Literal('personal_card_debit'),
        Type.Literal('pix'),
        Type.Literal('pulse'),
        Type.Literal('romcard'),
        Type.Literal('romcard_credit'),
        Type.Literal('romcard_debit'),
        Type.Literal('senff'),
        Type.Literal('senff_credit'),
        Type.Literal('sepadirectdebit'),
        Type.Literal('sodexo'),
        Type.Literal('star'),
        Type.Literal('svs'),
        Type.Literal('swish'),
        Type.Literal('ticket'),
        Type.Literal('todo_giftcard'),
        Type.Literal('trustly'),
        Type.Literal('twint'),
        Type.Literal('twint_pos'),
        Type.Literal('up_brazil'),
        Type.Literal('up_brazil_credit'),
        Type.Literal('up_brazil_debit'),
        Type.Literal('up_brazil_prepaid'),
        Type.Literal('vale_refeicao'),
        Type.Literal('vale_refeicao_prepaid'),
        Type.Literal('valuelink'),
        Type.Literal('vegas_card'),
        Type.Literal('vegas_card_credit'),
        Type.Literal('vegas_card_debit'),
        Type.Literal('vero_card'),
        Type.Literal('vero_card_credit'),
        Type.Literal('vero_card_debit'),
        Type.Literal('vero_card_prepaid'),
        Type.Literal('vipps'),
        Type.Literal('visa'),
        Type.Literal('visadebit'),
        Type.Literal('vpay'),
        Type.Literal('wechatpay'),
        Type.Literal('wechatpay_pos'),
        Type.Literal('wero'),
      ],
      {
        description:
          'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
      },
    ),
    valuelink: Type.Optional(ValuelinkInfoSchema),
    vipps: Type.Optional(VippsInfoSchema),
    visa: Type.Optional(GenericPmWithTdiInfoSchema),
    wechatpay: Type.Optional(WeChatPayInfoSchema),
    wechatpay_pos: Type.Optional(WeChatPayPosInfoSchema),
  },
  { ref: 'PaymentMethodSetupInfo', additionalProperties: false },
)

export type PaymentMethodSetupInfo = Static<typeof PaymentMethodSetupInfoSchema>

export const PayoutSettingsSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: Type.Optional(
      Type.String({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    id: Type.String({ description: 'The unique identifier of the payout setting.' }),
    priority: Type.Optional(
      Type.Union([Type.Literal('first'), Type.Literal('normal'), Type.Literal('urgent')], {
        description:
          'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
      }),
    ),
    transferInstrumentId: Type.String({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('invalid'),
          Type.Literal('pending'),
          Type.Literal('rejected'),
          Type.Literal('valid'),
        ],
        {
          description:
            'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
        },
      ),
    ),
  },
  { ref: 'PayoutSettings', additionalProperties: false },
)

export type PayoutSettings = Static<typeof PayoutSettingsSchema>

export const PayoutSettingsRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: Type.Optional(
      Type.String({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    transferInstrumentId: Type.String({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
  },
  { ref: 'PayoutSettingsRequest', additionalProperties: false },
)

export type PayoutSettingsRequest = Static<typeof PayoutSettingsRequestSchema>

export const PayoutSettingsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(PayoutSettingsSchema, { description: 'The list of payout accounts.' }),
    ),
  },
  { ref: 'PayoutSettingsResponse', additionalProperties: false },
)

export type PayoutSettingsResponse = Static<typeof PayoutSettingsResponseSchema>

export const ProfileSchema = Type.Object(
  {
    authType: Type.String({
      description:
        'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
    }),
    autoWifi: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
      }),
    ),
    bssType: Type.String({
      description:
        'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
    }),
    channel: Type.Optional(
      Type.Integer({
        description:
          'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
      }),
    ),
    defaultProfile: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
      }),
    ),
    domainSuffix: Type.Optional(
      Type.String({
        description:
          'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
      }),
    ),
    eap: Type.Optional(
      Type.String({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
      }),
    ),
    eapCaCert: Type.Optional(FileSchema),
    eapClientCert: Type.Optional(FileSchema),
    eapClientKey: Type.Optional(FileSchema),
    eapClientPwd: Type.Optional(
      Type.String({
        description:
          'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
      }),
    ),
    eapIdentity: Type.Optional(
      Type.String({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    eapIntermediateCert: Type.Optional(FileSchema),
    eapPwd: Type.Optional(
      Type.String({
        description:
          'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    hiddenSsid: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Your name for the Wi-Fi profile.' })),
    psk: Type.Optional(
      Type.String({
        description:
          'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
      }),
    ),
    ssid: Type.String({ description: 'The name of the wireless network.' }),
    wsec: Type.String({
      description:
        'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
    }),
  },
  { ref: 'Profile', additionalProperties: false },
)

export type Profile = Static<typeof ProfileSchema>

export const PulseUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'PulseUpdateInfo', additionalProperties: false },
)

export type PulseUpdateInfo = Static<typeof PulseUpdateInfoSchema>

export const ReceiptOptionsSchema = Type.Object(
  {
    headerLine1: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The text of the first header line to be shown on the receipt.',
      }),
    ),
    headerLine2: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The text of the second header line to be shown on the receipt.',
      }),
    ),
    logo: Type.Optional(
      Type.String({
        maxLength: 350000,
        description:
          'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
      }),
    ),
    promptBeforePrinting: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether a screen appears asking if you want to print the shopper receipt.',
      }),
    ),
    qrCodeData: Type.Optional(
      Type.String({
        description:
          'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
      }),
    ),
  },
  { ref: 'ReceiptOptions', additionalProperties: false },
)

export type ReceiptOptions = Static<typeof ReceiptOptionsSchema>

export const ReceiptPrintingSchema = Type.Object(
  {
    merchantApproved: Type.Optional(
      Type.Boolean({ description: 'Print a merchant receipt when the payment is approved.' }),
    ),
    merchantCancelled: Type.Optional(
      Type.Boolean({ description: 'Print a merchant receipt when the transaction is cancelled.' }),
    ),
    merchantCaptureApproved: Type.Optional(
      Type.Boolean({
        description: 'Print a merchant receipt when capturing the payment is approved.',
      }),
    ),
    merchantCaptureRefused: Type.Optional(
      Type.Boolean({
        description: 'Print a merchant receipt when capturing the payment is refused.',
      }),
    ),
    merchantRefundApproved: Type.Optional(
      Type.Boolean({ description: 'Print a merchant receipt when the refund is approved.' }),
    ),
    merchantRefundRefused: Type.Optional(
      Type.Boolean({ description: 'Print a merchant receipt when the refund is refused.' }),
    ),
    merchantRefused: Type.Optional(
      Type.Boolean({ description: 'Print a merchant receipt when the payment is refused.' }),
    ),
    merchantVoid: Type.Optional(
      Type.Boolean({
        description: 'Print a merchant receipt when a previous transaction is voided.',
      }),
    ),
    shopperApproved: Type.Optional(
      Type.Boolean({ description: 'Print a shopper receipt when the payment is approved.' }),
    ),
    shopperCancelled: Type.Optional(
      Type.Boolean({ description: 'Print a shopper receipt when the transaction is cancelled.' }),
    ),
    shopperCaptureApproved: Type.Optional(
      Type.Boolean({
        description: 'Print a shopper receipt when capturing the payment is approved.',
      }),
    ),
    shopperCaptureRefused: Type.Optional(
      Type.Boolean({
        description: 'Print a shopper receipt when capturing the payment is refused.',
      }),
    ),
    shopperRefundApproved: Type.Optional(
      Type.Boolean({ description: 'Print a shopper receipt when the refund is approved.' }),
    ),
    shopperRefundRefused: Type.Optional(
      Type.Boolean({ description: 'Print a shopper receipt when the refund is refused.' }),
    ),
    shopperRefused: Type.Optional(
      Type.Boolean({ description: 'Print a shopper receipt when the payment is refused.' }),
    ),
    shopperVoid: Type.Optional(
      Type.Boolean({
        description: 'Print a shopper receipt when a previous transaction is voided.',
      }),
    ),
  },
  { ref: 'ReceiptPrinting', additionalProperties: false },
)

export type ReceiptPrinting = Static<typeof ReceiptPrintingSchema>

export const ReferencedSchema = Type.Object(
  {
    enableStandaloneRefunds: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether referenced refunds are enabled on the standalone terminal.',
      }),
    ),
  },
  { ref: 'Referenced', additionalProperties: false },
)

export type Referenced = Static<typeof ReferencedSchema>

export const UnreferencedSchema = Type.Object(
  {
    enableUnreferencedRefunds: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
      }),
    ),
  },
  { ref: 'Unreferenced', additionalProperties: false },
)

export type Unreferenced = Static<typeof UnreferencedSchema>

export const RefundsSchema = Type.Object(
  { referenced: Type.Optional(ReferencedSchema), unreferenced: Type.Optional(UnreferencedSchema) },
  { ref: 'Refunds', additionalProperties: false },
)

export type Refunds = Static<typeof RefundsSchema>

export const ReleaseUpdateDetailsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ReleaseUpdate', {
        description: 'Type of terminal action: Update Release.',
        default: 'ReleaseUpdate',
      }),
    ),
    updateAtFirstMaintenanceCall: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
      }),
    ),
  },
  { ref: 'ReleaseUpdateDetails', additionalProperties: false },
)

export type ReleaseUpdateDetails = Static<typeof ReleaseUpdateDetailsSchema>

export const ReprocessAndroidAppResponseSchema = Type.Object(
  { Message: Type.Optional(Type.String({ description: 'The result of the reprocess.' })) },
  { ref: 'ReprocessAndroidAppResponse', additionalProperties: false },
)

export type ReprocessAndroidAppResponse = Static<typeof ReprocessAndroidAppResponseSchema>

export const RequestActivationResponseSchema = Type.Object(
  {
    companyId: Type.Optional(
      Type.String({ description: 'The unique identifier of the company account.' }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the merchant account you requested to activate.',
      }),
    ),
  },
  { ref: 'RequestActivationResponse', additionalProperties: false },
)

export type RequestActivationResponse = Static<typeof RequestActivationResponseSchema>

export const RestServiceErrorSchema = Type.Object(
  {
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Type.String({ description: 'A code that identifies the problem type.' }),
    instance: Type.Optional(
      Type.String({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Type.Optional(JSONObjectSchema),
    status: Type.Integer({ description: 'The HTTP status code.' }),
    title: Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: Type.String({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  },
  { ref: 'RestServiceError', additionalProperties: false },
)

export type RestServiceError = Static<typeof RestServiceErrorSchema>

export const UninstallAndroidAppDetailsSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({ description: 'The unique identifier of the app to be uninstalled.' }),
    ),
    type: Type.Optional(
      Type.Literal('UninstallAndroidApp', {
        description: 'Type of terminal action: Uninstall an Android app.',
        default: 'UninstallAndroidApp',
      }),
    ),
  },
  { ref: 'UninstallAndroidAppDetails', additionalProperties: false },
)

export type UninstallAndroidAppDetails = Static<typeof UninstallAndroidAppDetailsSchema>

export const UninstallAndroidCertificateDetailsSchema = Type.Object(
  {
    certificateId: Type.Optional(
      Type.String({ description: 'The unique identifier of the certificate to be uninstalled.' }),
    ),
    type: Type.Optional(
      Type.Literal('UninstallAndroidCertificate', {
        description: 'Type of terminal action: Uninstall an Android certificate.',
        default: 'UninstallAndroidCertificate',
      }),
    ),
  },
  { ref: 'UninstallAndroidCertificateDetails', additionalProperties: false },
)

export type UninstallAndroidCertificateDetails = Static<
  typeof UninstallAndroidCertificateDetailsSchema
>

export const ScheduleTerminalActionsRequestSchema = Type.Object(
  {
    actionDetails: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            ForceRebootDetailsSchema,
            Type.Object({ type: Type.Literal('ForceReboot') }),
          ]),
          Type.Intersect([
            InstallAndroidAppDetailsSchema,
            Type.Object({ type: Type.Literal('InstallAndroidApp') }),
          ]),
          Type.Intersect([
            InstallAndroidCertificateDetailsSchema,
            Type.Object({ type: Type.Literal('InstallAndroidCertificate') }),
          ]),
          Type.Intersect([
            ReleaseUpdateDetailsSchema,
            Type.Object({ type: Type.Literal('ReleaseUpdate') }),
          ]),
          Type.Intersect([
            UninstallAndroidAppDetailsSchema,
            Type.Object({ type: Type.Literal('UninstallAndroidApp') }),
          ]),
          Type.Intersect([
            UninstallAndroidCertificateDetailsSchema,
            Type.Object({ type: Type.Literal('UninstallAndroidCertificate') }),
          ]),
        ],
        { description: 'Information about the action to take.' },
      ),
    ),
    scheduledAt: Type.Optional(
      Type.String({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
      }),
    ),
  },
  { ref: 'ScheduleTerminalActionsRequest', additionalProperties: false },
)

export type ScheduleTerminalActionsRequest = Static<typeof ScheduleTerminalActionsRequestSchema>

export const TerminalActionScheduleDetailSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the action on the specified terminal.' }),
    ),
    terminalId: Type.Optional(
      Type.String({ description: 'The unique ID of the terminal that the action applies to.' }),
    ),
  },
  { ref: 'TerminalActionScheduleDetail', additionalProperties: false },
)

export type TerminalActionScheduleDetail = Static<typeof TerminalActionScheduleDetailSchema>

export const ScheduleTerminalActionsResponseSchema = Type.Object(
  {
    actionDetails: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            ForceRebootDetailsSchema,
            Type.Object({ type: Type.Literal('ForceReboot') }),
          ]),
          Type.Intersect([
            InstallAndroidAppDetailsSchema,
            Type.Object({ type: Type.Literal('InstallAndroidApp') }),
          ]),
          Type.Intersect([
            InstallAndroidCertificateDetailsSchema,
            Type.Object({ type: Type.Literal('InstallAndroidCertificate') }),
          ]),
          Type.Intersect([
            ReleaseUpdateDetailsSchema,
            Type.Object({ type: Type.Literal('ReleaseUpdate') }),
          ]),
          Type.Intersect([
            UninstallAndroidAppDetailsSchema,
            Type.Object({ type: Type.Literal('UninstallAndroidApp') }),
          ]),
          Type.Intersect([
            UninstallAndroidCertificateDetailsSchema,
            Type.Object({ type: Type.Literal('UninstallAndroidCertificate') }),
          ]),
        ],
        { description: 'Information about the action to take.' },
      ),
    ),
    items: Type.Optional(
      Type.Array(TerminalActionScheduleDetailSchema, {
        description:
          'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
      }),
    ),
    scheduledAt: Type.Optional(
      Type.String({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalsWithErrors: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
      }),
    ),
    totalErrors: Type.Optional(
      Type.Integer({
        description: 'The number of terminals for which scheduling the action failed.',
      }),
    ),
    totalScheduled: Type.Optional(
      Type.Integer({
        description:
          "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
      }),
    ),
  },
  { ref: 'ScheduleTerminalActionsResponse', additionalProperties: false },
)

export type ScheduleTerminalActionsResponse = Static<typeof ScheduleTerminalActionsResponseSchema>

export const SepaDirectDebitUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'SepaDirectDebitUpdateInfo', additionalProperties: false },
)

export type SepaDirectDebitUpdateInfo = Static<typeof SepaDirectDebitUpdateInfoSchema>

export const SettingsSchema = Type.Object(
  {
    band: Type.Optional(
      Type.String({
        description:
          'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
      }),
    ),
    roaming: Type.Optional(
      Type.Boolean({ description: 'Indicates whether roaming is enabled on the terminals.' }),
    ),
    timeout: Type.Optional(
      Type.Integer({ description: 'The connection time-out in seconds. Minimum value: 0.' }),
    ),
  },
  { ref: 'Settings', additionalProperties: false },
)

export type Settings = Static<typeof SettingsSchema>

export const ShippingLocationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    contact: Type.Optional(ContactSchema),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The unique name of the shipping location.' })),
  },
  { ref: 'ShippingLocation', additionalProperties: false },
)

export type ShippingLocation = Static<typeof ShippingLocationSchema>

export const ShippingLocationsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ShippingLocationSchema, {
        description: 'Physical locations where orders can be shipped to.',
      }),
    ),
  },
  { ref: 'ShippingLocationsResponse', additionalProperties: false },
)

export type ShippingLocationsResponse = Static<typeof ShippingLocationsResponseSchema>

export const SignatureSchema = Type.Object(
  {
    askSignatureOnScreen: Type.Optional(
      Type.Boolean({
        description:
          'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
      }),
    ),
    deviceName: Type.Optional(Type.String({ description: 'Name that identifies the terminal.' })),
    deviceSlogan: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Slogan shown on the start screen of the device.',
      }),
    ),
    skipSignature: Type.Optional(
      Type.Boolean({
        description:
          'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
      }),
    ),
  },
  { ref: 'Signature', additionalProperties: false },
)

export type Signature = Static<typeof SignatureSchema>

export const SplitDccSchema = Type.Object(
  { accountHolderPercentage: Type.Optional(Type.Integer()) },
  { ref: 'SplitDcc', additionalProperties: false },
)

export type SplitDcc = Static<typeof SplitDccSchema>

export const SplitConfigurationLogicSchema = Type.Object(
  {
    acquiringFees: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    additionalCommission: Type.Optional(AdditionalCommissionSchema),
    adyenCommission: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    adyenFees: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    adyenMarkup: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    chargeback: Type.Optional(
      Type.Union(
        [
          Type.Literal('deductFromLiableAccount'),
          Type.Literal('deductFromOneBalanceAccount'),
          Type.Literal('deductAccordingToSplitRatio'),
        ],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
        },
      ),
    ),
    chargebackCostAllocation: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        },
      ),
    ),
    commission: CommissionSchema,
    dcc: Type.Optional(SplitDccSchema),
    interchange: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    paymentFee: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
        },
      ),
    ),
    refund: Type.Optional(
      Type.Union(
        [
          Type.Literal('deductFromLiableAccount'),
          Type.Literal('deductFromOneBalanceAccount'),
          Type.Literal('deductAccordingToSplitRatio'),
        ],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
        },
      ),
    ),
    refundCostAllocation: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        },
      ),
    ),
    remainder: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
    schemeFee: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    splitLogicId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      }),
    ),
    tip: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
  },
  { ref: 'SplitConfigurationLogic', additionalProperties: false },
)

export type SplitConfigurationLogic = Static<typeof SplitConfigurationLogicSchema>

export const SplitConfigurationRuleSchema = Type.Object(
  {
    cardRegion: Type.Optional(
      Type.Union(
        [
          Type.Literal('international'),
          Type.Literal('intraEEA'),
          Type.Literal('intraRegional'),
          Type.Literal('interRegional'),
          Type.Literal('domestic'),
          Type.Literal('ANY'),
        ],
        {
          description:
            'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
        },
      ),
    ),
    cardUsageType: Type.Optional(
      Type.Union([Type.Literal('commercial'), Type.Literal('consumer'), Type.Literal('ANY')], {
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      }),
    ),
    currency: Type.String({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: Type.Union(
      [
        Type.Literal('charged'),
        Type.Literal('credit'),
        Type.Literal('debit'),
        Type.Literal('deferred_debit'),
        Type.Literal('prepaid'),
        Type.Literal('ANY'),
      ],
      {
        description:
          'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
      },
    ),
    paymentMethod: Type.String({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    ruleId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the split configuration rule.',
        readOnly: true,
      }),
    ),
    shopperInteraction: Type.Union(
      [
        Type.Literal('Ecommerce'),
        Type.Literal('ContAuth'),
        Type.Literal('Moto'),
        Type.Literal('POS'),
        Type.Literal('ANY'),
      ],
      {
        description:
          'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
      },
    ),
    splitLogic: SplitConfigurationLogicSchema,
  },
  { ref: 'SplitConfigurationRule', additionalProperties: false },
)

export type SplitConfigurationRule = Static<typeof SplitConfigurationRuleSchema>

export const SplitConfigurationSchema = Type.Object(
  {
    description: Type.String({
      maxLength: 300,
      description: 'Your description for the split configuration.',
    }),
    rules: Type.Array(SplitConfigurationRuleSchema, {
      description: 'Array of rules that define the split configuration behavior.',
    }),
    splitConfigurationId: Type.Optional(
      Type.String({ description: 'Unique identifier of the split configuration.', readOnly: true }),
    ),
  },
  { ref: 'SplitConfiguration', additionalProperties: false },
)

export type SplitConfiguration = Static<typeof SplitConfigurationSchema>

export const SplitConfigurationListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(SplitConfigurationSchema, {
        description:
          'List of split configurations applied to the stores under the merchant account.',
      }),
    ),
  },
  { ref: 'SplitConfigurationList', additionalProperties: false },
)

export type SplitConfigurationList = Static<typeof SplitConfigurationListSchema>

export const StandaloneSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
      }),
    ),
    enableGratuities: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
      }),
    ),
    enableStandalone: Type.Optional(Type.Boolean({ description: 'Enable standalone mode.' })),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
      }),
    ),
  },
  { ref: 'Standalone', additionalProperties: false },
)

export type Standalone = Static<typeof StandaloneSchema>

export const StarUpdateInfoSchema = Type.Object(
  { transactionDescription: Type.Optional(TransactionDescriptionInfoSchema) },
  { ref: 'StarUpdateInfo', additionalProperties: false },
)

export type StarUpdateInfo = Static<typeof StarUpdateInfoSchema>

export const SupportedCardTypesSchema = Type.Object(
  {
    credit: Type.Optional(Type.Boolean({ description: 'Set to **true** to accept credit cards.' })),
    debit: Type.Optional(Type.Boolean({ description: 'Set to **true** to accept debit cards.' })),
    deferredDebit: Type.Optional(
      Type.Boolean({ description: 'Set to **true** to accept cards that allow deferred debit.' }),
    ),
    prepaid: Type.Optional(
      Type.Boolean({ description: 'Set to **true** to accept prepaid cards.' }),
    ),
    unknown: Type.Optional(
      Type.Boolean({
        description:
          "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
      }),
    ),
  },
  { ref: 'SupportedCardTypes', additionalProperties: false },
)

export type SupportedCardTypes = Static<typeof SupportedCardTypesSchema>

export const StoreAndForwardSchema = Type.Object(
  {
    maxAmount: Type.Optional(
      Type.Array(MinorUnitsMonetaryValueSchema, {
        description:
          'The maximum amount that the terminal accepts for a single store-and-forward payment.',
      }),
    ),
    maxPayments: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
      }),
    ),
    supportedCardTypes: Type.Optional(SupportedCardTypesSchema),
  },
  { ref: 'StoreAndForward', additionalProperties: false },
)

export type StoreAndForward = Static<typeof StoreAndForwardSchema>

export const StoreCreationRequestSchema = Type.Object(
  {
    address: StoreLocationSchema,
    businessLineIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Type.String({ description: 'Your description of the store.' }),
    externalReferenceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: Type.Optional(LocalizedInformationSchema),
    phoneNumber: Type.String({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: Type.Optional(
      Type.String({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: Type.String({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: Type.Optional(StoreSplitConfigurationSchema),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'StoreCreationRequest', additionalProperties: false },
)

export type StoreCreationRequest = Static<typeof StoreCreationRequestSchema>

export const StoreCreationWithMerchantCodeRequestSchema = Type.Object(
  {
    address: StoreLocationSchema,
    businessLineIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Type.String({ description: 'Your description of the store.' }),
    externalReferenceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: Type.Optional(LocalizedInformationSchema),
    merchantId: Type.String({
      description: 'The unique identifier of the merchant account that the store belongs to.',
    }),
    phoneNumber: Type.String({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: Type.Optional(
      Type.String({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: Type.String({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: Type.Optional(StoreSplitConfigurationSchema),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'StoreCreationWithMerchantCodeRequest', additionalProperties: false },
)

export type StoreCreationWithMerchantCodeRequest = Static<
  typeof StoreCreationWithMerchantCodeRequestSchema
>

export const SurchargeSchema = Type.Object(
  {
    askConfirmation: Type.Optional(
      Type.Boolean({
        description: 'Show the surcharge details on the terminal, so the shopper can confirm.',
      }),
    ),
    configurations: Type.Optional(
      Type.Array(ConfigurationSchema, {
        description:
          'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
      }),
    ),
    disclosureOnPresentCard: Type.Optional(
      Type.Boolean({
        description:
          'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
        deprecated: true,
      }),
    ),
    excludeGratuityFromSurcharge: Type.Optional(
      Type.Boolean({ description: 'Exclude the tip amount from the surcharge calculation.' }),
    ),
  },
  { ref: 'Surcharge', additionalProperties: false },
)

export type Surcharge = Static<typeof SurchargeSchema>

export const TapToPaySchema = Type.Object(
  {
    merchantDisplayName: Type.Optional(
      Type.String({
        description: 'The text shown on the screen during the Tap to Pay transaction.',
      }),
    ),
  },
  { ref: 'TapToPay', additionalProperties: false },
)

export type TapToPay = Static<typeof TapToPaySchema>

export const TerminalInstructionsSchema = Type.Object(
  {
    adyenAppRestart: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
      }),
    ),
  },
  { ref: 'TerminalInstructions', additionalProperties: false },
)

export type TerminalInstructions = Static<typeof TerminalInstructionsSchema>

export const TerminalModelsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(IdNameSchema, {
        description: 'The terminal models that the API credential has access to.',
      }),
    ),
  },
  { ref: 'TerminalModelsResponse', additionalProperties: false },
)

export type TerminalModelsResponse = Static<typeof TerminalModelsResponseSchema>

export const TerminalOrderSchema = Type.Object(
  {
    billingEntity: Type.Optional(BillingEntitySchema),
    customerOrderReference: Type.Optional(
      Type.String({
        description:
          'The merchant-defined purchase order number. This will be printed on the packing list.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the order.' })),
    items: Type.Optional(
      Type.Array(OrderItemSchema, { description: 'The products included in the order.' }),
    ),
    orderDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
      }),
    ),
    shippingLocation: Type.Optional(ShippingLocationSchema),
    status: Type.Optional(Type.String({ description: 'The processing status of the order.' })),
    trackingUrl: Type.Optional(
      Type.String({
        description: 'The URL, provided by the carrier company, where the shipment can be tracked.',
      }),
    ),
  },
  { ref: 'TerminalOrder', additionalProperties: false },
)

export type TerminalOrder = Static<typeof TerminalOrderSchema>

export const TerminalOrderRequestSchema = Type.Object(
  {
    billingEntityId: Type.Optional(
      Type.String({
        description:
          'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
      }),
    ),
    customerOrderReference: Type.Optional(
      Type.String({ description: 'The merchant-defined purchase order reference.' }),
    ),
    items: Type.Optional(
      Type.Array(OrderItemSchema, { description: 'The products included in the order.' }),
    ),
    orderType: Type.Optional(Type.String({ description: 'Type of order' })),
    shippingLocationId: Type.Optional(
      Type.String({
        description: 'The identification of the shipping location to use for the order.',
      }),
    ),
    taxId: Type.Optional(Type.String({ description: 'The tax number of the billing entity.' })),
  },
  { ref: 'TerminalOrderRequest', additionalProperties: false },
)

export type TerminalOrderRequest = Static<typeof TerminalOrderRequestSchema>

export const TerminalOrdersResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(TerminalOrderSchema, {
        description: 'List of orders for payment terminal packages and parts.',
      }),
    ),
  },
  { ref: 'TerminalOrdersResponse', additionalProperties: false },
)

export type TerminalOrdersResponse = Static<typeof TerminalOrdersResponseSchema>

export const TerminalProductPriceSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    value: Type.Optional(Type.Number({ description: 'The price of the item.' })),
  },
  { ref: 'TerminalProductPrice', additionalProperties: false },
)

export type TerminalProductPrice = Static<typeof TerminalProductPriceSchema>

export const TerminalProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Information about items included and integration options.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the product.' })),
    itemsIncluded: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of parts included in the terminal package.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The descriptive name of the product.' })),
    price: Type.Optional(TerminalProductPriceSchema),
  },
  { ref: 'TerminalProduct', additionalProperties: false },
)

export type TerminalProduct = Static<typeof TerminalProductSchema>

export const TerminalProductsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(TerminalProductSchema, { description: 'Terminal products that can be ordered.' }),
    ),
  },
  { ref: 'TerminalProductsResponse', additionalProperties: false },
)

export type TerminalProductsResponse = Static<typeof TerminalProductsResponseSchema>

export const TerminalReassignmentRequestSchema = Type.Object(
  {
    companyId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: Type.Optional(
      Type.Boolean({
        description:
          'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  },
  { ref: 'TerminalReassignmentRequest', additionalProperties: false },
)

export type TerminalReassignmentRequest = Static<typeof TerminalReassignmentRequestSchema>

export const TimeoutsSchema = Type.Object(
  {
    fromActiveToSleep: Type.Optional(
      Type.Integer({
        description:
          'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
      }),
    ),
  },
  { ref: 'Timeouts', additionalProperties: false },
)

export type Timeouts = Static<typeof TimeoutsSchema>

export const WifiProfilesSchema = Type.Object(
  {
    profiles: Type.Optional(
      Type.Array(ProfileSchema, { description: 'List of remote Wi-Fi profiles.' }),
    ),
    settings: Type.Optional(SettingsSchema),
  },
  { ref: 'WifiProfiles', additionalProperties: false },
)

export type WifiProfiles = Static<typeof WifiProfilesSchema>

export const TerminalSettingsSchema = Type.Object(
  {
    cardholderReceipt: Type.Optional(Type.Union([CardholderReceiptSchema, Type.Null()])),
    connectivity: Type.Optional(Type.Union([ConnectivitySchema, Type.Null()])),
    dcc: Type.Optional(Type.Union([DccSchema, Type.Null()])),
    gratuities: Type.Optional(
      Type.Union([
        Type.Array(GratuitySchema, {
          description:
            'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
        }),
        Type.Null(),
      ]),
    ),
    hardware: Type.Optional(Type.Union([HardwareSchema, Type.Null()])),
    homeScreen: Type.Optional(Type.Union([HomeScreenSettingsSchema, Type.Null()])),
    kioskMode: Type.Optional(Type.Union([KioskModeSettingsSchema, Type.Null()])),
    localization: Type.Optional(Type.Union([LocalizationSchema, Type.Null()])),
    moto: Type.Optional(Type.Union([MotoSchema, Type.Null()])),
    nexo: Type.Optional(Type.Union([NexoSchema, Type.Null()])),
    offlineProcessing: Type.Optional(Type.Union([OfflineProcessingSchema, Type.Null()])),
    opi: Type.Optional(Type.Union([OpiSchema, Type.Null()])),
    passcodes: Type.Optional(Type.Union([PasscodesSchema, Type.Null()])),
    payAtTable: Type.Optional(Type.Union([PayAtTableSchema, Type.Null()])),
    payment: Type.Optional(Type.Union([PaymentSchema, Type.Null()])),
    receiptOptions: Type.Optional(Type.Union([ReceiptOptionsSchema, Type.Null()])),
    receiptPrinting: Type.Optional(Type.Union([ReceiptPrintingSchema, Type.Null()])),
    refunds: Type.Optional(Type.Union([RefundsSchema, Type.Null()])),
    showCalculatedPercentageTippingAmount: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
        }),
        Type.Null(),
      ]),
    ),
    signature: Type.Optional(Type.Union([SignatureSchema, Type.Null()])),
    skipTipConfirmationOnTerminal: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
        }),
        Type.Null(),
      ]),
    ),
    standalone: Type.Optional(Type.Union([StandaloneSchema, Type.Null()])),
    storeAndForward: Type.Optional(Type.Union([StoreAndForwardSchema, Type.Null()])),
    surcharge: Type.Optional(Type.Union([SurchargeSchema, Type.Null()])),
    tapToPay: Type.Optional(Type.Union([TapToPaySchema, Type.Null()])),
    terminalInstructions: Type.Optional(Type.Union([TerminalInstructionsSchema, Type.Null()])),
    timeouts: Type.Optional(Type.Union([TimeoutsSchema, Type.Null()])),
    wifiProfiles: Type.Optional(Type.Union([WifiProfilesSchema, Type.Null()])),
  },
  { ref: 'TerminalSettings', additionalProperties: false },
)

export type TerminalSettings = Static<typeof TerminalSettingsSchema>

export const TestCompanyWebhookRequestSchema = Type.Object(
  {
    merchantIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
      }),
    ),
    notification: Type.Optional(CustomNotificationSchema),
    types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  },
  { ref: 'TestCompanyWebhookRequest', additionalProperties: false },
)

export type TestCompanyWebhookRequest = Static<typeof TestCompanyWebhookRequestSchema>

export const TestOutputSchema = Type.Object(
  {
    merchantId: Type.Optional(
      Type.String({
        description: 'Unique identifier of the merchant account that the notification is about.',
      }),
    ),
    output: Type.Optional(
      Type.String({
        description:
          'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
      }),
    ),
    requestSent: Type.Optional(
      Type.String({
        description:
          'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
      }),
    ),
    responseCode: Type.Optional(
      Type.String({
        description:
          "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
        examples: ['200'],
      }),
    ),
    responseTime: Type.Optional(
      Type.String({
        description:
          'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
      }),
    ),
    status: Type.String({
      description:
        'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
    }),
  },
  { ref: 'TestOutput', additionalProperties: false },
)

export type TestOutput = Static<typeof TestOutputSchema>

export const TestWebhookRequestSchema = Type.Object(
  {
    notification: Type.Optional(CustomNotificationSchema),
    types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  },
  { ref: 'TestWebhookRequest', additionalProperties: false },
)

export type TestWebhookRequest = Static<typeof TestWebhookRequestSchema>

export const TestWebhookResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(TestOutputSchema, {
        description:
          'List with test results. Each test webhook we send has a list element with the result.',
      }),
    ),
  },
  { ref: 'TestWebhookResponse', additionalProperties: false },
)

export type TestWebhookResponse = Static<typeof TestWebhookResponseSchema>

export const UpdatableAddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The name of the city.' })),
    line1: Type.Optional(Type.String({ description: 'The street address.' })),
    line2: Type.Optional(Type.String({ description: 'Second address line.' })),
    line3: Type.Optional(Type.String({ description: 'Third address line.' })),
    postalCode: Type.Optional(Type.String({ description: 'The postal code.' })),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  },
  { ref: 'UpdatableAddress', additionalProperties: false },
)

export type UpdatableAddress = Static<typeof UpdatableAddressSchema>

export const UpdateCompanyApiCredentialRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Indicates if the API credential is enabled.' }),
    ),
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the API credential.' })),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  },
  { ref: 'UpdateCompanyApiCredentialRequest', additionalProperties: false },
)

export type UpdateCompanyApiCredentialRequest = Static<
  typeof UpdateCompanyApiCredentialRequestSchema
>

export const UpdateCompanyUserRequestSchema = Type.Object(
  {
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Indicates whether this user is active.' })),
    associatedMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the user.' })),
    loginMethod: Type.Optional(
      Type.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: Type.Optional(Name2Schema),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Type.Optional(
      Type.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  },
  { ref: 'UpdateCompanyUserRequest', additionalProperties: false },
)

export type UpdateCompanyUserRequest = Static<typeof UpdateCompanyUserRequestSchema>

export const UpdateCompanyWebhookRequestSchema = Type.Object(
  {
    acceptsExpiredCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: Type.Optional(AdditionalSettingsSchema),
    communicationFormat: Type.Optional(
      Type.Union([Type.Literal('http'), Type.Literal('json'), Type.Literal('soap')], {
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        examples: ['soap'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Type.Optional(
      Type.Union([Type.Literal('HTTP'), Type.Literal('TLSv1.2'), Type.Literal('TLSv1.3')], {
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        examples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('allAccounts'),
          Type.Literal('excludeAccounts'),
          Type.Literal('includeAccounts'),
        ],
        {
          description:
            'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
        },
      ),
    ),
    filterMerchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    networkType: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('public')], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        examples: ['http://www.adyen.com'],
      }),
    ),
    username: Type.Optional(
      Type.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { ref: 'UpdateCompanyWebhookRequest', additionalProperties: false },
)

export type UpdateCompanyWebhookRequest = Static<typeof UpdateCompanyWebhookRequestSchema>

export const UpdateMerchantApiCredentialRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Indicates if the API credential is enabled.' }),
    ),
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the API credential.' })),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: Type.Optional(
      Type.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  },
  { ref: 'UpdateMerchantApiCredentialRequest', additionalProperties: false },
)

export type UpdateMerchantApiCredentialRequest = Static<
  typeof UpdateMerchantApiCredentialRequestSchema
>

export const UpdateMerchantUserRequestSchema = Type.Object(
  {
    accountGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Sets the status of the user to active (**true**) or inactive (**false**).',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the user.' })),
    loginMethod: Type.Optional(
      Type.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: Type.Optional(Name2Schema),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Type.Optional(
      Type.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  },
  { ref: 'UpdateMerchantUserRequest', additionalProperties: false },
)

export type UpdateMerchantUserRequest = Static<typeof UpdateMerchantUserRequestSchema>

export const UpdateMerchantWebhookRequestSchema = Type.Object(
  {
    acceptsExpiredCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: Type.Optional(AdditionalSettingsSchema),
    communicationFormat: Type.Optional(
      Type.Union([Type.Literal('http'), Type.Literal('json'), Type.Literal('soap')], {
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        examples: ['soap'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Type.Optional(
      Type.Union([Type.Literal('HTTP'), Type.Literal('TLSv1.2'), Type.Literal('TLSv1.3')], {
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        examples: ['TLSv1.2'],
      }),
    ),
    networkType: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('public')], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        examples: ['http://www.adyen.com'],
      }),
    ),
    username: Type.Optional(
      Type.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { ref: 'UpdateMerchantWebhookRequest', additionalProperties: false },
)

export type UpdateMerchantWebhookRequest = Static<typeof UpdateMerchantWebhookRequestSchema>

export const UpdatePaymentMethodInfoSchema = Type.Object(
  {
    accel: Type.Optional(AccelUpdateInfoSchema),
    affirm: Type.Optional(AffirmUpdateInfoSchema),
    bcmc: Type.Optional(BcmcUpdateInfoSchema),
    boncard: Type.Optional(BoncardUpdateInfoSchema),
    carnet: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    cartesBancaires: Type.Optional(CartesBancairesUpdateInfoSchema),
    cashapp: Type.Optional(CashAppUpdateInfoSchema),
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    currencies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Type.Optional(
      Type.Array(Type.String(), { description: 'Custom routing flags for acquirer routing.' }),
    ),
    diners: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    discover: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    ebt: Type.Optional(EbtUpdateInfoSchema),
    eft_directdebit_CA: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    eftpos_australia: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    ideal: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    interac_card: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    jcb: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    maestro: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    maestro_usa: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    mc: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
    nyce: Type.Optional(NyceUpdateInfoSchema),
    paybybank_plaid: Type.Optional(PayByBankPlaidUpdateInfoSchema),
    paybybank_plaid_ca: Type.Optional(PayByBankPlaidUpdateInfoSchema),
    pulse: Type.Optional(PulseUpdateInfoSchema),
    sepadirectdebit: Type.Optional(SepaDirectDebitUpdateInfoSchema),
    star: Type.Optional(StarUpdateInfoSchema),
    storeId: Type.Optional(Type.String({ description: 'The store for this payment method' })),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of stores for this payment method',
        deprecated: true,
      }),
    ),
    visa: Type.Optional(GenericPmWithTdiUpdateInfoSchema),
  },
  { ref: 'UpdatePaymentMethodInfo', additionalProperties: false },
)

export type UpdatePaymentMethodInfo = Static<typeof UpdatePaymentMethodInfoSchema>

export const UpdatePayoutSettingsRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
  },
  { ref: 'UpdatePayoutSettingsRequest', additionalProperties: false },
)

export type UpdatePayoutSettingsRequest = Static<typeof UpdatePayoutSettingsRequestSchema>

export const UpdateSplitConfigurationLogicRequestSchema = Type.Object(
  {
    acquiringFees: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    additionalCommission: Type.Optional(AdditionalCommissionSchema),
    adyenCommission: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    adyenFees: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    adyenMarkup: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    chargeback: Type.Optional(
      Type.Union(
        [
          Type.Literal('deductFromLiableAccount'),
          Type.Literal('deductFromOneBalanceAccount'),
          Type.Literal('deductAccordingToSplitRatio'),
        ],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
        },
      ),
    ),
    chargebackCostAllocation: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        },
      ),
    ),
    commission: CommissionSchema,
    dcc: Type.Optional(SplitDccSchema),
    interchange: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    paymentFee: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
        },
      ),
    ),
    refund: Type.Optional(
      Type.Union(
        [
          Type.Literal('deductFromLiableAccount'),
          Type.Literal('deductFromOneBalanceAccount'),
          Type.Literal('deductAccordingToSplitRatio'),
        ],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
        },
      ),
    ),
    refundCostAllocation: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        },
      ),
    ),
    remainder: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
    schemeFee: Type.Optional(
      Type.Union(
        [Type.Literal('deductFromLiableAccount'), Type.Literal('deductFromOneBalanceAccount')],
        {
          description:
            'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        },
      ),
    ),
    splitLogicId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      }),
    ),
    tip: Type.Optional(
      Type.Union([Type.Literal('addToLiableAccount'), Type.Literal('addToOneBalanceAccount')], {
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
  },
  { ref: 'UpdateSplitConfigurationLogicRequest', additionalProperties: false },
)

export type UpdateSplitConfigurationLogicRequest = Static<
  typeof UpdateSplitConfigurationLogicRequestSchema
>

export const UpdateSplitConfigurationRequestSchema = Type.Object(
  {
    description: Type.String({
      maxLength: 300,
      description: 'Your description for the split configuration.',
    }),
  },
  { ref: 'UpdateSplitConfigurationRequest', additionalProperties: false },
)

export type UpdateSplitConfigurationRequest = Static<typeof UpdateSplitConfigurationRequestSchema>

export const UpdateSplitConfigurationRuleRequestSchema = Type.Object(
  {
    cardUsageType: Type.Optional(
      Type.Union([Type.Literal('commercial'), Type.Literal('consumer'), Type.Literal('ANY')], {
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      }),
    ),
    currency: Type.String({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: Type.String({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
    paymentMethod: Type.String({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    shopperInteraction: Type.String({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
  },
  { ref: 'UpdateSplitConfigurationRuleRequest', additionalProperties: false },
)

export type UpdateSplitConfigurationRuleRequest = Static<
  typeof UpdateSplitConfigurationRuleRequestSchema
>

export const UpdateStoreRequestSchema = Type.Object(
  {
    address: Type.Optional(UpdatableAddressSchema),
    businessLineIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the store.' })),
    externalReferenceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
      }),
    ),
    splitConfiguration: Type.Optional(StoreSplitConfigurationSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('closed'), Type.Literal('inactive')], {
        description:
          "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
      }),
    ),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'UpdateStoreRequest', additionalProperties: false },
)

export type UpdateStoreRequest = Static<typeof UpdateStoreRequestSchema>

export const UploadAndroidAppResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the uploaded Android app.' }),
    ),
  },
  { ref: 'UploadAndroidAppResponse', additionalProperties: false },
)

export type UploadAndroidAppResponse = Static<typeof UploadAndroidAppResponseSchema>

export const UploadAndroidCertificateResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the uploaded Android certificate.' }),
    ),
  },
  { ref: 'UploadAndroidCertificateResponse', additionalProperties: false },
)

export type UploadAndroidCertificateResponse = Static<typeof UploadAndroidCertificateResponseSchema>

export const AssetUploadRequestSchema = Type.Object(
  {
    file: Type.String({
      description:
        'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
    }),
  },
  {
    ref: 'AssetUploadRequest',
    description: 'Multipart form data for uploading a single terminal theme asset.',
  },
)

export type AssetUploadRequest = Static<typeof AssetUploadRequestSchema>

export const CampaignStatusTransitionSchema = Type.Union(
  [Type.Literal('activate'), Type.Literal('end')],
  { ref: 'CampaignStatusTransition' },
)

export type CampaignStatusTransition = Static<typeof CampaignStatusTransitionSchema>

export const ClientCertificateWithChainSchema = Type.Object(
  {
    caChain: Type.Array(Type.String(), {
      description:
        'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
    }),
    id: Type.String({
      minLength: 1,
      description: 'The unique identifier of the client certificate',
    }),
    leaf: Type.String({ description: 'Signed client certificate as a Base64-encoded DER string' }),
    serialNumber: Type.String({ minLength: 1, description: 'Serial number of client certificate' }),
    subjectDN: Type.String({
      minLength: 1,
      description:
        'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
    }),
  },
  { ref: 'ClientCertificateWithChain' },
)

export type ClientCertificateWithChain = Static<typeof ClientCertificateWithChainSchema>

export const CertificateSearchResponseSchema = Type.Object(
  { data: Type.Array(ClientCertificateWithChainSchema) },
  { ref: 'CertificateSearchResponse' },
)

export type CertificateSearchResponse = Static<typeof CertificateSearchResponseSchema>

export const ClientCertificateRequestSchema = Type.Object(
  {
    apiCredential: Type.String({
      minLength: 1,
      description:
        "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
    }),
    certificateSigningRequest: Type.String({
      minLength: 1,
      description:
        'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
    }),
  },
  { ref: 'ClientCertificateRequest' },
)

export type ClientCertificateRequest = Static<typeof ClientCertificateRequestSchema>

export const ThemeModeSchema = Type.Union([Type.Literal('dark'), Type.Literal('light')], {
  ref: 'ThemeMode',
  description: 'The terminal display mode. Possible values: **dark**, **light**.',
})

export type ThemeMode = Static<typeof ThemeModeSchema>

export const CreateThemeRequestSchema = Type.Object(
  {
    mode: ThemeModeSchema,
    name: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
    }),
  },
  { ref: 'CreateThemeRequest', description: 'The request body for creating a new terminal theme.' },
)

export type CreateThemeRequest = Static<typeof CreateThemeRequestSchema>

export const CreateThemeResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the theme. This value is generated by Adyen.',
    }),
    mode: ThemeModeSchema,
    name: Type.String({ description: 'The name of the theme.' }),
  },
  {
    ref: 'CreateThemeResponse',
    description: 'The response containing the created terminal theme details.',
  },
)

export type CreateThemeResponse = Static<typeof CreateThemeResponseSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const DisplayTextFieldSchema = Type.Union(
  [Type.Literal('causeName'), Type.Literal('nonprofitName')],
  { ref: 'DisplayTextField' },
)

export type DisplayTextField = Static<typeof DisplayTextFieldSchema>

export const DonationAmountSchema = Type.Object(
  {
    amounts: Type.Array(Type.Integer(), {
      minItems: 1,
      maxItems: 3,
      description:
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    }),
    currencyCode: Type.String({
      pattern: '^[A-Z]{3}$',
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  },
  { ref: 'DonationAmount' },
)

export type DonationAmount = Static<typeof DonationAmountSchema>

export const DonationAmountUpdateSchema = Type.Object(
  {
    amounts: Type.Optional(
      Type.Array(Type.Integer(), {
        minItems: 1,
        maxItems: 3,
        description:
          'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      }),
    ),
  },
  { ref: 'DonationAmountUpdate' },
)

export type DonationAmountUpdate = Static<typeof DonationAmountUpdateSchema>

export const DonationFlowSchema = Type.Union([Type.Literal('oneStep'), Type.Literal('twoStep')], {
  ref: 'DonationFlow',
})

export type DonationFlow = Static<typeof DonationFlowSchema>

export const DonationTypeSchema = Type.Union(
  [Type.Literal('roundup'), Type.Literal('fixedAmounts'), Type.Literal('fixedAmountsRoundup')],
  { ref: 'DonationType' },
)

export type DonationType = Static<typeof DonationTypeSchema>

export const InPersonDonationSettingsResponseSchema = Type.Object(
  {
    amounts: Type.Optional(
      Type.Array(DonationAmountSchema, {
        description:
          'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
      }),
    ),
    defaultCurrency: Type.Optional(
      Type.String({
        description:
          'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      }),
    ),
    displayTextField: Type.Optional(DisplayTextFieldSchema),
    donationFlow: Type.Optional(DonationFlowSchema),
    donationType: Type.Optional(DonationTypeSchema),
    merchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
    ),
    presentCardTimeoutMs: Type.Optional(
      Type.Integer({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
      }),
    ),
    promptTimeoutMs: Type.Optional(
      Type.Integer({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
      }),
    ),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
    ),
  },
  { ref: 'InPersonDonationSettingsResponse' },
)

export type InPersonDonationSettingsResponse = Static<typeof InPersonDonationSettingsResponseSchema>

export const DonationCampaignNonprofitCauseSchema = Type.Object(
  {
    bannerUrl: Type.Optional(
      Type.String({
        description:
          'The URL to the banner showing the cause that the nonprofit organization supports.',
      }),
    ),
    causeId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the cause that the nonprofit supports.' }),
    ),
    globalWebsiteUrl: Type.Optional(
      Type.String({ description: 'The URL to the website of the nonprofit organization.' }),
    ),
    goals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
      }),
    ),
    logoUrl: Type.Optional(
      Type.String({ description: 'The URL to the logo of the nonprofit organization.' }),
    ),
    nonprofitName: Type.Optional(
      Type.String({ description: 'The name of the nonprofit organization.' }),
    ),
    termsAndConditionsUrl: Type.Optional(
      Type.String({
        description: 'The URL to the terms and conditions of the nonprofit organization.',
      }),
    ),
  },
  { ref: 'DonationCampaignNonprofitCause' },
)

export type DonationCampaignNonprofitCause = Static<typeof DonationCampaignNonprofitCauseSchema>

export const OnlineDonationSettingsResponseSchema = Type.Object(
  {
    amounts: Type.Optional(
      Type.Array(DonationAmountSchema, {
        description:
          'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
      }),
    ),
    defaultCurrency: Type.Optional(
      Type.String({
        description:
          'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      }),
    ),
    donationType: Type.Optional(DonationTypeSchema),
    merchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
    ),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
    ),
  },
  { ref: 'OnlineDonationSettingsResponse' },
)

export type OnlineDonationSettingsResponse = Static<typeof OnlineDonationSettingsResponseSchema>

export const DonationCampaignStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('ended')],
  { ref: 'DonationCampaignStatus' },
)

export type DonationCampaignStatus = Static<typeof DonationCampaignStatusSchema>

export const DonationCampaignSchema = Type.Object(
  {
    accountHolderIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the account holders associated with the donation campaign.',
      }),
    ),
    activatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
        readOnly: true,
      }),
    ),
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
        readOnly: true,
      }),
    ),
    id: Type.String({
      description:
        'The unique identifier of the donation campaign. This value is generated by Adyen.',
      readOnly: true,
    }),
    inPerson: Type.Optional(InPersonDonationSettingsResponseSchema),
    name: Type.String({ description: 'The name of the donation campaign.' }),
    nonprofitCause: DonationCampaignNonprofitCauseSchema,
    online: Type.Optional(OnlineDonationSettingsResponseSchema),
    status: DonationCampaignStatusSchema,
  },
  { ref: 'DonationCampaign' },
)

export type DonationCampaign = Static<typeof DonationCampaignSchema>

export const InPersonDonationSettingsSchema = Type.Object(
  {
    defaultAmount: Type.Optional(DonationAmountSchema),
    displayTextField: DisplayTextFieldSchema,
    donationFlow: DonationFlowSchema,
    donationType: Type.Optional(DonationTypeSchema),
    merchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
    ),
    presentCardTimeoutMs: Type.Optional(
      Type.Integer({
        description:
          'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
    ),
    promptTimeoutMs: Type.Optional(
      Type.Integer({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
    ),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
    ),
  },
  { ref: 'InPersonDonationSettings' },
)

export type InPersonDonationSettings = Static<typeof InPersonDonationSettingsSchema>

export const OnlineDonationSettingsSchema = Type.Object(
  {
    defaultAmount: Type.Optional(DonationAmountSchema),
    donationType: Type.Optional(DonationTypeSchema),
    merchantAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
    ),
    storeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
    ),
  },
  { ref: 'OnlineDonationSettings' },
)

export type OnlineDonationSettings = Static<typeof OnlineDonationSettingsSchema>

export const DonationCampaignRequestSchema = Type.Object(
  {
    accountHolderIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the account holders associated with the donation campaign.',
      }),
    ),
    inPerson: Type.Optional(InPersonDonationSettingsSchema),
    name: Type.String({ minLength: 1, description: 'The name of the donation campaign.' }),
    nonprofitCauseId: Type.String({
      minLength: 1,
      description: 'The unique identifier of the nonprofit cause that the campaign supports.',
    }),
    online: Type.Optional(OnlineDonationSettingsSchema),
  },
  { ref: 'DonationCampaignRequest' },
)

export type DonationCampaignRequest = Static<typeof DonationCampaignRequestSchema>

export const InPersonDonationSettingsUpdateSchema = Type.Object(
  {
    defaultAmount: Type.Optional(
      Type.Union([DonationAmountUpdateSchema, Type.Null()], {
        description: 'The default amount for donations.',
      }),
    ),
    displayTextField: Type.Optional(DisplayTextFieldSchema),
    donationFlow: Type.Optional(DonationFlowSchema),
    donationType: Type.Optional(
      Type.Union([DonationTypeSchema, Type.Null()], {
        description:
          'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      }),
    ),
    merchantAccounts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The merchant accounts for this sales channel that are associated with the donation campaign.',
        }),
        Type.Null(),
      ]),
    ),
    presentCardTimeoutMs: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
        }),
        Type.Null(),
      ]),
    ),
    promptTimeoutMs: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
        }),
        Type.Null(),
      ]),
    ),
    storeIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InPersonDonationSettingsUpdate' },
)

export type InPersonDonationSettingsUpdate = Static<typeof InPersonDonationSettingsUpdateSchema>

export const OnlineDonationSettingsUpdateSchema = Type.Object(
  {
    defaultAmount: Type.Optional(
      Type.Union([DonationAmountUpdateSchema, Type.Null()], {
        description: 'The default amount for donations.',
      }),
    ),
    donationType: Type.Optional(
      Type.Union([DonationTypeSchema, Type.Null()], {
        description:
          'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      }),
    ),
    merchantAccounts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The merchant accounts for this sales channel that are associated with the donation campaign.',
        }),
        Type.Null(),
      ]),
    ),
    storeIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OnlineDonationSettingsUpdate' },
)

export type OnlineDonationSettingsUpdate = Static<typeof OnlineDonationSettingsUpdateSchema>

export const DonationCampaignUpdateSchema = Type.Object(
  {
    accountHolderIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The unique identifiers of the account holders associated with the donation campaign.',
        }),
        Type.Null(),
      ]),
    ),
    inPerson: Type.Optional(
      Type.Union([InPersonDonationSettingsUpdateSchema, Type.Null()], {
        description: 'The settings for in-person donations collected as part of the campaign.',
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, description: 'The name of the donation campaign.' }),
    ),
    online: Type.Optional(
      Type.Union([OnlineDonationSettingsUpdateSchema, Type.Null()], {
        description: 'The settings for online donations collected as part of the campaign.',
      }),
    ),
  },
  { ref: 'DonationCampaignUpdate' },
)

export type DonationCampaignUpdate = Static<typeof DonationCampaignUpdateSchema>

export const ListDonationCampaignsResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    campaigns: Type.Optional(
      Type.Array(DonationCampaignSchema, { description: 'The list of donation campaigns.' }),
    ),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListDonationCampaignsResponse' },
)

export type ListDonationCampaignsResponse = Static<typeof ListDonationCampaignsResponseSchema>

export const ListNonprofitsRequestSchema = Type.Object(
  {
    accountHolderIds: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'The unique identifiers of the account holders to be included in a donation campaign.',
    }),
  },
  { ref: 'ListNonprofitsRequest' },
)

export type ListNonprofitsRequest = Static<typeof ListNonprofitsRequestSchema>

export const NonprofitCauseSchema = Type.Object(
  {
    bannerUrl: Type.String({ description: 'The URL to the banner of the cause.' }),
    description: Type.String({ description: 'The description of the cause.' }),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the cause. This value is generated by Adyen.',
      }),
    ),
    locales: Type.Array(Type.String(), {
      description:
        'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    }),
    name: Type.String({ description: 'The name of the cause.' }),
  },
  { ref: 'NonprofitCause' },
)

export type NonprofitCause = Static<typeof NonprofitCauseSchema>

export const NonprofitSchema = Type.Object(
  {
    causes: Type.Array(NonprofitCauseSchema, {
      minItems: 1,
      description: 'The causes that the nonprofit supports.',
    }),
    description: Type.String({ description: 'The description of the nonprofit.' }),
    goals: Type.Array(Type.String(), { minItems: 1, description: 'The goals of the nonprofit.' }),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
      }),
    ),
    locales: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    }),
    logoUrl: Type.String({ description: 'The URL to the logo of the nonprofit.' }),
    name: Type.String({ description: 'The name of the nonprofit.' }),
    regions: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    termsAndConditionsUrl: Type.String({
      description: 'The URL to the terms and conditions of the nonprofit.',
    }),
    website: Type.String({ description: 'The URL to the website of the nonprofit.' }),
  },
  { ref: 'Nonprofit' },
)

export type Nonprofit = Static<typeof NonprofitSchema>

export const ListNonprofitsResponseSchema = Type.Object(
  {
    _links: Type.Optional(PaginationLinksSchema),
    itemsTotal: Type.Integer({ description: 'Total number of items.' }),
    nonprofits: Type.Optional(
      Type.Array(NonprofitSchema, { description: 'The supported nonprofit organizations.' }),
    ),
    pagesTotal: Type.Integer({ description: 'Total number of pages.' }),
  },
  { ref: 'ListNonprofitsResponse' },
)

export type ListNonprofitsResponse = Static<typeof ListNonprofitsResponseSchema>

export const ThemeSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: Type.String({ description: 'The name of the theme.' }),
  },
  { ref: 'ThemeSummary', description: 'The summary for a terminal theme in a list response.' },
)

export type ThemeSummary = Static<typeof ThemeSummarySchema>

export const ListThemesResponseSchema = Type.Object(
  {
    data: Type.Array(ThemeSummarySchema, {
      description: 'The list of themes for the requested page.',
    }),
    hasNextPage: Type.Boolean({
      description: 'Indicates whether there are more themes after the current page.',
    }),
  },
  {
    ref: 'ListThemesResponse',
    description:
      'The response with the paginated list of terminal themes containing the metadata of the themes.',
  },
)

export type ListThemesResponse = Static<typeof ListThemesResponseSchema>

export const ThemeAssetSchema = Type.Object(
  {
    model: Type.String({
      description:
        'The terminal model that the asset is for. Must be one of the supported terminal models.',
    }),
    type: Type.String({
      description:
        'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
    }),
    url: Type.String({
      description:
        'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
    }),
  },
  { ref: 'ThemeAsset', description: 'A single asset within a terminal theme, with a CDN URL.' },
)

export type ThemeAsset = Static<typeof ThemeAssetSchema>

export const ThemeUpdateRequestSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal('dark'), Type.Literal('light')], {
        description: 'The terminal display mode. Possible values: **dark**, **light**.',
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the theme. Must be unique per account within the same company context.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ThemeUpdateRequest',
    description: 'The request body for updating the metadata of a terminal theme.',
  },
)

export type ThemeUpdateRequest = Static<typeof ThemeUpdateRequestSchema>

export const ThemeWithAssetDetailsSchema = Type.Object(
  {
    assets: Type.Array(ThemeAssetSchema, {
      description:
        'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
    }),
    id: Type.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: Type.String({ description: 'The name of the theme.' }),
  },
  {
    ref: 'ThemeWithAssetDetails',
    description: 'The response containing full terminal theme details including asset CDN URLs.',
  },
)

export type ThemeWithAssetDetails = Static<typeof ThemeWithAssetDetailsSchema>

export const UpdateThemeResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: Type.String({ description: 'The name of the theme.' }),
  },
  {
    ref: 'UpdateThemeResponse',
    description: 'The response containing the updated terminal theme details.',
  },
)

export type UpdateThemeResponse = Static<typeof UpdateThemeResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const GetCompaniesCompanyIdAndroidAppsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting a list of Android apps',
  value: {
    data: [
      {
        id: 'ANDA422LZ223223K5F694GCCF732K8',
        packageName: 'com.your_company.posapp',
        versionCode: 7700203,
        description: 'POS2',
        label: 'POS system',
        versionName: '7.7',
        status: 'ready',
      },
      {
        id: 'ANDA422LZ223223K5F694FWCF738PL',
        packageName: 'com.your_company.posapp',
        versionCode: 7602003,
        description: 'POS1',
        label: 'POS system',
        versionName: '7.6',
        status: 'ready',
      },
    ],
  },
}
export const GetCompaniesCompanyIdAndroidCertificatesSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting a list of Android certificates',
  value: {
    data: [
      {
        id: 'ANDC422LZ223223K5F78NVN9SL4VPH',
        name: 'mycert',
        extension: '.crt',
        description: '',
        status: 'ready',
        notBefore: '2008-04-20T00:00:00+02:00',
        notAfter: '2038-04-12T00:00:00+02:00',
      },
      {
        id: 'ANDC533MA33433L689OWO0TM5WQI',
        name: 'mynewcert',
        extension: '.pem',
        description: '',
        status: 'ready',
        notBefore: '2008-04-20T00:00:00+02:00',
        notAfter: '2048-04-12T00:00:00+02:00',
      },
    ],
  },
}
export const GetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsGetAllowedOrigins200Example =
  {
    summary: 'OK 200 - Get the list of allowed origins for the API credential',
    description: 'Example response for getting the list of allowed origins for the API credential.',
    value: {
      data: [
        {
          id: 'YOUR_ALLOWED_ORIGIN_1',
          domain: 'https://www.eu.mystore.com',
          _links: {
            self: {
              href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_1',
            },
          },
        },
        {
          id: 'YOUR_ALLOWED_ORIGIN_2',
          domain: 'https://www.us.mystore.com',
          _links: {
            self: {
              href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_2',
            },
          },
        },
      ],
    },
  }
export const GetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdGetAllowedOrigin200Example =
  {
    summary: 'OK 200 - Get an allowed origin for the API credential',
    description: 'Example response for getting an allowed origin for the API credential.',
    value: {
      id: 'YOUR_ALLOWED_ORIGIN',
      domain: 'https://www.us.mystore.com',
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
        },
      },
    },
  }
export const GetCompaniesCompanyIdApiCredentialsApiCredentialIdSuccess200Example = {
  summary: 'Details of the API credential',
  description: 'Example response with details of the API credential at the company level',
  value: {
    id: 'YOUR_API_CREDENTIAL',
    username: 'YOUR_USERNAME',
    clientKey: 'YOUR_CLIENT_KEY',
    allowedIpAddresses: [],
    roles: [
      'Checkout encrypted cardholder data',
      'Merchant Recurring role',
      'Checkout webservice role',
    ],
    active: true,
    allowedOrigins: [
      {
        id: 'YOUR_ALLOWED_ORIGIN_1',
        domain: 'http://localhost',
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_1',
          },
        },
      },
      {
        id: 'YOUR_ALLOWED_ORIGIN_2',
        domain: 'http://localhost:3000',
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_2',
          },
        },
      },
    ],
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL',
      },
      allowedOrigins: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins',
      },
      company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      generateApiKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateApiKey',
      },
      generateClientKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateClientKey',
      },
    },
    associatedMerchantAccounts: [],
  },
}
export const GetCompaniesCompanyIdApiCredentialsSuccess200Example = {
  summary: 'List of API credentials',
  description:
    'Example response when your API credential has access to 25 API credentials at the company level',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials?pageNumber=1&pageSize=10',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials?pageNumber=3&pageSize=10',
      },
      next: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials?pageNumber=2&pageSize=10',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials?pageNumber=1&pageSize=10',
      },
    },
    itemsTotal: 25,
    pagesTotal: 3,
    data: [
      {
        id: 'YOUR_API_CREDENTIAL_1',
        username: 'YOUR_USERNAME_1',
        clientKey: 'YOUR_CLIENT_KEY_1',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'Checkout webservice role',
        ],
        active: true,
        allowedOrigins: [
          {
            id: 'YOUR_ALLOWED_ORIGIN_1',
            domain: 'http://localhost',
            _links: {
              self: {
                href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1/allowedOrigins/YOUR_ALLOWED_ORIGIN_1',
              },
            },
          },
          {
            id: 'YOUR_ALLOWED_ORIGIN_2',
            domain: 'http://localhost:3000',
            _links: {
              self: {
                href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1/allowedOrigins/YOUR_ALLOWED_ORIGIN_2',
              },
            },
          },
        ],
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_1/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_2',
        username: 'YOUR_USERNAME_2',
        clientKey: 'YOUR_CLIENT_KEY_2',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'Checkout webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_3',
        username: 'YOUR_USERNAME_3',
        clientKey: 'YOUR_CLIENT_KEY_3',
        allowedIpAddresses: [],
        roles: [
          'API Supply MPI data with Payments',
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'API PCI Payments role',
          'Checkout webservice role',
          'API 3DS 2.0 to retrieve the ThreeDS2Result for authentication only',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_4',
        username: 'YOUR_USERNAME_4',
        clientKey: 'YOUR_CLIENT_KEY_4',
        allowedIpAddresses: [],
        roles: ['Checkout encrypted cardholder data', 'Checkout webservice role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/generateClientKey',
          },
        },
        associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT_1'],
      },
      {
        id: 'YOUR_API_CREDENTIAL_5',
        username: 'YOUR_USERNAME_5',
        clientKey: 'YOUR_CLIENT_KEY_5',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'API Authorise Referred Payments',
          'API PCI Payments role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_6',
        username: 'YOUR_USERNAME_6',
        clientKey: 'YOUR_CLIENT_KEY_6',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_7',
        username: 'YOUR_USERNAME_7',
        clientKey: 'YOUR_CLIENT_KEY_7',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/generateClientKey',
          },
        },
        associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT_2', 'YOUR_MERCHANT_ACCOUNT_3'],
      },
      {
        id: 'YOUR_API_CREDENTIAL_8',
        username: 'YOUR_USERNAME_8',
        clientKey: 'YOUR_CLIENT_KEY_8',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
      {
        id: 'YOUR_API_CREDENTIAL_9',
        username: 'YOUR_USERNAME_9',
        clientKey: 'YOUR_CLIENT_KEY_9',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/generateClientKey',
          },
        },
        associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT_4', 'YOUR_MERCHANT_ACCOUNT_5'],
      },
      {
        id: 'YOUR_API_CREDENTIAL_10',
        username: 'YOUR_USERNAME_10',
        clientKey: 'YOUR_CLIENT_KEY_10',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/allowedOrigins',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/generateClientKey',
          },
        },
        associatedMerchantAccounts: [],
      },
    ],
  },
}
export const GetCompaniesCompanyIdBillingEntitiesSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with billing entities for a company',
  value: {
    data: [
      {
        id: 'Company.YOUR_COMPANY',
        name: 'YOUR_COMPANY',
        taxId: 'NL1234567890',
        email: 'Paul.Green@company.com',
        address: {
          streetAddress: 'Simon Carmiggeltstraat 6-50',
          postalCode: '1011 DJ',
          city: 'Amsterdam',
          country: 'NL',
        },
      },
      {
        id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
        name: 'YOUR_MERCHANT_ACCOUNT',
        taxId: 'ES1234567890',
        email: 'Pablo.Mengano@company.com',
        address: {
          streetAddress: 'Paseo de la Castellana 43, 7',
          postalCode: '28046',
          city: 'Madrid',
          country: 'ES',
        },
      },
    ],
  },
}
export const GetCompaniesCompanyIdMerchantsSuccess200Example = {
  summary: 'List of merchant accounts',
  description: 'Example response when your API credential has access to 22 merchant accounts',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/merchants?pageNumber=1&pageSize=10',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/merchants?pageNumber=3&pageSize=10',
      },
      next: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/merchants?pageNumber=2&pageSize=10',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/merchants?pageNumber=1&pageSize=10',
      },
    },
    itemsTotal: 22,
    pagesTotal: 3,
    data: [
      {
        id: 'YOUR_MERCHANT_ACCOUNT_1',
        name: 'YOUR_MERCHANT_NAME_1',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_1',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_2',
        name: 'YOUR_MERCHANT_NAME_2',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'POS',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_2',
        merchantCity: '',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_3',
        status: 'Active',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_4',
        name: 'YOUR_MERCHANT_NAME_4',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_4',
        merchantCity: 'Sao Paulo',
        primarySettlementCurrency: 'BRL',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_5',
        name: 'YOUR_MERCHANT_NAME_5',
        captureDelay: '3',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_5',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_6',
        name: 'YOUR_MERCHANT_NAME_6',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_6',
        merchantCity: 'Zagreb',
        primarySettlementCurrency: 'BRL',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_6' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_6/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_6/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_6/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_7',
        name: 'YOUR_MERCHANT_NAME_7',
        captureDelay: 'manual',
        defaultShopperInteraction: 'Moto',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_7',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_8',
        name: 'YOUR_MERCHANT_NAME_8',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_8',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_9',
        name: 'YOUR_MERCHANT_NAME_9',
        captureDelay: '3',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_9',
        merchantCity: '',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_10',
        name: 'YOUR_MERCHANT_NAME_10',
        captureDelay: 'manual',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_10',
        merchantCity: 'Paris',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/webhooks',
          },
        },
      },
    ],
  },
}
export const GetCompaniesCompanyIdShippingLocationsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with shipping locations for a company',
  value: {
    data: [
      {
        id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
        name: 'YOUR_COMPANY HQ - POS Ops',
        contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
        address: {
          streetAddress: 'Simon Carmiggeltstraat',
          streetAddress2: '6-50',
          postalCode: '1011 DJ',
          city: 'Amsterdam',
          country: 'NL',
        },
      },
      {
        id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
        name: 'YOUR_COMPANY Spain',
        contact: {
          firstName: 'Pablo',
          lastName: 'Mengano',
          phoneNumber: '+34911234567',
          email: 'Pablo.Mengano@company.com',
        },
        address: {
          streetAddress: 'Paseo de la Castellana 43',
          streetAddress2: '7 piso',
          postalCode: '28046',
          city: 'Madrid',
          country: 'ES',
        },
      },
    ],
  },
}
export const GetCompaniesCompanyIdSuccess200Example = {
  summary: 'Details of the company account',
  description: 'Example response with the details of the company account.',
  value: {
    id: 'YOUR_COMPANY_ACCOUNT',
    name: 'YOUR_SHOP_NAME',
    status: 'Active',
    dataCenters: [{ name: 'default', livePrefix: '' }],
    _links: {
      self: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      apiCredentials: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials',
      },
      users: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/users' },
      webhooks: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks',
      },
    },
  },
}
export const GetCompaniesCompanyIdTerminalActionsActionIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the details of the specified terminal action',
  value: {
    actionType: 'InstallAndroidCertificate',
    config: '{"certificates":"5dff6b..."}',
    confirmedAt: '2022-06-27T17:44:54+02:00',
    id: 'TRAC4224Z223223K5GD89RLBWQ6CWT',
    result: 'Ok',
    scheduledAt: '2022-06-27T15:44:07+02:00',
    status: 'successful',
    terminalId: 'S1F2-000150183300034',
  },
}
export const GetCompaniesCompanyIdTerminalActionsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting a list of scheduled terminal actions',
  value: {
    data: [
      {
        actionType: 'InstallAndroidApp',
        config: '{"apps":"com.adyen.android.calculator:103"}',
        confirmedAt: '2021-11-10T00:00:00+01:00',
        id: 'TRAC422T2223223K5GFMQHM6WQ4KB6',
        result: 'Cancelled manually by user USER@Psp.AdyenPspService',
        scheduledAt: '2021-11-10T14:53:05+01:00',
        status: 'cancelled',
        terminalId: 'S1E-000150183300032',
      },
    ],
  },
}
export const GetCompaniesCompanyIdTerminalLogosSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the logo of a payment terminal',
  value: { data: 'BASE-64_ENCODED_STRING' },
}
export const GetCompaniesCompanyIdTerminalModelsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the terminal models that the company has access to',
  value: {
    data: [
      { id: 'Verifone.e315', name: 'Verifone e315' },
      { id: 'Verifone.e315M', name: 'Verifone e315M' },
      { id: 'Verifone.E355', name: 'Verifone E355' },
      { id: 'Verifone.M400', name: 'Verifone M400' },
      { id: 'Verifone.MX915', name: 'Verifone MX915' },
      { id: 'Verifone.MX925', name: 'Verifone MX925' },
      { id: 'Verifone.P400', name: 'Verifone P400' },
      { id: 'Verifone.P400Plus', name: 'Verifone P400Plus' },
      { id: 'Verifone.P400Eth', name: 'Verifone P400Eth' },
      { id: 'Verifone.V240m', name: 'Verifone V240m' },
      { id: 'Verifone.V240mPlus', name: 'Verifone V240mPlus' },
      { id: 'Verifone.UX300', name: 'Verifone UX300' },
      { id: 'Verifone.V200cPlus', name: 'Verifone V200cPlus' },
      { id: 'Verifone.V400cPlus', name: 'Verifone V400cPlus' },
      { id: 'Verifone.V400m', name: 'Verifone V400m' },
      { id: 'Verifone.V210mPlus', name: 'Verifone V210mPlus' },
      { id: 'Verifone.VX520', name: 'Verifone VX520' },
      { id: 'Verifone.VX6753G', name: 'Verifone VX6753G' },
      { id: 'Verifone.VX675WIFIBT', name: 'Verifone VX675WIFIBT' },
      { id: 'Verifone.VX680', name: 'Verifone VX680' },
      { id: 'Verifone.VX6803G', name: 'Verifone VX6803G' },
      { id: 'Verifone.VX690', name: 'Verifone VX690' },
      { id: 'Verifone.VX700', name: 'Verifone VX700' },
      { id: 'Verifone.VX810', name: 'Verifone VX810' },
      { id: 'Verifone.VX820', name: 'Verifone VX820' },
      { id: 'Verifone.VX825', name: 'Verifone VX825' },
      { id: 'Verifone.e285', name: 'Verifone e285' },
      { id: 'Verifone.E285', name: 'Verifone E285' },
      { id: 'Verifone.e285p', name: 'Verifone e285p' },
      { id: 'Verifone.e280', name: 'Verifone e280' },
      { id: 'Verifone.UX410', name: 'Verifone UX410' },
      { id: 'Castles.S1E', name: 'Castles S1E' },
      { id: 'Castles.S1EL', name: 'Castles S1EL' },
      { id: 'Castles.S1F', name: 'Castles S1F' },
      { id: 'Castles.S1F2', name: 'Castles S1F2' },
      { id: 'Castles.S1F2L', name: 'Castles S1F2L' },
      { id: 'Castles.S1E2', name: 'Castles S1E2' },
      { id: 'Castles.S1E2L', name: 'Castles S1E2L' },
    ],
  },
}
export const GetCompaniesCompanyIdTerminalOrdersOrderIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the details of the terminal products order',
  value: {
    id: '5265677890100681',
    customerOrderReference: 'YOUR_REFERENCE_1',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
      name: 'YOUR_COMPANY HQ - POS Ops',
      contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
      address: {
        streetAddress: 'Simon Carmiggeltstraat',
        streetAddress2: '6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'NL',
      },
    },
    billingEntity: {
      id: 'Company.YOUR_COMPANY',
      name: 'YOUR_COMPANY',
      taxId: 'NL1234567890',
      email: 'Paul.Green@company.com',
      address: {
        streetAddress: 'Simon Carmiggeltstraat 6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'NL',
      },
    },
    orderDate: '2022-01-20T14:12:33Z',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
    ],
  },
}
export const GetCompaniesCompanyIdTerminalOrdersSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the terminal orders for a company',
  value: {
    data: [
      {
        id: '5265677890100681',
        customerOrderReference: 'YOUR_REFERENCE_C2',
        status: 'Placed',
        shippingLocation: {
          id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
          name: 'YOUR_COMPANY HQ - POS Ops',
          contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
          address: {
            streetAddress: 'Simon Carmiggeltstraat',
            streetAddress2: '6-50',
            postalCode: '1011 DJ',
            city: 'Amsterdam',
            country: 'NL',
          },
        },
        billingEntity: {
          id: 'Company.YOUR_COMPANY',
          name: 'YOUR_COMPANY',
          taxId: 'NL1234567890',
          email: 'Paul.Green@company.com',
          address: {
            streetAddress: 'Simon Carmiggeltstraat 6-50',
            postalCode: '1011 DJ',
            city: 'Amsterdam',
            country: 'NL',
          },
        },
        orderDate: '2020-06-10T17:03:11.000Z',
        items: [{ id: 'TBOX-MX925-422-EU', name: 'MX925 Package', quantity: 1 }],
      },
      {
        id: '9415936144678634',
        customerOrderReference: 'YOUR_REFERENCE_C1',
        status: 'Cancelled',
        shippingLocation: {
          id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
          name: 'YOUR_COMPANY HQ - POS Ops',
          contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
          address: {
            streetAddress: 'Simon Carmiggeltstraat',
            streetAddress2: '6-50',
            postalCode: '1011 DJ',
            city: 'Amsterdam',
            country: 'NL',
          },
        },
        billingEntity: {
          id: 'Company.YOUR_COMPANY',
          name: 'YOUR_COMPANY',
          taxId: 'NL1234567890',
          email: 'Paul.Green@company.com',
          address: {
            streetAddress: 'Simon Carmiggeltstraat 6-50',
            postalCode: '1011 DJ',
            city: 'Amsterdam',
            country: 'NL',
          },
        },
        orderDate: '2022-01-03T16:41:07.000Z',
        items: [{ id: 'TBOX-V400m-774-EU', name: 'V400m Package', quantity: 5 }],
      },
    ],
  },
}
export const GetCompaniesCompanyIdTerminalProductsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with V400m products available in The Netherlands',
  value: {
    data: [
      { id: 'PART-620222-EU', name: 'Receipt Roll', price: { currency: 'EUR', value: 0 } },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', price: { currency: 'EUR', value: 0 } },
      { id: 'PART-327486-EU', name: 'Battery - V400m', price: { currency: 'EUR', value: 0 } },
      {
        id: 'PART-287001-EU',
        name: 'Bluetooth Charging Base - V400m',
        price: { currency: 'EUR', value: 0 },
      },
      {
        id: 'PART-745984-EU',
        name: 'Power Supply EU - V400m',
        price: { currency: 'EUR', value: 0 },
      },
      {
        id: 'TBOX-V400m-684-EU',
        name: 'V400m Package',
        description: 'Includes an EU Power Supply, SIM Card and battery',
        price: { currency: 'EUR', value: 0 },
        itemsIncluded: ['Receipt Roll', 'Terminal Device V400m EU/GB'],
      },
    ],
  },
}
export const GetCompaniesCompanyIdTerminalSettingsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the settings of a payment terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          hiddenSsid: false,
          name: 'Guest Wi-Fi',
          psk: '4R8R2R3V456X',
          ssid: 'G470P37660D4G',
          wsec: 'ccmp',
        },
      ],
      settings: { band: 'All', roaming: true },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
    passcodes: { adminMenuPin: '1234', txMenuPin: '1234', screenLockPin: '1234' },
    storeAndForward: {
      maxAmount: [{ amount: 10000, currencyCode: 'EUR' }],
      maxPayments: 10,
      supportedCardTypes: {
        credit: true,
        debit: true,
        deferredDebit: true,
        prepaid: true,
        unknown: false,
      },
    },
    terminalInstructions: { adyenAppRestart: true },
  },
}
export const GetCompaniesCompanyIdWebhooksGetCompanyWebhooks200Example = {
  summary: 'OK 200 - Get the list of webhook configurations',
  description: 'Example response for getting the list of webhook configurations.',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
    },
    itemsTotal: 1,
    pagesTotal: 1,
    data: [
      {
        id: 'S2-4A3B33202A46',
        type: 'standard',
        url: 'YOUR_WEBHOOK_URL',
        description: 'Webhook for YOUR_COMPANY_ACCOUNT - YOUR_COMPANY_CODE',
        filterMerchantAccountType: 'allAccounts',
        username: 'adyen',
        hasPassword: true,
        active: true,
        hasError: false,
        communicationFormat: 'json',
        acceptsExpiredCertificate: false,
        acceptsSelfSignedCertificate: false,
        acceptsUntrustedRootCertificate: false,
        populateSoapActionHeader: false,
        additionalSettings: {
          properties: {
            includePosTerminalInfo: false,
            includeARN: false,
            includePosDetails: false,
            includeCardInfoForRecurringContractNotification: false,
            includeRiskData: false,
            includeRiskExperimentReference: false,
            includeSoapSecurityHeader: false,
            includeContactlessWalletTokenInformation: false,
            includeAcquirerReference: false,
            includeRiskProfileReference: false,
            includeOriginalMerchantReferenceCancelOrRefundNotification: false,
            includeNfcTokenInformation: false,
            includeSubvariant: false,
            includeThreeDSVersion: false,
            includeInstallmentsInfo: false,
            includeAliasInfo: false,
            includeShopperCountry: false,
            includeRawThreeDSecureResult: false,
            includeAirlineData: false,
            includeGrossCurrencyChargebackDetails: false,
            includeThreeDSecureResult: false,
            includeMetadataIn3DSecurePaymentNotification: false,
            includeOriginalReferenceForChargebackReversed: false,
            addAcquirerResult: false,
            includeDeliveryAddress: false,
            includeRetryAttempts: false,
            includeExtraCosts: false,
            includeCardHolderName: false,
            includeShopperDetail: false,
            includeBankAccountDetails: false,
            includeMandateDetails: false,
            includeAuthAmountForDynamicZeroAuth: false,
            includeIssuerCountry: false,
            includeAcquirerErrorDetails: false,
            includeCoBrandedWith: false,
            includeShopperInteraction: false,
            includeDeviceAndBrowserInfo: false,
            addRawAcquirerResult: false,
            includeCardBin: false,
            includeFundingSource: false,
            includeThreeDS2ChallengeInformation: false,
            includeRiskProfile: false,
            includeRealtimeAccountUpdaterStatus: false,
            includeDunningProjectData: false,
            includePaymentResultInOrderClosedNotification: false,
            includeCardBinDetails: false,
            includeNotesInManualReviewNotifications: false,
            includeZeroAuthFlag: false,
            addCaptureReferenceToDisputeNotification: false,
            includePayPalDetails: false,
            includeRawThreeDSecureDetailsResult: false,
            includeBankVerificationResults: false,
            includeCaptureDelayHours: false,
            addPaymentAccountReference: false,
            includePayULatamDetails: false,
            includeStore: false,
            returnAvsData: false,
            includeWeChatPayOpenid: false,
            includeUpiVpa: false,
            includeUpiMetadata: false,
            includeCustomRoutingFlagging: false,
            includeTokenisedPaymentMetaData: false,
          },
        },
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46',
          },
          company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          generateHmac: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/generateHmac',
          },
          testWebhook: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/test',
          },
        },
      },
    ],
  },
}
export const GetCompaniesCompanyIdWebhooksWebhookIdGetCompanyWebhook200Example = {
  summary: 'OK 200 - Get a webhook configuration',
  description: 'Example response for getting a webhook configuration.',
  value: {
    id: 'S2-4A3B33202A46',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_COMPANY_ACCOUNT - YOUR_COMPANY_CODE',
    filterMerchantAccountType: 'allAccounts',
    username: 'adyen',
    hasPassword: true,
    active: true,
    hasError: false,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: false,
    acceptsUntrustedRootCertificate: false,
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46',
      },
      company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/generateHmac',
      },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/test',
      },
    },
  },
}
export const GetCompaniesSuccess200Example = {
  summary: 'List of company accounts',
  description: 'Example response when your API credential has access to one company account.',
  value: {
    _links: {
      first: { href: 'https://management-test.adyen.com/v1/companies?pageNumber=1&pageSize=10' },
      last: { href: 'https://management-test.adyen.com/v1/companies?pageNumber=1&pageSize=10' },
      self: { href: 'https://management-test.adyen.com/v1/companies?pageNumber=1&pageSize=10' },
    },
    itemsTotal: 1,
    pagesTotal: 1,
    data: [
      {
        id: 'YOUR_COMPANY_ACCOUNT',
        name: 'YOUR_COMPANY_NAME',
        status: 'Active',
        dataCenters: [{ name: 'default', livePrefix: '' }],
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks',
          },
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsGetAllowedOrigin200Example =
  {
    summary: 'OK 200 - Get the list of allowed origins for the API credential',
    description: 'Example response for getting the list of allowed origins for the API credential.',
    value: {
      data: [
        {
          id: 'YOUR_ALLOWED_ORIGIN_1',
          domain: 'https://www.eu.mystore.com',
          _links: {
            self: {
              href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_1',
            },
          },
        },
        {
          id: 'YOUR_ALLOWED_ORIGIN_2',
          domain: 'https://www.us.mystore.com',
          _links: {
            self: {
              href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN_2',
            },
          },
        },
      ],
    },
  }
export const GetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdGetAllowedOrigins200Example =
  {
    summary: 'OK 200 - Get an allowed origin for the API credential',
    description: 'Example response for getting an allowed origin for the API credential.',
    value: {
      id: 'YOUR_ALLOWED_ORIGIN',
      domain: 'https://www.eu.mystore.com',
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
        },
      },
    },
  }
export const GetMerchantsMerchantIdApiCredentialsApiCredentialIdSuccess200Example = {
  summary: 'Details of the API credential',
  description: 'Example response with details of the API credential at the merchant level',
  value: {
    id: 'YOUR_API_CREDENTIAL',
    username: 'YOUR_USERNAME',
    clientKey: 'YOUR_CLIENT_KEY',
    allowedIpAddresses: [],
    roles: ['Merchant Report Download role'],
    active: true,
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL',
      },
      allowedOrigins: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL/allowedOrigins',
      },
      generateApiKey: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL/generateApiKey',
      },
      generateClientKey: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL/generateClientKey',
      },
      merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
    },
  },
}
export const GetMerchantsMerchantIdApiCredentialsSuccess200Example = {
  summary: 'List of API credentials at the merchant level',
  description:
    'Example response when your API credential has access to 11 API credentials at the merchant level',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials?pageNumber=1&pageSize=10',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials?pageNumber=2&pageSize=10',
      },
      next: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials?pageNumber=2&pageSize=10',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials?pageNumber=1&pageSize=10',
      },
    },
    itemsTotal: 11,
    pagesTotal: 2,
    data: [
      {
        id: 'YOUR_API_CREDENTIAL_1',
        username: 'YOUR_USERNAME_1',
        clientKey: 'YOUR_CLIENT_KEY_1',
        allowedIpAddresses: [],
        roles: ['Merchant Report Download role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL_1',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL_1/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL_1/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_CREDENTIAL_1/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_2',
        username: 'YOUR_USERNAME_2',
        clientKey: 'YOUR_CLIENT_KEY_2',
        allowedIpAddresses: [],
        roles: ['Merchant Rss feed role'],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_2/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_3',
        username: 'YOUR_USERNAME_3',
        clientKey: 'YOUR_CLIENT_KEY_3',
        allowedIpAddresses: [],
        roles: [
          'Merchant iDeal-API Webservice role',
          'Management API - Accounts read',
          'Management API - API credentials read and write',
          'Management API — Payment methods read',
          'Merchant PAL Donation role',
          'Merchant PAL Charity role',
          'Checkout encrypted cardholder data',
          'Checkout webservice role',
          'Store payout detail and submit payout - withdrawal',
          'Management API - Accounts read and write',
          'Management API - Webhooks read',
          'Merchant Payout role',
          'API tokenise payment details',
          'General API Payments role',
          'API Supply MPI data with Payments',
          'API Authorise Referred Payments',
          'API PCI Payments role',
          'Management API - Stores read',
          'API Payment RefundWithData',
          'API Clientside Encryption Payments role',
          'API to retrieve authentication data',
          'Management API - Stores read and write',
          'Management API - Webhooks read and write',
          'Mastercard inControl service',
          'Merchant Recurring role',
          'Management API - Payout Account Settings Read',
          'API surcharge cost estimation and regulatory information',
          'Store payout detail',
          'Merchant PAL Webservice role',
        ],
        active: true,
        allowedOrigins: [
          {
            id: 'YOUR_ALLOWED_ORIGIN_1',
            domain: 'YOUR_DOMAIN_1',
            _links: {
              self: {
                href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/allowedOrigins/YOUR_ALLOWED_ORIGIN_1',
              },
            },
          },
          {
            id: 'YOUR_ALLOWED_ORIGIN_2',
            domain: 'YOUR_DOMAIN_2',
            _links: {
              self: {
                href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/allowedOrigins/YOUR_ALLOWED_ORIGIN_2',
              },
            },
          },
        ],
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_3/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_4',
        username: 'YOUR_USERNAME_4',
        clientKey: 'YOUR_CLIENT_KEY_4',
        allowedIpAddresses: [],
        roles: [
          'API Clientside Encryption Payments role',
          'API tokenise payment details',
          'General API Payments role',
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'API PCI Payments role',
          'Checkout webservice role',
          'ThreeDSecure WebService Role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_4/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_5',
        username: 'YOUR_USERNAME_5',
        clientKey: 'YOUR_CLIENT_KEY_5',
        allowedIpAddresses: [],
        roles: [
          'Merchant iDeal-API Webservice role',
          'General API Payments role',
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_5/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_6',
        username: 'YOUR_USERNAME_6',
        clientKey: 'YOUR_CLIENT_KEY_6',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'API PCI Payments role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_6/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_7',
        username: 'YOUR_USERNAME_7',
        clientKey: 'YOUR_CLIENT_KEY_7',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_7/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_8',
        username: 'YOUR_USERNAME_8',
        clientKey: 'YOUR_CLIENT_KEY_8',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_8/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_9',
        username: 'YOUR_USERNAME_9',
        clientKey: 'YOUR_CLIENT_KEY_9',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'API PCI Payments role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_9/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
      {
        id: 'YOUR_API_CREDENTIAL_10',
        username: 'YOUR_USERNAME_10',
        clientKey: 'YOUR_CLIENT_KEY_10',
        allowedIpAddresses: [],
        roles: [
          'Checkout encrypted cardholder data',
          'Merchant Recurring role',
          'Checkout webservice role',
          'Merchant PAL Webservice role',
        ],
        active: true,
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10',
          },
          allowedOrigins: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/allowedOrigins',
          },
          generateApiKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/generateApiKey',
          },
          generateClientKey: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL_10/generateClientKey',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdBillingEntitiesSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with billing entities for a merchant account',
  value: {
    data: [
      {
        id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
        name: 'YOUR_MERCHANT_ACCOUNT',
        taxId: 'ES1234567890',
        email: 'Pablo.Mengano@company.com',
        address: {
          streetAddress: 'Paseo de la Castellana 43, 7',
          postalCode: '28046',
          city: 'Madrid',
          country: 'ES',
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdShippingLocationsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with shipping locations for a merchant account',
  value: {
    data: [
      {
        id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
        name: 'YOUR_COMPANY Spain',
        contact: {
          firstName: 'Pablo',
          lastName: 'Mengano',
          phoneNumber: '+34911234567',
          email: 'Pablo.Mengano@company.com',
        },
        address: {
          streetAddress: 'Paseo de la Castellana 43',
          streetAddress2: '7 piso',
          postalCode: '28046',
          city: 'Madrid',
          country: 'ES',
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdSuccess200Example = {
  summary: 'Details of the split configuration',
  description: 'Example response with details of the split configuration',
  value: {
    description: 'Your description for the split configuration',
    rules: [
      {
        currency: 'ANY',
        fundingSource: 'ANY',
        paymentMethod: 'ANY',
        ruleId: 'SCRL4224P22322585HPCX384JW65VW',
        shopperInteraction: 'ANY',
        splitLogic: {
          additionalCommission: {
            fixedAmount: 10,
            variablePercentage: 50,
            balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
          },
          chargeback: 'deductFromLiableAccount',
          commission: { fixedAmount: 10, variablePercentage: 100 },
          splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
          paymentFee: 'deductFromLiableAccount',
          remainder: 'addToOneBalanceAccount',
          tip: 'addToOneBalanceAccount',
        },
      },
      {
        currency: 'EUR',
        fundingSource: 'ANY',
        paymentMethod: 'visa',
        ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
        shopperInteraction: 'ANY',
        splitLogic: {
          additionalCommission: {
            fixedAmount: 100,
            variablePercentage: 0,
            balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
          },
          chargeback: 'deductFromLiableAccount',
          commission: { fixedAmount: 100, variablePercentage: 100 },
          splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
          paymentFee: 'deductFromLiableAccount',
          remainder: 'addToLiableAccount',
          tip: 'addToLiableAccount',
        },
      },
    ],
    splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
  },
}
export const GetMerchantsMerchantIdSplitConfigurationsSuccess200Example = {
  summary: 'List of split configurations',
  description:
    'Example response when retrieving the list of split configurations in your merchant account',
  value: {
    data: [
      {
        description: 'Your description for the split configuration',
        rules: [
          {
            currency: 'GBP',
            fundingSource: 'ANY',
            paymentMethod: 'ANY',
            ruleId: 'SCRL4224P22322585HP89PPCST6BCZ',
            shopperInteraction: 'ANY',
            splitLogic: {
              additionalCommission: {
                fixedAmount: 100,
                variablePercentage: 100,
                balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
              },
              chargeback: 'deductFromLiableAccount',
              commission: { fixedAmount: 200, variablePercentage: 100 },
              splitLogicId: 'SCLG4224P22322585HP89PPCSV27VP',
              paymentFee: 'deductFromLiableAccount',
              remainder: 'addToOneBalanceAccount',
              tip: 'addToOneBalanceAccount',
            },
          },
        ],
        splitConfigurationId: 'SCNF4224P22322585HP89PPCSS24MF',
      },
      {
        description: 'Your description for the second split configuration',
        rules: [
          {
            currency: 'ANY',
            fundingSource: 'ANY',
            paymentMethod: 'ANY',
            ruleId: 'SCRL4224P22322585HPCX384JW65VW',
            shopperInteraction: 'ANY',
            splitLogic: {
              additionalCommission: {
                fixedAmount: 10,
                variablePercentage: 50,
                balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
              },
              chargeback: 'deductFromLiableAccount',
              commission: { fixedAmount: 10, variablePercentage: 100 },
              splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
              paymentFee: 'deductFromLiableAccount',
              remainder: 'addToOneBalanceAccount',
              tip: 'addToOneBalanceAccount',
            },
          },
          {
            currency: 'EUR',
            fundingSource: 'ANY',
            paymentMethod: 'visa',
            ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
            shopperInteraction: 'ANY',
            splitLogic: {
              additionalCommission: {
                fixedAmount: 100,
                variablePercentage: 0,
                balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
              },
              chargeback: 'deductFromLiableAccount',
              commission: { fixedAmount: 100, variablePercentage: 100 },
              splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
              paymentFee: 'deductFromLiableAccount',
              remainder: 'addToLiableAccount',
              tip: 'addToLiableAccount',
            },
          },
        ],
        splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
      },
    ],
  },
}
export const GetMerchantsMerchantIdStoresReferenceTerminalLogosSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the logo of a payment terminal',
  value: { data: 'BASE-64_ENCODED_STRING' },
}
export const GetMerchantsMerchantIdStoresReferenceTerminalSettingsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the settings of a payment terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: { nexoEventUrls: ['https://your-event-notifications-endpoint.com'] },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    receiptOptions: {},
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          name: 'Guest Wi-Fi',
          psk: '4R8R2R3V456X',
          ssid: 'G470P37660D4G',
          wsec: 'ccmp',
        },
      ],
      settings: { band: 'All', roaming: true },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
    passcodes: { adminMenuPin: '1234', txMenuPin: '1234', screenLockPin: '1234' },
    storeAndForward: {
      maxAmount: [{ amount: 10000, currencyCode: 'EUR' }],
      maxPayments: 10,
      supportedCardTypes: {
        credit: true,
        debit: true,
        deferredDebit: true,
        prepaid: true,
        unknown: false,
      },
    },
    terminalInstructions: { adyenAppRestart: true },
  },
}
export const GetMerchantsMerchantIdStoresStoreIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the details of a store',
  value: {
    address: {
      city: 'Springfield',
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      postalCode: '20250',
      stateOrProvince: 'NY',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    phoneNumber: '+13123456789',
    reference: 'Springfield Shop',
    status: 'active',
    _links: {
      self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL5' },
    },
  },
}
export const GetMerchantsMerchantIdStoresSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting a list of stores for a merchant account',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=1&pageSize=1',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=2&pageSize=1',
      },
      next: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=2&pageSize=1',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=1&pageSize=1',
      },
    },
    itemsTotal: 2,
    pagesTotal: 1,
    data: [
      {
        id: 'ST322LJ223223K5F4SQNR9XL5',
        address: {
          city: 'Springfield',
          country: 'US',
          line1: '200 Main Street',
          line2: 'Building 5A',
          line3: 'Suite 3',
          postalCode: '20250',
          stateOrProvince: 'NY',
        },
        description: 'City centre store',
        merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
        phoneNumber: '+13123456789',
        reference: 'Springfield Shop',
        status: 'active',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL5' },
        },
      },
      {
        id: 'ST322LJ223223K5F4SQNR9XL6',
        address: {
          city: 'North Madison',
          country: 'US',
          line1: '1492 Townline Road',
          line2: 'Rowland Business Park',
          postalCode: '20577',
          stateOrProvince: 'NY',
        },
        description: 'West location',
        merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
        phoneNumber: '+1211992213193020',
        reference: 'Second Madison store',
        status: 'active',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL6' },
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdSuccess200Example = {
  summary: 'Details of the merchant account',
  description: 'Example response with details of the merchant account',
  value: {
    id: 'YOUR_MERCHANT_ACCOUNT',
    name: 'YOUR_MERCHANT_NAME',
    captureDelay: 'manual',
    defaultShopperInteraction: 'Ecommerce',
    status: 'Active',
    shopWebAddress: 'YOUR_SHOP_URL',
    merchantCity: 'Amsterdam',
    primarySettlementCurrency: 'EUR',
    _links: {
      self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
      apiCredentials: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials',
      },
      users: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/users' },
      webhooks: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks',
      },
    },
  },
}
export const GetMerchantsMerchantIdTerminalLogosSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the logo of a payment terminal',
  value: { data: 'BASE-64_ENCODED_STRING' },
}
export const GetMerchantsMerchantIdTerminalModelsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the terminal models that the merchant account has access to',
  value: {
    data: [
      { id: 'Verifone.e315', name: 'Verifone e315' },
      { id: 'Verifone.e315M', name: 'Verifone e315M' },
      { id: 'Verifone.E355', name: 'Verifone E355' },
      { id: 'Verifone.M400', name: 'Verifone M400' },
      { id: 'Verifone.MX915', name: 'Verifone MX915' },
      { id: 'Verifone.MX925', name: 'Verifone MX925' },
      { id: 'Verifone.P400', name: 'Verifone P400' },
      { id: 'Verifone.P400Plus', name: 'Verifone P400Plus' },
      { id: 'Verifone.P400Eth', name: 'Verifone P400Eth' },
      { id: 'Verifone.V240m', name: 'Verifone V240m' },
      { id: 'Verifone.V240mPlus', name: 'Verifone V240mPlus' },
      { id: 'Verifone.UX300', name: 'Verifone UX300' },
      { id: 'Verifone.V200cPlus', name: 'Verifone V200cPlus' },
      { id: 'Verifone.V400cPlus', name: 'Verifone V400cPlus' },
      { id: 'Verifone.V400m', name: 'Verifone V400m' },
      { id: 'Verifone.V210mPlus', name: 'Verifone V210mPlus' },
      { id: 'Verifone.VX520', name: 'Verifone VX520' },
      { id: 'Verifone.VX6753G', name: 'Verifone VX6753G' },
      { id: 'Verifone.VX675WIFIBT', name: 'Verifone VX675WIFIBT' },
      { id: 'Verifone.VX680', name: 'Verifone VX680' },
      { id: 'Verifone.VX6803G', name: 'Verifone VX6803G' },
      { id: 'Verifone.VX690', name: 'Verifone VX690' },
      { id: 'Verifone.VX700', name: 'Verifone VX700' },
      { id: 'Verifone.VX810', name: 'Verifone VX810' },
      { id: 'Verifone.VX820', name: 'Verifone VX820' },
      { id: 'Verifone.VX825', name: 'Verifone VX825' },
      { id: 'Verifone.e285', name: 'Verifone e285' },
      { id: 'Verifone.E285', name: 'Verifone E285' },
      { id: 'Verifone.e285p', name: 'Verifone e285p' },
      { id: 'Verifone.e280', name: 'Verifone e280' },
      { id: 'Verifone.UX410', name: 'Verifone UX410' },
      { id: 'Castles.S1E', name: 'Castles S1E' },
      { id: 'Castles.S1EL', name: 'Castles S1EL' },
      { id: 'Castles.S1F', name: 'Castles S1F' },
      { id: 'Castles.S1F2', name: 'Castles S1F2' },
      { id: 'Castles.S1F2L', name: 'Castles S1F2L' },
      { id: 'Castles.S1E2', name: 'Castles S1E2' },
      { id: 'Castles.S1E2L', name: 'Castles S1E2L' },
    ],
  },
}
export const GetMerchantsMerchantIdTerminalOrdersOrderIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the details of the terminal products order',
  value: {
    id: '4154567890100682',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
      name: 'YOUR_COMPANY Spain',
      contact: {
        firstName: 'Pablo',
        lastName: 'Mengano',
        phoneNumber: '+34911234567',
        email: 'Pablo.Mengano@company.com',
      },
      address: {
        streetAddress: 'Paseo de la Castellana 43',
        streetAddress2: '7 piso',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    billingEntity: {
      id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
      name: 'YOUR_MERCHANT_ACCOUNT',
      taxId: 'ES1234567890',
      email: 'Pablo.Mengano@company.com',
      address: {
        streetAddress: 'Paseo de la Castellana 43, 7',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    orderDate: '2022-01-21T16:12:33Z',
    items: [
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const GetMerchantsMerchantIdTerminalOrdersSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with the terminal orders for a merchant account',
  value: {
    data: [
      {
        id: '4154567890100682',
        customerOrderReference: 'YOUR_REFERENCE_M2',
        status: 'Placed',
        shippingLocation: {
          id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
          name: 'YOUR_COMPANY Spain',
          contact: {
            firstName: 'Pablo',
            lastName: 'Mengano',
            phoneNumber: '+34911234567',
            email: 'Pablo.Mengano@company.com',
          },
          address: {
            streetAddress: 'Paseo de la Castellana 43',
            streetAddress2: '7 piso',
            postalCode: '28046',
            city: 'Madrid',
            country: 'ES',
          },
        },
        billingEntity: {
          id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
          name: 'YOUR_MERCHANT_ACCOUNT',
          taxId: 'ES1234567890',
          email: 'Pablo.Mengano@company.com',
          address: {
            streetAddress: 'Paseo de la Castellana 43, 7',
            postalCode: '28046',
            city: 'Madrid',
            country: 'ES',
          },
        },
        orderDate: '2022-01-21T16:12:33Z',
        items: [
          { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
          { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
        ],
      },
      {
        id: '8315943674501996',
        customerOrderReference: 'YOUR_REFERENCE_M1',
        status: 'Cancelled',
        shippingLocation: {
          id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
          name: 'YOUR_COMPANY Spain',
          contact: {
            firstName: 'Pablo',
            lastName: 'Mengano',
            phoneNumber: '+34911234567',
            email: 'Pablo.Mengano@company.com',
          },
          address: {
            streetAddress: 'Paseo de la Castellana 43',
            streetAddress2: '7 piso',
            postalCode: '28046',
            city: 'Madrid',
            country: 'ES',
          },
        },
        billingEntity: {
          id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
          name: 'YOUR_MERCHANT_ACCOUNT',
          taxId: 'ES1234567890',
          email: 'Pablo.Mengano@company.com',
          address: {
            streetAddress: 'Paseo de la Castellana 43, 7',
            postalCode: '28046',
            city: 'Madrid',
            country: 'ES',
          },
        },
        orderDate: '2022-01-04T09:41:07.000Z',
        items: [{ id: 'TBOX-V400m-774-EU', name: 'V400m Package', quantity: 1 }],
      },
    ],
  },
}
export const GetMerchantsMerchantIdTerminalProductsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response with V400m products available in Spain',
  value: {
    data: [
      { id: 'PART-620222-EU', name: 'Receipt Roll', price: { currency: 'EUR', value: 0 } },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', price: { currency: 'EUR', value: 0 } },
      { id: 'PART-327486-EU', name: 'Battery - V400m', price: { currency: 'EUR', value: 0 } },
      {
        id: 'PART-287001-EU',
        name: 'Bluetooth Charging Base - V400m',
        price: { currency: 'EUR', value: 0 },
      },
      {
        id: 'PART-745984-EU',
        name: 'Power Supply EU - V400m',
        price: { currency: 'EUR', value: 0 },
      },
      {
        id: 'TBOX-V400m-684-EU',
        name: 'V400m Package',
        description: 'Includes an EU Power Supply, SIM Card and battery',
        price: { currency: 'EUR', value: 0 },
        itemsIncluded: ['Receipt Roll', 'Terminal Device V400m EU/GB'],
      },
    ],
  },
}
export const GetMerchantsMerchantIdTerminalSettingsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the settings of a payment terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          hiddenSsid: false,
          name: 'Guest Wi-Fi',
          psk: '4R8R2R3V456X',
          ssid: 'G470P37660D4G',
          wsec: 'ccmp',
        },
      ],
      settings: { band: 'All', roaming: true },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const GetMerchantsMerchantIdWebhooksGetMerchantWebhooks200Example = {
  summary: 'OK 200 - Get the list of webhook configurations',
  description: 'Example response for getting the list of webhook configurations.',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks?pageNumber=1&pageSize=10',
      },
    },
    itemsTotal: 1,
    pagesTotal: 1,
    data: [
      {
        id: 'S2-3E5E42476641',
        type: 'standard',
        url: 'YOUR_WEBHOOK_URL',
        description: 'Webhook for YOUR_MERCHANT_ACCOUNT - YOUR_MERCHANT_CODE',
        username: '',
        hasPassword: false,
        active: true,
        hasError: false,
        communicationFormat: 'json',
        acceptsExpiredCertificate: false,
        acceptsSelfSignedCertificate: false,
        acceptsUntrustedRootCertificate: false,
        populateSoapActionHeader: false,
        additionalSettings: {
          properties: {
            includePosTerminalInfo: false,
            includeARN: false,
            includePosDetails: false,
            includeCardInfoForRecurringContractNotification: false,
            includeRiskData: false,
            includeRiskExperimentReference: false,
            includeSoapSecurityHeader: false,
            includeContactlessWalletTokenInformation: false,
            includeAcquirerReference: false,
            includeRiskProfileReference: false,
            includeOriginalMerchantReferenceCancelOrRefundNotification: false,
            includeNfcTokenInformation: false,
            includeSubvariant: false,
            includeThreeDSVersion: false,
            includeInstallmentsInfo: false,
            includeAliasInfo: false,
            includeShopperCountry: false,
            includeRawThreeDSecureResult: false,
            includeAirlineData: false,
            includeGrossCurrencyChargebackDetails: false,
            includeThreeDSecureResult: false,
            includeMetadataIn3DSecurePaymentNotification: false,
            includeOriginalReferenceForChargebackReversed: false,
            addAcquirerResult: false,
            includeDeliveryAddress: false,
            includeRetryAttempts: false,
            includeExtraCosts: false,
            includeCardHolderName: false,
            includeShopperDetail: false,
            includeBankAccountDetails: false,
            includeMandateDetails: false,
            includeAuthAmountForDynamicZeroAuth: false,
            includeIssuerCountry: false,
            includeAcquirerErrorDetails: false,
            includeCoBrandedWith: false,
            includeShopperInteraction: false,
            includeDeviceAndBrowserInfo: false,
            addRawAcquirerResult: false,
            includeCardBin: false,
            includeFundingSource: false,
            includeThreeDS2ChallengeInformation: false,
            includeRiskProfile: false,
            includeRealtimeAccountUpdaterStatus: false,
            includeDunningProjectData: false,
            includePaymentResultInOrderClosedNotification: false,
            includeCardBinDetails: false,
            includeNotesInManualReviewNotifications: false,
            includeZeroAuthFlag: false,
            addCaptureReferenceToDisputeNotification: false,
            includePayPalDetails: false,
            includeRawThreeDSecureDetailsResult: false,
            includeBankVerificationResults: false,
            includeCaptureDelayHours: false,
            addPaymentAccountReference: false,
            includePayULatamDetails: false,
            includeStore: false,
            returnAvsData: false,
            includeWeChatPayOpenid: false,
            includeUpiVpa: false,
            includeUpiMetadata: false,
            includeCustomRoutingFlagging: false,
            includeTokenisedPaymentMetaData: false,
          },
        },
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641',
          },
          generateHmac: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/generateHmac',
          },
          merchant: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT',
          },
          testWebhook: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/test',
          },
        },
      },
    ],
  },
}
export const GetMerchantsMerchantIdWebhooksWebhookIdGetMerchantWebhook200Example = {
  summary: 'OK 200 - Get a webhook configuration',
  description: 'Example response for getting a webhook configuration.',
  value: {
    id: 'S2-3E5E42476641',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_MERCHANT_ACCOUNT - YOUR_MERCHANT_CODE',
    username: '',
    hasPassword: false,
    active: true,
    hasError: false,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: false,
    acceptsUntrustedRootCertificate: false,
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641',
      },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/generateHmac',
      },
      merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/test',
      },
    },
  },
}
export const GetMerchantsSuccess200Example = {
  summary: 'List of merchant accounts',
  description: 'Example response when your API credential has access to 23 merchant accounts',
  value: {
    _links: {
      first: { href: 'https://management-test.adyen.com/v1/merchants?pageNumber=1&pageSize=10' },
      last: { href: 'https://management-test.adyen.com/v1/merchants?pageNumber=3&pageSize=10' },
      next: { href: 'https://management-test.adyen.com/v1/merchants?pageNumber=2&pageSize=10' },
      self: { href: 'https://management-test.adyen.com/v1/merchants?pageNumber=1&pageSize=10' },
    },
    itemsTotal: 23,
    pagesTotal: 3,
    data: [
      {
        id: 'YOUR_MERCHANT_ACCOUNT_1',
        name: 'YOUR_MERCHANT_NAME_1',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_1',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_1/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_2',
        name: 'YOUR_MERCHANT_NAME_2',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'POS',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_2',
        merchantCity: '',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_2/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_3',
        status: 'YOUR_MERCHANT_NAME_3',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_3/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_4',
        name: 'YOUR_MERCHANT_NAME_4',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_4',
        merchantCity: 'Sao Paulo',
        primarySettlementCurrency: 'BRL',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_4/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_5',
        name: 'YOUR_MERCHANT_NAME_5',
        captureDelay: '3',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_5',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_5/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_6',
        name: 'YOUR_MERCHANT_NAME_6',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_6',
        merchantCity: 'Zagreb',
        primarySettlementCurrency: 'BRL',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_NAME_6' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_NAME_6/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_NAME_6/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_NAME_6/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_7',
        name: 'YOUR_MERCHANT_NAME_7',
        captureDelay: 'manual',
        defaultShopperInteraction: 'Moto',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_7',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_7/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_8',
        name: 'YOUR_MERCHANT_NAME_8',
        captureDelay: 'immediate',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_8',
        merchantCity: 'Amsterdam',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_8/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_9',
        name: 'YOUR_MERCHANT_NAME_9',
        captureDelay: '3',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_9',
        merchantCity: '',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_9/webhooks',
          },
        },
      },
      {
        id: 'YOUR_MERCHANT_ACCOUNT_10',
        name: 'YOUR_MERCHANT_NAME_10',
        captureDelay: 'manual',
        defaultShopperInteraction: 'Ecommerce',
        status: 'Active',
        shopWebAddress: 'YOUR_SHOP_URL_10',
        merchantCity: 'Paris',
        primarySettlementCurrency: 'EUR',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10' },
          apiCredentials: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/apiCredentials',
          },
          users: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/users',
          },
          webhooks: {
            href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_10/webhooks',
          },
        },
      },
    ],
  },
}
export const GetStoresStoreIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the details of a store',
  value: {
    id: 'ST322LJ223223K5F4SQNR9XL5',
    address: {
      city: 'Springfield',
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      postalCode: '20250',
      stateOrProvince: 'NY',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    phoneNumber: '+13123456789',
    reference: 'Springfield Shop',
    status: 'active',
    _links: {
      self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL5' },
    },
  },
}
export const GetStoresStoreIdTerminalLogosSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the logo of a payment terminal',
  value: { data: 'BASE-64_ENCODED_STRING' },
}
export const GetStoresStoreIdTerminalSettingsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the settings of a payment terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          hiddenSsid: false,
          name: 'Guest Wi-Fi',
          psk: '4R8R2R3V456X',
          ssid: 'G470P37660D4G',
          wsec: 'ccmp',
        },
      ],
      settings: { band: 'All', roaming: true },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
    passcodes: { adminMenuPin: '1234', txMenuPin: '1234', screenLockPin: '1234' },
    storeAndForward: {
      maxAmount: [{ amount: 10000, currencyCode: 'EUR' }],
      maxPayments: 10,
      supportedCardTypes: {
        credit: true,
        debit: true,
        deferredDebit: true,
        prepaid: true,
        unknown: false,
      },
    },
    terminalInstructions: { adyenAppRestart: true },
  },
}
export const GetStoresSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting a list of stores',
  value: {
    _links: {
      first: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=1&pageSize=1',
      },
      last: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=2&pageSize=1',
      },
      next: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=2&pageSize=1',
      },
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT_ID/stores?pageNumber=1&pageSize=1',
      },
    },
    itemsTotal: 2,
    pagesTotal: 1,
    data: [
      {
        id: 'ST322LJ223223K5F4SQNR9XL5',
        address: {
          city: 'Springfield',
          country: 'US',
          line1: '200 Main Street',
          line2: 'Building 5A',
          line3: 'Suite 3',
          postalCode: '20250',
          stateOrProvince: 'NY',
        },
        description: 'City centre store',
        merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
        phoneNumber: '+1312345678',
        reference: 'Springfield Shop',
        status: 'active',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL5' },
        },
      },
      {
        id: 'ST322LJ223223K5F4SQNR9XL6',
        address: {
          city: 'North Madison',
          country: 'US',
          line1: '1492 Townline Road',
          line2: 'Rowland Business Park',
          postalCode: '20577',
          stateOrProvince: 'NY',
        },
        description: 'West location',
        merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
        phoneNumber: '+1211992213193020',
        reference: 'Second Madison store',
        status: 'active',
        _links: {
          self: { href: 'https://management-test.adyen.com/v1/stores/ST322LJ223223K5F4SQNR9XL6' },
        },
      },
    ],
  },
}
export const GetTerminalsSuccess200Example = {
  summary: 'List of terminals',
  description: 'Example response when getting terminals that your API credential has access to.',
  value: {
    _links: {
      first: { href: 'https://management-test.adyen.com/v3/terminals?pageNumber=1&pageSize=20' },
      last: { href: 'https://management-test.adyen.com/v3/terminals?pageNumber=1&pageSize=20' },
      next: { href: 'https://management-test.adyen.com/v3/terminals?pageNumber=1&pageSize=20' },
      self: { href: 'https://management-test.adyen.com/v3/terminals?pageNumber=0&pageSize=20' },
    },
    itemsTotal: 1,
    pagesTotal: 1,
    data: [
      {
        id: 'AMS1-000150183300032',
        model: 'AMS1',
        serialNumber: '000150183300032',
        firmwareVersion: 'Castles_Android 1.89.4',
        assignment: {
          companyId: 'YOUR_COMPANY_ACCOUNT',
          merchantId: 'YOUR_MERCHANT_ACCOUNT',
          storeId: 'YOUR_STORE_ID',
          status: 'reassignmentInProgress',
          reassignmentTarget: { inventory: true },
        },
        connectivity: {
          cellular: { iccid: '6006491286999921374' },
          wifi: { ipAddress: '198.51.100.1', macAddress: 'C4:6E:33:26:36:E4' },
        },
      },
    ],
  },
}
export const GetTerminalsTerminalIdTerminalLogosSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the logo of a payment terminal',
  value: { data: 'BASE-64_ENCODED_STRING' },
}
export const GetTerminalsTerminalIdTerminalSettingsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response when getting the settings of a payment terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      notification: { showButton: true },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          hiddenSsid: false,
          name: 'Guest Wi-Fi',
          psk: '4R8R2R3V456X',
          ssid: 'G470P37660D4G',
          wsec: 'ccmp',
        },
      ],
      settings: { band: 'All', roaming: true },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75, restartHour: 5 },
    passcodes: {
      adminMenuPin: '1234',
      txMenuPin: '1234',
      refundPin: '123456',
      screenLockPin: '1234',
    },
    connectivity: { simcardStatus: 'INVENTORY' },
    storeAndForward: {
      maxAmount: [{ amount: 10000, currencyCode: 'EUR' }],
      maxPayments: 10,
      supportedCardTypes: {
        credit: true,
        debit: true,
        deferredDebit: true,
        prepaid: true,
        unknown: false,
      },
    },
    terminalInstructions: { adyenAppRestart: true },
  },
}
export const PatchCompaniesCompanyIdApiCredentialsApiCredentialIdPatchCompanyCredentialExample = {
  summary: 'Activate an API credential',
  description: 'Example request for activating an API credential.',
  value: { active: true },
}
export const PatchCompaniesCompanyIdApiCredentialsApiCredentialIdPatchCompanyCredential200Example =
  {
    summary: 'OK 200 - Activate an API credential',
    description: 'Example response for activating an API credential.',
    value: {
      id: 'YOUR_API_CREDENTIAL',
      username: 'YOUR_USERNAME',
      clientKey: 'YOUR_CLIENT_KEY',
      allowedIpAddresses: [],
      roles: [
        'Management API - Accounts read',
        'Management API - Webhooks read',
        'Management API - API credentials read and write',
        'Management API - Stores read',
        'Management API — Payment methods read',
        'Management API - Stores read and write',
        'Management API - Webhooks read and write',
        'Merchant Recurring role',
        'Data Protection API',
        'Management API - Payout Account Settings Read',
        'Checkout webservice role',
        'Management API - Accounts read and write',
        'Merchant PAL Webservice role',
      ],
      active: true,
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL',
        },
        allowedOrigins: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins',
        },
        company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
        generateApiKey: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateApiKey',
        },
        generateClientKey: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateClientKey',
        },
      },
      associatedMerchantAccounts: [],
    },
  }
export const PatchCompaniesCompanyIdTerminalLogosRemoveLogoExample = {
  summary: 'Remove logo to restore the logo from a higher level',
  description:
    'Example request to remove the payment terminal logo configured at the current level, and inherit the logo from a higher level',
  value: { data: '' },
}
export const PatchCompaniesCompanyIdTerminalLogosRemoveLogo200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for removing a payment terminal logo to restore the logo from a higher level',
  value: { data: 'LOGO_INHERITED_FROM_HIGHER_LEVEL_BASE-64_ENCODED_STRING' },
}
export const PatchCompaniesCompanyIdTerminalLogosUploadLogoExample = {
  summary: 'Upload terminal logo',
  description: 'Example request to upload a payment terminal logo',
  value: { data: 'LOGO_FILE_CONVERTED_TO_A_BASE-64_ENCODED_STRING' },
}
export const PatchCompaniesCompanyIdTerminalLogosUploadLogo200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for uploading a payment terminal logo',
  value: { data: 'BASE-64_ENCODED_STRING_FROM_THE_REQUEST' },
}
export const PatchCompaniesCompanyIdTerminalOrdersOrderIdUpdateOrderExample = {
  summary: 'Update a terminal order',
  description: 'Example request to update an order for terminal products',
  value: {
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 5 },
    ],
  },
}
export const PatchCompaniesCompanyIdTerminalOrdersOrderIdUpdateOrder200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after updating an order for terminal products',
  value: {
    id: '5265677890100681',
    customerOrderReference: 'YOUR_REFERENCE_1',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-7973536B20662642215526704F302044452F714622375D476169',
      name: 'YOUR_COMPANY Rokin depot',
      contact: {
        firstName: 'Paul',
        lastName: 'Green',
        phoneNumber: '+31 020 1234567',
        email: 'Paul.Green@company.com',
      },
      address: {
        companyName: 'YOUR_COMPANY',
        streetAddress: 'Rokin 21',
        postalCode: '1012 KS',
        city: 'Amsterdam',
        stateOrProvince: '',
        country: 'NL',
      },
    },
    billingEntity: {
      id: 'Company.YOUR_COMPANY',
      name: 'YOUR_COMPANY',
      taxId: 'NL1234567890',
      email: 'Paul.Green@company.com',
      address: {
        streetAddress: 'Simon Carmiggeltstraat 6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'NL',
      },
    },
    orderDate: '2022-01-20T14:12:33Z',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 5 },
    ],
  },
}
export const PatchCompaniesCompanyIdTerminalSettingsAddEapPeapAndPskWifiProfilesExample = {
  summary: 'Add EAP-PEAP and PSK Wi-Fi profiles',
  description:
    'Example request to add an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchCompaniesCompanyIdTerminalSettingsAddEapPeapAndPskWifiProfiles200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for adding an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchCompaniesCompanyIdTerminalSettingsAddEapTlsWifiProfileExample = {
  summary: 'Add EAP-TLS Wi-Fi profile',
  description: 'Example request to add an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchCompaniesCompanyIdTerminalSettingsAddEapTlsWifiProfile200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for adding an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchCompaniesCompanyIdUsersUserIdUserAlreadyHasAccount409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to an account specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to an account specified in the request.',
    requestId: 'MKUDJSF3JGHB3B7L',
  },
}
export const PatchCompaniesCompanyIdUsersUserIdUserAlreadyHasAccountGroup409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to an account group specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to an account group specified in the request.',
    requestId: 'MKUDJSF3JGHB3B6K',
  },
}
export const PatchCompaniesCompanyIdUsersUserIdUserAlreadyHasRole409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to a role specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to a role specified in the request.',
    requestId: 'MKUDJSF3JGHB3B8M',
  },
}
export const PatchCompaniesCompanyIdUsersUserIdUsernameAlreadyInUse409Example = {
  summary: 'Response code - 409 Conflict. The specified username is already in use.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: "The specified 'username' is already in use.",
    requestId: 'MKUDJSF3JGHB3B9N',
  },
}
export const PatchCompaniesCompanyIdWebhooksWebhookIdPatchCompanyWebhookExample = {
  summary: 'Activate the webhook',
  description: 'Example request for activating a webhook configuration.',
  value: { active: true },
}
export const PatchCompaniesCompanyIdWebhooksWebhookIdPatchCompanyWebhook200Example = {
  summary: 'OK 200 - Activate the webhook',
  description: 'Example response for activating a webhook configuration.',
  value: {
    id: 'S2-4A3B33202A46',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_COMPANY_ACCOUNT - YOUR_COMPANY_CODE',
    filterMerchantAccountType: 'allAccounts',
    username: '',
    hasPassword: false,
    active: true,
    hasError: false,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: false,
    acceptsUntrustedRootCertificate: false,
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46',
      },
      company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/generateHmac',
      },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-4A3B33202A46/test',
      },
    },
  },
}
export const PatchMerchantsMerchantIdApiCredentialsApiCredentialIdPatchMerchantCredentialExample = {
  summary: 'Activate an API credential',
  description: 'Example request for activating an API credential.',
  value: { active: true },
}
export const PatchMerchantsMerchantIdApiCredentialsApiCredentialIdPatchMerchantCredential200Example =
  {
    summary: 'OK 200 - Activate an API credential',
    description: 'Example response for activating an API credential.',
    value: {
      id: 'YOUR_API_CREDENTIAL',
      username: 'YOUR_USERNAME',
      clientKey: 'YOUR_CLIENT_KEY',
      allowedIpAddresses: [],
      roles: ['Checkout webservice role', 'Merchant PAL Webservice role'],
      active: true,
      allowedOrigins: [
        {
          id: 'YOUR_ALLOWED_ORIGIN',
          domain: 'https://www.mystore.com',
          _links: {
            self: {
              href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
            },
          },
        },
      ],
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL',
        },
        allowedOrigins: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins',
        },
        generateApiKey: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateApiKey',
        },
        generateClientKey: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateClientKey',
        },
        merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
      },
    },
  }
export const PatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdUpdatePaymentMethodExample =
  {
    summary: 'Update the currency and country details for a payment method',
    description: 'Update the currency and country details for a payment method',
    value: { currencies: ['EUR'], countries: ['NL'] },
  }
export const PatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdUpdatePaymentMethod200Example =
  {
    summary: 'Currency and country details updated for the payment method',
    description: 'Currency and country details updated for the payment method',
    value: {
      mc: { transactionDescription: { doingBusinessAsName: 'YOUR_BUSINESS_NAME', type: 'fixed' } },
      id: 'PM322DZ243226G5LKBTGM7FBQ',
      type: 'mc',
      enabled: true,
      countries: ['NL'],
      currencies: ['EUR'],
      customRoutingFlags: [],
    },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdPatchSplitConfigurationDescriptionExample =
  {
    summary: 'Update split configuration description',
    description: 'Example request for updating the description of a split configuration',
    value: { description: 'Updated description for the split configuration' },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdPatchSplitConfigurationDescription200Example =
  {
    summary: 'Split configuration description updated',
    description: 'Example response after updating the description of a split configuration',
    value: {
      description: 'Updated description for the split configuration',
      rules: [
        {
          currency: 'ANY',
          fundingSource: 'ANY',
          paymentMethod: 'ANY',
          ruleId: 'SCRL4224P22322585HPCX384JW65VW',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToOneBalanceAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
        {
          currency: 'EUR',
          fundingSource: 'ANY',
          paymentMethod: 'visa',
          ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 100,
              variablePercentage: 0,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 100, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToLiableAccount',
            tip: 'addToLiableAccount',
          },
        },
      ],
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdPatchSplitConfigurationRuleExample =
  {
    summary: 'Update the conditions in split configuration rule',
    description: 'Example request for updating the conditions of a rule in a split configuration',
    value: {
      currency: 'EUR',
      fundingSource: 'ANY',
      paymentMethod: 'visa',
      shopperInteraction: 'ANY',
    },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdPatchSplitConfigurationRule200Example =
  {
    summary: 'Split configuration rule updated',
    description: 'Example response after updating a rule in a split configuration',
    value: {
      description: 'Your description for the split configuration',
      rules: [
        {
          currency: 'ANY',
          fundingSource: 'ANY',
          paymentMethod: 'ANY',
          ruleId: 'SCRL4224P22322585HPCX384JW65VW',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToOneBalanceAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
        {
          currency: 'EUR',
          fundingSource: 'ANY',
          paymentMethod: 'visa',
          ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToLiableAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
      ],
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdPatchSplitConfigurationRuleSplitLogicExample =
  {
    summary: 'Update the split logic',
    description: 'Example request for updating the split logic in a split configuration rule',
    value: {
      additionalCommission: {
        fixedAmount: 100,
        variablePercentage: 0,
        balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
      },
      chargeback: 'deductFromLiableAccount',
      commission: { fixedAmount: 100, variablePercentage: 100 },
      paymentFee: 'deductFromLiableAccount',
      remainder: 'addToLiableAccount',
      tip: 'addToLiableAccount',
    },
  }
export const PatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdPatchSplitConfigurationRuleSplitLogic200Example =
  {
    summary: 'Split logic updated',
    description: 'Example response after updating the split logic',
    value: {
      description: 'Your description for the split configuration',
      rules: [
        {
          currency: 'ANY',
          fundingSource: 'ANY',
          paymentMethod: 'ANY',
          ruleId: 'SCRL4224P22322585HPCX384JW65VW',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToOneBalanceAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
        {
          currency: 'EUR',
          fundingSource: 'ANY',
          paymentMethod: 'visa',
          ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 100,
              variablePercentage: 0,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 100, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToLiableAccount',
            tip: 'addToLiableAccount',
          },
        },
      ],
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  }
export const PatchMerchantsMerchantIdStoresReferenceTerminalLogosRemoveLogoExample = {
  summary: 'Remove logo to restore the logo from a higher level',
  description:
    'Example request to remove the payment terminal logo configured at the current level, and inherit the logo from a higher level',
  value: { data: '' },
}
export const PatchMerchantsMerchantIdStoresReferenceTerminalLogosRemoveLogo200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for removing a payment terminal logo to restore the logo from a higher level',
  value: { data: 'LOGO_INHERITED_FROM_HIGHER_LEVEL_BASE-64_ENCODED_STRING' },
}
export const PatchMerchantsMerchantIdStoresReferenceTerminalLogosUploadLogoExample = {
  summary: 'Upload terminal logo',
  description: 'Example request to upload a payment terminal logo',
  value: { data: 'LOGO_FILE_CONVERTED_TO_A_BASE-64_ENCODED_STRING' },
}
export const PatchMerchantsMerchantIdStoresReferenceTerminalLogosUploadLogo200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for uploading a payment terminal logo',
  value: { data: 'BASE-64_ENCODED_STRING_FROM_THE_REQUEST' },
}
export const PatchMerchantsMerchantIdStoresReferenceTerminalSettingsAddEapPeapAndPskWifiProfilesExample =
  {
    summary: 'Add EAP-PEAP and PSK Wi-Fi profiles',
    description:
      'Example request to add an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
    value: {
      wifiProfiles: {
        profiles: [
          {
            authType: 'wpa-eap',
            autoWifi: false,
            bssType: 'infra',
            channel: 0,
            defaultProfile: true,
            eap: 'peap',
            eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
            eapIdentity: 'admin',
            eapIntermediateCert: {
              data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
              name: 'eap-peap-client.pem',
            },
            eapPwd: 'EAP_PEAP_PASSWORD',
            name: 'Profile-eap-peap-1',
            ssid: 'your-network',
            wsec: 'ccmp',
          },
          {
            authType: 'wpa-psk',
            autoWifi: false,
            bssType: 'infra',
            channel: 0,
            defaultProfile: false,
            name: 'Profile-guest-wifi',
            psk: 'WIFI_PASSWORD',
            ssid: 'your-network',
            wsec: 'ccmp',
          },
        ],
        settings: { band: '2.4GHz', roaming: true, timeout: 5 },
      },
    },
  }
export const PatchMerchantsMerchantIdStoresReferenceTerminalSettingsAddEapPeapAndPskWifiProfiles200Example =
  {
    summary: 'Response code - 200 OK',
    description:
      'Example response for adding an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
    value: {
      cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
      gratuities: [
        {
          currency: 'EUR',
          usePredefinedTipEntries: true,
          predefinedTipEntries: ['100', '1%', '5%'],
          allowCustomAmount: true,
        },
      ],
      nexo: {
        displayUrls: {
          localUrls: [
            {
              password: 'BASIC_AUTH_PASSWORD',
              url: 'https://your-display-notifications-endpoint.com',
              username: 'BASIC_AUTH_USERNAME',
            },
          ],
        },
        encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
        eventUrls: {
          eventPublicUrls: [
            {
              password: 'BASIC_AUTH_PASSWORD',
              url: 'https://your-event-notifications-endpoint.com',
              username: 'BASIC_AUTH_USERNAME',
            },
          ],
        },
      },
      opi: {
        enablePayAtTable: true,
        payAtTableStoreNumber: '1',
        payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
      },
      offlineProcessing: { chipFloorLimit: 0 },
      receiptOptions: {
        qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
      },
      receiptPrinting: {
        shopperApproved: true,
        shopperRefused: true,
        shopperCancelled: true,
        shopperRefundApproved: true,
        shopperRefundRefused: true,
        shopperVoid: true,
      },
      signature: {
        askSignatureOnScreen: true,
        skipSignature: false,
        deviceName: 'Amsterdam-236203386',
      },
      wifiProfiles: {
        profiles: [
          {
            authType: 'wpa-eap',
            autoWifi: false,
            bssType: 'infra',
            channel: 0,
            defaultProfile: true,
            eap: 'peap',
            eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
            eapIdentity: 'admin',
            eapIntermediateCert: {
              data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
              name: 'eap-peap-client.pem',
            },
            eapPwd: 'EAP_PEAP_PASSWORD',
            name: 'Profile-eap-peap-1',
            ssid: 'your-network',
            wsec: 'ccmp',
          },
          {
            authType: 'wpa-psk',
            autoWifi: false,
            bssType: 'infra',
            channel: 0,
            defaultProfile: false,
            name: 'Profile-guest-wifi',
            psk: 'WIFI_PASSWORD',
            ssid: 'your-network',
            wsec: 'ccmp',
          },
        ],
        settings: { band: '2.4GHz', roaming: true, timeout: 5 },
      },
      timeouts: { fromActiveToSleep: 30 },
      hardware: { displayMaximumBackLight: 75 },
    },
  }
export const PatchMerchantsMerchantIdStoresReferenceTerminalSettingsAddEapTlsWifiProfileExample = {
  summary: 'Add EAP-TLS Wi-Fi profile',
  description: 'Example request to add an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchMerchantsMerchantIdStoresReferenceTerminalSettingsAddEapTlsWifiProfile200Example =
  {
    summary: 'Response code - 200 OK',
    description: 'Example response for adding an EAP-TLS Wi-Fi profile for a terminal',
    value: {
      cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
      gratuities: [
        {
          currency: 'EUR',
          usePredefinedTipEntries: true,
          predefinedTipEntries: ['100', '1%', '5%'],
          allowCustomAmount: true,
        },
      ],
      nexo: {
        displayUrls: {
          localUrls: [
            {
              password: 'BASIC_AUTH_PASSWORD',
              url: 'https://your-display-notifications-endpoint.com',
              username: 'BASIC_AUTH_USERNAME',
            },
          ],
        },
        encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
        eventUrls: {
          eventPublicUrls: [
            {
              password: 'BASIC_AUTH_PASSWORD',
              url: 'https://your-event-notifications-endpoint.com',
              username: 'BASIC_AUTH_USERNAME',
            },
          ],
        },
      },
      opi: {
        enablePayAtTable: true,
        payAtTableStoreNumber: '1',
        payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
      },
      offlineProcessing: { chipFloorLimit: 0 },
      receiptOptions: {
        qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
      },
      receiptPrinting: {
        shopperApproved: true,
        shopperRefused: true,
        shopperCancelled: true,
        shopperRefundApproved: true,
        shopperRefundRefused: true,
        shopperVoid: true,
      },
      signature: {
        askSignatureOnScreen: true,
        skipSignature: false,
        deviceName: 'Amsterdam-236203386',
      },
      wifiProfiles: {
        profiles: [
          {
            authType: 'wpa-eap',
            autoWifi: false,
            bssType: 'infra',
            channel: 0,
            defaultProfile: true,
            eap: 'tls',
            eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
            eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
            eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
            eapClientPwd: '',
            eapIdentity: 'admin',
            name: 'Profile-eap-tls-1',
            ssid: 'your-network',
            wsec: 'ccmp',
          },
        ],
        settings: { band: '2.4GHz', roaming: true, timeout: 5 },
      },
      timeouts: { fromActiveToSleep: 30 },
      hardware: { displayMaximumBackLight: 75 },
    },
  }
export const PatchMerchantsMerchantIdStoresStoreIdPatchStoresExample = {
  summary: 'Update store address.',
  description: 'Example request to update the address of a store',
  value: {
    address: {
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      postalCode: '20251',
    },
  },
}
export const PatchMerchantsMerchantIdStoresStoreIdPatchStores200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after updating the store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20251',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PatchMerchantsMerchantIdStoresStoreIdPatchStoresSplitConfigurationExample = {
  summary: 'Add split configuration to store',
  description: 'Example request to add a split configuration to the store',
  value: {
    splitConfiguration: {
      balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  },
}
export const PatchMerchantsMerchantIdStoresStoreIdPatchStoresSplitConfiguration200Example = {
  summary: 'Split configuration added to store',
  description: 'Example response after adding a split configuration to the store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20251',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    splitConfiguration: {
      balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PatchMerchantsMerchantIdStoresStoreIdPatchStoresSubMerchantDataExample = {
  summary: 'Add sub-merchant data to store',
  description: 'Example request to add a sub-merchant data to the store',
  value: {
    subMerchantData: { id: '12345', name: 'Test Merchant', mcc: '7999', email: 'test@email.com' },
  },
}
export const PatchMerchantsMerchantIdStoresStoreIdPatchStoresSubMerchantData200Example = {
  summary: 'Sub-merchant data added to store',
  description: 'Example response after adding a sub-merchant data to the store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20251',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    subMerchantData: { id: '12345', name: 'Test Merchant', mcc: '7999', email: 'test@email.com' },
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PatchMerchantsMerchantIdTerminalLogosRemoveLogoExample = {
  summary: 'Remove logo to restore the logo from a higher level',
  description:
    'Example request to remove the payment terminal logo configured at the current level, and inherit the logo from a higher level',
  value: { data: '' },
}
export const PatchMerchantsMerchantIdTerminalLogosRemoveLogo200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for removing a payment terminal logo to restore the logo from a higher level',
  value: { data: 'LOGO_INHERITED_FROM_HIGHER_LEVEL_BASE-64_ENCODED_STRING' },
}
export const PatchMerchantsMerchantIdTerminalLogosUploadLogoExample = {
  summary: 'Upload terminal logo',
  description: 'Example request to upload a payment terminal logo',
  value: { data: 'LOGO_FILE_CONVERTED_TO_A_BASE-64_ENCODED_STRING' },
}
export const PatchMerchantsMerchantIdTerminalLogosUploadLogo200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for uploading a payment terminal logo',
  value: { data: 'BASE-64_ENCODED_STRING_FROM_THE_REQUEST' },
}
export const PatchMerchantsMerchantIdTerminalOrdersOrderIdUpdateOrderExample = {
  summary: 'Update a terminal order',
  description: 'Example request to update an order for terminal products',
  value: {
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const PatchMerchantsMerchantIdTerminalOrdersOrderIdUpdateOrder200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after updating an order for terminal products',
  value: {
    id: '4154567890100682',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-73536B20665526704F30792642212044452F714622375D477270',
      name: 'YOUR_MERCHANT_ACCOUNT Barcelona depot',
      contact: {
        firstName: 'Rita',
        lastName: 'Perengano',
        phoneNumber: '+34931234567',
        email: 'Rita.Perengano@company.com',
      },
      address: {
        companyName: 'YOUR_COMPANY',
        streetAddress: 'El quinto pino 42',
        postalCode: '08012',
        city: 'Barcelona',
        stateOrProvince: '',
        country: 'ES',
      },
    },
    billingEntity: {
      id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
      name: 'YOUR_MERCHANT_ACCOUNT',
      taxId: 'ES1234567890',
      email: 'Pablo.Mengano@company.com',
      address: {
        streetAddress: 'Paseo de la Castellana 43, 7',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    orderDate: '2022-01-21T16:12:33Z',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const PatchMerchantsMerchantIdTerminalSettingsAddEapPeapAndPskWifiProfilesExample = {
  summary: 'Add EAP-PEAP and PSK Wi-Fi profiles',
  description:
    'Example request to add an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchMerchantsMerchantIdTerminalSettingsAddEapPeapAndPskWifiProfiles200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for adding an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: { nexoEventUrls: ['https://your-event-notifications-endpoint.com'] },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchMerchantsMerchantIdTerminalSettingsAddEapTlsWifiProfileExample = {
  summary: 'Add EAP-TLS Wi-Fi profile',
  description: 'Example request to add an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchMerchantsMerchantIdTerminalSettingsAddEapTlsWifiProfile200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for adding an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: { nexoEventUrls: ['https://your-event-notifications-endpoint.com'] },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchMerchantsMerchantIdUsersUserIdUserAlreadyHasAccount409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to an account specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to an account specified in the request.',
    requestId: 'MKUDJSF3JGHB3C7Q',
  },
}
export const PatchMerchantsMerchantIdUsersUserIdUserAlreadyHasAccountGroup409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to an account group specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to an account group specified in the request.',
    requestId: 'MKUDJSF3JGHB3C6P',
  },
}
export const PatchMerchantsMerchantIdUsersUserIdUserAlreadyHasRole409Example = {
  summary:
    'Response code - 409 Conflict. The user already has access to a role specified in the request.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: 'The user already has access to a role specified in the request.',
    requestId: 'MKUDJSF3JGHB3C8R',
  },
}
export const PatchMerchantsMerchantIdUsersUserIdUsernameAlreadyInUse409Example = {
  summary: 'Response code - 409 Conflict. The specified username is already in use.',
  value: {
    type: 'https://docs.adyen.com/development-resources/error-codes',
    errorCode: '00_409',
    title: 'Conflict',
    status: 409,
    detail: "The specified 'username' is already in use.",
    requestId: 'MKUDJSF3JGHB3C9S',
  },
}
export const PatchMerchantsMerchantIdWebhooksWebhookIdPatchMerchantWebhookExample = {
  summary: 'Activate the webhook',
  description: 'Example request for activating a webhook configuration.',
  value: { active: true },
}
export const PatchMerchantsMerchantIdWebhooksWebhookIdPatchMerchantWebhook200Example = {
  summary: 'OK 200 - Activate the webhook',
  description: 'Example response for activating a webhook configuration.',
  value: {
    id: 'S2-3E5E42476641',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_MERCHANT_ACCOUNT - YOUR_MERCHANT_CODE',
    username: '',
    hasPassword: false,
    active: true,
    hasError: false,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: false,
    acceptsUntrustedRootCertificate: false,
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641',
      },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/generateHmac',
      },
      merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-3E5E42476641/test',
      },
    },
  },
}
export const PatchStoresStoreIdPatchStoresExample = {
  summary: 'Update store address.',
  description: 'Example request to update the address of a store',
  value: {
    address: {
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      postalCode: '20251',
    },
  },
}
export const PatchStoresStoreIdPatchStores200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after updating a store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20251',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PatchStoresStoreIdPatchStoresSplitConfigurationExample = {
  summary: 'Add split configuration to store',
  description: 'Example request to add a split configuration to the store',
  value: {
    splitConfiguration: {
      balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  },
}
export const PatchStoresStoreIdPatchStoresSubMerchantDataExample = {
  summary: 'Add sub-merchant data to store',
  description: 'Example request to add a sub-merchant data to the store',
  value: {
    subMerchantData: { id: '12345', name: 'Test Merchant', mcc: '7999', email: 'test@email.com' },
  },
}
export const PatchStoresStoreIdPatchStoresSubMerchantData200Example = {
  summary: 'Sub-merchant data added to store',
  description: 'Example response after adding a sub-merchant data to the store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '1776 West Pinewood Avenue',
      line2: 'Heartland Building',
      line3: '',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20251',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    subMerchantData: { id: '12345', name: 'Test Merchant', mcc: '7999', email: 'test@email.com' },
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PatchStoresStoreIdTerminalLogosRemoveLogoExample = {
  summary: 'Remove logo to restore the logo from a higher level',
  description:
    'Example request to remove the payment terminal logo configured at the current level, and inherit the logo from a higher level',
  value: { data: '' },
}
export const PatchStoresStoreIdTerminalLogosRemoveLogo200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for removing a payment terminal logo to restore the logo from a higher level',
  value: { data: 'LOGO_INHERITED_FROM_HIGHER_LEVEL_BASE-64_ENCODED_STRING' },
}
export const PatchStoresStoreIdTerminalLogosUploadLogoExample = {
  summary: 'Upload terminal logo',
  description: 'Example request to upload a payment terminal logo',
  value: { data: 'LOGO_FILE_CONVERTED_TO_A_BASE-64_ENCODED_STRING' },
}
export const PatchStoresStoreIdTerminalLogosUploadLogo200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for uploading a payment terminal logo',
  value: { data: 'BASE-64_ENCODED_STRING_FROM_THE_REQUEST' },
}
export const PatchStoresStoreIdTerminalSettingsAddEapPeapAndPskWifiProfilesExample = {
  summary: 'Add EAP-PEAP and PSK Wi-Fi profiles',
  description:
    'Example request to add an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchStoresStoreIdTerminalSettingsAddEapPeapAndPskWifiProfiles200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for adding an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchStoresStoreIdTerminalSettingsAddEapTlsWifiProfileExample = {
  summary: 'Add EAP-TLS Wi-Fi profile',
  description: 'Example request to add an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchStoresStoreIdTerminalSettingsAddEapTlsWifiProfile200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for adding an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75 },
  },
}
export const PatchTerminalsTerminalIdTerminalLogosRemoveLogoExample = {
  summary: 'Remove logo to restore the logo from a higher level',
  description:
    'Example request to remove the payment terminal logo configured at the current level, and inherit the logo from a higher level',
  value: { data: '' },
}
export const PatchTerminalsTerminalIdTerminalLogosRemoveLogo200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for removing a payment terminal logo to restore the logo from a higher level',
  value: { data: 'LOGO_INHERITED_FROM_HIGHER_LEVEL_BASE-64_ENCODED_STRING' },
}
export const PatchTerminalsTerminalIdTerminalLogosUploadLogoExample = {
  summary: 'Upload terminal logo',
  description: 'Example request to upload a payment terminal logo',
  value: { data: 'LOGO_FILE_CONVERTED_TO_A_BASE-64_ENCODED_STRING' },
}
export const PatchTerminalsTerminalIdTerminalLogosUploadLogo200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for uploading a payment terminal logo',
  value: { data: 'BASE-64_ENCODED_STRING_FROM_THE_REQUEST' },
}
export const PatchTerminalsTerminalIdTerminalSettingsAddEapPeapAndPskWifiProfilesExample = {
  summary: 'Add EAP-PEAP and PSK Wi-Fi profiles',
  description:
    'Example request to add an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchTerminalsTerminalIdTerminalSettingsAddEapPeapAndPskWifiProfiles200Example = {
  summary: 'Response code - 200 OK',
  description:
    'Example response for adding an EAP-PEAP Wi-Fi profile and a PSK Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      notification: { showButton: true },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'peap',
          eapCaCert: { data: 'MD1rKS05M2JqRVFNQ...RTtLH1tLWo=', name: 'eap-peap-ca.pem' },
          eapIdentity: 'admin',
          eapIntermediateCert: {
            data: 'PD3tUS1CRDdJTiGDR...EFoLS0tLQg=',
            name: 'eap-peap-client.pem',
          },
          eapPwd: 'EAP_PEAP_PASSWORD',
          hiddenSsid: false,
          name: 'Profile-eap-peap-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
        {
          authType: 'wpa-psk',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: false,
          hiddenSsid: false,
          name: 'Profile-guest-wifi',
          psk: 'WIFI_PASSWORD',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75, restartHour: 5 },
    passcodes: {
      adminMenuPin: '1234',
      txMenuPin: '1234',
      refundPin: '123456',
      screenLockPin: '1111',
    },
    connectivity: { simcardStatus: 'INVENTORY' },
  },
}
export const PatchTerminalsTerminalIdTerminalSettingsAddEapTlsWifiProfileExample = {
  summary: 'Add EAP-TLS Wi-Fi profile',
  description: 'Example request to add an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
  },
}
export const PatchTerminalsTerminalIdTerminalSettingsAddEapTlsWifiProfile200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for adding an EAP-TLS Wi-Fi profile for a terminal',
  value: {
    cardholderReceipt: { headerForAuthorizedReceipt: 'header1,header2,filler' },
    gratuities: [
      {
        currency: 'EUR',
        usePredefinedTipEntries: true,
        predefinedTipEntries: ['100', '1%', '5%'],
        allowCustomAmount: true,
      },
    ],
    nexo: {
      displayUrls: {
        localUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-display-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      encryptionKey: { identifier: 'KEY_IDENTIFIER', passphrase: 'KEY_PASSPHRASE', version: 1 },
      eventUrls: {
        eventPublicUrls: [
          {
            password: 'BASIC_AUTH_PASSWORD',
            url: 'https://your-event-notifications-endpoint.com',
            username: 'BASIC_AUTH_USERNAME',
          },
        ],
      },
      notification: { showButton: true },
    },
    opi: {
      enablePayAtTable: true,
      payAtTableStoreNumber: '1',
      payAtTableURL: 'https:/your-pay-at-table-endpoint.com',
    },
    offlineProcessing: { chipFloorLimit: 0 },
    receiptOptions: {
      qrCodeData: 'http://www.example.com/order/${pspreference}/${merchantreference}',
    },
    receiptPrinting: {
      shopperApproved: true,
      shopperRefused: true,
      shopperCancelled: true,
      shopperRefundApproved: true,
      shopperRefundRefused: true,
      shopperVoid: true,
    },
    signature: {
      askSignatureOnScreen: true,
      skipSignature: false,
      deviceName: 'Amsterdam-236203386',
    },
    wifiProfiles: {
      profiles: [
        {
          authType: 'wpa-eap',
          autoWifi: false,
          bssType: 'infra',
          channel: 0,
          defaultProfile: true,
          eap: 'tls',
          eapCaCert: { data: 'LS0tLS05M2JqRVFNQ...EUtLS0tLQo=', name: 'eap-tls-ca.pem' },
          eapClientCert: { data: 'LS0tLS1CRUdJTiBDR...EUtLS0tLQo=', name: 'eap-tls-client.pem' },
          eapClientKey: { data: 'AAAB3NzaC1...Rtah3KLFwPU=', name: 'rsa-private.key' },
          eapClientPwd: '',
          eapIdentity: 'admin',
          hiddenSsid: false,
          name: 'Profile-eap-tls-1',
          ssid: 'your-network',
          wsec: 'ccmp',
        },
      ],
      settings: { band: '2.4GHz', roaming: true, timeout: 5 },
    },
    timeouts: { fromActiveToSleep: 30 },
    hardware: { displayMaximumBackLight: 75, restartHour: 5 },
    passcodes: {
      adminMenuPin: '1234',
      txMenuPin: '1234',
      refundPin: '123456',
      screenLockPin: '1111',
    },
    connectivity: { simcardStatus: 'INVENTORY' },
  },
}
export const PostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsAddAllowedOriginExample =
  {
    summary: 'Add an allowed origin for the API credential',
    description: 'Example request for adding an allowed origin for the API credential.',
    value: { domain: 'https://www.eu.mystore.com' },
  }
export const PostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsAddAllowedOrigin200Example =
  {
    summary: 'OK 200 - Add an allowed origin for the API credential',
    description: 'Example response for adding an allowed origin for the API credential.',
    value: {
      id: 'YOUR_ALLOWED_ORIGIN',
      domain: 'https://www.eu.mystore.com',
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
        },
      },
    },
  }
export const PostCompaniesCompanyIdApiCredentialsPostCompanyCredentialExample = {
  summary: 'Add an API credential',
  description: 'Example request for adding an API credential.',
  value: {
    roles: ['Checkout webservice role'],
    allowedOrigins: ['https://www.mystore.com'],
    associatedMerchantAccounts: [
      'YOUR_MERCHANT_ACCOUNT_AU',
      'YOUR_MERCHANT_ACCOUNT_EU',
      'YOUR_MERCHANT_ACCOUNT_US',
    ],
  },
}
export const PostCompaniesCompanyIdApiCredentialsPostCompanyCredential200Example = {
  summary: 'OK 200 - Add an API credential',
  description: 'Example response for adding an API credential.',
  value: {
    id: 'YOUR_API_CREDENTIAL',
    username: 'YOUR_USERNAME',
    clientKey: 'YOUR_CLIENT_KEY',
    allowedIpAddresses: [],
    roles: ['Checkout webservice role'],
    active: true,
    allowedOrigins: [
      {
        id: 'YOUR_ALLOWED_ORIGIN',
        domain: 'https://www.mystore.com',
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
          },
        },
      },
    ],
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL',
      },
      allowedOrigins: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins',
      },
      company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      generateApiKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateApiKey',
      },
      generateClientKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateClientKey',
      },
    },
    apiKey: 'YOUR_API_KEY',
    password: 'YOUR_PASSWORD',
    associatedMerchantAccounts: [
      'YOUR_MERCHANT_ACCOUNT_AU',
      'YOUR_MERCHANT_ACCOUNT_EU',
      'YOUR_MERCHANT_ACCOUNT_US',
    ],
  },
}
export const PostCompaniesCompanyIdShippingLocationsCreateShippingLocationExample = {
  summary: 'Create a shipping location',
  description: 'Example request to create a shipping location',
  value: {
    name: 'YOUR_COMPANY Rokin depot',
    address: {
      companyName: 'YOUR_COMPANY',
      streetAddress: 'Rokin 21',
      postalCode: '1012 KS',
      city: 'Amsterdam',
      stateOrProvince: '',
      country: 'NL',
    },
    contact: {
      firstName: 'Paul',
      lastName: 'Green',
      phoneNumber: '+31 020 1234567',
      email: 'Paul.Green@company.com',
    },
  },
}
export const PostCompaniesCompanyIdShippingLocationsCreateShippingLocation200Example = {
  summary: 'Shipping location created',
  description: 'Example response after creating a shipping location',
  value: {
    id: 'S2-7973536B20662642215526704F302044452F714622375D476169',
    name: 'YOUR_COMPANY Rokin depot',
    contact: {
      firstName: 'Paul',
      lastName: 'Green',
      phoneNumber: '+31 020 1234567',
      email: 'Paul.Green@company.com',
    },
    address: {
      companyName: 'YOUR_COMPANY',
      streetAddress: 'Rokin 21',
      postalCode: '1012 KS',
      city: 'Amsterdam',
      stateOrProvince: '',
    },
  },
}
export const PostCompaniesCompanyIdTerminalOrdersCreateOrderExample = {
  summary: 'Create an order',
  description: 'Example request to create an order for terminal products',
  value: {
    customerOrderReference: 'YOUR_REFERENCE',
    shippingLocationId: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
    billingEntityId: 'Company.YOUR_COMPANY',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
    ],
  },
}
export const PostCompaniesCompanyIdTerminalOrdersCreateOrder200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after creating an order for terminal products',
  value: {
    id: '5265677890100681',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
      name: 'YOUR_COMPANY HQ - POS Ops',
      contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
      address: {
        streetAddress: 'Simon Carmiggeltstraat',
        streetAddress2: '6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'NL',
      },
    },
    billingEntity: {
      id: 'Company.YOUR_COMPANY',
      name: 'YOUR_COMPANY',
      taxId: 'NL1234567890',
      email: 'Paul.Green@company.com',
      address: {
        streetAddress: 'Simon Carmiggeltstraat 6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'NL',
      },
    },
    orderDate: '2022-01-20T14:12:33Z',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
    ],
  },
}
export const PostCompaniesCompanyIdTerminalOrdersOrderIdCancelCancelOrder200Example = {
  summary: 'Terminal order cancelled',
  description: 'Example response after cancelling an order for terminal products',
  value: {
    id: '5265677890100681',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Cancelled',
    shippingLocation: {
      id: 'S2-232A6D2967356F424F4369432B3F486B6A6D',
      name: 'YOUR_COMPANY HQ - POS Ops',
      contact: { firstName: 'Paul', lastName: 'Green', email: 'Paul.Green@company.com' },
      address: {
        streetAddress: 'Simon Carmiggeltstraat',
        streetAddress2: '6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'Netherlands',
      },
    },
    billingEntity: {
      id: 'Company.YOUR_COMPANY',
      name: 'YOUR_COMPANY',
      taxId: 'NL1234567890',
      email: 'Paul.Green@company.com',
      address: {
        streetAddress: 'Simon Carmiggeltstraat 6-50',
        postalCode: '1011 DJ',
        city: 'Amsterdam',
        country: 'Netherlands',
      },
    },
    orderDate: '2022-01-20T14:12:33Z',
    items: [
      { id: 'TBOX-V400m-684-EU', name: 'V400m Package', quantity: 1 },
      { id: 'PART-175746-EU', name: 'Adyen Test Card', quantity: 1 },
    ],
  },
}
export const PostCompaniesCompanyIdUsersCreateEmailUserExample = {
  summary: 'Create a user with email as login method',
  description: 'Example request to create a user with email as login method on the company level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    loginMethod: 'Email',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role', 'Merchant admin'],
    associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
  },
}
export const PostCompaniesCompanyIdUsersCreateSsoUserExample = {
  summary: 'Create a user with SSO as login method',
  description: 'Example request to create a with SSO as login method user on the company level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    loginMethod: 'SSO',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role', 'Merchant admin'],
    associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
  },
}
export const PostCompaniesCompanyIdUsersCreateUserExample = {
  summary: 'Create a user',
  description: 'Example request to create a user on the company level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role', 'Merchant admin'],
    associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
  },
}
export const PostCompaniesCompanyIdUsersCreateUser200Example = {
  summary: 'User created on the company level',
  description: 'Example response after creating a user on the company level',
  value: {
    id: 'S2-5C334C6770',
    name: { firstName: 'John', lastName: 'Smith' },
    email: 'john.smith@example.com',
    timeZoneCode: 'Europe/Amsterdam',
    username: 'johnsmith',
    roles: ['Merchant standard role', 'Merchant admin'],
    active: true,
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/users/S2-5C334C6770',
      },
    },
    associatedMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
  },
}
export const PostCompaniesCompanyIdWebhooksPostCompanyWebhookExample = {
  summary: 'Add a webhook configuration',
  description: 'Example request for adding a standard webhook configuration.',
  value: {
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    username: 'YOUR_USER',
    password: 'YOUR_PASSWORD',
    active: true,
    communicationFormat: 'soap',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: true,
    acceptsUntrustedRootCertificate: true,
    populateSoapActionHeader: false,
    filterMerchantAccountType: 'includeAccounts',
    filterMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
  },
}
export const PostCompaniesCompanyIdWebhooksPostCompanyWebhook200Example = {
  summary: 'OK 200 - Add a webhook configuration',
  description: 'Example response for adding a webhook configuration.',
  value: {
    id: 'S2-6933523D2772',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_COMPANY_ACCOUNT - YOUR_COMPANY_CODE',
    filterMerchantAccountType: 'includeAccounts',
    filterMerchantAccounts: ['YOUR_MERCHANT_ACCOUNT'],
    username: 'myuser',
    hasPassword: true,
    active: true,
    hasError: false,
    communicationFormat: 'soap',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: true,
    acceptsUntrustedRootCertificate: true,
    certificateAlias: 'signed-test.adyen.com_2024',
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-6933523D2772',
      },
      company: { href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT' },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-6933523D2772/generateHmac',
      },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/webhooks/S2-6933523D2772/test',
      },
    },
  },
}
export const PostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacPostCompanyWebhookGenerateHmac200Example =
  {
    summary: 'OK 200 - Generate a webhook HMAC key',
    description: 'Example response for generating a webhook HMAC.',
    value: { hmacKey: '7052E6804F0AF40DCC390464C817F4F963516FA42AC8816D518DC5D39F41E902' },
  }
export const PostCompaniesCompanyIdWebhooksWebhookIdTestPostCompanyWebhookTestExample = {
  summary: 'Test a webhook event',
  description: 'Example request for testing a webhook event.',
  value: { merchantIds: ['YOUR_MERCHANT_ACCOUNT'], types: ['AUTHORISATION'] },
}
export const PostCompaniesCompanyIdWebhooksWebhookIdTestPostCompanyWebhookTest200Example = {
  summary: 'OK 200 - Test a webhook event',
  description: 'Example response for testing a webhook event.',
  value: {
    data: [
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT_AU',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"EUR","value":100},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T16:57:19+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT_AU","merchantReference":"6GZBF5ML","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"KDN7UP7S1JIK6XES","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '657 ms',
        status: 'success',
      },
    ],
  },
}
export const PostCompaniesCompanyIdWebhooksWebhookIdTestPostCompanyWebhookTestCustomExample = {
  summary: 'Test a custom webhook event',
  description: 'Example request for testing a custom webhook event.',
  value: {
    notification: {
      paymentMethod: 'visa',
      eventCode: 'AUTHORISATION',
      amount: { currency: 'EUR', value: 2000 },
      reason: 'Authorize visa payment',
      success: true,
    },
    types: ['CUSTOM'],
    merchantIds: [
      'YOUR_MERCHANT_ACCOUNT_AU',
      'YOUR_MERCHANT_ACCOUNT_EU',
      'YOUR_MERCHANT_ACCOUNT_US',
    ],
  },
}
export const PostCompaniesCompanyIdWebhooksWebhookIdTestPostCompanyWebhookTestCustom200Example = {
  summary: 'OK 200 - Test a custom webhook event',
  description: 'Example response for testing a custom webhook event.',
  value: {
    data: [
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT_AU',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"EUR","value":100},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T16:57:19+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT_AU","merchantReference":"6GZBF5ML","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"KDN7UP7S1JIK6XES","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '657 ms',
        status: 'success',
      },
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT_EU',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"EUR","value":100},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T16:57:19+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT_EU","merchantReference":"6GZBF5ML","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"KDN7UP7S1JIK6XES","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '590 ms',
        status: 'success',
      },
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT_US',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"EUR","value":100},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T16:57:19+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT_US","merchantReference":"6GZBF5ML","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"KDN7UP7S1JIK6XES","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '248 ms',
        status: 'success',
      },
    ],
  },
}
export const PostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsAddAllowedOriginExample =
  {
    summary: 'Add an allowed origin for the API credential',
    description: 'Example request for adding an allowed origin for the API credential.',
    value: { domain: 'https://www.eu.mystore.com' },
  }
export const PostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsAddAllowedOrigin200Example =
  {
    summary: 'OK 200 - Add an allowed origin for the API credential',
    description: 'Example response for adding an allowed origin for the API credential.',
    value: {
      domain: 'https://www.eu.mystore.com',
      _links: {
        self: {
          href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
        },
      },
    },
  }
export const PostMerchantsMerchantIdApiCredentialsPostMerchantCredentialExample = {
  summary: 'Add an API credential',
  description: 'Example request for adding an API credential.',
  value: { roles: ['Checkout webservice role'], allowedOrigins: ['https://www.mystore.com'] },
}
export const PostMerchantsMerchantIdApiCredentialsPostMerchantCredential200Example = {
  summary: 'OK 200 - Add an API credential',
  description: 'Example response for adding an API credential.',
  value: {
    id: 'YOUR_API_CREDENTIAL',
    username: 'YOUR_USERNAME',
    clientKey: 'YOUR_CLIENT_KEY',
    allowedIpAddresses: [],
    roles: ['Checkout webservice role'],
    active: true,
    allowedOrigins: [
      {
        id: 'YOUR_ALLOWED_ORIGIN',
        domain: 'https://www.mystore.com',
        _links: {
          self: {
            href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins/YOUR_ALLOWED_ORIGIN',
          },
        },
      },
    ],
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL',
      },
      allowedOrigins: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/allowedOrigins',
      },
      generateApiKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateApiKey',
      },
      generateClientKey: {
        href: 'https://management-test.adyen.com/v1/companies/YOUR_COMPANY_ACCOUNT/apiCredentials/YOUR_API_CREDENTIAL/generateClientKey',
      },
      merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
    },
    apiKey: 'YOUR_API_KEY',
    password: 'YOUR_PASSWORD',
  },
}
export const PostMerchantsMerchantIdPaymentMethodSettingsAddPaymentMethodExample = {
  summary: 'Request a payment method',
  description: 'Example request to add a payment method',
  value: { type: 'visa', currencies: ['USD'], countries: ['US'] },
}
export const PostMerchantsMerchantIdPaymentMethodSettingsAddPaymentMethod200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after sending a request to add a payment method',
  value: { id: 'PM3227C223224K5FH84M8CBNH', type: 'visa', countries: ['US'], currencies: ['USD'] },
}
export const PostMerchantsMerchantIdPaymentMethodSettingsAddPaymentMethodPartnerModelExample = {
  summary: 'Request to add Swish',
  description: 'Example request to add Swish with a partner model setup',
  value: {
    businessLineId: 'BL322KV223222D5F8H2J4BQ6C',
    type: 'swish',
    swish: { swishNumber: '1231111111' },
    currencies: ['SEK'],
    countries: ['SE'],
  },
}
export const PostMerchantsMerchantIdPaymentMethodSettingsAddPaymentMethodPartnerModel200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after sending a request to add Swish in a partner model setup',
  value: {
    id: 'PM3227C223224K5FH84M8CBNH',
    businessLineId: 'BL322KV223222D5F8H2J4BQ6C',
    type: 'swish',
    countries: ['SE'],
    currencies: ['SEK'],
    swish: { swishNumber: '1231111111' },
  },
}
export const PostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsAddApplepayDomainExample =
  {
    summary: 'Add an Apple Pay domain',
    description: 'Example request to add an Apple Pay domain',
    value: { domains: ['https://example.com'] },
  }
export const PostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsAddApplepayDomain202Example =
  {
    summary: 'Apple Pay domain requested - 202 OK',
    description: 'Example response after sending a request to add an Apple Pay domain',
    value: { domains: ['https://example.com'] },
  }
export const PostMerchantsMerchantIdShippingLocationsCreateShippingLocationExample = {
  summary: 'Create a shipping location',
  description: 'Example request to create a shipping location',
  value: {
    name: 'YOUR_MERCHANT_ACCOUNT Barcelona depot',
    address: {
      companyName: 'YOUR_COMPANY',
      streetAddress: 'El quinto pino 42',
      postalCode: '08012',
      city: 'Barcelona',
      stateOrProvince: '',
      country: 'ES',
    },
    contact: {
      firstName: 'Rita',
      lastName: 'Perengano',
      phoneNumber: '+34 93 1234567',
      email: 'Rita.Perengano@company.com',
    },
  },
}
export const PostMerchantsMerchantIdShippingLocationsCreateShippingLocation200Example = {
  summary: 'Shipping location created',
  description: 'Example response after creating a shipping location',
  value: {
    id: 'S2-73536B20665526704F30792642212044452F714622375D477270',
    name: 'YOUR_MERCHANT_ACCOUNT Barcelona depot',
    contact: {
      firstName: 'Rita',
      lastName: 'Perengano',
      phoneNumber: '+34931234567',
      email: 'Rita.Perengano@company.com',
    },
    address: {
      companyName: 'YOUR_COMPANY',
      streetAddress: 'El quinto pino 42',
      postalCode: '08012',
      city: 'Barcelona',
      stateOrProvince: '',
    },
  },
}
export const PostMerchantsMerchantIdSplitConfigurationsPostSplitConfigurationExample = {
  summary: 'Create a split configuration',
  description: 'Example request to create a split configuration',
  value: {
    description: 'Your description for the split configuration',
    rules: [
      {
        paymentMethod: 'ANY',
        shopperInteraction: 'ANY',
        fundingSource: 'ANY',
        currency: 'ANY',
        splitLogic: {
          paymentFee: 'deductFromLiableAccount',
          chargeback: 'deductFromLiableAccount',
          tip: 'addToOneBalanceAccount',
          remainder: 'addToOneBalanceAccount',
          commission: { fixedAmount: 10, variablePercentage: 100 },
          additionalCommission: {
            fixedAmount: 10,
            variablePercentage: 50,
            balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
          },
        },
      },
    ],
  },
}
export const PostMerchantsMerchantIdSplitConfigurationsPostSplitConfiguration200Example = {
  summary: 'Split configuration created',
  description: 'Example response after creating a split configuration',
  value: {
    description: 'Your description for the split configuration',
    rules: [
      {
        currency: 'ANY',
        fundingSource: 'ANY',
        paymentMethod: 'ANY',
        ruleId: 'SCRL4224P22322585HPCX384JW65VW',
        shopperInteraction: 'ANY',
        splitLogic: {
          additionalCommission: {
            fixedAmount: 10,
            variablePercentage: 50,
            balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
          },
          chargeback: 'deductFromLiableAccount',
          commission: { fixedAmount: 10, variablePercentage: 100 },
          splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
          paymentFee: 'deductFromLiableAccount',
          remainder: 'addToOneBalanceAccount',
          tip: 'addToOneBalanceAccount',
        },
      },
    ],
    splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
  },
}
export const PostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdPostSplitConfigurationRuleExample =
  {
    summary: 'Add rule to a split configuration',
    description: 'Example request to add a rule to a split configuration',
    value: {
      paymentMethod: 'visa',
      shopperInteraction: 'POS',
      fundingSource: 'ANY',
      currency: 'USD',
      splitLogic: {
        paymentFee: 'deductFromLiableAccount',
        chargeback: 'deductFromLiableAccount',
        tip: 'addToOneBalanceAccount',
        remainder: 'addToLiableAccount',
        commission: { fixedAmount: 10, variablePercentage: 100 },
        additionalCommission: {
          fixedAmount: 10,
          variablePercentage: 50,
          balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
        },
      },
    },
  }
export const PostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdPostSplitConfigurationRule200Example =
  {
    summary: 'Split configuration created',
    description: 'Example response after creating a split configuration',
    value: {
      description: 'My first split configuration',
      rules: [
        {
          currency: 'ANY',
          fundingSource: 'ANY',
          paymentMethod: 'ANY',
          ruleId: 'SCRL4224P22322585HPCX384JW65VW',
          shopperInteraction: 'ANY',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX384JX52M2',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToOneBalanceAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
        {
          currency: 'USD',
          fundingSource: 'ANY',
          paymentMethod: 'visa',
          ruleId: 'SCRL4224P22322585HPCX5V4KV6L2R',
          shopperInteraction: 'POS',
          splitLogic: {
            additionalCommission: {
              fixedAmount: 10,
              variablePercentage: 50,
              balanceAccountId: 'BA3227C223222H5HQ2XX77VVH',
            },
            chargeback: 'deductFromLiableAccount',
            commission: { fixedAmount: 10, variablePercentage: 100 },
            splitLogicId: 'SCLG4224P22322585HPCX5V4KW26C9',
            paymentFee: 'deductFromLiableAccount',
            remainder: 'addToLiableAccount',
            tip: 'addToOneBalanceAccount',
          },
        },
      ],
      splitConfigurationId: 'SCNF4224P22322585HPCX384JV6JGX',
    },
  }
export const PostMerchantsMerchantIdStoresPostStoresExample = {
  summary: 'Create a store under the merchant account specified in the path.',
  description: 'Example request to create a store',
  value: {
    description: 'City centre store',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '13123456789',
    reference: 'Spring_store_2',
    address: {
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20250',
    },
  },
}
export const PostMerchantsMerchantIdStoresPostStores200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after creating a store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20250',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '13123456789',
    reference: 'Spring_store_2',
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PostMerchantsMerchantIdTerminalOrdersCreateOrderExample = {
  summary: 'Create an order',
  description: 'Example request to create an order for terminal products',
  value: {
    customerOrderReference: 'YOUR_REFERENCE',
    shippingLocationId: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
    billingEntityId: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
    items: [
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const PostMerchantsMerchantIdTerminalOrdersCreateOrder200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after creating an order for terminal products',
  value: {
    id: '4154567890100682',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Placed',
    shippingLocation: {
      id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
      name: 'YOUR_COMPANY Spain',
      contact: {
        firstName: 'Pablo',
        lastName: 'Mengano',
        phoneNumber: '+34911234567',
        email: 'Pablo.Mengano@company.com',
      },
      address: {
        streetAddress: 'Paseo de la Castellana 43',
        streetAddress2: '7 piso',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    billingEntity: {
      id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
      name: 'YOUR_MERCHANT_ACCOUNT',
      taxId: 'ES1234567890',
      email: 'Pablo.Mengano@company.com',
      address: {
        streetAddress: 'Paseo de la Castellana 43, 7',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    orderDate: '2022-01-21T16:12:33Z',
    items: [
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const PostMerchantsMerchantIdTerminalOrdersOrderIdCancelCancelOrder200Example = {
  summary: 'Terminal order cancelled',
  description: 'Example response after cancelling an order for terminal products',
  value: {
    id: '4154567890100682',
    customerOrderReference: 'YOUR_REFERENCE',
    status: 'Cancelled',
    shippingLocation: {
      id: 'S2-6A6C2E3432747D4F2F2C3455485E3836457D',
      name: 'YOUR_COMPANY Spain',
      contact: {
        firstName: 'Pablo',
        lastName: 'Mengano',
        phoneNumber: '+34911234567',
        email: 'Pablo.Mengano@company.com',
      },
      address: {
        streetAddress: 'Paseo de la Castellana 43',
        streetAddress2: '7 piso',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    billingEntity: {
      id: 'MerchantAccount.YOUR_MERCHANT_ACCOUNT',
      name: 'YOUR_MERCHANT_ACCOUNT',
      taxId: 'ES1234567890',
      email: 'Pablo.Mengano@company.com',
      address: {
        streetAddress: 'Paseo de la Castellana 43, 7',
        postalCode: '28046',
        city: 'Madrid',
        country: 'ES',
      },
    },
    orderDate: '2022-01-21T16:12:33Z',
    items: [
      { id: 'PART-287001-EU', name: 'Bluetooth Charging Base - V400m', quantity: 2 },
      { id: 'PART-620222-EU', name: 'Receipt Roll', quantity: 20 },
    ],
  },
}
export const PostMerchantsMerchantIdUsersCreateEmailUserExample = {
  summary: 'Create a user with email as login method',
  description: 'Example request to create a user with email as login method on the merchant level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    loginMethod: 'Email',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role'],
  },
}
export const PostMerchantsMerchantIdUsersCreateSsoUserExample = {
  summary: 'Create a user with SSO as login method',
  description: 'Example request to create a user with SSO as login method on the merchant level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    loginMethod: 'SSO',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role'],
  },
}
export const PostMerchantsMerchantIdUsersCreateUserExample = {
  summary: 'Create a user',
  description: 'Example request to create a user on the merchant level',
  value: {
    name: { firstName: 'John', lastName: 'Smith' },
    username: 'johnsmith',
    email: 'john.smith@example.com',
    timeZoneCode: 'Europe/Amsterdam',
    roles: ['Merchant standard role'],
  },
}
export const PostMerchantsMerchantIdUsersCreateUser200Example = {
  summary: 'User created on the merchant level',
  description: 'Example response after creating a user on the merchant level',
  value: {
    id: 'S2-3B3C3C3B22',
    name: { firstName: 'John', lastName: 'Smith' },
    email: 'john.smith@example.com',
    timeZoneCode: 'Europe/Amsterdam',
    username: 'johnsmith',
    roles: ['Merchant standard role'],
    active: true,
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/users/S2-3B3C3C3B22',
      },
    },
  },
}
export const PostMerchantsMerchantIdWebhooksPostMerchantWebhookExample = {
  summary: 'Add a webhook configuration',
  description: 'Example request for adding a standard webhook configuration.',
  value: {
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    username: 'YOUR_USER',
    password: 'YOUR_PASSWORD',
    active: true,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: true,
    acceptsUntrustedRootCertificate: true,
    populateSoapActionHeader: false,
  },
}
export const PostMerchantsMerchantIdWebhooksPostMerchantWebhook200Example = {
  summary: 'OK 200 - Add a webhook configuration',
  description: 'Example response for adding a webhook configuration.',
  value: {
    id: 'S2-31433949437F',
    type: 'standard',
    url: 'YOUR_WEBHOOK_URL',
    description: 'Webhook for YOUR_MERCHANT_ACCOUNT - YOUR_MERCHANT_CODE',
    username: 'myuser',
    hasPassword: true,
    active: true,
    hasError: false,
    communicationFormat: 'json',
    acceptsExpiredCertificate: false,
    acceptsSelfSignedCertificate: true,
    acceptsUntrustedRootCertificate: true,
    certificateAlias: 'signed-test.adyen.com_2024',
    populateSoapActionHeader: false,
    additionalSettings: {
      properties: {
        includePosTerminalInfo: false,
        includeARN: false,
        includePosDetails: false,
        includeCardInfoForRecurringContractNotification: false,
        includeRiskData: false,
        includeRiskExperimentReference: false,
        includeSoapSecurityHeader: false,
        includeContactlessWalletTokenInformation: false,
        includeAcquirerReference: false,
        includeRiskProfileReference: false,
        includeOriginalMerchantReferenceCancelOrRefundNotification: false,
        includeNfcTokenInformation: false,
        includeSubvariant: false,
        includeThreeDSVersion: false,
        includeInstallmentsInfo: false,
        includeAliasInfo: false,
        includeShopperCountry: false,
        includeRawThreeDSecureResult: false,
        includeAirlineData: false,
        includeGrossCurrencyChargebackDetails: false,
        includeThreeDSecureResult: false,
        includeMetadataIn3DSecurePaymentNotification: false,
        includeOriginalReferenceForChargebackReversed: false,
        addAcquirerResult: false,
        includeDeliveryAddress: false,
        includeRetryAttempts: false,
        includeExtraCosts: false,
        includeCardHolderName: false,
        includeShopperDetail: false,
        includeBankAccountDetails: false,
        includeMandateDetails: false,
        includeAuthAmountForDynamicZeroAuth: false,
        includeIssuerCountry: false,
        includeAcquirerErrorDetails: false,
        includeCoBrandedWith: false,
        includeShopperInteraction: false,
        includeDeviceAndBrowserInfo: false,
        addRawAcquirerResult: false,
        includeCardBin: false,
        includeFundingSource: false,
        includeThreeDS2ChallengeInformation: false,
        includeRiskProfile: false,
        includeRealtimeAccountUpdaterStatus: false,
        includeDunningProjectData: false,
        includePaymentResultInOrderClosedNotification: false,
        includeCardBinDetails: false,
        includeNotesInManualReviewNotifications: false,
        includeZeroAuthFlag: false,
        addCaptureReferenceToDisputeNotification: false,
        includePayPalDetails: false,
        includeRawThreeDSecureDetailsResult: false,
        includeBankVerificationResults: false,
        includeCaptureDelayHours: false,
        addPaymentAccountReference: false,
        includePayULatamDetails: false,
        includeStore: false,
        returnAvsData: false,
        includeWeChatPayOpenid: false,
        includeUpiVpa: false,
        includeUpiMetadata: false,
        includeCustomRoutingFlagging: false,
        includeTokenisedPaymentMetaData: false,
      },
    },
    _links: {
      self: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-31433949437F',
      },
      generateHmac: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-31433949437F/generateHmac',
      },
      merchant: { href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT' },
      testWebhook: {
        href: 'https://management-test.adyen.com/v1/merchants/YOUR_MERCHANT_ACCOUNT/webhooks/S2-31433949437F/test',
      },
    },
  },
}
export const PostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacPostMerchantWebhookGenerateHmac200Example =
  {
    summary: 'OK 200 - Generate a webhook HMAC key',
    description: 'Example response for generating a webhook HMAC.',
    value: { hmacKey: '7052E6804F0AF40DCC390464C817F4F963516FA42AC8816D518DC5D39F41E902' },
  }
export const PostMerchantsMerchantIdWebhooksWebhookIdTestPostMerchantWebhookTestExample = {
  summary: 'Test a custom webhook event',
  description: 'Example request for testing a custom webhook event.',
  value: { types: ['AUTHORISATION'] },
}
export const PostMerchantsMerchantIdWebhooksWebhookIdTestPostMerchantWebhookTest200Example = {
  summary: 'OK 200 - Test a webhook event',
  description: 'Example response for testing a webhook event.',
  value: {
    data: [
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"EUR","value":21000},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T17:02:03+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT","merchantReference":"4TZLD23Y","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"E05WW50L6IOBRGA0","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '532 ms',
        status: 'success',
      },
    ],
  },
}
export const PostMerchantsMerchantIdWebhooksWebhookIdTestPostMerchantWebhookTestCustomExample = {
  summary: 'Test a custom webhook event',
  description: 'Example request for testing a custom webhook event.',
  value: {
    notification: {
      paymentMethod: 'visa',
      eventCode: 'AUTHORISATION',
      amount: { currency: 'HUF', value: 1000 },
      reason: 'Authorize visa payment',
      success: true,
    },
    types: ['CUSTOM'],
  },
}
export const PostMerchantsMerchantIdWebhooksWebhookIdTestPostMerchantWebhookTestCustom200Example = {
  summary: 'OK 200 - Test a webhook event',
  description: 'Example response for testing a webhook event.',
  value: {
    data: [
      {
        merchantId: 'YOUR_MERCHANT_ACCOUNT',
        output: '',
        requestSent:
          '{"live":"false","notificationItems":[{"NotificationRequestItem":{"amount":{"currency":"HUF","value":100},"eventCode":"AUTHORISATION","eventDate":"2022-05-10T17:02:03+02:00","merchantAccountCode":"YOUR_MERCHANT_ACCOUNT","merchantReference":"4TZLD23Y","operations":["CANCEL","CAPTURE","REFUND"],"paymentMethod":"visa","pspReference":"E05WW50L6IOBRGA0","reason":"","success":"true"}}]}',
        responseCode: '200',
        responseTime: '532 ms',
        status: 'success',
      },
    ],
  },
}
export const PostMerchantsPostMerchantsExample = {
  summary: 'Create a merchant account for an Adyen for Platforms Manage integration',
  description: 'Example request for creating a merchant account',
  value: {
    companyId: 'YOUR_COMPANY_ACCOUNT',
    legalEntityId: 'YOUR_LEGAL_ENTITY_ID',
    businessLineId: 'YOUR_BUSINESS_LINE_ID',
    description: 'YOUR_DESCRIPTION',
    reference: 'YOUR_OWN_REFERENCE',
  },
}
export const PostMerchantsPostMerchants200Example = {
  summary: 'Merchant account created',
  description: 'Example response for creating a merchant account',
  value: {
    companyId: 'YOUR_COMPANY_ACCOUNT',
    legalEntityId: 'YOUR_LEGAL_ENTITY_ID',
    businessLineId: 'YOUR_BUSINESS_LINE_ID',
    description: 'YOUR_DESCRIPTION',
    reference: 'YOUR_OWN_REFERENCE',
    id: 'YOUR_OWN_REFERENCE',
  },
}
export const PostStoresPostStoresExample = {
  summary: 'Create a store',
  description: 'Example request to create a store',
  value: {
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    description: 'City centre store',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    address: {
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20250',
    },
  },
}
export const PostStoresPostStores200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after creating a store',
  value: {
    id: 'YOUR_STORE_ID',
    address: {
      country: 'US',
      line1: '200 Main Street',
      line2: 'Building 5A',
      line3: 'Suite 3',
      city: 'Springfield',
      stateOrProvince: 'NY',
      postalCode: '20250',
    },
    description: 'City centre store',
    merchantId: 'YOUR_MERCHANT_ACCOUNT_ID',
    shopperStatement: 'Springfield Shop',
    phoneNumber: '+13123456789',
    reference: 'Spring_store_2',
    status: 'active',
    _links: { self: { href: 'https://management-test.adyen.com/v1/stores/YOUR_STORE_ID' } },
  },
}
export const PostTerminalsScheduleActionsInstallAppExample = {
  summary: 'Schedule installing an Android app',
  description: 'Example request to schedule installing an Android app',
  value: {
    terminalIds: ['S1E-000150183300032', 'S1E-000150183300033', 'S1F2-000150183300034'],
    storeId: '',
    scheduledAt: '2021-12-12T20:21:22-0100',
    actionDetails: { type: 'InstallAndroidApp', appId: 'ANDA422LZ223223K5F694GCCF732K8' },
  },
}
export const PostTerminalsScheduleActionsInstallApp200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after scheduling the installation of an Android app',
  value: {
    actionDetails: { appId: 'ANDA422LZ223223K5F694GCCF732K8', type: 'InstallAndroidApp' },
    scheduledAt: '2021-12-12T20:21:22-0100',
    storeId: '',
    items: [
      { id: 'TRAC422T2223223K5GFMQHM6WQ4KB6', terminalId: 'S1E-000150183300032' },
      { id: 'TRAC4224X22338VQ5GD4CQJCQT5PC2', terminalId: 'S1E-000150183300033' },
      { id: 'TRAC4224Z223223K5GD89RLBWQ6CWT', terminalId: 'S1F2-000150183300034' },
    ],
    terminalsWithErrors: {},
    totalScheduled: 3,
    totalErrors: 0,
  },
}
export const PostTerminalsScheduleActionsUninstallCertExample = {
  summary: 'Schedule uninstalling an Android certificate',
  description: 'Example request to schedule uninstalling an Android certificate',
  value: {
    terminalIds: ['S1E-000150183300032', 'S1E-000150183300033', 'S1F2-000150183300034'],
    storeId: '',
    scheduledAt: '2021-12-12T20:21:22-0100',
    actionDetails: {
      type: 'UninstallAndroidCertificate',
      certificateId: 'ANDC422LZ223223K5F78NVN9SL4VPH',
    },
  },
}
export const PostTerminalsScheduleActionsUninstallCert200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response after scheduling the removal of an Android certificate',
  value: {
    actionDetails: {
      certificateId: 'ANDC422LZ223223K5F78NVN9SL4VPH',
      type: 'UninstallAndroidCertificate',
    },
    scheduledAt: '2021-12-12T20:21:22-0100',
    storeId: '',
    items: [
      { id: 'TRAC422T2223223K5GFMQHM6WQ4KB6', terminalId: 'S1E-000150183300032' },
      { id: 'TRAC4224X22338VQ5GD4CQJCQT5PC2', terminalId: 'S1E-000150183300033' },
      { id: 'TRAC4224Z223223K5GD89RLBWQ6CWT', terminalId: 'S1F2-000150183300034' },
    ],
    terminalsWithErrors: {},
    totalScheduled: 3,
    totalErrors: 0,
  },
}
export const PostTerminalsScheduleActionsVerificationErrorExample = {
  summary: 'Invalid terminal ID in the request',
  description: 'Example request to see what validation errors look like',
  value: {
    terminalIds: ['S1E-000150183300032', 'S1E-000150183300033', 'S1F2-000150183300034'],
    storeId: '',
    scheduledAt: '2021-12-11T20:21:22-0100',
    actionDetails: { type: 'InstallAndroidApp', appId: 'ANDA422LZ223223K5F694GCCF621J7' },
  },
}
export const PostTerminalsScheduleActionsVerificationError422Example = {
  summary: 'Response code - 422 Unprocessable Entity',
  description: 'Example response for failed verification of terminal IDs',
  value: {
    type: 'https://docs.adyen.com/errors/unprocessable-entity',
    errorCode: '02_005',
    title: 'Terminal ID verification failed.',
    status: 422,
    detail: 'Terminal IDs are empty',
  },
}
export const PostTerminalsTerminalIdReassignPostTerminalsTerminalIdReassignMerchantExample = {
  summary: 'Reassign a terminal to your merchant account',
  description: 'Example request to reassign terminal to your merchant account',
  value: { merchantId: 'YOUR_MERCHANT_ID', inventory: false },
}
export const PostTerminalsTerminalIdReassignPostTerminalsTerminalIdReassignStoreExample = {
  summary: 'Reassign a terminal to your store',
  description: 'Example request to reassign terminal to your store',
  value: { storeId: 'YOUR_STORE_ID' },
}
