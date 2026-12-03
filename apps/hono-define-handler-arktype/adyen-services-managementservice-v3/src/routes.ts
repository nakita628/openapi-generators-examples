import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TransactionDescriptionInfoSchema = type({
  'doingBusinessAsName?': type('string')
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'type?': type("'append' | 'dynamic' | 'fixed'").describe(
    'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
  ),
  '+': 'reject',
})

export type TransactionDescriptionInfo = typeof TransactionDescriptionInfoSchema.infer

export const AccelInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type AccelInfo = typeof AccelInfoSchema.infer

export const TransactionDescriptionResponseInfoSchema = type({
  'doingBusinessAsName?': type('string')
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'type?': type("'append' | 'dynamic' | 'fixed'").describe(
    'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
  ),
  '+': 'reject',
})

export type TransactionDescriptionResponseInfo =
  typeof TransactionDescriptionResponseInfoSchema.infer

export const AccelResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type AccelResponseInfo = typeof AccelResponseInfoSchema.infer

export const AccelUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type AccelUpdateInfo = typeof AccelUpdateInfoSchema.infer

export const AdditionalCommissionSchema = type({
  'balanceAccountId?': type('string').describe(
    'Unique identifier of the balance account to which the additional commission is booked.',
  ),
  'fixedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A fixed commission fee, in minor units.'),
  'variablePercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A variable commission fee, in basis points.'),
  '+': 'reject',
})

export type AdditionalCommission = typeof AdditionalCommissionSchema.infer

export const AdditionalSettingsSchema = type({
  'includeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will be sent. ',
  ),
  'properties?': type({ '[string]': 'boolean' }).describe(
    'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
  ),
  '+': 'reject',
})

export type AdditionalSettings = typeof AdditionalSettingsSchema.infer

export const AdditionalSettingsResponseSchema = type({
  'excludeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will not be sent. ',
  ),
  'includeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will be sent. ',
  ),
  'properties?': type({ '[string]': 'boolean' }).describe(
    'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
  ),
  '+': 'reject',
})

export type AdditionalSettingsResponse = typeof AdditionalSettingsResponseSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  'companyName?': type('string').describe('The name of the company.'),
  'country?': type('string').describe(
    'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  ),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  'streetAddress?': type('string').describe(
    'The name of the street, and the house or building number.',
  ),
  'streetAddress2?': type('string').describe('Additional address details, if any.'),
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const AffirmInfoSchema = type({
  'pricePlan?': type('string').describe(
    'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
  ),
  supportEmail: type('string').describe('Merchant support email used to manage disputes.'),
  '+': 'reject',
})

export type AffirmInfo = typeof AffirmInfoSchema.infer

export const AffirmResponseInfoSchema = type({
  'publicApiKey?': type('string').describe('Affirm public API key'),
  '+': 'reject',
})

export type AffirmResponseInfo = typeof AffirmResponseInfoSchema.infer

export const AffirmUpdateInfoSchema = type({
  'pricePlan?': type('string').describe(
    'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
  ),
  '+': 'reject',
})

export type AffirmUpdateInfo = typeof AffirmUpdateInfoSchema.infer

export const AfterpayTouchInfoSchema = type({
  'supportEmail?': type('string').describe('Support Email'),
  supportUrl: type('string').describe('Support Url'),
  '+': 'reject',
})

export type AfterpayTouchInfo = typeof AfterpayTouchInfoSchema.infer

export const AfterpayTouchResponseInfoSchema = type({
  'supportEmail?': type('string').describe('Support Email'),
  'supportUrl?': type('string').describe('Support Url'),
  '+': 'reject',
})

export type AfterpayTouchResponseInfo = typeof AfterpayTouchResponseInfoSchema.infer

export const AlipayPlusInfoSchema = type({
  'branchName?': type('string').describe('The name of the company branch. Required for TrueMoney.'),
  'merchantMobileAppName?': type('string').describe(
    'The name of your mobile app. Required for TrueMoney.',
  ),
  'productServiceDescription?': type('string').describe(
    'The description of the product or service. Required for TrueMoney.',
  ),
  'settlementCurrencyCode?': type('string').describe(
    'The currency used for settlement. Defaults to USD.',
  ),
  '+': 'reject',
})

export type AlipayPlusInfo = typeof AlipayPlusInfoSchema.infer

export const AlipayPlusResponseInfoSchema = type({
  'settlementCurrencyCode?': type('string').describe('The currency used for settlement.'),
  '+': 'reject',
})

export type AlipayPlusResponseInfo = typeof AlipayPlusResponseInfoSchema.infer

export const LinksElementSchema = type({ 'href?': 'string' })

export type LinksElement = typeof LinksElementSchema.infer

export const LinksSchema = type({
  self: LinksElementSchema.describe('Link to the resource itself.'),
  '+': 'reject',
})

export type Links = typeof LinksSchema.infer

export const AllowedOriginSchema = type({
  '_links?': LinksSchema.describe('References to resources linked to the allowed origin.'),
  domain: type('string').describe('Domain of the allowed origin.'),
  'id?': type('string').describe('Unique identifier of the allowed origin.'),
  '+': 'reject',
})

export type AllowedOrigin = typeof AllowedOriginSchema.infer

export const AllowedOriginsResponseSchema = type({
  'data?': type(AllowedOriginSchema).array().describe('List of allowed origins.'),
  '+': 'reject',
})

export type AllowedOriginsResponse = typeof AllowedOriginsResponseSchema.infer

export const AmexInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
    ),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
  ),
  serviceLevel: type("'noContract' | 'gatewayContract' | 'paymentDesignatorContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
  ),
  '+': 'reject',
})

export type AmexInfo = typeof AmexInfoSchema.infer

export const AmexResponseInfoSchema = type({
  'midNumber?': type('string').describe('Merchant ID (MID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
  ),
  'serviceLevel?': type('string').describe(
    ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
  ),
  '+': 'reject',
})

export type AmexResponseInfo = typeof AmexResponseInfoSchema.infer

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const AncvInfoSchema = type({
  shopId: type('string')
    .and(/^[19][0-9]{7}$/)
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe(
      'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    ),
  '+': 'reject',
})

export type AncvInfo = typeof AncvInfoSchema.infer

export const AncvResponseInfoSchema = type({
  'shopId?': type('string').describe(
    'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
  ),
  '+': 'reject',
})

export type AncvResponseInfo = typeof AncvResponseInfoSchema.infer

export const AndroidAppErrorSchema = type({
  'errorCode?': type('string').describe(
    'The error code of the Android app with the `status` of either **error** or **invalid**.',
  ),
  'terminalModels?': type('string[]').describe(
    'The list of payment terminal models to which the returned `errorCode` applies.',
  ),
  '+': 'reject',
})

export type AndroidAppError = typeof AndroidAppErrorSchema.infer

export const AndroidAppSchema = type({
  'description?': type('string').describe(
    'The description that was provided when uploading the app. The description is not shown on the terminal.',
  ),
  'errorCode?': type('string').describe(
    'The error code of the Android app with the `status` of either **error** or **invalid**.',
  ),
  'errors?': type(AndroidAppErrorSchema).array().describe('The list of errors of the Android app.'),
  id: type('string').describe('The unique identifier of the app.'),
  'label?': type('string').describe('The app name that is shown on the terminal.'),
  'packageName?': type('string').describe(
    'The package name that uniquely identifies the Android app.',
  ),
  status: type("'archived' | 'error' | 'invalid' | 'processing' | 'ready'").describe(
    'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number of the app.',
  ),
  'versionName?': type('string').describe('The app version number that is shown on the terminal.'),
  '+': 'reject',
})

export type AndroidApp = typeof AndroidAppSchema.infer

export const AndroidAppsResponseSchema = type({
  'data?': type(AndroidAppSchema).array().describe('Apps uploaded for Android payment terminals.'),
  '+': 'reject',
})

export type AndroidAppsResponse = typeof AndroidAppsResponseSchema.infer

export const AndroidCertificateSchema = type({
  'description?': type('string').describe(
    'The description that was provided when uploading the certificate.',
  ),
  'extension?': type('string').describe(
    'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
  ),
  id: type('string').describe('The unique identifier of the certificate.'),
  'name?': type('string').describe('The file name of the certificate. For example, **mycert**.'),
  'notAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the certificate stops to be valid.'),
  'notBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the certificate starts to be valid.'),
  'status?': type('string').describe('The status of the certificate.'),
  '+': 'reject',
})

export type AndroidCertificate = typeof AndroidCertificateSchema.infer

export const AndroidCertificatesResponseSchema = type({
  'data?': type(AndroidCertificateSchema)
    .array()
    .describe('Uploaded Android certificates for Android payment terminals.'),
  '+': 'reject',
})

export type AndroidCertificatesResponse = typeof AndroidCertificatesResponseSchema.infer

export const ApiCredentialLinksSchema = type({
  'allowedOrigins?': LinksElementSchema.describe('List of allowed origins.'),
  'company?': LinksElementSchema.describe(
    'Company account that the API credential is linked to. Only present for company-level webhooks.',
  ),
  'generateApiKey?': LinksElementSchema.describe(
    'Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. ',
  ),
  'generateClientKey?': LinksElementSchema.describe(
    'Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours.',
  ),
  'merchant?': LinksElementSchema.describe(
    'The merchant account that the API credential is linked to. Only present for merchant-level API credentials.',
  ),
  self: LinksElementSchema.describe('Link to the resource itself.'),
  '+': 'reject',
})

export type ApiCredentialLinks = typeof ApiCredentialLinksSchema.infer

export const ApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type ApiCredential = typeof ApiCredentialSchema.infer

export const ApplePayInfoSchema = type({
  domains: type('string[]').describe(
    'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
  ),
  '+': 'reject',
})

export type ApplePayInfo = typeof ApplePayInfoSchema.infer

export const ApplePayResponseInfoSchema = type({
  'domains?': type('string[]').describe(
    'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
  ),
  '+': 'reject',
})

export type ApplePayResponseInfo = typeof ApplePayResponseInfoSchema.infer

export const AssociatedPaymentMethodSchema = type({
  enabled: type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  id: type('string').describe('The identifier of the payment method.'),
  type: type('string').describe(
    'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
  ),
  '+': 'reject',
})

export type AssociatedPaymentMethod = typeof AssociatedPaymentMethodSchema.infer

export const BcmcInfoSchema = type({
  'enableBcmcMobile?': type('boolean').describe(
    'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
  ),
  '+': 'reject',
})

export type BcmcInfo = typeof BcmcInfoSchema.infer

export const BcmcResponseInfoSchema = type({
  'enableBcmcMobile?': type('boolean').describe(
    'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type BcmcResponseInfo = typeof BcmcResponseInfoSchema.infer

export const BcmcUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type BcmcUpdateInfo = typeof BcmcUpdateInfoSchema.infer

export const BoncardInfoSchema = type({
  terminalId: type('string')
    .and(/^[A-Za-z0-9]{6,10}$/)
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    ),
  '+': 'reject',
})

export type BoncardInfo = typeof BoncardInfoSchema.infer

export const BoncardResponseInfoSchema = type({
  'terminalId?': type('string').describe(
    'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
  ),
  '+': 'reject',
})

export type BoncardResponseInfo = typeof BoncardResponseInfoSchema.infer

export const BoncardUpdateInfoSchema = type({
  'terminalId?': type('string')
    .and(/^[A-Za-z0-9]{6,10}$/)
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    ),
  '+': 'reject',
})

export type BoncardUpdateInfo = typeof BoncardUpdateInfoSchema.infer

export const BillingEntitySchema = type({
  'address?': AddressSchema.describe('The address details of the billing entity.'),
  'email?': type('string').describe('The email address of the billing entity.'),
  'id?': type('string').describe(
    'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
  ),
  'name?': type('string').describe('The unique name of the billing entity.'),
  'taxId?': type('string').describe('The tax number of the billing entity.'),
  '+': 'reject',
})

export type BillingEntity = typeof BillingEntitySchema.infer

export const BillingEntitiesResponseSchema = type({
  'data?': type(BillingEntitySchema)
    .array()
    .describe('List of legal entities that can be used for the billing of orders.'),
  '+': 'reject',
})

export type BillingEntitiesResponse = typeof BillingEntitiesResponseSchema.infer

export const CardholderReceiptSchema = type({
  'headerForAuthorizedReceipt?': type('string').describe(
    'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
  ),
  '+': 'reject',
})

export type CardholderReceipt = typeof CardholderReceiptSchema.infer

export const CarnetInfoSchema = type({
  'addMccAcronym?': type('boolean').describe(
    'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CarnetInfo = typeof CarnetInfoSchema.infer

export const CarnetResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CarnetResponseInfo = typeof CarnetResponseInfoSchema.infer

export const CartesBancairesInfoSchema = type({
  siret: type('string').describe('Cartes Bancaires SIRET. Format: 14 digits.'),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CartesBancairesInfo = typeof CartesBancairesInfoSchema.infer

export const CartesBancairesResponseInfoSchema = type({
  'siret?': type('string').describe('Cartes Bancaires SIRET. Format: 14 digits.'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CartesBancairesResponseInfo = typeof CartesBancairesResponseInfoSchema.infer

export const CartesBancairesUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CartesBancairesUpdateInfo = typeof CartesBancairesUpdateInfoSchema.infer

export const CashAppUpdateInfoSchema = type({
  'logoUrl?': type('string').describe(
    'The URL of the logo image shown in Cash App checkout next to payments.',
  ),
  'merchantName?': type('string').describe('The merchant display name shown in Cash App checkout.'),
  '+': 'reject',
})

export type CashAppUpdateInfo = typeof CashAppUpdateInfoSchema.infer

export const ClearpayInfoSchema = type({
  supportUrl: type('string').describe('Support Url'),
  '+': 'reject',
})

export type ClearpayInfo = typeof ClearpayInfoSchema.infer

export const ClearpayResponseInfoSchema = type({
  'supportUrl?': type('string').describe('Support Url'),
  '+': 'reject',
})

export type ClearpayResponseInfo = typeof ClearpayResponseInfoSchema.infer

export const CommissionSchema = type({
  'fixedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A fixed commission fee, in minor units.'),
  'variablePercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A variable commission fee, in basis points.'),
  '+': 'reject',
})

export type Commission = typeof CommissionSchema.infer

export const CompanyLinksSchema = type({
  'apiCredentials?': LinksElementSchema,
  self: LinksElementSchema.describe('Link to the resource itself.'),
  'users?': LinksElementSchema,
  'webhooks?': LinksElementSchema,
  '+': 'reject',
})

export type CompanyLinks = typeof CompanyLinksSchema.infer

export const DataCenterSchema = type({
  'livePrefix?': type('string').describe(
    'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
  ),
  'name?': type('string').describe(
    'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
  ),
  '+': 'reject',
})

export type DataCenter = typeof DataCenterSchema.infer

export const CompanySchema = type({
  '_links?': CompanyLinksSchema.describe('References to resources connected with this company.'),
  'dataCenters?': type(DataCenterSchema)
    .array()
    .describe(
      'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    ),
  'description?': type('string').describe(
    'Your description for the company account, maximum 300 characters',
  ),
  'id?': type('string').describe('The unique identifier of the company account.'),
  'name?': type('string').describe('The legal or trading name of the company.'),
  'reference?': type('string').describe('Your reference to the account'),
  'status?': type('string').describe(
    'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
  ),
  '+': 'reject',
})

export type Company = typeof CompanySchema.infer

export const CompanyApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
  ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CompanyApiCredential = typeof CompanyApiCredentialSchema.infer

export const NameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type Name = typeof NameSchema.infer

export const CompanyUserSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CompanyUser = typeof CompanyUserSchema.infer

export const CurrencySchema = type({
  'amount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  currencyCode: type('string').describe(
    'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
  ),
  'maxAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'percentage?': type('number').describe(
    'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
  ),
  '+': 'reject',
})

export type Currency = typeof CurrencySchema.infer

export const ConfigurationSchema = type({
  brand: type('string').describe(
    'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
  ),
  'commercial?': type('boolean').describe(
    'Set to **true** to apply surcharges only to commercial/business cards.',
  ),
  'country?': type('string[]').describe(
    'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
  ),
  currencies: type(CurrencySchema)
    .array()
    .describe('Currency and percentage or amount of the surcharge.'),
  'sources?': type('string[]').describe(
    'Funding source. Possible values:\n* **Credit**\n* **Debit**',
  ),
  '+': 'reject',
})

export type Configuration = typeof ConfigurationSchema.infer

export const UrlSchema = type({
  'encrypted?': type('boolean').describe(
    'Indicates if the message sent to this URL should be encrypted.',
  ),
  'password?': type('string').describe('The password for authentication of the notifications.'),
  'url?': type('string').describe('The URL in the format: http(s)://domain.com.'),
  'username?': type('string').describe('The username for authentication of the notifications.'),
  '+': 'reject',
})

export type Url = typeof UrlSchema.infer

export const EventUrlSchema = type({
  'eventLocalUrls?': type(UrlSchema)
    .array()
    .describe('One or more local URLs to send event notifications to when using Terminal API.'),
  'eventPublicUrls?': type(UrlSchema)
    .array()
    .describe('One or more public URLs to send event notifications to when using Terminal API.'),
  '+': 'reject',
})

export type EventUrl = typeof EventUrlSchema.infer

export const ConnectivitySchema = type({
  'simcardStatus?': type("'ACTIVATED' | 'INVENTORY'").describe(
    "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
  ),
  'terminalIPAddressURL?': EventUrlSchema.describe(
    'The list of local and public URLs to send notifications to when using local integrations.',
  ),
  '+': 'reject',
})

export type Connectivity = typeof ConnectivitySchema.infer

export const ContactSchema = type({
  'email?': type('string').describe("The individual's email address."),
  'firstName?': type('string').describe("The individual's first name."),
  'infix?': type('string').describe("The infix in the individual's name, if any."),
  'lastName?': type('string').describe("The individual's last name."),
  'phoneNumber?': type('string').describe(
    "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
  ),
  '+': 'reject',
})

export type Contact = typeof ContactSchema.infer

export const CreateAllowedOriginRequestSchema = type({
  '_links?': LinksSchema.describe('References to resources linked to the allowed origin.'),
  domain: type('string').describe('Domain of the allowed origin.'),
  'id?': type('string').describe('Unique identifier of the allowed origin.'),
  '+': 'reject',
})

export type CreateAllowedOriginRequest = typeof CreateAllowedOriginRequestSchema.infer

export const CreateApiCredentialResponseSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  apiKey: type('string').describe('The API key for the API credential that was created.'),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  password: type('string').describe('The password for the API credential that was created.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CreateApiCredentialResponse = typeof CreateApiCredentialResponseSchema.infer

export const CreateCompanyApiCredentialRequestSchema = type({
  'allowedOrigins?': type('string[]').describe(
    'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  '+': 'reject',
})

export type CreateCompanyApiCredentialRequest = typeof CreateCompanyApiCredentialRequestSchema.infer

export const CreateCompanyApiCredentialResponseSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  apiKey: type('string').describe('The API key for the API credential that was created.'),
  associatedMerchantAccounts: type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  password: type('string').describe('The password for the API credential that was created.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CreateCompanyApiCredentialResponse =
  typeof CreateCompanyApiCredentialResponseSchema.infer

export const CreateCompanyUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  name: NameSchema.describe("The user's full name.\n\nAllowed length: 1—80 characters."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  '+': 'reject',
})

export type CreateCompanyUserRequest = typeof CreateCompanyUserRequestSchema.infer

export const CreateCompanyUserResponseSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CreateCompanyUserResponse = typeof CreateCompanyUserResponseSchema.infer

export const CreateCompanyWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  filterMerchantAccountType: type("'allAccounts' | 'excludeAccounts' | 'includeAccounts'").describe(
    'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
  ),
  filterMerchantAccounts: type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type CreateCompanyWebhookRequest = typeof CreateCompanyWebhookRequestSchema.infer

export const CreateMerchantApiCredentialRequestSchema = type({
  'allowedOrigins?': type('string[]').describe(
    'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  '+': 'reject',
})

export type CreateMerchantApiCredentialRequest =
  typeof CreateMerchantApiCredentialRequestSchema.infer

export const CreateMerchantRequestSchema = type({
  'businessLineId?': type('string').describe(
    'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
  ),
  companyId: type('string').describe('The unique identifier of the company account.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the merchant account, maximum 300 characters.'),
  'legalEntityId?': type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
  ),
  'pricingPlan?': type('string').describe(
    'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
  ),
  'reference?': type('string').describe(
    'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
  ),
  'salesChannels?': type('string[]').describe(
    'List of sales channels that the merchant will process payments with',
  ),
  '+': 'reject',
})

export type CreateMerchantRequest = typeof CreateMerchantRequestSchema.infer

export const CreateMerchantResponseSchema = type({
  'businessLineId?': type('string').describe(
    'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
  ),
  'companyId?': type('string').describe('The unique identifier of the company account.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the merchant account, maximum 300 characters.'),
  'id?': type('string').describe(
    'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
  ),
  'legalEntityId?': type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
  ),
  'pricingPlan?': type('string').describe(
    'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
  ),
  'reference?': type('string').describe('Your reference for the merchant account.'),
  '+': 'reject',
})

export type CreateMerchantResponse = typeof CreateMerchantResponseSchema.infer

export const CreateMerchantUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  name: NameSchema.describe("The user's full name.\n\nAllowed length: 1—80 characters."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  '+': 'reject',
})

export type CreateMerchantUserRequest = typeof CreateMerchantUserRequestSchema.infer

export const CreateMerchantWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type CreateMerchantWebhookRequest = typeof CreateMerchantWebhookRequestSchema.infer

export const CreateUserResponseSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const CupResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CupResponseInfo = typeof CupResponseInfoSchema.infer

export const CustomNotificationSchema = type({
  'amount?': AmountSchema.describe(
    'The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'eventCode?': type('string').describe(
    'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
  ),
  'eventDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
  ),
  'merchantReference?': type('string').describe('Your reference for the custom test notification.'),
  'paymentMethod?': type('string').describe(
    'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
  ),
  'reason?': type('string').describe('A description of what caused the notification.'),
  'success?': type('boolean').describe(
    'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
  ),
  '+': 'reject',
})

export type CustomNotification = typeof CustomNotificationSchema.infer

export const DccSchema = type({
  'enableDcc?': type('boolean').describe(
    'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
  ),
  '+': 'reject',
})

export type Dcc = typeof DccSchema.infer

export const DinersInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
    ),
  reuseMidNumber: type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
  ),
  'serviceLevel?': type("'noContract' | 'gatewayContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type DinersInfo = typeof DinersInfoSchema.infer

export const DinersResponseInfoSchema = type({
  'midNumber?': type('string').describe('MID (Merchant ID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
  ),
  'serviceLevel?': type('string').describe(
    'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type DinersResponseInfo = typeof DinersResponseInfoSchema.infer

export const DiscoverResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type DiscoverResponseInfo = typeof DiscoverResponseInfoSchema.infer

export const EFTDirectDebitCAResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type EFTDirectDebitCAResponseInfo = typeof EFTDirectDebitCAResponseInfoSchema.infer

export const EbtInfoSchema = type({
  fnaNumber: type('string')
    .and(/^[0-9]{7}$/)
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtInfo = typeof EbtInfoSchema.infer

export const EbtResponseInfoSchema = type({
  'fnaNumber?': type('string').describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtResponseInfo = typeof EbtResponseInfoSchema.infer

export const EbtUpdateInfoSchema = type({
  fnaNumber: type('string')
    .and(/^[0-9]{7}$/)
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtUpdateInfo = typeof EbtUpdateInfoSchema.infer

export const EftPosAustraliaResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type EftPosAustraliaResponseInfo = typeof EftPosAustraliaResponseInfoSchema.infer

export const ExternalTerminalActionSchema = type({
  'actionType?': type('string').describe(
    'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
  ),
  'config?': type('string').describe('Technical information about the terminal action.'),
  'confirmedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was carried out.'),
  'id?': type('string').describe('The unique ID of the terminal action.'),
  'result?': type('string').describe('The result message for the action.'),
  'scheduledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was scheduled to happen.'),
  'status?': type('string').describe(
    'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
  ),
  'terminalId?': type('string').describe(
    'The unique ID of the terminal that the action applies to.',
  ),
  '+': 'reject',
})

export type ExternalTerminalAction = typeof ExternalTerminalActionSchema.infer

export const FileSchema = type({
  data: type('string').describe('The certificate content converted to a Base64-encoded string.'),
  name: type('string').describe(
    'The name of the certificate. Must be unique across Wi-Fi profiles.',
  ),
  '+': 'reject',
})

export type File = typeof FileSchema.infer

export const ForceRebootDetailsSchema = type({
  'type?': type("'ForceReboot'").describe(
    'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
  ),
  '+': 'reject',
})

export type ForceRebootDetails = typeof ForceRebootDetailsSchema.infer

export const GenerateApiKeyResponseSchema = type({
  apiKey: type('string').describe('The generated API key.'),
  '+': 'reject',
})

export type GenerateApiKeyResponse = typeof GenerateApiKeyResponseSchema.infer

export const GenerateClientKeyResponseSchema = type({
  clientKey: type('string').describe('Generated client key'),
  '+': 'reject',
})

export type GenerateClientKeyResponse = typeof GenerateClientKeyResponseSchema.infer

export const GenerateHmacKeyResponseSchema = type({
  hmacKey: type('string').describe('The HMAC key generated for this webhook.'),
  '+': 'reject',
})

export type GenerateHmacKeyResponse = typeof GenerateHmacKeyResponseSchema.infer

export const GenericPmWithTdiInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type GenericPmWithTdiInfo = typeof GenericPmWithTdiInfoSchema.infer

export const GenericPmWithTdiUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type GenericPmWithTdiUpdateInfo = typeof GenericPmWithTdiUpdateInfoSchema.infer

export const GirocardResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type GirocardResponseInfo = typeof GirocardResponseInfoSchema.infer

export const GivexInfoSchema = type({
  currencyCode: type('string').describe('The three-character ISO currency code, such as **EUR**.'),
  password: type('string').describe('The password provided by the acquirer.'),
  paymentFlow: type("'Ecommerce' | 'POS'").describe('The sales channel used for the payment.'),
  username: type('string').describe('The username provided by the acquirer.'),
  '+': 'reject',
})

export type GivexInfo = typeof GivexInfoSchema.infer

export const GivexResponseInfoSchema = type({
  'currencyCode?': type('string').describe('The three-character ISO currency code'),
  'password?': type('string').describe('The password provided by the acquirer.'),
  'paymentFlow?': type('string').describe('The sales channel used for the payment.'),
  'username?': type('string').describe('The username provided by the acquirer.'),
  '+': 'reject',
})

export type GivexResponseInfo = typeof GivexResponseInfoSchema.infer

export const GooglePayInfoSchema = type({
  merchantId: type('string')
    .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    ),
  'reuseMerchantId?': type('boolean').describe(
    'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
  ),
  '+': 'reject',
})

export type GooglePayInfo = typeof GooglePayInfoSchema.infer

export const GooglePayResponseInfoSchema = type({
  'merchantId?': type('string').describe('Google Pay [Merchant ID]'),
  'reuseMerchantId?': type('boolean').describe(
    'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
  ),
  '+': 'reject',
})

export type GooglePayResponseInfo = typeof GooglePayResponseInfoSchema.infer

export const GratuitySchema = type({
  'allowCustomAmount?': type('boolean').describe(
    'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
  ),
  'currency?': type('string').describe('The currency that the tipping settings apply to.'),
  'predefinedTipEntries?': type('string[]').describe(
    'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
  ),
  'usePredefinedTipEntries?': type('boolean').describe(
    'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
  ),
  '+': 'reject',
})

export type Gratuity = typeof GratuitySchema.infer

export const HardwareSchema = type({
  'displayMaximumBackLight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The brightness of the display when the terminal is being used, expressed as a percentage.',
  ),
  'resetTotalsHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
  ),
  'restartHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
  ),
  '+': 'reject',
})

export type Hardware = typeof HardwareSchema.infer

export const HomeScreenSettingsSchema = type({
  'hideNavigationBar?': type('boolean').describe('Hide/show the navigation bar.'),
  'showPaymentsMenu?': type('boolean').describe('Show/hide the payments menu.'),
  'showSettingsMenu?': type('boolean').describe('Show/hide the settings menu.'),
  '+': 'reject',
})

export type HomeScreenSettings = typeof HomeScreenSettingsSchema.infer

export const IdNameSchema = type({
  'id?': type('string').describe('The identifier of the terminal model.'),
  'name?': type('string').describe('The name of the terminal model.'),
  '+': 'reject',
})

export type IdName = typeof IdNameSchema.infer

export const IdealResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type IdealResponseInfo = typeof IdealResponseInfoSchema.infer

export const InstallAndroidAppDetailsSchema = type({
  'appId?': type('string').describe('The unique identifier of the app to be installed.'),
  'type?': type("'InstallAndroidApp'").describe('Type of terminal action: Install an Android app.'),
  '+': 'reject',
})

export type InstallAndroidAppDetails = typeof InstallAndroidAppDetailsSchema.infer

export const InstallAndroidCertificateDetailsSchema = type({
  'certificateId?': type('string').describe(
    'The unique identifier of the certificate to be installed.',
  ),
  'type?': type("'InstallAndroidCertificate'").describe(
    'Type of terminal action: Install an Android certificate.',
  ),
  '+': 'reject',
})

export type InstallAndroidCertificateDetails = typeof InstallAndroidCertificateDetailsSchema.infer

export const InstalledAPKsSchema = type({
  'confirmationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the app was installed.'),
  'packageName?': type('string').describe('The package name of the app.'),
  'versionName?': type('string').describe('The version name of the app.'),
  '+': 'reject',
})

export type InstalledAPKs = typeof InstalledAPKsSchema.infer

export const InteracCardResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type InteracCardResponseInfo = typeof InteracCardResponseInfoSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const JCBInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
    ),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
  ),
  'serviceLevel?': type("'noContract' | 'gatewayContract' | 'paymentDesignatorContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type JCBInfo = typeof JCBInfoSchema.infer

export const JCBResponseInfoSchema = type({
  'midNumber?': type('string').describe('MID (Merchant ID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
  ),
  'serviceLevel?': type('string').describe(
    'Specifies the service level (settlement type) of this payment method.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type JCBResponseInfo = typeof JCBResponseInfoSchema.infer

export const JSONObjectSchema = type({})

export type JSONObject = typeof JSONObjectSchema.infer

export const JapaneseLocalizedAddressFieldsSchema = type({
  'building?': type('string').describe(
    'The building name, floor, and room number (建物名・階・部屋番号).',
  ),
  city: type('string').describe(
    'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  'district?': type('string').describe('The town or locality  (町域 / 町名).'),
  line1: type('string').describe(
    'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  'postalCode?': type('string').describe(
    'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
  ),
  prefecture: type('string').describe(
    'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  '+': 'reject',
})

export type JapaneseLocalizedAddressFields = typeof JapaneseLocalizedAddressFieldsSchema.infer

export const JapaneseLocalizedAddressSchema = type({
  fields: JapaneseLocalizedAddressFieldsSchema.describe(
    'The address fields in the specified character set.',
  ),
  script: type("'ja-Kana' | 'ja-Hani'").describe(
    'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  '+': 'reject',
})

export type JapaneseLocalizedAddress = typeof JapaneseLocalizedAddressSchema.infer

export const KeySchema = type({
  'identifier?': type('string').describe('The unique identifier of the shared key.'),
  'passphrase?': type('string').describe(
    'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number of the shared key.',
  ),
  '+': 'reject',
})

export type Key = typeof KeySchema.infer

export const KioskModeSettingsSchema = type({
  'allowedAppsInKioskMode?': type('string[]').describe(
    'List of package names for apps allowed to run in kiosk mode.',
  ),
  'kioskAppOnStartup?': type('string').describe(
    'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
  ),
  '+': 'reject',
})

export type KioskModeSettings = typeof KioskModeSettingsSchema.infer

export const KlarnaInfoSchema = type({
  'autoCapture?': type('boolean').describe(
    'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
  ),
  disputeEmail: type('string').describe('The email address for disputes.'),
  region: type("'NA' | 'EU' | 'CH' | 'AU'").describe(
    'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.',
  ),
  supportEmail: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type KlarnaInfo = typeof KlarnaInfoSchema.infer

export const KlarnaResponseInfoSchema = type({
  'autoCapture?': type('boolean').describe(
    'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
  ),
  'disputeEmail?': type('string').describe('The email address for disputes.'),
  'region?': type("'AU' | 'CH' | 'EU' | 'NA'").describe('The region of operation.'),
  'supportEmail?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type KlarnaResponseInfo = typeof KlarnaResponseInfoSchema.infer

export const PaginationLinksSchema = type({
  first: LinksElementSchema.describe('The first page.'),
  last: LinksElementSchema.describe('The last page.'),
  'next?': LinksElementSchema.describe('The next page. Only present if there is a next page.'),
  'prev?': LinksElementSchema.describe(
    'The previous page. Only present if there is a previous page.',
  ),
  self: LinksElementSchema.describe('The current page.'),
})

export type PaginationLinks = typeof PaginationLinksSchema.infer

export const ListCompanyApiCredentialsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanyApiCredentialSchema).array().describe('The list of API credentials.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyApiCredentialsResponse = typeof ListCompanyApiCredentialsResponseSchema.infer

export const ListCompanyResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanySchema).array().describe('The list of companies.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyResponse = typeof ListCompanyResponseSchema.infer

export const ListCompanyUsersResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanyUserSchema).array().describe('The list of users.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyUsersResponse = typeof ListCompanyUsersResponseSchema.infer

export const ListExternalTerminalActionsResponseSchema = type({
  'data?': type(ExternalTerminalActionSchema).array().describe('The list of terminal actions.'),
  '+': 'reject',
})

export type ListExternalTerminalActionsResponse =
  typeof ListExternalTerminalActionsResponseSchema.infer

export const ListMerchantApiCredentialsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(ApiCredentialSchema).array().describe('The list of API credentials.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantApiCredentialsResponse =
  typeof ListMerchantApiCredentialsResponseSchema.infer

export const MerchantLinksSchema = type({
  'apiCredentials?': LinksElementSchema,
  self: LinksElementSchema.describe('Link to the resource itself.'),
  'users?': LinksElementSchema,
  'webhooks?': LinksElementSchema,
  '+': 'reject',
})

export type MerchantLinks = typeof MerchantLinksSchema.infer

export const MerchantSchema = type({
  '_links?': MerchantLinksSchema.describe('References to resources connected with this merchant.'),
  'captureDelay?': type('string').describe(
    'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
  ),
  'companyId?': type('string').describe(
    'The unique identifier of the company account this merchant belongs to',
  ),
  'dataCenters?': type(DataCenterSchema)
    .array()
    .describe(
      'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    ),
  'defaultShopperInteraction?': type('string').describe(
    'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
  ),
  'description?': type('string').describe(
    'Your description for the merchant account, maximum 300 characters',
  ),
  'id?': type('string').describe('The unique identifier of the merchant account.'),
  'merchantCity?': type('string').describe(
    'The city where the legal entity of this merchant account is registered.',
  ),
  'name?': type('string').describe(
    'The name of the legal entity associated with the merchant account.',
  ),
  'pricingPlan?': type('string').describe(
    "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
  ),
  'primarySettlementCurrency?': type('string').describe(
    'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
  ),
  'reference?': type('string').describe('Reference of the merchant account.'),
  'shopWebAddress?': type('string').describe(
    'The URL for the ecommerce website used with this merchant account.',
  ),
  'status?': type('string').describe(
    'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
  ),
  '+': 'reject',
})

export type Merchant = typeof MerchantSchema.infer

export const ListMerchantResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(MerchantSchema).array().describe('The list of merchant accounts.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantResponse = typeof ListMerchantResponseSchema.infer

export const UserSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type User = typeof UserSchema.infer

export const ListMerchantUsersResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(UserSchema).array().describe('The list of users.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantUsersResponse = typeof ListMerchantUsersResponseSchema.infer

export const StoreLocationSchema = type({
  'city?': type('string').describe('The name of the city.'),
  country: type('string').describe(
    'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  ),
  'line1?': type('string').describe('The street address.'),
  'line2?': type('string').describe('Second address line.'),
  'line3?': type('string').describe('Third address line.'),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  '+': 'reject',
})

export type StoreLocation = typeof StoreLocationSchema.infer

export const LocalShopperStatementSchema = type({
  script: type('string').describe(
    'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  value: type('string').describe(
    'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
  ),
  '+': 'reject',
})

export type LocalShopperStatement = typeof LocalShopperStatementSchema.infer

export const LocalStoreNameSchema = type({
  script: type('string').describe(
    'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  value: type('string').describe(
    'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
  ),
  '+': 'reject',
})

export type LocalStoreName = typeof LocalStoreNameSchema.infer

export const LocalizedInformationSchema = type({
  localShopperStatement: type(LocalShopperStatementSchema)
    .array()
    .describe(
      'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    ),
  'localStoreName?': type(LocalStoreNameSchema)
    .array()
    .describe(
      'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
    ),
  'localizedAddress?': type(
    type(JapaneseLocalizedAddressSchema).and({ script: "'ja-Kana' | 'ja-Hani'" }),
  )
    .array()
    .describe(
      'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
    ),
  '+': 'reject',
})

export type LocalizedInformation = typeof LocalizedInformationSchema.infer

export const StoreSplitConfigurationSchema = type({
  'balanceAccountId?': type('string').describe(
    'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
  ),
  'splitConfigurationId?': type('string').describe(
    'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
  ),
  '+': 'reject',
})

export type StoreSplitConfiguration = typeof StoreSplitConfigurationSchema.infer

export const SubMerchantDataSchema = type({
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
    .describe("The email associated with the sub-merchant's account."),
  id: type('string').describe(
    'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
  ),
  mcc: type('string').describe(
    "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
  ),
  name: type('string').describe(
    'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
  ),
  '+': 'reject',
})

export type SubMerchantData = typeof SubMerchantDataSchema.infer

export const StoreSchema = type({
  '_links?': LinksSchema.describe('Reference to resources connected with the store.'),
  'address?': StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  'description?': type('string').describe('The description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'id?': type('string').describe(
    'The unique identifier of the store. This value is generated by Adyen.',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'The localized information of the store.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account that the store belongs to.',
  ),
  'phoneNumber?': type('string').describe(
    "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
  ),
  'reference?': type('string').describe(
    'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
  ),
  'shopperStatement?': type('string').describe(
    "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'status?': type("'active' | 'closed' | 'inactive'").describe(
    'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type Store = typeof StoreSchema.infer

export const ListStoresResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(StoreSchema).array().describe('List of stores'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListStoresResponse = typeof ListStoresResponseSchema.infer

export const TerminalReassignmentTargetSchema = type({
  'companyId?': type('string').describe(
    'The unique identifier of the company account to which the terminal is reassigned.',
  ),
  inventory: type('boolean').describe(
    'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which the terminal is reassigned.',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which the terminal is reassigned.',
  ),
  '+': 'reject',
})

export type TerminalReassignmentTarget = typeof TerminalReassignmentTargetSchema.infer

export const TerminalAssignmentSchema = type({
  companyId: type('string').describe(
    'The unique identifier of the company account to which terminal is assigned.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which terminal is assigned.',
  ),
  'reassignmentTarget?': TerminalReassignmentTargetSchema.describe(
    'Indicates where the terminal is in the process of being reassigned to.',
  ),
  status: type("'boarded' | 'deployed' | 'inventory' | 'reassignmentInProgress'").describe(
    'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which terminal is assigned.',
  ),
  '+': 'reject',
})

export type TerminalAssignment = typeof TerminalAssignmentSchema.infer

export const TerminalConnectivityBluetoothSchema = type({
  'ipAddress?': type('string').describe("The terminal's Bluetooth IP address."),
  'macAddress?': type('string').describe("The terminal's Bluetooth MAC address."),
  '+': 'reject',
})

export type TerminalConnectivityBluetooth = typeof TerminalConnectivityBluetoothSchema.infer

export const TerminalConnectivityCellularSchema = type({
  'iccid?': type('string').describe(
    'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
  ),
  'iccid2?': type('string').describe(
    'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
  ),
  'status?': type(
    "'activated' | 'deactivated' | 'deprecated' | 'inventory' | 'readyForActivation'",
  ).describe(
    'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
  ),
  '+': 'reject',
})

export type TerminalConnectivityCellular = typeof TerminalConnectivityCellularSchema.infer

export const TerminalConnectivityEthernetSchema = type({
  'ipAddress?': type('string').describe("The terminal's ethernet IP address."),
  'linkNegotiation?': type('string').describe(
    'The ethernet link negotiation that the terminal uses.',
  ),
  'macAddress?': type('string').describe("The terminal's ethernet MAC address."),
  '+': 'reject',
})

export type TerminalConnectivityEthernet = typeof TerminalConnectivityEthernetSchema.infer

export const TerminalConnectivityWifiSchema = type({
  'ipAddress?': type('string').describe("The terminal's IP address in the Wi-Fi network."),
  'macAddress?': type('string').describe("The terminal's MAC address in the Wi-Fi network."),
  'ssid?': type('string').describe(
    'The SSID of the Wi-Fi network that the terminal is connected to.',
  ),
  '+': 'reject',
})

export type TerminalConnectivityWifi = typeof TerminalConnectivityWifiSchema.infer

export const TerminalConnectivitySchema = type({
  'bluetooth?': TerminalConnectivityBluetoothSchema,
  'cellular?': TerminalConnectivityCellularSchema,
  'ethernet?': TerminalConnectivityEthernetSchema,
  'wifi?': TerminalConnectivityWifiSchema,
  '+': 'reject',
})

export type TerminalConnectivity = typeof TerminalConnectivitySchema.infer

export const TerminalSchema = type({
  'assignment?': TerminalAssignmentSchema.describe(
    'Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to.',
  ),
  'cloudDeviceApiEndpoint?': type('string').describe(
    'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
  ),
  'connectivity?': TerminalConnectivitySchema.describe(
    'Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal.',
  ),
  'countryCode?': type('string').describe(
    'The country code of the country where the terminal is located.',
  ),
  'firmwareVersion?': type('string').describe(
    'The software release currently in use on the terminal.',
  ),
  'id?': type('string').describe('The unique identifier of the terminal.'),
  'installedAPKs?': type(InstalledAPKsSchema)
    .array()
    .describe('A list of Android apps installed on the terminal.'),
  'lastActivityAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
  ),
  'lastTransactionAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
  ),
  'model?': type('string').describe('The model name of the terminal.'),
  'restartLocalTime?': type('string').describe(
    'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
  ),
  'serialNumber?': type('string').describe('The serial number of the terminal.'),
  '+': 'reject',
})

export type Terminal = typeof TerminalSchema.infer

export const ListTerminalsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(TerminalSchema).array().describe('The list of terminals and their details.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListTerminalsResponse = typeof ListTerminalsResponseSchema.infer

export const WebhookLinksSchema = type({
  'company?': LinksElementSchema.describe(
    'The company account that the webhook is configured for. Only present for company-level webhooks.',
  ),
  generateHmac: LinksElementSchema.describe('Generate an HMAC key.'),
  'merchant?': LinksElementSchema.describe(
    'The merchant account that the webhook is configured for. Only present for merchant-level webhooks.',
  ),
  self: LinksElementSchema.describe('Link to the resource itself.'),
  testWebhook: LinksElementSchema.describe('Test the webhook setup.'),
  '+': 'reject',
})

export type WebhookLinks = typeof WebhookLinksSchema.infer

export const WebhookSchema = type({
  '_links?': WebhookLinksSchema.describe('References to resources connected with this webhook.'),
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'accountReference?': type('string').describe('Reference to the account the webook is set on.'),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsResponseSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'certificateAlias?': type('string').describe(
    'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'filterMerchantAccountType?': type(
    "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
  ).describe(
    'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
  ),
  'filterMerchantAccounts?': type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'hasError?': type('boolean').describe(
    'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
  ),
  'hasPassword?': type('boolean').describe('Indicates if the webhook is password protected.'),
  'hmacKeyCheckValue?': type('string').describe(
    'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
  ),
  'id?': type('string').describe('Unique identifier for this webhook.'),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API details webhooks.',
  ),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string').describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type Webhook = typeof WebhookSchema.infer

export const ListWebhooksResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'accountReference?': type('string').describe('Reference to the account.'),
  'data?': type(WebhookSchema)
    .array()
    .describe('The list of webhooks configured for this account.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListWebhooksResponse = typeof ListWebhooksResponseSchema.infer

export const LocalizationSchema = type({
  'language?': type('string').describe('Language of the terminal.'),
  'secondaryLanguage?': type('string').describe('Secondary language of the terminal.'),
  'timezone?': type('string').describe('The time zone of the terminal.'),
  '+': 'reject',
})

export type Localization = typeof LocalizationSchema.infer

export const LogoSchema = type({
  'data?': type('string')
    .narrow((data, ctx) => [...data].length <= 350000 || ctx.mustBe('at most 350000 characters'))
    .describe(
      'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
    ),
  '+': 'reject',
})

export type Logo = typeof LogoSchema.infer

export const MCResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MCResponseInfo = typeof MCResponseInfoSchema.infer

export const MaestroResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MaestroResponseInfo = typeof MaestroResponseInfoSchema.infer

export const MaestroUSAResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MaestroUSAResponseInfo = typeof MaestroUSAResponseInfoSchema.infer

export const MeApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'companyName?': type('string').describe('Name of the company linked to the API credential.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type MeApiCredential = typeof MeApiCredentialSchema.infer

export const MealVoucherFRInfoSchema = type({
  conecsId: type('string').describe('Meal Voucher conecsId. Format: digits only'),
  siret: type('string')
    .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
    .describe('Meal Voucher siret. Format: 14 digits.'),
  subTypes: type('string[]').describe(
    'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
  ),
  '+': 'reject',
})

export type MealVoucherFRInfo = typeof MealVoucherFRInfoSchema.infer

export const MealVoucherFRResponseInfoSchema = type({
  'conecsId?': type('string').describe('Meal Voucher conecsId.'),
  'siret?': type('string').describe('Meal Voucher siret.'),
  'subTypes?': type('string[]').describe('The list of additional payment methods.'),
  '+': 'reject',
})

export type MealVoucherFRResponseInfo = typeof MealVoucherFRResponseInfoSchema.infer

export const MinorUnitsMonetaryValueSchema = type({
  'amount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'currencyCode?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  '+': 'reject',
})

export type MinorUnitsMonetaryValue = typeof MinorUnitsMonetaryValueSchema.infer

export const MotoSchema = type({
  'enableMoto?': type('boolean').describe('Enable MOTO transactions.'),
  'maxAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
  ),
  '+': 'reject',
})

export type Moto = typeof MotoSchema.infer

export const Name2Schema = type({
  'firstName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  'lastName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type Name2 = typeof Name2Schema.infer

export const NotificationUrlSchema = type({
  'localUrls?': type(UrlSchema)
    .array()
    .describe('One or more local URLs to send notifications to when using Terminal API.'),
  'publicUrls?': type(UrlSchema)
    .array()
    .describe('One or more public URLs to send notifications to when using Terminal API.'),
  '+': 'reject',
})

export type NotificationUrl = typeof NotificationUrlSchema.infer

export const NotificationSchema = type({
  'category?': type("'SaleWakeUp' | 'KeyPressed' | ''").describe(
    'The type of event notification sent when you select the notification button.',
  ),
  'details?': type('string').describe(
    'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
  ),
  'enabled?': type('boolean').describe(
    'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
  ),
  'showButton?': type('boolean').describe(
    'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
  ),
  'title?': type('string').describe('The name of the notification button on the terminal screen.'),
  '+': 'reject',
})

export type Notification = typeof NotificationSchema.infer

export const NexoSchema = type({
  'displayUrls?': NotificationUrlSchema.describe(
    'The list of local and public URLs to send display notifications to when using Terminal API.',
  ),
  'encryptionKey?': KeySchema.describe(
    'The key you share with Adyen to secure local communications when using Terminal API.',
  ),
  'eventUrls?': EventUrlSchema.describe(
    'The list of local and public URLs to send event notifications to when using Terminal API.',
  ),
  'nexoEventUrls?': type('string[]').describe(
    'One or more URLs to send event messages to when using Terminal API.',
  ),
  'notification?': NotificationSchema.describe(
    'Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table.',
  ),
  '+': 'reject',
})

export type Nexo = typeof NexoSchema.infer

export const NyceInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type NyceInfo = typeof NyceInfoSchema.infer

export const NyceResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type NyceResponseInfo = typeof NyceResponseInfoSchema.infer

export const NyceUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type NyceUpdateInfo = typeof NyceUpdateInfoSchema.infer

export const OfflineProcessingSchema = type({
  'chipFloorLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  '+': 'reject',
})

export type OfflineProcessing = typeof OfflineProcessingSchema.infer

export const OpiSchema = type({
  'enablePayAtTable?': type('boolean').describe('Indicates if Pay at table is enabled.'),
  'payAtTableStoreNumber?': type('string').describe('The store number to use for Pay at Table.'),
  'payAtTableURL?': type('string').describe(
    'The URL and port number used for Pay at Table communication.',
  ),
  '+': 'reject',
})

export type Opi = typeof OpiSchema.infer

export const OrderItemSchema = type({
  'id?': type('string').describe('The unique identifier of the product.'),
  'installments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of installments for the specified product `id`.'),
  'name?': type('string').describe('The name of the product.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items with the specified product `id` included in the order.',
  ),
  '+': 'reject',
})

export type OrderItem = typeof OrderItemSchema.infer

export const PasscodesSchema = type({
  'adminMenuPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for the Admin menu and the Settings menu.'),
  'refundPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for referenced and unreferenced refunds on standalone terminals.'),
  'screenLockPin?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode to unlock the terminal screen after a timeout.'),
  'txMenuPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for the Transactions menu.'),
  '+': 'reject',
})

export type Passcodes = typeof PasscodesSchema.infer

export const PayAtTableSchema = type({
  'authenticationMethod?': type("'MAGSWIPE' | 'MKE'").describe(
    'Allowed authentication methods: Magswipe, Manual Entry.',
  ),
  'enablePayAtTable?': type('boolean').describe('Enable Pay at table.'),
  'paymentInstrument?': type("'Cash' | 'Card' | null").describe(
    'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
  ),
  '+': 'reject',
})

export type PayAtTable = typeof PayAtTableSchema.infer

export const PayByBankPlaidInfoSchema = type({
  'logo?': type('string').describe(
    'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidInfo = typeof PayByBankPlaidInfoSchema.infer

export const PayByBankPlaidResponseInfoSchema = type({
  'logo?': type('string').describe('Merchant logo'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidResponseInfo = typeof PayByBankPlaidResponseInfoSchema.infer

export const PayByBankPlaidUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidUpdateInfo = typeof PayByBankPlaidUpdateInfoSchema.infer

export const PayMeInfoSchema = type({
  displayName: type('string').describe('Merchant display name'),
  logo: type('string').describe('Merchant logo. Format: Base64-encoded string.'),
  supportEmail: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type PayMeInfo = typeof PayMeInfoSchema.infer

export const PayMeResponseInfoSchema = type({
  'displayName?': type('string').describe('Merchant display name'),
  'logo?': type('string').describe('Merchant logo. Format: Base64-encoded string.'),
  'supportEmail?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type PayMeResponseInfo = typeof PayMeResponseInfoSchema.infer

export const PayPalInfoSchema = type({
  'directCapture?': type('boolean').describe(
    'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
  ),
  payerId: type('string')
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe(
      'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    ),
  subject: type('string').describe('Your business email address.'),
  '+': 'reject',
})

export type PayPalInfo = typeof PayPalInfoSchema.infer

export const PayPalResponseInfoSchema = type({
  'directCapture?': type('boolean').describe(
    'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
  ),
  'payerId?': type('string')
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe(
      'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    ),
  'subject?': type('string').describe('Your business email address.'),
  '+': 'reject',
})

export type PayPalResponseInfo = typeof PayPalResponseInfoSchema.infer

export const PayToInfoSchema = type({
  merchantName: type('string').describe('Merchant name displayed to the shopper in the Agreements'),
  payToPurpose: type('string').describe(
    'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
  ),
  '+': 'reject',
})

export type PayToInfo = typeof PayToInfoSchema.infer

export const PayToResponseInfoSchema = type({
  'merchantName?': type('string').describe(
    'Merchant name displayed to the shopper in the Agreements',
  ),
  'payToPurpose?': type('string').describe(
    'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
  ),
  '+': 'reject',
})

export type PayToResponseInfo = typeof PayToResponseInfoSchema.infer

export const PaymentSchema = type({
  'contactlessCurrency?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
    ),
  'hideMinorUnitsInCurrencies?': type('string[]').describe(
    'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  '+': 'reject',
})

export type Payment = typeof PaymentSchema.infer

export const PixResponseInfoSchema = type({
  'allowRecurring?': type('boolean').describe(
    'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
  ),
  'allowPayByBank?': type('boolean').describe(
    'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
  ),
  '+': 'reject',
})

export type PixResponseInfo = typeof PixResponseInfoSchema.infer

export const PulseResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type PulseResponseInfo = typeof PulseResponseInfoSchema.infer

export const SepaDirectDebitResponseInfoSchema = type({
  'creditorId?': type('string').describe('Creditor id'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitResponseInfo = typeof SepaDirectDebitResponseInfoSchema.infer

export const SodexoResponseInfoSchema = type({
  'merchantContactPhone?': type('string').describe('Sodexo merchantContactPhone'),
  '+': 'reject',
})

export type SodexoResponseInfo = typeof SodexoResponseInfoSchema.infer

export const SofortResponseInfoSchema = type({
  'currencyCode?': type('string').describe('Sofort currency code. For example, **EUR**.'),
  'logo?': type('string').describe('Sofort logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type SofortResponseInfo = typeof SofortResponseInfoSchema.infer

export const StarResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type StarResponseInfo = typeof StarResponseInfoSchema.infer

export const SvsResponseInfoSchema = type({
  'authorisationMid?': type('string').describe(
    'The merchant ID (MID) that the acquirer recognizes you by.',
  ),
  'currencyCode?': type('string').describe(
    'The three-character ISO currency code, example **USD**',
  ),
  '+': 'reject',
})

export type SvsResponseInfo = typeof SvsResponseInfoSchema.infer

export const SwishResponseInfoSchema = type({
  'swishNumber?': type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
  '+': 'reject',
})

export type SwishResponseInfo = typeof SwishResponseInfoSchema.infer

export const TicketResponseInfoSchema = type({
  'requestorId?': type('string').describe('Ticket requestorId'),
  '+': 'reject',
})

export type TicketResponseInfo = typeof TicketResponseInfoSchema.infer

export const TwintResponseInfoSchema = type({
  'logo?': type('string').describe('Twint logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type TwintResponseInfo = typeof TwintResponseInfoSchema.infer

export const ValuelinkResponseInfoSchema = type({
  'alternateMerchantNumber?': type('string').describe('Alternate Merchant Number'),
  'authorisationMid?': type('string').describe('Authorisation Mid'),
  'pinSupport?': type("'PIN' | 'NO PIN'").describe('PIN Support. For ecommerce, PIN is required.'),
  'terminalId?': type('string').describe('Terminal ID'),
  '+': 'reject',
})

export type ValuelinkResponseInfo = typeof ValuelinkResponseInfoSchema.infer

export const VippsResponseInfoSchema = type({
  'logo?': type('string').describe('Vipps logo. Format: Base64-encoded string.'),
  'subscriptionCancelUrl?': type('string').describe(
    'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
  ),
  '+': 'reject',
})

export type VippsResponseInfo = typeof VippsResponseInfoSchema.infer

export const VisaResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type VisaResponseInfo = typeof VisaResponseInfoSchema.infer

export const WeChatPayResponseInfoSchema = type({
  'contactPersonName?': type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  'email?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayResponseInfo = typeof WeChatPayResponseInfoSchema.infer

export const WeChatPayPosResponseInfoSchema = type({
  'contactPersonName?': type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  'email?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayPosResponseInfo = typeof WeChatPayPosResponseInfoSchema.infer

export const PaymentMethodSchema = type({
  'accel?': AccelResponseInfoSchema.describe('**accel** details'),
  'affirm?': AffirmResponseInfoSchema.describe('**affirm** details'),
  'afterpayTouch?': AfterpayTouchResponseInfoSchema.describe('**afterpaytouch** details'),
  'alipayPlus?': AlipayPlusResponseInfoSchema.describe('**alipay_plus** details'),
  'allowed?': type('boolean').describe(
    'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
  ),
  'amex?': AmexResponseInfoSchema.describe('**amex** details'),
  'ancv?': AncvResponseInfoSchema.describe('**ancv** details'),
  'applePay?': ApplePayResponseInfoSchema.describe('**applepay** details'),
  'associatedPaymentMethods?': type(AssociatedPaymentMethodSchema)
    .array()
    .describe('Payment methods that were also updated as part of an associated transition.'),
  'bcmc?': BcmcResponseInfoSchema.describe('**bcmc** (Bancontact) details'),
  'boncard?': BoncardResponseInfoSchema.describe('**boncard** details'),
  'businessLineId?': type('string').describe(
    'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
  ),
  'carnet?': CarnetResponseInfoSchema.describe('**carnet** details'),
  'cartesBancaires?': CartesBancairesResponseInfoSchema.describe('**cartesbancaires** details'),
  'clearpay?': ClearpayResponseInfoSchema.describe('**clearpay** details'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': CupResponseInfoSchema.describe('**cup** (China Union Pay) details'),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe(
    'The list of custom routing flags to route payment to the intended acquirer.',
  ),
  'diners?': DinersResponseInfoSchema.describe('**diners** details'),
  'discover?': DiscoverResponseInfoSchema.describe('**discover** details'),
  'ebt?': EbtResponseInfoSchema.describe('**ebt** details'),
  'eft_directdebit_CA?': EFTDirectDebitCAResponseInfoSchema.describe(
    '**eft_directdebit_CA** (EFT PAD) details',
  ),
  'eftpos_australia?': EftPosAustraliaResponseInfoSchema.describe('**eftpos_australia** details'),
  'enabled?': type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  'girocard?': GirocardResponseInfoSchema.describe('**girocard** details'),
  'givex?': GivexResponseInfoSchema.describe('**givex** details'),
  'googlePay?': GooglePayResponseInfoSchema.describe('**googlepay** details'),
  id: type('string').describe('The identifier of the resource.'),
  'ideal?': IdealResponseInfoSchema.describe('**ideal** details'),
  'interac_card?': InteracCardResponseInfoSchema.describe('**interac_card** details'),
  'jcb?': JCBResponseInfoSchema.describe('**jcb** details'),
  'klarna?': KlarnaResponseInfoSchema.describe('**klarna** or its variant details'),
  'maestro?': MaestroResponseInfoSchema.describe('**maestro** details'),
  'maestro_usa?': MaestroUSAResponseInfoSchema.describe('**maestro_usa** details'),
  'mc?': MCResponseInfoSchema.describe('**mc** details'),
  'mealVoucher_FR?': MealVoucherFRResponseInfoSchema.describe('**mealVoucher_FR** details'),
  'merchantCategoryCode?': type('string').describe(
    'The Merchant Category Code (MCC) associated with the payment method.',
  ),
  'mid?': type('string').describe(
    'The Merchant Identifier (MID) associated with the payment method.',
  ),
  'nyce?': NyceResponseInfoSchema.describe('**nyce** details'),
  'paybybank_plaid?': PayByBankPlaidResponseInfoSchema.describe('**paybybank_plaid** details'),
  'paybybank_plaid_ca?': PayByBankPlaidResponseInfoSchema.describe(
    '**paybybank_plaid_ca** details',
  ),
  'payme?': PayMeResponseInfoSchema.describe('**payme** details'),
  'paypal?': PayPalResponseInfoSchema.describe('**paypal** details'),
  'payto?': PayToResponseInfoSchema.describe('**payto** details'),
  'pix?': PixResponseInfoSchema.describe('**pix** details'),
  'pulse?': PulseResponseInfoSchema.describe('**pulse** details'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
  'sepadirectdebit?': SepaDirectDebitResponseInfoSchema.describe('**sepadirectdebit** details'),
  'shopperInteraction?': type('string').describe('The sales channel.'),
  'sodexo?': SodexoResponseInfoSchema.describe('**sodexo** details'),
  'sofort?': SofortResponseInfoSchema.describe('Sofort details.'),
  'star?': StarResponseInfoSchema.describe('**star** details'),
  'storeIds?': type('string[]').describe(
    'The unique identifier of the store for which to configure the payment method, if any.',
  ),
  'svs?': SvsResponseInfoSchema.describe('**svs** details'),
  'swish?': SwishResponseInfoSchema.describe('**swish** or its variant details'),
  'ticket?': TicketResponseInfoSchema.describe('**ticket** (Edenred Brazil) details'),
  'twint?': TwintResponseInfoSchema.describe('**twint** details'),
  'type?': type('string').describe(
    'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
  ),
  'valuelink?': ValuelinkResponseInfoSchema.describe('**valuelink** details'),
  'verificationStatus?': type("'valid' | 'pending' | 'invalid' | 'rejected'").describe(
    'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
  ),
  'vipps?': VippsResponseInfoSchema.describe('**vipps** details'),
  'visa?': VisaResponseInfoSchema.describe('**visa** details'),
  'wechatpay?': WeChatPayResponseInfoSchema.describe('**wechatpay** details'),
  'wechatpay_pos?': WeChatPayPosResponseInfoSchema.describe('**wechatpay_pos** details'),
  '+': 'reject',
})

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentMethodResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(PaymentMethodSchema)
    .array()
    .describe('The list of supported payment methods and their details.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  'typesWithErrors?': type(
    type.enumerated(
      'abrapetite',
      'abrapetite_credit',
      'abrapetite_debit',
      'abrapetite_prepaid',
      'accel',
      'ach',
      'affirm',
      'afterpaytouch',
      'alelo',
      'alipay',
      'alipay_hk',
      'alipay_plus',
      'alipay_plus_alipay_cn',
      'alipay_plus_alipay_hk',
      'alipay_plus_dana',
      'alipay_plus_gcash',
      'alipay_plus_kakaopay',
      'alipay_plus_kplus',
      'alipay_plus_naverpay',
      'alipay_plus_rabbitlinepay',
      'alipay_plus_tosspay',
      'alipay_plus_touchngo',
      'alipay_plus_truemoney',
      'alipay_wap',
      'amex',
      'ancv',
      'applepay',
      'avancard',
      'avancard_credit',
      'avancard_debit',
      'banese_card',
      'banese_card_credit',
      'banese_card_debit',
      'banese_card_prepaid',
      'bcmc',
      'blik',
      'blik_pos',
      'boncard',
      'br_schemes',
      'carnet',
      'cartebancaire',
      'cashapp',
      'clearpay',
      'clicktopay',
      'cooper',
      'cooper_credit',
      'cooper_debit',
      'cooper_food_debit',
      'cooper_meal_debit',
      'cooper_prepaid',
      'cooper_private_credit',
      'cooper_retail_credit',
      'credtodos',
      'credtodos_private_credit',
      'credtodos_private_debit',
      'cup',
      'diners',
      'directdebit_GB',
      'discover',
      'ebanking_FI',
      'ebt',
      'eft_directdebit_CA',
      'eftpos_australia',
      'elo',
      'elocredit',
      'elodebit',
      'girocard',
      'givex',
      'googlepay',
      'green_card',
      'green_card_credit',
      'green_card_debit',
      'green_card_food_prepaid',
      'green_card_meal_prepaid',
      'green_card_prepaid',
      'hiper',
      'hipercard',
      'ideal',
      'interac_card',
      'jcb',
      'klarna',
      'klarna_account',
      'klarna_b2b',
      'klarna_paynow',
      'le_card',
      'le_card_credit',
      'le_card_debit',
      'maestro',
      'maestro_usa',
      'maxifrota',
      'maxifrota_prepaid',
      'mbway',
      'mc',
      'mcdebit',
      'mealVoucher_FR',
      'megaleve',
      'megaleve_credit',
      'megaleve_debit',
      'mobilepay',
      'multibanco',
      'nutricash',
      'nutricash_prepaid',
      'nyce',
      'onlineBanking_PL',
      'paybybank',
      'paybybank_plaid',
      'paybybank_plaid_ca',
      'payme',
      'payme_pos',
      'paynow',
      'paynow_pos',
      'paypal',
      'payto',
      'personal_card',
      'personal_card_credit',
      'personal_card_debit',
      'pix',
      'pulse',
      'romcard',
      'romcard_credit',
      'romcard_debit',
      'senff',
      'senff_credit',
      'sepadirectdebit',
      'sodexo',
      'star',
      'svs',
      'swish',
      'ticket',
      'todo_giftcard',
      'trustly',
      'twint',
      'twint_pos',
      'up_brazil',
      'up_brazil_credit',
      'up_brazil_debit',
      'up_brazil_prepaid',
      'vale_refeicao',
      'vale_refeicao_prepaid',
      'valuelink',
      'vegas_card',
      'vegas_card_credit',
      'vegas_card_debit',
      'vero_card',
      'vero_card_credit',
      'vero_card_debit',
      'vero_card_prepaid',
      'vipps',
      'visa',
      'visadebit',
      'vpay',
      'wechatpay',
      'wechatpay_pos',
      'wero',
    ),
  )
    .array()
    .describe(
      'The payment method types that were not successfully requested and their corresponding errors.',
    ),
  '+': 'reject',
})

export type PaymentMethodResponse = typeof PaymentMethodResponseSchema.infer

export const PixInfoSchema = type({
  'allowRecurring?': type('boolean').describe(
    'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
  ),
  'allowPayByBank?': type('boolean').describe(
    'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
  ),
  '+': 'reject',
})

export type PixInfo = typeof PixInfoSchema.infer

export const PulseInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PulseInfo = typeof PulseInfoSchema.infer

export const SepaDirectDebitInfoSchema = type({
  'creditorId?': type('string').describe('Creditor id'),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitInfo = typeof SepaDirectDebitInfoSchema.infer

export const SodexoInfoSchema = type({
  merchantContactPhone: type('string').describe('Sodexo merchantContactPhone'),
  '+': 'reject',
})

export type SodexoInfo = typeof SodexoInfoSchema.infer

export const SofortInfoSchema = type({
  currencyCode: type('string').describe('Sofort currency code. For example, **EUR**.'),
  logo: type('string').describe('Sofort logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type SofortInfo = typeof SofortInfoSchema.infer

export const StarInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type StarInfo = typeof StarInfoSchema.infer

export const SvsInfoSchema = type({
  authorisationMid: type('string').describe(
    'The merchant ID (MID) that the acquirer recognizes you by.',
  ),
  currencyCode: type('string').describe('The three-character ISO currency code, example **USD**'),
  '+': 'reject',
})

export type SvsInfo = typeof SvsInfoSchema.infer

export const SwishInfoSchema = type({
  swishNumber: type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
  '+': 'reject',
})

export type SwishInfo = typeof SwishInfoSchema.infer

export const TicketInfoSchema = type({
  'requestorId?': type('string').describe('Ticket requestorId'),
  '+': 'reject',
})

export type TicketInfo = typeof TicketInfoSchema.infer

export const TwintInfoSchema = type({
  logo: type('string').describe('Twint logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type TwintInfo = typeof TwintInfoSchema.infer

export const ValuelinkInfoSchema = type({
  'alternateMerchantNumber?': type('string').describe('Alternate Merchant Number'),
  authorisationMid: type('string').describe('Authorisation Mid'),
  pinSupport: type("'PIN' | 'NO PIN'").describe('PIN Support. For ecommerce, PIN is required.'),
  'terminalId?': type('string').describe('Terminal ID'),
  '+': 'reject',
})

export type ValuelinkInfo = typeof ValuelinkInfoSchema.infer

export const VippsInfoSchema = type({
  logo: type('string').describe('Vipps logo. Format: Base64-encoded string.'),
  'subscriptionCancelUrl?': type('string').describe(
    'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
  ),
  '+': 'reject',
})

export type VippsInfo = typeof VippsInfoSchema.infer

export const WeChatPayInfoSchema = type({
  contactPersonName: type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  email: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayInfo = typeof WeChatPayInfoSchema.infer

export const WeChatPayPosInfoSchema = type({
  contactPersonName: type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  email: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayPosInfo = typeof WeChatPayPosInfoSchema.infer

export const PaymentMethodSetupInfoSchema = type({
  'accel?': AccelInfoSchema.describe('Details to provide if `type` is **accel**.'),
  'affirm?': AffirmInfoSchema.describe('Details to provide if `type` is **affirm**.'),
  'afterpayTouch?': AfterpayTouchInfoSchema.describe(
    'Details to provide if `type` is **afterpaytouch**.',
  ),
  'alipayPlus?': AlipayPlusInfoSchema.describe('Details to provide if `type` is **alipay_plus**.'),
  'amex?': AmexInfoSchema.describe(
    'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  ),
  'ancv?': AncvInfoSchema.describe('Details to provide if `type` is **ancv**.'),
  'applePay?': ApplePayInfoSchema.describe('Details to provide if `type` is **applepay**.'),
  'bcmc?': BcmcInfoSchema.describe('Details to provide if `type` is **bcmc** (Bancontact).'),
  'boncard?': BoncardInfoSchema.describe('Details to provide if `type` is **boncard**.'),
  'businessLineId?': type('string').describe(
    'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
  ),
  'carnet?': CarnetInfoSchema.describe('Details to provide if `type` is **carnet**.'),
  'cartesBancaires?': CartesBancairesInfoSchema.describe(
    'Details to provide if `type` is **cartebancaire**.',
  ),
  'clearpay?': ClearpayInfoSchema.describe('Details to provide if `type` is **clearpay**.'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **cup** (China Union Pay).',
  ),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe(
    'The list of custom routing flags to route payment to the intended acquirer.',
  ),
  'diners?': DinersInfoSchema.describe(
    'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  ),
  'discover?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  ),
  'ebt?': EbtInfoSchema.describe('Details to provide if `type` is **ebt**.'),
  'eft_directdebit_CA?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  ),
  'eftpos_australia?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **eftpos_australia**.',
  ),
  'girocard?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **girocard**.'),
  'givex?': GivexInfoSchema.describe('Details to provide if `type` is **givex**.'),
  'googlePay?': GooglePayInfoSchema.describe('Details to provide if `type` is **googlepay**.'),
  'ideal?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **ideal**.'),
  'interac_card?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **interac_card**.',
  ),
  'jcb?': JCBInfoSchema.describe(
    'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  ),
  'klarna?': KlarnaInfoSchema.describe(
    'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
  ),
  'maestro?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  ),
  'maestro_usa?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  ),
  'mc?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **mc**.'),
  'mealVoucher_FR?': MealVoucherFRInfoSchema.describe(
    'Details to provide if `type` is **mealVoucher_FR**.',
  ),
  'nyce?': NyceInfoSchema.describe('Details to provide if `type` is **nyce**.'),
  'paybybank_plaid?': PayByBankPlaidInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid**.',
  ),
  'paybybank_plaid_ca?': PayByBankPlaidInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid_ca**.',
  ),
  'payme?': PayMeInfoSchema.describe('Details to provide if `type` is **payme**.'),
  'paypal?': PayPalInfoSchema.describe('Details to provide if `type` is **paypal**.'),
  'payto?': PayToInfoSchema.describe('Details to provide if `type` is **payto**.'),
  'pix?': PixInfoSchema.describe('Details to provide if `type` is **pix**.'),
  'pulse?': PulseInfoSchema.describe('Details to provide if `type` is **pulse**.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
  'sepadirectdebit?': SepaDirectDebitInfoSchema.describe(
    'Details to provide if `type` is **sepadirectdebit**.',
  ),
  'shopperInteraction?': type("'eCommerce' | 'pos' | 'moto' | 'contAuth'").describe(
    'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
  ),
  'sodexo?': SodexoInfoSchema.describe('Details to provide if `type` is **sodexo**.'),
  'sofort?': SofortInfoSchema.describe('Sofort details.'),
  'star?': StarInfoSchema.describe('Details to provide if `type` is **star**.'),
  'storeIds?': type('string[]').describe(
    'The unique identifier of the store for which to configure the payment method, if any.',
  ),
  'svs?': SvsInfoSchema.describe('Details to provide if `type` is **svs**.'),
  'swish?': SwishInfoSchema.describe(
    "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
  ),
  'ticket?': TicketInfoSchema.describe(
    'Details to provide if `type` is **ticket** (Edenred Brazil).',
  ),
  'twint?': TwintInfoSchema.describe('Details to provide if `type` is **twint**.'),
  type: type
    .enumerated(
      'abrapetite',
      'abrapetite_credit',
      'abrapetite_debit',
      'abrapetite_prepaid',
      'accel',
      'ach',
      'affirm',
      'afterpaytouch',
      'alelo',
      'alipay',
      'alipay_hk',
      'alipay_plus',
      'alipay_plus_alipay_cn',
      'alipay_plus_alipay_hk',
      'alipay_plus_dana',
      'alipay_plus_gcash',
      'alipay_plus_kakaopay',
      'alipay_plus_kplus',
      'alipay_plus_naverpay',
      'alipay_plus_rabbitlinepay',
      'alipay_plus_tosspay',
      'alipay_plus_touchngo',
      'alipay_plus_truemoney',
      'alipay_wap',
      'amex',
      'ancv',
      'applepay',
      'avancard',
      'avancard_credit',
      'avancard_debit',
      'banese_card',
      'banese_card_credit',
      'banese_card_debit',
      'banese_card_prepaid',
      'bcmc',
      'blik',
      'blik_pos',
      'boncard',
      'br_schemes',
      'carnet',
      'cartebancaire',
      'cashapp',
      'clearpay',
      'clicktopay',
      'cooper',
      'cooper_credit',
      'cooper_debit',
      'cooper_food_debit',
      'cooper_meal_debit',
      'cooper_prepaid',
      'cooper_private_credit',
      'cooper_retail_credit',
      'credtodos',
      'credtodos_private_credit',
      'credtodos_private_debit',
      'cup',
      'diners',
      'directdebit_GB',
      'discover',
      'ebanking_FI',
      'ebt',
      'eft_directdebit_CA',
      'eftpos_australia',
      'elo',
      'elocredit',
      'elodebit',
      'girocard',
      'givex',
      'googlepay',
      'green_card',
      'green_card_credit',
      'green_card_debit',
      'green_card_food_prepaid',
      'green_card_meal_prepaid',
      'green_card_prepaid',
      'hiper',
      'hipercard',
      'ideal',
      'interac_card',
      'jcb',
      'klarna',
      'klarna_account',
      'klarna_b2b',
      'klarna_paynow',
      'le_card',
      'le_card_credit',
      'le_card_debit',
      'maestro',
      'maestro_usa',
      'maxifrota',
      'maxifrota_prepaid',
      'mbway',
      'mc',
      'mcdebit',
      'mealVoucher_FR',
      'megaleve',
      'megaleve_credit',
      'megaleve_debit',
      'mobilepay',
      'multibanco',
      'nutricash',
      'nutricash_prepaid',
      'nyce',
      'onlineBanking_PL',
      'paybybank',
      'paybybank_plaid',
      'paybybank_plaid_ca',
      'payme',
      'payme_pos',
      'paynow',
      'paynow_pos',
      'paypal',
      'payto',
      'personal_card',
      'personal_card_credit',
      'personal_card_debit',
      'pix',
      'pulse',
      'romcard',
      'romcard_credit',
      'romcard_debit',
      'senff',
      'senff_credit',
      'sepadirectdebit',
      'sodexo',
      'star',
      'svs',
      'swish',
      'ticket',
      'todo_giftcard',
      'trustly',
      'twint',
      'twint_pos',
      'up_brazil',
      'up_brazil_credit',
      'up_brazil_debit',
      'up_brazil_prepaid',
      'vale_refeicao',
      'vale_refeicao_prepaid',
      'valuelink',
      'vegas_card',
      'vegas_card_credit',
      'vegas_card_debit',
      'vero_card',
      'vero_card_credit',
      'vero_card_debit',
      'vero_card_prepaid',
      'vipps',
      'visa',
      'visadebit',
      'vpay',
      'wechatpay',
      'wechatpay_pos',
      'wero',
    )
    .describe(
      'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    ),
  'valuelink?': ValuelinkInfoSchema.describe('Details to provide if `type` is **valuelink**.'),
  'vipps?': VippsInfoSchema.describe('Details to provide if `type` is **vipps**.'),
  'visa?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **visa**.'),
  'wechatpay?': WeChatPayInfoSchema.describe('Details to provide if `type` is **wechatpay**.'),
  'wechatpay_pos?': WeChatPayPosInfoSchema.describe(
    'Details to provide if `type` is **wechatpay_pos**.',
  ),
  '+': 'reject',
})

export type PaymentMethodSetupInfo = typeof PaymentMethodSetupInfoSchema.infer

export const PayoutSettingsSchema = type({
  'allowed?': type('boolean').describe(
    'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  'enabledFromDate?': type('string').describe(
    'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
  ),
  id: type('string').describe('The unique identifier of the payout setting.'),
  'priority?': type("'first' | 'normal' | 'urgent'").describe(
    'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
  ),
  'verificationStatus?': type("'invalid' | 'pending' | 'rejected' | 'valid'").describe(
    'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
  ),
  '+': 'reject',
})

export type PayoutSettings = typeof PayoutSettingsSchema.infer

export const PayoutSettingsRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  'enabledFromDate?': type('string').describe(
    'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
  ),
  '+': 'reject',
})

export type PayoutSettingsRequest = typeof PayoutSettingsRequestSchema.infer

export const PayoutSettingsResponseSchema = type({
  'data?': type(PayoutSettingsSchema).array().describe('The list of payout accounts.'),
  '+': 'reject',
})

export type PayoutSettingsResponse = typeof PayoutSettingsResponseSchema.infer

export const ProfileSchema = type({
  authType: type('string').describe(
    'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
  ),
  'autoWifi?': type('boolean').describe(
    'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
  ),
  bssType: type('string').describe(
    'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
  ),
  'channel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
  ),
  'defaultProfile?': type('boolean').describe(
    'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
  ),
  'domainSuffix?': type('string').describe(
    'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
  ),
  'eap?': type('string').describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
  ),
  'eapCaCert?': FileSchema.describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network.',
  ),
  'eapClientCert?': FileSchema.describe(
    'For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate.',
  ),
  'eapClientKey?': FileSchema.describe(
    'For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY.',
  ),
  'eapClientPwd?': type('string').describe(
    'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
  ),
  'eapIdentity?': type('string').describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
  ),
  'eapIntermediateCert?': FileSchema.describe(
    'For `eap` **tls**. The EAP intermediate certificate.',
  ),
  'eapPwd?': type('string').describe(
    'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
  ),
  'hiddenSsid?': type('boolean').describe(
    "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
  ),
  'name?': type('string').describe('Your name for the Wi-Fi profile.'),
  'psk?': type('string').describe(
    'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
  ),
  ssid: type('string').describe('The name of the wireless network.'),
  wsec: type('string').describe(
    'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
  ),
  '+': 'reject',
})

export type Profile = typeof ProfileSchema.infer

export const PulseUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PulseUpdateInfo = typeof PulseUpdateInfoSchema.infer

export const ReceiptOptionsSchema = type({
  'headerLine1?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The text of the first header line to be shown on the receipt.'),
  'headerLine2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The text of the second header line to be shown on the receipt.'),
  'logo?': type('string')
    .narrow((data, ctx) => [...data].length <= 350000 || ctx.mustBe('at most 350000 characters'))
    .describe(
      'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
    ),
  'promptBeforePrinting?': type('boolean').describe(
    'Indicates whether a screen appears asking if you want to print the shopper receipt.',
  ),
  'qrCodeData?': type('string').describe(
    'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
  ),
  '+': 'reject',
})

export type ReceiptOptions = typeof ReceiptOptionsSchema.infer

export const ReceiptPrintingSchema = type({
  'merchantApproved?': type('boolean').describe(
    'Print a merchant receipt when the payment is approved.',
  ),
  'merchantCancelled?': type('boolean').describe(
    'Print a merchant receipt when the transaction is cancelled.',
  ),
  'merchantCaptureApproved?': type('boolean').describe(
    'Print a merchant receipt when capturing the payment is approved.',
  ),
  'merchantCaptureRefused?': type('boolean').describe(
    'Print a merchant receipt when capturing the payment is refused.',
  ),
  'merchantRefundApproved?': type('boolean').describe(
    'Print a merchant receipt when the refund is approved.',
  ),
  'merchantRefundRefused?': type('boolean').describe(
    'Print a merchant receipt when the refund is refused.',
  ),
  'merchantRefused?': type('boolean').describe(
    'Print a merchant receipt when the payment is refused.',
  ),
  'merchantVoid?': type('boolean').describe(
    'Print a merchant receipt when a previous transaction is voided.',
  ),
  'shopperApproved?': type('boolean').describe(
    'Print a shopper receipt when the payment is approved.',
  ),
  'shopperCancelled?': type('boolean').describe(
    'Print a shopper receipt when the transaction is cancelled.',
  ),
  'shopperCaptureApproved?': type('boolean').describe(
    'Print a shopper receipt when capturing the payment is approved.',
  ),
  'shopperCaptureRefused?': type('boolean').describe(
    'Print a shopper receipt when capturing the payment is refused.',
  ),
  'shopperRefundApproved?': type('boolean').describe(
    'Print a shopper receipt when the refund is approved.',
  ),
  'shopperRefundRefused?': type('boolean').describe(
    'Print a shopper receipt when the refund is refused.',
  ),
  'shopperRefused?': type('boolean').describe(
    'Print a shopper receipt when the payment is refused.',
  ),
  'shopperVoid?': type('boolean').describe(
    'Print a shopper receipt when a previous transaction is voided.',
  ),
  '+': 'reject',
})

export type ReceiptPrinting = typeof ReceiptPrintingSchema.infer

export const ReferencedSchema = type({
  'enableStandaloneRefunds?': type('boolean').describe(
    'Indicates whether referenced refunds are enabled on the standalone terminal.',
  ),
  '+': 'reject',
})

export type Referenced = typeof ReferencedSchema.infer

export const UnreferencedSchema = type({
  'enableUnreferencedRefunds?': type('boolean').describe(
    "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
  ),
  '+': 'reject',
})

export type Unreferenced = typeof UnreferencedSchema.infer

export const RefundsSchema = type({
  'referenced?': ReferencedSchema.describe('Settings for referenced refunds.'),
  'unreferenced?': UnreferencedSchema.describe('Settings for unreferenced refunds.'),
  '+': 'reject',
})

export type Refunds = typeof RefundsSchema.infer

export const ReleaseUpdateDetailsSchema = type({
  'type?': type("'ReleaseUpdate'").describe('Type of terminal action: Update Release.'),
  'updateAtFirstMaintenanceCall?': type('boolean').describe(
    'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
  ),
  '+': 'reject',
})

export type ReleaseUpdateDetails = typeof ReleaseUpdateDetailsSchema.infer

export const ReprocessAndroidAppResponseSchema = type({
  'Message?': type('string').describe('The result of the reprocess.'),
  '+': 'reject',
})

export type ReprocessAndroidAppResponse = typeof ReprocessAndroidAppResponseSchema.infer

export const RequestActivationResponseSchema = type({
  'companyId?': type('string').describe('The unique identifier of the company account.'),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account you requested to activate.',
  ),
  '+': 'reject',
})

export type RequestActivationResponse = typeof RequestActivationResponseSchema.infer

export const RestServiceErrorSchema = type({
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  errorCode: type('string').describe('A code that identifies the problem type.'),
  'instance?': type('string').describe(
    'A unique URI that identifies the specific occurrence of the problem.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Detailed explanation of each validation error, when applicable.'),
  'requestId?': type('string').describe(
    'A unique reference for the request, essentially the same as `pspReference`.',
  ),
  'response?': JSONObjectSchema.describe('JSON response payload.'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
  ),
  '+': 'reject',
})

export type RestServiceError = typeof RestServiceErrorSchema.infer

export const UninstallAndroidAppDetailsSchema = type({
  'appId?': type('string').describe('The unique identifier of the app to be uninstalled.'),
  'type?': type("'UninstallAndroidApp'").describe(
    'Type of terminal action: Uninstall an Android app.',
  ),
  '+': 'reject',
})

export type UninstallAndroidAppDetails = typeof UninstallAndroidAppDetailsSchema.infer

export const UninstallAndroidCertificateDetailsSchema = type({
  'certificateId?': type('string').describe(
    'The unique identifier of the certificate to be uninstalled.',
  ),
  'type?': type("'UninstallAndroidCertificate'").describe(
    'Type of terminal action: Uninstall an Android certificate.',
  ),
  '+': 'reject',
})

export type UninstallAndroidCertificateDetails =
  typeof UninstallAndroidCertificateDetailsSchema.infer

export const ScheduleTerminalActionsRequestSchema = type({
  'actionDetails?': type(
    type(
      type(
        type(
          type(type(ForceRebootDetailsSchema).and({ type: "'ForceReboot'" })).or(
            type(InstallAndroidAppDetailsSchema).and({ type: "'InstallAndroidApp'" }),
          ),
        ).or(
          type(InstallAndroidCertificateDetailsSchema).and({ type: "'InstallAndroidCertificate'" }),
        ),
      ).or(type(ReleaseUpdateDetailsSchema).and({ type: "'ReleaseUpdate'" })),
    ).or(type(UninstallAndroidAppDetailsSchema).and({ type: "'UninstallAndroidApp'" })),
  )
    .or(
      type(UninstallAndroidCertificateDetailsSchema).and({ type: "'UninstallAndroidCertificate'" }),
    )
    .describe('Information about the action to take.'),
  'scheduledAt?': type('string').describe(
    'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
  ),
  'storeId?': type('string').describe(
    'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
  ),
  'terminalIds?': type('string[]').describe(
    'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
  ),
  '+': 'reject',
})

export type ScheduleTerminalActionsRequest = typeof ScheduleTerminalActionsRequestSchema.infer

export const TerminalActionScheduleDetailSchema = type({
  'id?': type('string').describe('The ID of the action on the specified terminal.'),
  'terminalId?': type('string').describe(
    'The unique ID of the terminal that the action applies to.',
  ),
  '+': 'reject',
})

export type TerminalActionScheduleDetail = typeof TerminalActionScheduleDetailSchema.infer

export const ScheduleTerminalActionsResponseSchema = type({
  'actionDetails?': type(
    type(
      type(
        type(
          type(type(ForceRebootDetailsSchema).and({ type: "'ForceReboot'" })).or(
            type(InstallAndroidAppDetailsSchema).and({ type: "'InstallAndroidApp'" }),
          ),
        ).or(
          type(InstallAndroidCertificateDetailsSchema).and({ type: "'InstallAndroidCertificate'" }),
        ),
      ).or(type(ReleaseUpdateDetailsSchema).and({ type: "'ReleaseUpdate'" })),
    ).or(type(UninstallAndroidAppDetailsSchema).and({ type: "'UninstallAndroidApp'" })),
  )
    .or(
      type(UninstallAndroidCertificateDetailsSchema).and({ type: "'UninstallAndroidCertificate'" }),
    )
    .describe('Information about the action to take.'),
  'items?': type(TerminalActionScheduleDetailSchema)
    .array()
    .describe(
      'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
    ),
  'scheduledAt?': type('string').describe(
    'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
  ),
  'storeId?': type('string').describe(
    'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
  ),
  'terminalsWithErrors?': type({ '[string]': 'string[]' }).describe(
    'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
  ),
  'totalErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of terminals for which scheduling the action failed.',
  ),
  'totalScheduled?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
  ),
  '+': 'reject',
})

export type ScheduleTerminalActionsResponse = typeof ScheduleTerminalActionsResponseSchema.infer

export const SepaDirectDebitUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitUpdateInfo = typeof SepaDirectDebitUpdateInfoSchema.infer

export const SettingsSchema = type({
  'band?': type('string').describe(
    'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
  ),
  'roaming?': type('boolean').describe('Indicates whether roaming is enabled on the terminals.'),
  'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The connection time-out in seconds. Minimum value: 0.',
  ),
  '+': 'reject',
})

export type Settings = typeof SettingsSchema.infer

export const ShippingLocationSchema = type({
  'address?': AddressSchema.describe('The address details of the shipping location.'),
  'contact?': ContactSchema.describe('The contact details for the shipping location.'),
  'id?': type('string').describe(
    'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
  ),
  'name?': type('string').describe('The unique name of the shipping location.'),
  '+': 'reject',
})

export type ShippingLocation = typeof ShippingLocationSchema.infer

export const ShippingLocationsResponseSchema = type({
  'data?': type(ShippingLocationSchema)
    .array()
    .describe('Physical locations where orders can be shipped to.'),
  '+': 'reject',
})

export type ShippingLocationsResponse = typeof ShippingLocationsResponseSchema.infer

export const SignatureSchema = type({
  'askSignatureOnScreen?': type('boolean').describe(
    'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
  ),
  'deviceName?': type('string').describe('Name that identifies the terminal.'),
  'deviceSlogan?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Slogan shown on the start screen of the device.'),
  'skipSignature?': type('boolean').describe(
    'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
  ),
  '+': 'reject',
})

export type Signature = typeof SignatureSchema.infer

export const SplitDccSchema = type({
  'accountHolderPercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SplitDcc = typeof SplitDccSchema.infer

export const SplitConfigurationLogicSchema = type({
  'acquiringFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'additionalCommission?': AdditionalCommissionSchema.describe(
    "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  ),
  'adyenCommission?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenMarkup?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'chargeback?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
  ),
  'chargebackCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  commission: CommissionSchema.describe(
    "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  ),
  'dcc?': SplitDccSchema.describe(
    'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  ),
  'interchange?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'paymentFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
  ),
  'refund?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
  ),
  'refundCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  'remainder?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  'schemeFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'splitLogicId?': type('string').describe(
    'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
  ),
  'surcharge?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
  ),
  'tip?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  '+': 'reject',
})

export type SplitConfigurationLogic = typeof SplitConfigurationLogicSchema.infer

export const SplitConfigurationRuleSchema = type({
  'cardRegion?': type(
    "'international' | 'intraEEA' | 'intraRegional' | 'interRegional' | 'domestic' | 'ANY'",
  ).describe(
    'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
  ),
  'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
    'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
  ),
  currency: type('string').describe(
    'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  fundingSource: type(
    "'charged' | 'credit' | 'debit' | 'deferred_debit' | 'prepaid' | 'ANY'",
  ).describe(
    'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
  ),
  paymentMethod: type('string').describe(
    'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
  ),
  'ruleId?': type('string').describe('The unique identifier of the split configuration rule.'),
  shopperInteraction: type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS' | 'ANY'").describe(
    'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
  ),
  splitLogic: SplitConfigurationLogicSchema.describe(
    'Contains the split logic that is applied if the rule conditions are met.',
  ),
  '+': 'reject',
})

export type SplitConfigurationRule = typeof SplitConfigurationRuleSchema.infer

export const SplitConfigurationSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the split configuration.'),
  rules: type(SplitConfigurationRuleSchema)
    .array()
    .describe('Array of rules that define the split configuration behavior.'),
  'splitConfigurationId?': type('string').describe('Unique identifier of the split configuration.'),
  '+': 'reject',
})

export type SplitConfiguration = typeof SplitConfigurationSchema.infer

export const SplitConfigurationListSchema = type({
  'data?': type(SplitConfigurationSchema)
    .array()
    .describe('List of split configurations applied to the stores under the merchant account.'),
  '+': 'reject',
})

export type SplitConfigurationList = typeof SplitConfigurationListSchema.infer

export const StandaloneSchema = type({
  'currencyCode?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
    ),
  'enableGratuities?': type('boolean').describe(
    'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
  ),
  'enableStandalone?': type('boolean').describe('Enable standalone mode.'),
  'merchantReference?': type('string').describe(
    'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
  ),
  '+': 'reject',
})

export type Standalone = typeof StandaloneSchema.infer

export const StarUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type StarUpdateInfo = typeof StarUpdateInfoSchema.infer

export const SupportedCardTypesSchema = type({
  'credit?': type('boolean').describe('Set to **true** to accept credit cards.'),
  'debit?': type('boolean').describe('Set to **true** to accept debit cards.'),
  'deferredDebit?': type('boolean').describe(
    'Set to **true** to accept cards that allow deferred debit.',
  ),
  'prepaid?': type('boolean').describe('Set to **true** to accept prepaid cards.'),
  'unknown?': type('boolean').describe(
    "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
  ),
  '+': 'reject',
})

export type SupportedCardTypes = typeof SupportedCardTypesSchema.infer

export const StoreAndForwardSchema = type({
  'maxAmount?': type(MinorUnitsMonetaryValueSchema)
    .array()
    .describe(
      'The maximum amount that the terminal accepts for a single store-and-forward payment.',
    ),
  'maxPayments?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
  ),
  'supportedCardTypes?': SupportedCardTypesSchema.describe(
    'The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. ',
  ),
  '+': 'reject',
})

export type StoreAndForward = typeof StoreAndForwardSchema.infer

export const StoreCreationRequestSchema = type({
  address: StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  description: type('string').describe('Your description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'Localized information about the store.',
  ),
  phoneNumber: type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'reference?': type('string').describe(
    'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
  ),
  shopperStatement: type('string').describe(
    "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type StoreCreationRequest = typeof StoreCreationRequestSchema.infer

export const StoreCreationWithMerchantCodeRequestSchema = type({
  address: StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  description: type('string').describe('Your description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'Localized information about the store.',
  ),
  merchantId: type('string').describe(
    'The unique identifier of the merchant account that the store belongs to.',
  ),
  phoneNumber: type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'reference?': type('string').describe(
    'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
  ),
  shopperStatement: type('string').describe(
    "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type StoreCreationWithMerchantCodeRequest =
  typeof StoreCreationWithMerchantCodeRequestSchema.infer

export const SurchargeSchema = type({
  'askConfirmation?': type('boolean').describe(
    'Show the surcharge details on the terminal, so the shopper can confirm.',
  ),
  'configurations?': type(ConfigurationSchema)
    .array()
    .describe(
      'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
    ),
  'disclosureOnPresentCard?': type('boolean').describe(
    'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
  ),
  'excludeGratuityFromSurcharge?': type('boolean').describe(
    'Exclude the tip amount from the surcharge calculation.',
  ),
  '+': 'reject',
})

export type Surcharge = typeof SurchargeSchema.infer

export const TapToPaySchema = type({
  'merchantDisplayName?': type('string').describe(
    'The text shown on the screen during the Tap to Pay transaction.',
  ),
  '+': 'reject',
})

export type TapToPay = typeof TapToPaySchema.infer

export const TerminalInstructionsSchema = type({
  'adyenAppRestart?': type('boolean').describe(
    'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
  ),
  '+': 'reject',
})

export type TerminalInstructions = typeof TerminalInstructionsSchema.infer

export const TerminalModelsResponseSchema = type({
  'data?': type(IdNameSchema)
    .array()
    .describe('The terminal models that the API credential has access to.'),
  '+': 'reject',
})

export type TerminalModelsResponse = typeof TerminalModelsResponseSchema.infer

export const TerminalOrderSchema = type({
  'billingEntity?': BillingEntitySchema.describe(
    'The details of the entity that the order is billed to.',
  ),
  'customerOrderReference?': type('string').describe(
    'The merchant-defined purchase order number. This will be printed on the packing list.',
  ),
  'id?': type('string').describe('The unique identifier of the order.'),
  'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
  'orderDate?': type('string').describe(
    'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
  ),
  'shippingLocation?': ShippingLocationSchema.describe(
    'The details of the location where the order is shipped to.',
  ),
  'status?': type('string').describe('The processing status of the order.'),
  'trackingUrl?': type('string').describe(
    'The URL, provided by the carrier company, where the shipment can be tracked.',
  ),
  '+': 'reject',
})

export type TerminalOrder = typeof TerminalOrderSchema.infer

export const TerminalOrderRequestSchema = type({
  'billingEntityId?': type('string').describe(
    'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
  ),
  'customerOrderReference?': type('string').describe(
    'The merchant-defined purchase order reference.',
  ),
  'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
  'orderType?': type('string').describe('Type of order'),
  'shippingLocationId?': type('string').describe(
    'The identification of the shipping location to use for the order.',
  ),
  'taxId?': type('string').describe('The tax number of the billing entity.'),
  '+': 'reject',
})

export type TerminalOrderRequest = typeof TerminalOrderRequestSchema.infer

export const TerminalOrdersResponseSchema = type({
  'data?': type(TerminalOrderSchema)
    .array()
    .describe('List of orders for payment terminal packages and parts.'),
  '+': 'reject',
})

export type TerminalOrdersResponse = typeof TerminalOrdersResponseSchema.infer

export const TerminalProductPriceSchema = type({
  'currency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'value?': type('number').describe('The price of the item.'),
  '+': 'reject',
})

export type TerminalProductPrice = typeof TerminalProductPriceSchema.infer

export const TerminalProductSchema = type({
  'description?': type('string').describe(
    'Information about items included and integration options.',
  ),
  'id?': type('string').describe('The unique identifier of the product.'),
  'itemsIncluded?': type('string[]').describe('A list of parts included in the terminal package.'),
  'name?': type('string').describe('The descriptive name of the product.'),
  'price?': TerminalProductPriceSchema.describe('The price of the product.'),
  '+': 'reject',
})

export type TerminalProduct = typeof TerminalProductSchema.infer

export const TerminalProductsResponseSchema = type({
  'data?': type(TerminalProductSchema).array().describe('Terminal products that can be ordered.'),
  '+': 'reject',
})

export type TerminalProductsResponse = typeof TerminalProductsResponseSchema.infer

export const TerminalReassignmentRequestSchema = type({
  'companyId?': type('string').describe(
    'The unique identifier of the company account to which the terminal is reassigned.',
  ),
  'inventory?': type('boolean').describe(
    'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which the terminal is reassigned.',
  ),
  '+': 'reject',
})

export type TerminalReassignmentRequest = typeof TerminalReassignmentRequestSchema.infer

export const TimeoutsSchema = type({
  'fromActiveToSleep?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
  ),
  '+': 'reject',
})

export type Timeouts = typeof TimeoutsSchema.infer

export const WifiProfilesSchema = type({
  'profiles?': type(ProfileSchema).array().describe('List of remote Wi-Fi profiles.'),
  'settings?': SettingsSchema.describe('General Wi-Fi settings.'),
  '+': 'reject',
})

export type WifiProfiles = typeof WifiProfilesSchema.infer

export const TerminalSettingsSchema = type({
  'cardholderReceipt?': type(CardholderReceiptSchema)
    .or('null')
    .describe('Settings to define the header of the shopper receipt.'),
  'connectivity?': type(ConnectivitySchema)
    .or('null')
    .describe('Settings for terminal connectivity features.'),
  'dcc?': type(DccSchema).or('null').describe('Settings for Dynamic Currency Conversion (DCC).'),
  'gratuities?': type(type(GratuitySchema).array())
    .or('null')
    .describe(
      'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
    ),
  'hardware?': type(HardwareSchema).or('null').describe('Settings for terminal hardware features.'),
  'homeScreen?': type(HomeScreenSettingsSchema)
    .or('null')
    .describe('Settings for the home screen.'),
  'kioskMode?': type(KioskModeSettingsSchema).or('null').describe('Settings for kiosk mode.'),
  'localization?': type(LocalizationSchema).or('null').describe('Settings for localization.'),
  'moto?': type(MotoSchema)
    .or('null')
    .describe('Settings for Mail Order/Telephone Order transactions.'),
  'nexo?': type(NexoSchema).or('null').describe('Settings for a Terminal API integration.'),
  'offlineProcessing?': type(OfflineProcessingSchema)
    .or('null')
    .describe(
      'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
    ),
  'opi?': type(OpiSchema)
    .or('null')
    .describe('Settings for an Oracle Payment Interface (OPI) integration.'),
  'passcodes?': type(PasscodesSchema)
    .or('null')
    .describe(
      'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
    ),
  'payAtTable?': type(PayAtTableSchema)
    .or('null')
    .describe(
      'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
    ),
  'payment?': type(PaymentSchema).or('null').describe('Settings for payment features.'),
  'receiptOptions?': type(ReceiptOptionsSchema).or('null').describe('Generic receipt settings.'),
  'receiptPrinting?': type(ReceiptPrintingSchema)
    .or('null')
    .describe(
      'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
    ),
  'refunds?': type(RefundsSchema).or('null').describe('Settings for refunds.'),
  'showCalculatedPercentageTippingAmount?': type('boolean | null').describe(
    'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
  ),
  'signature?': type(SignatureSchema)
    .or('null')
    .describe('Settings to skip signature, sign on display, or sign on receipt.'),
  'skipTipConfirmationOnTerminal?': type('boolean | null').describe(
    'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
  ),
  'standalone?': type(StandaloneSchema)
    .or('null')
    .describe(
      'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
    ),
  'storeAndForward?': type(StoreAndForwardSchema)
    .or('null')
    .describe(
      'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
    ),
  'surcharge?': type(SurchargeSchema)
    .or('null')
    .describe(
      'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
    ),
  'tapToPay?': type(TapToPaySchema).or('null').describe('Settings for Tap to Pay.'),
  'terminalInstructions?': type(TerminalInstructionsSchema)
    .or('null')
    .describe('Settings to define the behaviour of the payment terminal.'),
  'timeouts?': type(TimeoutsSchema)
    .or('null')
    .describe(
      'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
    ),
  'wifiProfiles?': type(WifiProfilesSchema)
    .or('null')
    .describe('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
  '+': 'reject',
})

export type TerminalSettings = typeof TerminalSettingsSchema.infer

export const TestCompanyWebhookRequestSchema = type({
  'merchantIds?': type('string[]').describe(
    'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
  ),
  'notification?': CustomNotificationSchema.describe(
    'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
  ),
  'types?': type('string[]').describe(
    'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
  ),
  '+': 'reject',
})

export type TestCompanyWebhookRequest = typeof TestCompanyWebhookRequestSchema.infer

export const TestOutputSchema = type({
  'merchantId?': type('string').describe(
    'Unique identifier of the merchant account that the notification is about.',
  ),
  'output?': type('string').describe(
    'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
  ),
  'requestSent?': type('string').describe(
    'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
  ),
  'responseCode?': type('string').describe(
    "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
  ),
  'responseTime?': type('string').describe(
    'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
  ),
  status: type('string').describe(
    'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
  ),
  '+': 'reject',
})

export type TestOutput = typeof TestOutputSchema.infer

export const TestWebhookRequestSchema = type({
  'notification?': CustomNotificationSchema.describe(
    'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
  ),
  'types?': type('string[]').describe(
    'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
  ),
  '+': 'reject',
})

export type TestWebhookRequest = typeof TestWebhookRequestSchema.infer

export const TestWebhookResponseSchema = type({
  'data?': type(TestOutputSchema)
    .array()
    .describe(
      'List with test results. Each test webhook we send has a list element with the result.',
    ),
  '+': 'reject',
})

export type TestWebhookResponse = typeof TestWebhookResponseSchema.infer

export const UpdatableAddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  'line1?': type('string').describe('The street address.'),
  'line2?': type('string').describe('Second address line.'),
  'line3?': type('string').describe('Third address line.'),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  '+': 'reject',
})

export type UpdatableAddress = typeof UpdatableAddressSchema.infer

export const UpdateCompanyApiCredentialRequestSchema = type({
  'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
  'allowedOrigins?': type('string[]').describe(
    'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  '+': 'reject',
})

export type UpdateCompanyApiCredentialRequest = typeof UpdateCompanyApiCredentialRequestSchema.infer

export const UpdateCompanyUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
  ),
  'email?': type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  'name?': Name2Schema.describe("The user's full name."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  '+': 'reject',
})

export type UpdateCompanyUserRequest = typeof UpdateCompanyUserRequestSchema.infer

export const UpdateCompanyWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'active?': type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'communicationFormat?': type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'filterMerchantAccountType?': type(
    "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
  ).describe(
    'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
  ),
  'filterMerchantAccounts?': type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  'url?': type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type UpdateCompanyWebhookRequest = typeof UpdateCompanyWebhookRequestSchema.infer

export const UpdateMerchantApiCredentialRequestSchema = type({
  'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
  'allowedOrigins?': type('string[]').describe(
    'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  '+': 'reject',
})

export type UpdateMerchantApiCredentialRequest =
  typeof UpdateMerchantApiCredentialRequestSchema.infer

export const UpdateMerchantUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe(
    'Sets the status of the user to active (**true**) or inactive (**false**).',
  ),
  'email?': type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  'name?': Name2Schema.describe("The user's full name."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  '+': 'reject',
})

export type UpdateMerchantUserRequest = typeof UpdateMerchantUserRequestSchema.infer

export const UpdateMerchantWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'active?': type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'communicationFormat?': type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  'url?': type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type UpdateMerchantWebhookRequest = typeof UpdateMerchantWebhookRequestSchema.infer

export const UpdatePaymentMethodInfoSchema = type({
  'accel?': AccelUpdateInfoSchema.describe('Details to provide if `type` is **accel**.'),
  'affirm?': AffirmUpdateInfoSchema.describe('Details to provide if `type` is **affirm**.'),
  'bcmc?': BcmcUpdateInfoSchema.describe('Details to provide if `type` is **bcmc** (Bancontact).'),
  'boncard?': BoncardUpdateInfoSchema.describe('Details to provide if `type` is **boncard**.'),
  'carnet?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **carnet**.',
  ),
  'cartesBancaires?': CartesBancairesUpdateInfoSchema.describe(
    'Details to provide if `type` is **cartebancaire**.',
  ),
  'cashapp?': CashAppUpdateInfoSchema.describe('Details to provide if `type` is **cashapp**.'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **cup** (China Union Pay).',
  ),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe('Custom routing flags for acquirer routing.'),
  'diners?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  ),
  'discover?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  ),
  'ebt?': EbtUpdateInfoSchema.describe('Details to provide if `type` is **ebt**.'),
  'eft_directdebit_CA?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  ),
  'eftpos_australia?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **eftpos_australia**.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  'girocard?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **girocard**.',
  ),
  'ideal?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **ideal**.'),
  'interac_card?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **interac_card**.',
  ),
  'jcb?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
  ),
  'maestro?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  ),
  'maestro_usa?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  ),
  'mc?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **mc**.'),
  'nyce?': NyceUpdateInfoSchema.describe('Details to provide if `type` is **nyce**.'),
  'paybybank_plaid?': PayByBankPlaidUpdateInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid**.',
  ),
  'paybybank_plaid_ca?': PayByBankPlaidUpdateInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid_ca**.',
  ),
  'pulse?': PulseUpdateInfoSchema.describe('Details to provide if `type` is **pulse**.'),
  'sepadirectdebit?': SepaDirectDebitUpdateInfoSchema.describe(
    'Details to provide if `type` is **sepadirectdebit**.',
  ),
  'star?': StarUpdateInfoSchema.describe('Details to provide if `type` is **star**.'),
  'storeId?': type('string').describe('The store for this payment method'),
  'storeIds?': type('string[]').describe('The list of stores for this payment method'),
  'visa?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **visa**.'),
  '+': 'reject',
})

export type UpdatePaymentMethodInfo = typeof UpdatePaymentMethodInfoSchema.infer

export const UpdatePayoutSettingsRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  '+': 'reject',
})

export type UpdatePayoutSettingsRequest = typeof UpdatePayoutSettingsRequestSchema.infer

export const UpdateSplitConfigurationLogicRequestSchema = type({
  'acquiringFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'additionalCommission?': AdditionalCommissionSchema.describe(
    "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  ),
  'adyenCommission?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenMarkup?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'chargeback?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
  ),
  'chargebackCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  commission: CommissionSchema.describe(
    "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  ),
  'dcc?': SplitDccSchema.describe(
    'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  ),
  'interchange?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'paymentFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
  ),
  'refund?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
  ),
  'refundCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  'remainder?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  'schemeFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'splitLogicId?': type('string').describe(
    'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
  ),
  'surcharge?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
  ),
  'tip?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  '+': 'reject',
})

export type UpdateSplitConfigurationLogicRequest =
  typeof UpdateSplitConfigurationLogicRequestSchema.infer

export const UpdateSplitConfigurationRequestSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the split configuration.'),
  '+': 'reject',
})

export type UpdateSplitConfigurationRequest = typeof UpdateSplitConfigurationRequestSchema.infer

export const UpdateSplitConfigurationRuleRequestSchema = type({
  'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
    'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
  ),
  currency: type('string').describe(
    'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  fundingSource: type('string').describe(
    'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
  ),
  paymentMethod: type('string').describe(
    'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
  ),
  shopperInteraction: type('string').describe(
    'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
  ),
  '+': 'reject',
})

export type UpdateSplitConfigurationRuleRequest =
  typeof UpdateSplitConfigurationRuleRequestSchema.infer

export const UpdateStoreRequestSchema = type({
  'address?': UpdatableAddressSchema.describe(
    'The address of the store. It is not possible to update the country of the store.',
  ),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
  ),
  'description?': type('string').describe('The description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'phoneNumber?': type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'status?': type("'active' | 'closed' | 'inactive'").describe(
    "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type UpdateStoreRequest = typeof UpdateStoreRequestSchema.infer

export const UploadAndroidAppResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the uploaded Android app.'),
  '+': 'reject',
})

export type UploadAndroidAppResponse = typeof UploadAndroidAppResponseSchema.infer

export const UploadAndroidCertificateResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the uploaded Android certificate.'),
  '+': 'reject',
})

export type UploadAndroidCertificateResponse = typeof UploadAndroidCertificateResponseSchema.infer

export const AssetUploadRequestSchema = type({
  file: type('File').describe(
    'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
  ),
}).describe('Multipart form data for uploading a single terminal theme asset.')

export type AssetUploadRequest = typeof AssetUploadRequestSchema.infer

export const CampaignStatusTransitionSchema = type("'activate' | 'end'")

export type CampaignStatusTransition = typeof CampaignStatusTransitionSchema.infer

export const ClientCertificateWithChainSchema = type({
  caChain: type('string[]').describe(
    'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
  ),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique identifier of the client certificate'),
  leaf: type('string').describe('Signed client certificate as a Base64-encoded DER string'),
  serialNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Serial number of client certificate'),
  subjectDN: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
    ),
})

export type ClientCertificateWithChain = typeof ClientCertificateWithChainSchema.infer

export const CertificateSearchResponseSchema = type({
  data: type(ClientCertificateWithChainSchema).array(),
})

export type CertificateSearchResponse = typeof CertificateSearchResponseSchema.infer

export const ClientCertificateRequestSchema = type({
  apiCredential: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
    ),
  certificateSigningRequest: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
    ),
})

export type ClientCertificateRequest = typeof ClientCertificateRequestSchema.infer

export const ThemeModeSchema = type("'dark' | 'light'").describe(
  'The terminal display mode. Possible values: **dark**, **light**.',
)

export type ThemeMode = typeof ThemeModeSchema.infer

export const CreateThemeRequestSchema = type({
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
    ),
}).describe('The request body for creating a new terminal theme.')

export type CreateThemeRequest = typeof CreateThemeRequestSchema.infer

export const CreateThemeResponseSchema = type({
  id: type('string').describe(
    'The unique identifier of the theme. This value is generated by Adyen.',
  ),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing the created terminal theme details.')

export type CreateThemeResponse = typeof CreateThemeResponseSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const DisplayTextFieldSchema = type("'causeName' | 'nonprofitName'")

export type DisplayTextField = typeof DisplayTextFieldSchema.infer

export const DonationAmountSchema = type({
  amounts: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    ),
  currencyCode: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    ),
})

export type DonationAmount = typeof DonationAmountSchema.infer

export const DonationAmountUpdateSchema = type({
  'amounts?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    ),
  'currencyCode?': type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    ),
})

export type DonationAmountUpdate = typeof DonationAmountUpdateSchema.infer

export const DonationFlowSchema = type("'oneStep' | 'twoStep'")

export type DonationFlow = typeof DonationFlowSchema.infer

export const DonationTypeSchema = type("'roundup' | 'fixedAmounts' | 'fixedAmountsRoundup'")

export type DonationType = typeof DonationTypeSchema.infer

export const InPersonDonationSettingsResponseSchema = type({
  'amounts?': type(DonationAmountSchema)
    .array()
    .describe(
      'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    ),
  'defaultCurrency?': type('string').describe(
    'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  ),
  'displayTextField?': DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, asking the shopper for a donation.',
  ),
  'donationFlow?': DonationFlowSchema.describe(
    'The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately.',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
    ),
  'promptTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
    ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettingsResponse = typeof InPersonDonationSettingsResponseSchema.infer

export const DonationCampaignNonprofitCauseSchema = type({
  'bannerUrl?': type('string').describe(
    'The URL to the banner showing the cause that the nonprofit organization supports.',
  ),
  'causeId?': type('string').describe(
    'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
  ),
  'description?': type('string').describe(
    'The description of the cause that the nonprofit supports.',
  ),
  'globalWebsiteUrl?': type('string').describe(
    'The URL to the website of the nonprofit organization.',
  ),
  'goals?': type('string[]').describe(
    'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
  ),
  'logoUrl?': type('string').describe('The URL to the logo of the nonprofit organization.'),
  'nonprofitName?': type('string').describe('The name of the nonprofit organization.'),
  'termsAndConditionsUrl?': type('string').describe(
    'The URL to the terms and conditions of the nonprofit organization.',
  ),
})

export type DonationCampaignNonprofitCause = typeof DonationCampaignNonprofitCauseSchema.infer

export const OnlineDonationSettingsResponseSchema = type({
  'amounts?': type(DonationAmountSchema)
    .array()
    .describe(
      'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    ),
  'defaultCurrency?': type('string').describe(
    'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettingsResponse = typeof OnlineDonationSettingsResponseSchema.infer

export const DonationCampaignStatusSchema = type("'active' | 'inactive' | 'ended'")

export type DonationCampaignStatus = typeof DonationCampaignStatusSchema.infer

export const DonationCampaignSchema = type({
  'accountHolderIds?': type('string[]').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'activatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
  ),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
  ),
  id: type('string').describe(
    'The unique identifier of the donation campaign. This value is generated by Adyen.',
  ),
  'inPerson?': InPersonDonationSettingsResponseSchema.describe(
    'The settings for in-person donations collected as part of the campaign.',
  ),
  name: type('string').describe('The name of the donation campaign.'),
  nonprofitCause: DonationCampaignNonprofitCauseSchema.describe(
    'The nonprofit cause that the campaign supports.',
  ),
  'online?': OnlineDonationSettingsResponseSchema.describe(
    'The settings for online donations collected as part of the campaign.',
  ),
  status: DonationCampaignStatusSchema.describe('The current status of the donation campaign.'),
})

export type DonationCampaign = typeof DonationCampaignSchema.infer

export const InPersonDonationSettingsSchema = type({
  'defaultAmount?': DonationAmountSchema.describe('The default amount for donations.'),
  displayTextField: DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  ),
  donationFlow: DonationFlowSchema.describe(
    'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'promptTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettings = typeof InPersonDonationSettingsSchema.infer

export const OnlineDonationSettingsSchema = type({
  'defaultAmount?': DonationAmountSchema.describe('The default amount for donations.'),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettings = typeof OnlineDonationSettingsSchema.infer

export const DonationCampaignRequestSchema = type({
  'accountHolderIds?': type('string[]').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'inPerson?': InPersonDonationSettingsSchema.describe(
    'The settings for in-person donations collected as part of the campaign.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the donation campaign.'),
  nonprofitCauseId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique identifier of the nonprofit cause that the campaign supports.'),
  'online?': OnlineDonationSettingsSchema.describe(
    'The settings for online donations collected as part of the campaign.',
  ),
})

export type DonationCampaignRequest = typeof DonationCampaignRequestSchema.infer

export const InPersonDonationSettingsUpdateSchema = type({
  'defaultAmount?': type(DonationAmountUpdateSchema)
    .or('null')
    .describe('The default amount for donations.'),
  'displayTextField?': DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  ),
  'donationFlow?': DonationFlowSchema.describe(
    'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  ),
  'donationType?': type(DonationTypeSchema)
    .or('null')
    .describe(
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    ),
  'merchantAccounts?': type('string[] | null').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'promptTimeoutMs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'storeIds?': type('string[] | null').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettingsUpdate = typeof InPersonDonationSettingsUpdateSchema.infer

export const OnlineDonationSettingsUpdateSchema = type({
  'defaultAmount?': type(DonationAmountUpdateSchema)
    .or('null')
    .describe('The default amount for donations.'),
  'donationType?': type(DonationTypeSchema)
    .or('null')
    .describe(
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    ),
  'merchantAccounts?': type('string[] | null').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[] | null').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettingsUpdate = typeof OnlineDonationSettingsUpdateSchema.infer

export const DonationCampaignUpdateSchema = type({
  'accountHolderIds?': type('string[] | null').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'inPerson?': type(InPersonDonationSettingsUpdateSchema)
    .or('null')
    .describe('The settings for in-person donations collected as part of the campaign.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the donation campaign.'),
  'online?': type(OnlineDonationSettingsUpdateSchema)
    .or('null')
    .describe('The settings for online donations collected as part of the campaign.'),
})

export type DonationCampaignUpdate = typeof DonationCampaignUpdateSchema.infer

export const ListDonationCampaignsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'campaigns?': type(DonationCampaignSchema).array().describe('The list of donation campaigns.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
})

export type ListDonationCampaignsResponse = typeof ListDonationCampaignsResponseSchema.infer

export const ListNonprofitsRequestSchema = type({
  accountHolderIds: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The unique identifiers of the account holders to be included in a donation campaign.',
    ),
})

export type ListNonprofitsRequest = typeof ListNonprofitsRequestSchema.infer

export const NonprofitCauseSchema = type({
  bannerUrl: type('string').describe('The URL to the banner of the cause.'),
  description: type('string').describe('The description of the cause.'),
  'id?': type('string').describe(
    'The unique identifier of the cause. This value is generated by Adyen.',
  ),
  locales: type('string[]').describe(
    'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
  ),
  name: type('string').describe('The name of the cause.'),
})

export type NonprofitCause = typeof NonprofitCauseSchema.infer

export const NonprofitSchema = type({
  causes: type(type(NonprofitCauseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The causes that the nonprofit supports.'),
  description: type('string').describe('The description of the nonprofit.'),
  goals: type('string[]').and(type('unknown[] >= 1')).describe('The goals of the nonprofit.'),
  'id?': type('string').describe(
    'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
  ),
  locales: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    ),
  logoUrl: type('string').describe('The URL to the logo of the nonprofit.'),
  name: type('string').describe('The name of the nonprofit.'),
  regions: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  termsAndConditionsUrl: type('string').describe(
    'The URL to the terms and conditions of the nonprofit.',
  ),
  website: type('string').describe('The URL to the website of the nonprofit.'),
})

export type Nonprofit = typeof NonprofitSchema.infer

export const ListNonprofitsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  'nonprofits?': type(NonprofitSchema).array().describe('The supported nonprofit organizations.'),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
})

export type ListNonprofitsResponse = typeof ListNonprofitsResponseSchema.infer

export const ThemeSummarySchema = type({
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The summary for a terminal theme in a list response.')

export type ThemeSummary = typeof ThemeSummarySchema.infer

export const ListThemesResponseSchema = type({
  data: type(ThemeSummarySchema).array().describe('The list of themes for the requested page.'),
  hasNextPage: type('boolean').describe(
    'Indicates whether there are more themes after the current page.',
  ),
}).describe(
  'The response with the paginated list of terminal themes containing the metadata of the themes.',
)

export type ListThemesResponse = typeof ListThemesResponseSchema.infer

export const ThemeAssetSchema = type({
  model: type('string').describe(
    'The terminal model that the asset is for. Must be one of the supported terminal models.',
  ),
  type: type('string').describe(
    'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
  ),
  url: type('string').describe(
    'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
  ),
}).describe('A single asset within a terminal theme, with a CDN URL.')

export type ThemeAsset = typeof ThemeAssetSchema.infer

export const ThemeUpdateRequestSchema = type({
  'mode?': type("'dark' | 'light'").describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  'name?': type('string | null').describe(
    'The name of the theme. Must be unique per account within the same company context.',
  ),
}).describe('The request body for updating the metadata of a terminal theme.')

export type ThemeUpdateRequest = typeof ThemeUpdateRequestSchema.infer

export const ThemeWithAssetDetailsSchema = type({
  assets: type(ThemeAssetSchema)
    .array()
    .describe(
      'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
    ),
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing full terminal theme details including asset CDN URLs.')

export type ThemeWithAssetDetails = typeof ThemeWithAssetDetailsSchema.infer

export const UpdateThemeResponseSchema = type({
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing the updated terminal theme details.')

export type UpdateThemeResponse = typeof UpdateThemeResponseSchema.infer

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

export const getCompaniesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListCompanyResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const getCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'packageName?': 'string',
      'versionCode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AndroidAppsResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  response: { '~standard': UploadAndroidAppResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AndroidAppSchema['~standard'] },
})

export const patchCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ReprocessAndroidAppResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'certificateName?': 'string',
    })['~standard'],
  },
  response: { '~standard': AndroidCertificatesResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  response: { '~standard': UploadAndroidCertificateResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListCompanyApiCredentialsResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': CreateCompanyApiCredentialRequestSchema['~standard'] },
  response: { '~standard': CreateCompanyApiCredentialResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
  response: { '~standard': CompanyApiCredentialSchema['~standard'] },
})

export const patchCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
  json: { '~standard': UpdateCompanyApiCredentialRequestSchema['~standard'] },
  response: { '~standard': CompanyApiCredentialSchema['~standard'] },
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': AllowedOriginsResponseSchema['~standard'] },
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
    json: { '~standard': AllowedOriginSchema['~standard'] },
    response: { '~standard': AllowedOriginSchema['~standard'] },
  })

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: {
      '~standard': type({ companyId: 'string', apiCredentialId: 'string', originId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': AllowedOriginSchema['~standard'] },
  })

export const deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: {
      '~standard': type({ companyId: 'string', apiCredentialId: 'string', originId: 'string' })[
        '~standard'
      ],
    },
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': GenerateApiKeyResponseSchema['~standard'] },
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: { '~standard': type({ companyId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': GenerateClientKeyResponseSchema['~standard'] },
  })

export const getCompaniesCompanyIdBillingEntitiesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': BillingEntitiesResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdMerchantsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListMerchantResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ShippingLocationsResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': ShippingLocationSchema['~standard'] },
  response: { '~standard': ShippingLocationSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalActionsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExternalTerminalActionsResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalActionsActionIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', actionId: 'string' })['~standard'] },
  response: { '~standard': ExternalTerminalActionSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const patchCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  json: { '~standard': LogoSchema['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalModelsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  response: { '~standard': TerminalModelsResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'customerOrderReference?': 'string',
      'status?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TerminalOrdersResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': TerminalOrderRequestSchema['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', orderId: 'string' })['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const patchCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', orderId: 'string' })['~standard'] },
  json: { '~standard': TerminalOrderRequestSchema['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const postCompaniesCompanyIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', orderId: 'string' })['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalProductsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      country: 'string',
      'terminalModelId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TerminalProductsResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const patchCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': TerminalSettingsSchema['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const getCompaniesCompanyIdUsersHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCompanyUsersResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdUsersHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': CreateCompanyUserRequestSchema['~standard'] },
  response: { '~standard': CreateCompanyUserResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': CompanyUserSchema['~standard'] },
})

export const patchCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', userId: 'string' })['~standard'] },
  json: { '~standard': UpdateCompanyUserRequestSchema['~standard'] },
  response: { '~standard': CompanyUserSchema['~standard'] },
})

export const getCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListWebhooksResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': CreateCompanyWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', webhookId: 'string' })['~standard'] },
})

export const patchCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', webhookId: 'string' })['~standard'] },
  json: { '~standard': UpdateCompanyWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', webhookId: 'string' })['~standard'] },
  response: { '~standard': GenerateHmacKeyResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdWebhooksWebhookIdTestHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', webhookId: 'string' })['~standard'] },
  json: { '~standard': TestCompanyWebhookRequestSchema['~standard'] },
  response: { '~standard': TestWebhookResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdCampaignManagementHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': DonationCampaignRequestSchema['~standard'] },
  response: { '~standard': DonationCampaignSchema['~standard'] },
})

export const getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdHandler =
  defineHandler({
    param: { '~standard': type({ companyId: 'string', accountHolderId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'status?': 'string',
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      })['~standard'],
    },
    response: { '~standard': ListDonationCampaignsResponseSchema['~standard'] },
  })

export const deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', donationCampaignId: 'string' })['~standard'] },
})

export const patchCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', donationCampaignId: 'string' })['~standard'] },
  json: { '~standard': DonationCampaignUpdateSchema['~standard'] },
  response: { '~standard': DonationCampaignSchema['~standard'] },
})

export const postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusHandler =
  defineHandler({
    param: {
      '~standard': type({
        companyId: 'string',
        donationCampaignId: 'string',
        status: CampaignStatusTransitionSchema,
      })['~standard'],
    },
    response: { '~standard': DonationCampaignSchema['~standard'] },
  })

export const getCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The unique identifier of the company account.'),
    })['~standard'],
  },
  response: { '~standard': CertificateSearchResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The unique identifier of the company account.'),
    })['~standard'],
  },
  json: { '~standard': ClientCertificateRequestSchema['~standard'] },
  response: { '~standard': ClientCertificateWithChainSchema['~standard'] },
})

export const postCompaniesCompanyIdNonprofitsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'searchTerm?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'goal?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ListNonprofitsRequestSchema['~standard'] },
  response: { '~standard': ListNonprofitsResponseSchema['~standard'] },
})

export const getCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10000',
        ),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThemesResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': CreateThemeRequestSchema['~standard'] },
  response: { '~standard': CreateThemeResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdTerminalThemesUnapplyHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
})

export const getCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ThemeWithAssetDetailsSchema['~standard'] },
})

export const deleteCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
})

export const patchCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ThemeUpdateRequestSchema['~standard'] },
  response: { '~standard': UpdateThemeResponseSchema['~standard'] },
})

export const postCompaniesCompanyIdTerminalThemesIdApplyHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
  form: { '~standard': AssetUploadRequestSchema['~standard'] },
  response: { '~standard': ThemeAssetSchema['~standard'] },
})

export const deleteCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
  form: { '~standard': AssetUploadRequestSchema['~standard'] },
  response: { '~standard': ThemeAssetSchema['~standard'] },
})

export const getMeHandler = defineHandler({
  response: { '~standard': MeApiCredentialSchema['~standard'] },
})

export const getMeAllowedOriginsHandler = defineHandler({
  response: { '~standard': AllowedOriginsResponseSchema['~standard'] },
})

export const postMeAllowedOriginsHandler = defineHandler({
  json: { '~standard': CreateAllowedOriginRequestSchema['~standard'] },
  response: { '~standard': AllowedOriginSchema['~standard'] },
})

export const getMeAllowedOriginsOriginIdHandler = defineHandler({
  param: { '~standard': type({ originId: 'string' })['~standard'] },
  response: { '~standard': AllowedOriginSchema['~standard'] },
})

export const deleteMeAllowedOriginsOriginIdHandler = defineHandler({
  param: { '~standard': type({ originId: 'string' })['~standard'] },
})

export const postMeGenerateClientKeyHandler = defineHandler({
  response: { '~standard': GenerateClientKeyResponseSchema['~standard'] },
})

export const getMerchantsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListMerchantResponseSchema['~standard'] },
})

export const postMerchantsHandler = defineHandler({
  json: { '~standard': CreateMerchantRequestSchema['~standard'] },
  response: { '~standard': CreateMerchantResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': MerchantSchema['~standard'] },
})

export const postMerchantsMerchantIdActivateHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': RequestActivationResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListMerchantApiCredentialsResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': CreateMerchantApiCredentialRequestSchema['~standard'] },
  response: { '~standard': CreateApiCredentialResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
  response: { '~standard': ApiCredentialSchema['~standard'] },
})

export const patchMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
  json: { '~standard': UpdateMerchantApiCredentialRequestSchema['~standard'] },
  response: { '~standard': ApiCredentialSchema['~standard'] },
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': AllowedOriginsResponseSchema['~standard'] },
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
    json: { '~standard': AllowedOriginSchema['~standard'] },
    response: { '~standard': AllowedOriginSchema['~standard'] },
  })

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': AllowedOriginSchema['~standard'] },
  })

export const deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' })[
        '~standard'
      ],
    },
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': GenerateApiKeyResponseSchema['~standard'] },
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', apiCredentialId: 'string' })['~standard'] },
    response: { '~standard': GenerateClientKeyResponseSchema['~standard'] },
  })

export const getMerchantsMerchantIdBillingEntitiesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': BillingEntitiesResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'storeId?': 'string',
      'businessLineId?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaymentMethodResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': PaymentMethodSetupInfoSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', paymentMethodId: 'string' })['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', paymentMethodId: 'string' })['~standard'] },
  json: { '~standard': UpdatePaymentMethodInfoSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', paymentMethodId: 'string' })['~standard'] },
    json: { '~standard': ApplePayInfoSchema['~standard'] },
  })

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', paymentMethodId: 'string' })['~standard'] },
    response: { '~standard': ApplePayResponseInfoSchema['~standard'] },
  })

export const getMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': PayoutSettingsResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': PayoutSettingsRequestSchema['~standard'] },
  response: { '~standard': PayoutSettingsSchema['~standard'] },
})

export const getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', payoutSettingsId: 'string' })['~standard'] },
  response: { '~standard': PayoutSettingsSchema['~standard'] },
})

export const deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', payoutSettingsId: 'string' })['~standard'] },
})

export const patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', payoutSettingsId: 'string' })['~standard'] },
  json: { '~standard': UpdatePayoutSettingsRequestSchema['~standard'] },
  response: { '~standard': PayoutSettingsSchema['~standard'] },
})

export const getMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ShippingLocationsResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': ShippingLocationSchema['~standard'] },
  response: { '~standard': ShippingLocationSchema['~standard'] },
})

export const getMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': SplitConfigurationListSchema['~standard'] },
})

export const postMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': SplitConfigurationSchema['~standard'] },
  response: { '~standard': SplitConfigurationSchema['~standard'] },
})

export const getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({ merchantId: 'string', splitConfigurationId: 'string' })['~standard'],
  },
  response: { '~standard': SplitConfigurationSchema['~standard'] },
})

export const postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({ merchantId: 'string', splitConfigurationId: 'string' })['~standard'],
  },
  json: { '~standard': SplitConfigurationRuleSchema['~standard'] },
  response: { '~standard': SplitConfigurationSchema['~standard'] },
})

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', splitConfigurationId: 'string' })['~standard'],
    },
    response: { '~standard': SplitConfigurationSchema['~standard'] },
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ merchantId: 'string', splitConfigurationId: 'string' })['~standard'],
    },
    json: { '~standard': UpdateSplitConfigurationRequestSchema['~standard'] },
    response: { '~standard': SplitConfigurationSchema['~standard'] },
  },
)

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', splitConfigurationId: 'string', ruleId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': SplitConfigurationSchema['~standard'] },
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', splitConfigurationId: 'string', ruleId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateSplitConfigurationRuleRequestSchema['~standard'] },
    response: { '~standard': SplitConfigurationSchema['~standard'] },
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        merchantId: 'string',
        splitConfigurationId: 'string',
        ruleId: 'string',
        splitLogicId: 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateSplitConfigurationLogicRequestSchema['~standard'] },
    response: { '~standard': SplitConfigurationSchema['~standard'] },
  })

export const getMerchantsMerchantIdStoresHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStoresResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdStoresHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': StoreCreationRequestSchema['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const getMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', reference: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const patchMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', reference: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  json: { '~standard': LogoSchema['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const getMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', reference: 'string' })['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const patchMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', reference: 'string' })['~standard'] },
  json: { '~standard': TerminalSettingsSchema['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const getMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', storeId: 'string' })['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const patchMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', storeId: 'string' })['~standard'] },
  json: { '~standard': UpdateStoreRequestSchema['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const patchMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  json: { '~standard': LogoSchema['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalModelsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': TerminalModelsResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'customerOrderReference?': 'string',
      'status?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TerminalOrdersResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': TerminalOrderRequestSchema['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const patchMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  json: { '~standard': TerminalOrderRequestSchema['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const postMerchantsMerchantIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  response: { '~standard': TerminalOrderSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalProductsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      country: 'string',
      'terminalModelId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TerminalProductsResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const patchMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': TerminalSettingsSchema['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const getMerchantsMerchantIdUsersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMerchantUsersResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdUsersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': CreateMerchantUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', userId: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', userId: 'string' })['~standard'] },
  json: { '~standard': UpdateMerchantUserRequestSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListWebhooksResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': CreateMerchantWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', webhookId: 'string' })['~standard'] },
})

export const patchMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', webhookId: 'string' })['~standard'] },
  json: { '~standard': UpdateMerchantWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', webhookId: 'string' })['~standard'] },
  response: { '~standard': GenerateHmacKeyResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdWebhooksWebhookIdTestHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', webhookId: 'string' })['~standard'] },
  json: { '~standard': TestWebhookRequestSchema['~standard'] },
  response: { '~standard': TestWebhookResponseSchema['~standard'] },
})

export const getMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10000',
        ),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThemesResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  json: { '~standard': CreateThemeRequestSchema['~standard'] },
  response: { '~standard': CreateThemeResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdTerminalThemesUnapplyHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
})

export const getMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ThemeWithAssetDetailsSchema['~standard'] },
})

export const deleteMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
})

export const patchMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  json: { '~standard': ThemeUpdateRequestSchema['~standard'] },
  response: { '~standard': UpdateThemeResponseSchema['~standard'] },
})

export const postMerchantsMerchantIdTerminalThemesIdApplyHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
  form: { '~standard': AssetUploadRequestSchema['~standard'] },
  response: { '~standard': ThemeAssetSchema['~standard'] },
})

export const deleteMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
      model:
        "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
    })['~standard'],
  },
  form: { '~standard': AssetUploadRequestSchema['~standard'] },
  response: { '~standard': ThemeAssetSchema['~standard'] },
})

export const getStoresHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference?': 'string',
      'merchantId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStoresResponseSchema['~standard'] },
})

export const postStoresHandler = defineHandler({
  json: { '~standard': StoreCreationWithMerchantCodeRequestSchema['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const getStoresStoreIdHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const patchStoresStoreIdHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  json: { '~standard': UpdateStoreRequestSchema['~standard'] },
  response: { '~standard': StoreSchema['~standard'] },
})

export const getStoresStoreIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const patchStoresStoreIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  query: { '~standard': type({ model: 'string' })['~standard'] },
  json: { '~standard': LogoSchema['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const getStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const patchStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  json: { '~standard': TerminalSettingsSchema['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const postStoresStoreIdTerminalThemesUnapplyHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
})

export const postStoresStoreIdTerminalThemesIdApplyHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string', id: 'string' })['~standard'] },
})

export const getTerminalsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchQuery?': 'string',
      'otpQuery?': 'string',
      'countries?': 'string',
      'merchantIds?': 'string',
      'storeIds?': 'string',
      'brandModels?': 'string',
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListTerminalsResponseSchema['~standard'] },
})

export const postTerminalsScheduleActionsHandler = defineHandler({
  json: { '~standard': ScheduleTerminalActionsRequestSchema['~standard'] },
  response: { '~standard': ScheduleTerminalActionsResponseSchema['~standard'] },
})

export const postTerminalsTerminalIdReassignHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
  json: { '~standard': TerminalReassignmentRequestSchema['~standard'] },
})

export const getTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const patchTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
  json: { '~standard': LogoSchema['~standard'] },
  response: { '~standard': LogoSchema['~standard'] },
})

export const getTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const patchTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
  json: { '~standard': TerminalSettingsSchema['~standard'] },
  response: { '~standard': TerminalSettingsSchema['~standard'] },
})

export const postTerminalsTerminalIdTerminalThemesUnapplyHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string' })['~standard'] },
})

export const postTerminalsTerminalIdTerminalThemesIdApplyHandler = defineHandler({
  param: { '~standard': type({ terminalId: 'string', id: 'string' })['~standard'] },
})
