import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TransactionDescriptionInfoSchema = v.strictObject({
  doingBusinessAsName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(22)),
      v.description(
        "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['append', 'dynamic', 'fixed']), 'dynamic'),
    v.description(
      'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
    ),
  ),
})

export type TransactionDescriptionInfo = v.InferOutput<typeof TransactionDescriptionInfoSchema>

export const AccelInfoSchema = v.partial(
  v.strictObject({
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type AccelInfo = v.InferOutput<typeof AccelInfoSchema>

export const TransactionDescriptionResponseInfoSchema = v.strictObject({
  doingBusinessAsName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(22)),
      v.description(
        "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['append', 'dynamic', 'fixed']), 'dynamic'),
    v.description(
      'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
    ),
  ),
})

export type TransactionDescriptionResponseInfo = v.InferOutput<
  typeof TransactionDescriptionResponseInfoSchema
>

export const AccelResponseInfoSchema = v.partial(
  v.strictObject({
    networkProcessingMode: v.pipe(
      v.picklist(['auth', 'sale']),
      v.description(
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      ),
    ),
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type AccelResponseInfo = v.InferOutput<typeof AccelResponseInfoSchema>

export const AccelUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type AccelUpdateInfo = v.InferOutput<typeof AccelUpdateInfoSchema>

export const AdditionalCommissionSchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the balance account to which the additional commission is booked.',
      ),
    ),
    fixedAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A fixed commission fee, in minor units.'),
    ),
    variablePercentage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A variable commission fee, in basis points.'),
    ),
  }),
)

export type AdditionalCommission = v.InferOutput<typeof AdditionalCommissionSchema>

export const AdditionalSettingsSchema = v.partial(
  v.strictObject({
    includeEventCodes: v.pipe(
      v.array(v.string()),
      v.description(
        'Object containing list of event codes for which the notification will be sent. ',
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description(
        'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      ),
    ),
  }),
)

export type AdditionalSettings = v.InferOutput<typeof AdditionalSettingsSchema>

export const AdditionalSettingsResponseSchema = v.partial(
  v.strictObject({
    excludeEventCodes: v.pipe(
      v.array(v.string()),
      v.description(
        'Object containing list of event codes for which the notification will not be sent. ',
      ),
    ),
    includeEventCodes: v.pipe(
      v.array(v.string()),
      v.description(
        'Object containing list of event codes for which the notification will be sent. ',
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description(
        'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      ),
    ),
  }),
)

export type AdditionalSettingsResponse = v.InferOutput<typeof AdditionalSettingsResponseSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(v.string(), v.description('The name of the city.')),
    companyName: v.pipe(v.string(), v.description('The name of the company.')),
    country: v.pipe(
      v.string(),
      v.description(
        'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('The postal code.')),
    stateOrProvince: v.pipe(
      v.string(),
      v.description(
        'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      ),
    ),
    streetAddress: v.pipe(
      v.string(),
      v.description('The name of the street, and the house or building number.'),
    ),
    streetAddress2: v.pipe(v.string(), v.description('Additional address details, if any.')),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AffirmInfoSchema = v.strictObject({
  pricePlan: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      ),
    ),
  ),
  supportEmail: v.pipe(
    v.string(),
    v.description('Merchant support email used to manage disputes.'),
  ),
})

export type AffirmInfo = v.InferOutput<typeof AffirmInfoSchema>

export const AffirmResponseInfoSchema = v.partial(
  v.strictObject({ publicApiKey: v.pipe(v.string(), v.description('Affirm public API key')) }),
)

export type AffirmResponseInfo = v.InferOutput<typeof AffirmResponseInfoSchema>

export const AffirmUpdateInfoSchema = v.partial(
  v.strictObject({
    pricePlan: v.pipe(
      v.string(),
      v.description(
        'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      ),
    ),
  }),
)

export type AffirmUpdateInfo = v.InferOutput<typeof AffirmUpdateInfoSchema>

export const AfterpayTouchInfoSchema = v.strictObject({
  supportEmail: v.optional(v.pipe(v.string(), v.description('Support Email'))),
  supportUrl: v.pipe(v.string(), v.description('Support Url')),
})

export type AfterpayTouchInfo = v.InferOutput<typeof AfterpayTouchInfoSchema>

export const AfterpayTouchResponseInfoSchema = v.partial(
  v.strictObject({
    supportEmail: v.pipe(v.string(), v.description('Support Email')),
    supportUrl: v.pipe(v.string(), v.description('Support Url')),
  }),
)

export type AfterpayTouchResponseInfo = v.InferOutput<typeof AfterpayTouchResponseInfoSchema>

export const AlipayPlusInfoSchema = v.partial(
  v.strictObject({
    branchName: v.pipe(
      v.string(),
      v.description('The name of the company branch. Required for TrueMoney.'),
    ),
    merchantMobileAppName: v.pipe(
      v.string(),
      v.description('The name of your mobile app. Required for TrueMoney.'),
    ),
    productServiceDescription: v.pipe(
      v.string(),
      v.description('The description of the product or service. Required for TrueMoney.'),
    ),
    settlementCurrencyCode: v.pipe(
      v.string(),
      v.description('The currency used for settlement. Defaults to USD.'),
    ),
  }),
)

export type AlipayPlusInfo = v.InferOutput<typeof AlipayPlusInfoSchema>

export const AlipayPlusResponseInfoSchema = v.partial(
  v.strictObject({
    settlementCurrencyCode: v.pipe(v.string(), v.description('The currency used for settlement.')),
  }),
)

export type AlipayPlusResponseInfo = v.InferOutput<typeof AlipayPlusResponseInfoSchema>

export const LinksElementSchema = v.partial(v.object({ href: v.string() }))

export type LinksElement = v.InferOutput<typeof LinksElementSchema>

export const LinksSchema = v.strictObject({
  self: v.pipe(LinksElementSchema, v.description('Link to the resource itself.')),
})

export type Links = v.InferOutput<typeof LinksSchema>

export const AllowedOriginSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources linked to the allowed origin.')),
  ),
  domain: v.pipe(
    v.string(),
    v.description('Domain of the allowed origin.'),
    v.metadata({ examples: ['https://adyen.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of the allowed origin.'))),
})

export type AllowedOrigin = v.InferOutput<typeof AllowedOriginSchema>

export const AllowedOriginsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(v.array(AllowedOriginSchema), v.description('List of allowed origins.')),
  }),
)

export type AllowedOriginsResponse = v.InferOutput<typeof AllowedOriginsResponseSchema>

export const AmexInfoSchema = v.strictObject({
  midNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description(
        'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
      ),
    ),
  ),
  reuseMidNumber: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
    ),
  ),
  serviceLevel: v.pipe(
    v.picklist(['noContract', 'gatewayContract', 'paymentDesignatorContract']),
    v.description(
      'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
    ),
  ),
})

export type AmexInfo = v.InferOutput<typeof AmexInfoSchema>

export const AmexResponseInfoSchema = v.partial(
  v.strictObject({
    midNumber: v.pipe(v.string(), v.description('Merchant ID (MID) number.')),
    reuseMidNumber: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
      ),
    ),
    serviceLevel: v.pipe(
      v.string(),
      v.description(
        ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      ),
    ),
  }),
)

export type AmexResponseInfo = v.InferOutput<typeof AmexResponseInfoSchema>

export const AmountSchema = v.strictObject({
  currency: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  ),
  value: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  ),
})

export type Amount = v.InferOutput<typeof AmountSchema>

export const AncvInfoSchema = v.strictObject({
  shopId: v.pipe(
    v.pipe(v.string(), v.regex(/^[19][0-9]{7}$/), v.codePoints(8)),
    v.description(
      'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    ),
  ),
})

export type AncvInfo = v.InferOutput<typeof AncvInfoSchema>

export const AncvResponseInfoSchema = v.partial(
  v.strictObject({
    shopId: v.pipe(
      v.string(),
      v.description(
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
      ),
    ),
  }),
)

export type AncvResponseInfo = v.InferOutput<typeof AncvResponseInfoSchema>

export const AndroidAppErrorSchema = v.partial(
  v.strictObject({
    errorCode: v.pipe(
      v.string(),
      v.description(
        'The error code of the Android app with the `status` of either **error** or **invalid**.',
      ),
    ),
    terminalModels: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of payment terminal models to which the returned `errorCode` applies.',
      ),
    ),
  }),
)

export type AndroidAppError = v.InferOutput<typeof AndroidAppErrorSchema>

export const AndroidAppSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The description that was provided when uploading the app. The description is not shown on the terminal.',
      ),
    ),
  ),
  errorCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The error code of the Android app with the `status` of either **error** or **invalid**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  errors: v.optional(
    v.pipe(v.array(AndroidAppErrorSchema), v.description('The list of errors of the Android app.')),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the app.')),
  label: v.optional(
    v.pipe(v.string(), v.description('The app name that is shown on the terminal.')),
  ),
  packageName: v.optional(
    v.pipe(v.string(), v.description('The package name that uniquely identifies the Android app.')),
  ),
  status: v.pipe(
    v.picklist(['archived', 'error', 'invalid', 'processing', 'ready']),
    v.description(
      'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
    ),
  ),
  versionCode: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The version number of the app.'),
    ),
  ),
  versionName: v.optional(
    v.pipe(v.string(), v.description('The app version number that is shown on the terminal.')),
  ),
})

export type AndroidApp = v.InferOutput<typeof AndroidAppSchema>

export const AndroidAppsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(AndroidAppSchema),
      v.description('Apps uploaded for Android payment terminals.'),
    ),
  }),
)

export type AndroidAppsResponse = v.InferOutput<typeof AndroidAppsResponseSchema>

export const AndroidCertificateSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description that was provided when uploading the certificate.'),
    ),
  ),
  extension: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the certificate.')),
  name: v.optional(
    v.pipe(v.string(), v.description('The file name of the certificate. For example, **mycert**.')),
  ),
  notAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the certificate stops to be valid.'),
    ),
  ),
  notBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the certificate starts to be valid.'),
    ),
  ),
  status: v.optional(v.pipe(v.string(), v.description('The status of the certificate.'))),
})

export type AndroidCertificate = v.InferOutput<typeof AndroidCertificateSchema>

export const AndroidCertificatesResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(AndroidCertificateSchema),
      v.description('Uploaded Android certificates for Android payment terminals.'),
    ),
  }),
)

export type AndroidCertificatesResponse = v.InferOutput<typeof AndroidCertificatesResponseSchema>

export const ApiCredentialLinksSchema = v.strictObject({
  allowedOrigins: v.optional(v.pipe(LinksElementSchema, v.description('List of allowed origins.'))),
  company: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'Company account that the API credential is linked to. Only present for company-level webhooks.',
      ),
    ),
  ),
  generateApiKey: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. ',
      ),
    ),
  ),
  generateClientKey: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours.',
      ),
    ),
  ),
  merchant: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'The merchant account that the API credential is linked to. Only present for merchant-level API credentials.',
      ),
    ),
  ),
  self: v.pipe(LinksElementSchema, v.description('Link to the resource itself.')),
})

export type ApiCredentialLinks = v.InferOutput<typeof ApiCredentialLinksSchema>

export const ApiCredentialSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      ApiCredentialLinksSchema,
      v.description('References to resources linked to the API credential.'),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    ),
  ),
  allowedIpAddresses: v.pipe(
    v.array(v.string()),
    v.description(
      'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    ),
  ),
  allowedOrigins: v.optional(
    v.pipe(
      v.array(AllowedOriginSchema),
      v.description(
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      ),
    ),
  ),
  clientKey: v.pipe(
    v.string(),
    v.description(
      'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Description of the API credential.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the API credential.')),
  roles: v.pipe(
    v.array(v.string()),
    v.description(
      'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    ),
  ),
  subjectDN: v.optional(
    v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
  ),
  username: v.pipe(
    v.string(),
    v.description(
      'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    ),
  ),
})

export type ApiCredential = v.InferOutput<typeof ApiCredentialSchema>

export const ApplePayInfoSchema = v.strictObject({
  domains: v.pipe(
    v.array(v.string()),
    v.description(
      'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    ),
  ),
})

export type ApplePayInfo = v.InferOutput<typeof ApplePayInfoSchema>

export const ApplePayResponseInfoSchema = v.partial(
  v.strictObject({
    domains: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
      ),
    ),
  }),
)

export type ApplePayResponseInfo = v.InferOutput<typeof ApplePayResponseInfoSchema>

export const AssociatedPaymentMethodSchema = v.strictObject({
  enabled: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    ),
  ),
  id: v.pipe(v.string(), v.description('The identifier of the payment method.')),
  type: v.pipe(
    v.string(),
    v.description(
      'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    ),
  ),
})

export type AssociatedPaymentMethod = v.InferOutput<typeof AssociatedPaymentMethodSchema>

export const BcmcInfoSchema = v.partial(
  v.strictObject({
    enableBcmcMobile: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      ),
    ),
  }),
)

export type BcmcInfo = v.InferOutput<typeof BcmcInfoSchema>

export const BcmcResponseInfoSchema = v.partial(
  v.strictObject({
    enableBcmcMobile: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type BcmcResponseInfo = v.InferOutput<typeof BcmcResponseInfoSchema>

export const BcmcUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type BcmcUpdateInfo = v.InferOutput<typeof BcmcUpdateInfoSchema>

export const BoncardInfoSchema = v.strictObject({
  terminalId: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9]{6,10}$/), v.minCodePoints(6), v.maxCodePoints(10)),
    v.description(
      'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    ),
  ),
})

export type BoncardInfo = v.InferOutput<typeof BoncardInfoSchema>

export const BoncardResponseInfoSchema = v.partial(
  v.strictObject({
    terminalId: v.pipe(
      v.string(),
      v.description(
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      ),
    ),
  }),
)

export type BoncardResponseInfo = v.InferOutput<typeof BoncardResponseInfoSchema>

export const BoncardUpdateInfoSchema = v.partial(
  v.strictObject({
    terminalId: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9]{6,10}$/), v.minCodePoints(6), v.maxCodePoints(10)),
      v.description(
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      ),
    ),
  }),
)

export type BoncardUpdateInfo = v.InferOutput<typeof BoncardUpdateInfoSchema>

export const BillingEntitySchema = v.partial(
  v.strictObject({
    address: v.pipe(AddressSchema, v.description('The address details of the billing entity.')),
    email: v.pipe(v.string(), v.description('The email address of the billing entity.')),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The unique name of the billing entity.')),
    taxId: v.pipe(v.string(), v.description('The tax number of the billing entity.')),
  }),
)

export type BillingEntity = v.InferOutput<typeof BillingEntitySchema>

export const BillingEntitiesResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(BillingEntitySchema),
      v.description('List of legal entities that can be used for the billing of orders.'),
    ),
  }),
)

export type BillingEntitiesResponse = v.InferOutput<typeof BillingEntitiesResponseSchema>

export const CardholderReceiptSchema = v.partial(
  v.strictObject({
    headerForAuthorizedReceipt: v.pipe(
      v.string(),
      v.description(
        'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
      ),
    ),
  }),
)

export type CardholderReceipt = v.InferOutput<typeof CardholderReceiptSchema>

export const CarnetInfoSchema = v.partial(
  v.strictObject({
    addMccAcronym: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type CarnetInfo = v.InferOutput<typeof CarnetInfoSchema>

export const CarnetResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type CarnetResponseInfo = v.InferOutput<typeof CarnetResponseInfoSchema>

export const CartesBancairesInfoSchema = v.strictObject({
  siret: v.pipe(v.string(), v.description('Cartes Bancaires SIRET. Format: 14 digits.')),
  transactionDescription: v.optional(
    v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  ),
})

export type CartesBancairesInfo = v.InferOutput<typeof CartesBancairesInfoSchema>

export const CartesBancairesResponseInfoSchema = v.partial(
  v.strictObject({
    siret: v.pipe(v.string(), v.description('Cartes Bancaires SIRET. Format: 14 digits.')),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type CartesBancairesResponseInfo = v.InferOutput<typeof CartesBancairesResponseInfoSchema>

export const CartesBancairesUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type CartesBancairesUpdateInfo = v.InferOutput<typeof CartesBancairesUpdateInfoSchema>

export const CashAppUpdateInfoSchema = v.partial(
  v.strictObject({
    logoUrl: v.pipe(
      v.string(),
      v.description('The URL of the logo image shown in Cash App checkout next to payments.'),
    ),
    merchantName: v.pipe(
      v.string(),
      v.description('The merchant display name shown in Cash App checkout.'),
    ),
  }),
)

export type CashAppUpdateInfo = v.InferOutput<typeof CashAppUpdateInfoSchema>

export const ClearpayInfoSchema = v.strictObject({
  supportUrl: v.pipe(v.string(), v.description('Support Url')),
})

export type ClearpayInfo = v.InferOutput<typeof ClearpayInfoSchema>

export const ClearpayResponseInfoSchema = v.partial(
  v.strictObject({ supportUrl: v.pipe(v.string(), v.description('Support Url')) }),
)

export type ClearpayResponseInfo = v.InferOutput<typeof ClearpayResponseInfoSchema>

export const CommissionSchema = v.partial(
  v.strictObject({
    fixedAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A fixed commission fee, in minor units.'),
    ),
    variablePercentage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A variable commission fee, in basis points.'),
    ),
  }),
)

export type Commission = v.InferOutput<typeof CommissionSchema>

export const CompanyLinksSchema = v.strictObject({
  apiCredentials: v.optional(LinksElementSchema),
  self: v.pipe(LinksElementSchema, v.description('Link to the resource itself.')),
  users: v.optional(LinksElementSchema),
  webhooks: v.optional(LinksElementSchema),
})

export type CompanyLinks = v.InferOutput<typeof CompanyLinksSchema>

export const DataCenterSchema = v.partial(
  v.strictObject({
    livePrefix: v.pipe(
      v.string(),
      v.description(
        'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
      ),
    ),
  }),
)

export type DataCenter = v.InferOutput<typeof DataCenterSchema>

export const CompanySchema = v.partial(
  v.strictObject({
    _links: v.pipe(
      CompanyLinksSchema,
      v.description('References to resources connected with this company.'),
    ),
    dataCenters: v.pipe(
      v.array(DataCenterSchema),
      v.description(
        'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Your description for the company account, maximum 300 characters'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the company account.')),
    name: v.pipe(v.string(), v.description('The legal or trading name of the company.')),
    reference: v.pipe(v.string(), v.description('Your reference to the account')),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      ),
    ),
  }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const CompanyApiCredentialSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      ApiCredentialLinksSchema,
      v.description('References to resources linked to the API credential.'),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    ),
  ),
  allowedIpAddresses: v.pipe(
    v.array(v.string()),
    v.description(
      'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    ),
  ),
  allowedOrigins: v.optional(
    v.pipe(
      v.array(AllowedOriginSchema),
      v.description(
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      ),
    ),
  ),
  associatedMerchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
      ),
    ),
  ),
  clientKey: v.pipe(
    v.string(),
    v.description(
      'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Description of the API credential.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the API credential.')),
  roles: v.pipe(
    v.array(v.string()),
    v.description(
      'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    ),
  ),
  subjectDN: v.optional(
    v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
  ),
  username: v.pipe(
    v.string(),
    v.description(
      'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    ),
  ),
})

export type CompanyApiCredential = v.InferOutput<typeof CompanyApiCredentialSchema>

export const NameSchema = v.strictObject({
  firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
  lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
})

export type Name = v.InferOutput<typeof NameSchema>

export const CompanyUserSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources connected with this user.')),
  ),
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  active: v.optional(v.pipe(v.boolean(), v.description('Indicates whether this user is active.'))),
  apps: v.optional(
    v.pipe(v.array(v.string()), v.description('Set of apps available to this user')),
  ),
  associatedMerchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      ),
    ),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
  name: v.optional(v.pipe(NameSchema, v.description("The user's full name."))),
  roles: v.pipe(
    v.array(v.string()),
    v.description('The list of [roles](https://docs.adyen.com/account/user-roles) for this user.'),
  ),
  timeZoneCode: v.pipe(
    v.string(),
    v.description(
      'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The username for this user.'),
  ),
})

export type CompanyUser = v.InferOutput<typeof CompanyUserSchema>

export const CurrencySchema = v.strictObject({
  amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  currencyCode: v.pipe(
    v.string(),
    v.description(
      'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
    ),
  ),
  maxAmount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  percentage: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
      ),
    ),
  ),
})

export type Currency = v.InferOutput<typeof CurrencySchema>

export const ConfigurationSchema = v.strictObject({
  brand: v.pipe(
    v.string(),
    v.description(
      'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
    ),
  ),
  commercial: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Set to **true** to apply surcharges only to commercial/business cards.'),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
      ),
    ),
  ),
  currencies: v.pipe(
    v.array(CurrencySchema),
    v.description('Currency and percentage or amount of the surcharge.'),
  ),
  sources: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Funding source. Possible values:\n* **Credit**\n* **Debit**'),
    ),
  ),
})

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const UrlSchema = v.partial(
  v.strictObject({
    encrypted: v.pipe(
      v.boolean(),
      v.description('Indicates if the message sent to this URL should be encrypted.'),
    ),
    password: v.pipe(
      v.string(),
      v.description('The password for authentication of the notifications.'),
    ),
    url: v.pipe(v.string(), v.description('The URL in the format: http(s)://domain.com.')),
    username: v.pipe(
      v.string(),
      v.description('The username for authentication of the notifications.'),
    ),
  }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const EventUrlSchema = v.partial(
  v.strictObject({
    eventLocalUrls: v.pipe(
      v.array(UrlSchema),
      v.description(
        'One or more local URLs to send event notifications to when using Terminal API.',
      ),
    ),
    eventPublicUrls: v.pipe(
      v.array(UrlSchema),
      v.description(
        'One or more public URLs to send event notifications to when using Terminal API.',
      ),
    ),
  }),
)

export type EventUrl = v.InferOutput<typeof EventUrlSchema>

export const ConnectivitySchema = v.partial(
  v.strictObject({
    simcardStatus: v.pipe(
      v.picklist(['ACTIVATED', 'INVENTORY']),
      v.description(
        "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
      ),
    ),
    terminalIPAddressURL: v.pipe(
      EventUrlSchema,
      v.description(
        'The list of local and public URLs to send notifications to when using local integrations.',
      ),
    ),
  }),
)

export type Connectivity = v.InferOutput<typeof ConnectivitySchema>

export const ContactSchema = v.partial(
  v.strictObject({
    email: v.pipe(v.string(), v.description("The individual's email address.")),
    firstName: v.pipe(v.string(), v.description("The individual's first name.")),
    infix: v.pipe(v.string(), v.description("The infix in the individual's name, if any.")),
    lastName: v.pipe(v.string(), v.description("The individual's last name.")),
    phoneNumber: v.pipe(
      v.string(),
      v.description(
        "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
      ),
    ),
  }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const CreateAllowedOriginRequestSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources linked to the allowed origin.')),
  ),
  domain: v.pipe(
    v.string(),
    v.description('Domain of the allowed origin.'),
    v.metadata({ examples: ['https://adyen.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of the allowed origin.'))),
})

export type CreateAllowedOriginRequest = v.InferOutput<typeof CreateAllowedOriginRequestSchema>

export const CreateApiCredentialResponseSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      ApiCredentialLinksSchema,
      v.description('References to resources linked to the API credential.'),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    ),
  ),
  allowedIpAddresses: v.pipe(
    v.array(v.string()),
    v.description(
      'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    ),
  ),
  allowedOrigins: v.optional(
    v.pipe(
      v.array(AllowedOriginSchema),
      v.description(
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      ),
    ),
  ),
  apiKey: v.pipe(v.string(), v.description('The API key for the API credential that was created.')),
  clientKey: v.pipe(
    v.string(),
    v.description(
      'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Description of the API credential.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the API credential.')),
  password: v.pipe(
    v.string(),
    v.description('The password for the API credential that was created.'),
  ),
  roles: v.pipe(
    v.array(v.string()),
    v.description(
      'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    ),
  ),
  subjectDN: v.optional(
    v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
  ),
  username: v.pipe(
    v.string(),
    v.description(
      'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    ),
  ),
})

export type CreateApiCredentialResponse = v.InferOutput<typeof CreateApiCredentialResponseSchema>

export const CreateCompanyApiCredentialRequestSchema = v.partial(
  v.strictObject({
    allowedOrigins: v.pipe(
      v.array(v.string()),
      v.description(
        'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      ),
    ),
    associatedMerchantAccounts: v.pipe(
      v.array(v.string()),
      v.description('List of merchant accounts that the API credential has access to.'),
    ),
    description: v.pipe(v.string(), v.description('Description of the API credential.')),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      ),
    ),
  }),
)

export type CreateCompanyApiCredentialRequest = v.InferOutput<
  typeof CreateCompanyApiCredentialRequestSchema
>

export const CreateCompanyApiCredentialResponseSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      ApiCredentialLinksSchema,
      v.description('References to resources linked to the API credential.'),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    ),
  ),
  allowedIpAddresses: v.pipe(
    v.array(v.string()),
    v.description(
      'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    ),
  ),
  allowedOrigins: v.optional(
    v.pipe(
      v.array(AllowedOriginSchema),
      v.description(
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      ),
    ),
  ),
  apiKey: v.pipe(v.string(), v.description('The API key for the API credential that was created.')),
  associatedMerchantAccounts: v.pipe(
    v.array(v.string()),
    v.description('List of merchant accounts that the API credential has access to.'),
  ),
  clientKey: v.pipe(
    v.string(),
    v.description(
      'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Description of the API credential.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the API credential.')),
  password: v.pipe(
    v.string(),
    v.description('The password for the API credential that was created.'),
  ),
  roles: v.pipe(
    v.array(v.string()),
    v.description(
      'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    ),
  ),
  subjectDN: v.optional(
    v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
  ),
  username: v.pipe(
    v.string(),
    v.description(
      'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    ),
  ),
})

export type CreateCompanyApiCredentialResponse = v.InferOutput<
  typeof CreateCompanyApiCredentialResponseSchema
>

export const CreateCompanyUserRequestSchema = v.strictObject({
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  associatedMerchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      ),
    ),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  loginMethod: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      ),
    ),
  ),
  name: v.pipe(
    NameSchema,
    v.description("The user's full name.\n\nAllowed length: 1—80 characters."),
  ),
  roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      ),
    ),
  ),
  timeZoneCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      ),
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  ),
})

export type CreateCompanyUserRequest = v.InferOutput<typeof CreateCompanyUserRequestSchema>

export const CreateCompanyUserResponseSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources connected with this user.')),
  ),
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  active: v.optional(v.pipe(v.boolean(), v.description('Indicates whether this user is active.'))),
  apps: v.optional(
    v.pipe(v.array(v.string()), v.description('Set of apps available to this user')),
  ),
  associatedMerchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      ),
    ),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
  name: v.optional(v.pipe(NameSchema, v.description("The user's full name."))),
  roles: v.pipe(
    v.array(v.string()),
    v.description('The list of [roles](https://docs.adyen.com/account/user-roles) for this user.'),
  ),
  timeZoneCode: v.pipe(
    v.string(),
    v.description(
      'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The username for this user.'),
  ),
})

export type CreateCompanyUserResponse = v.InferOutput<typeof CreateCompanyUserResponseSchema>

export const CreateCompanyWebhookRequestSchema = v.strictObject({
  acceptsExpiredCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsSelfSignedCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsUntrustedRootCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    ),
  ),
  additionalSettings: v.optional(
    v.pipe(
      AdditionalSettingsSchema,
      v.description(
        'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      ),
    ),
  ),
  communicationFormat: v.pipe(
    v.picklist(['http', 'json', 'soap']),
    v.description(
      'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
    ),
    v.metadata({ examples: ['soap'] }),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
  ),
  encryptionProtocol: v.optional(
    v.pipe(
      v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
      v.description(
        'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
      ),
      v.metadata({ examples: ['TLSv1.2'] }),
    ),
  ),
  filterMerchantAccountType: v.pipe(
    v.picklist(['allAccounts', 'excludeAccounts', 'includeAccounts']),
    v.description(
      'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
    ),
  ),
  filterMerchantAccounts: v.pipe(
    v.array(v.string()),
    v.description(
      'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
    ),
  ),
  networkType: v.optional(
    v.pipe(
      v.picklist(['local', 'public']),
      v.description(
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      ),
    ),
  ),
  password: v.optional(v.pipe(v.string(), v.description('Password to access the webhook URL.'))),
  populateSoapActionHeader: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    ),
    v.metadata({ examples: ['http://www.adyen.com'] }),
  ),
  username: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Username to access the webhook URL.'),
    ),
  ),
})

export type CreateCompanyWebhookRequest = v.InferOutput<typeof CreateCompanyWebhookRequestSchema>

export const CreateMerchantApiCredentialRequestSchema = v.partial(
  v.strictObject({
    allowedOrigins: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of the API credential.')),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      ),
    ),
  }),
)

export type CreateMerchantApiCredentialRequest = v.InferOutput<
  typeof CreateMerchantApiCredentialRequestSchema
>

export const CreateMerchantRequestSchema = v.strictObject({
  businessLineId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
      ),
    ),
  ),
  companyId: v.pipe(v.string(), v.description('The unique identifier of the company account.')),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the merchant account, maximum 300 characters.'),
    ),
  ),
  legalEntityId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
      ),
    ),
  ),
  pricingPlan: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
      ),
    ),
  ),
  salesChannels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('List of sales channels that the merchant will process payments with'),
    ),
  ),
})

export type CreateMerchantRequest = v.InferOutput<typeof CreateMerchantRequestSchema>

export const CreateMerchantResponseSchema = v.partial(
  v.strictObject({
    businessLineId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
      ),
    ),
    companyId: v.pipe(v.string(), v.description('The unique identifier of the company account.')),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the merchant account, maximum 300 characters.'),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
      ),
    ),
    legalEntityId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
      ),
    ),
    pricingPlan: v.pipe(
      v.string(),
      v.description(
        'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
      ),
    ),
    reference: v.pipe(v.string(), v.description('Your reference for the merchant account.')),
  }),
)

export type CreateMerchantResponse = v.InferOutput<typeof CreateMerchantResponseSchema>

export const CreateMerchantUserRequestSchema = v.strictObject({
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  loginMethod: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      ),
    ),
  ),
  name: v.pipe(
    NameSchema,
    v.description("The user's full name.\n\nAllowed length: 1—80 characters."),
  ),
  roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      ),
    ),
  ),
  timeZoneCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      ),
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  ),
})

export type CreateMerchantUserRequest = v.InferOutput<typeof CreateMerchantUserRequestSchema>

export const CreateMerchantWebhookRequestSchema = v.strictObject({
  acceptsExpiredCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsSelfSignedCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsUntrustedRootCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    ),
  ),
  additionalSettings: v.optional(
    v.pipe(
      AdditionalSettingsSchema,
      v.description(
        'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      ),
    ),
  ),
  communicationFormat: v.pipe(
    v.picklist(['http', 'json', 'soap']),
    v.description(
      'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
    ),
    v.metadata({ examples: ['soap'] }),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
  ),
  encryptionProtocol: v.optional(
    v.pipe(
      v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
      v.description(
        'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
      ),
      v.metadata({ examples: ['TLSv1.2'] }),
    ),
  ),
  networkType: v.optional(
    v.pipe(
      v.picklist(['local', 'public']),
      v.description(
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      ),
    ),
  ),
  password: v.optional(v.pipe(v.string(), v.description('Password to access the webhook URL.'))),
  populateSoapActionHeader: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    ),
    v.metadata({ examples: ['http://www.adyen.com'] }),
  ),
  username: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Username to access the webhook URL.'),
    ),
  ),
})

export type CreateMerchantWebhookRequest = v.InferOutput<typeof CreateMerchantWebhookRequestSchema>

export const CreateUserResponseSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources connected with this user.')),
  ),
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  active: v.optional(v.pipe(v.boolean(), v.description('Indicates whether this user is active.'))),
  apps: v.optional(
    v.pipe(v.array(v.string()), v.description('Set of apps available to this user')),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
  name: v.optional(v.pipe(NameSchema, v.description("The user's full name."))),
  roles: v.pipe(
    v.array(v.string()),
    v.description('The list of [roles](https://docs.adyen.com/account/user-roles) for this user.'),
  ),
  timeZoneCode: v.pipe(
    v.string(),
    v.description(
      'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The username for this user.'),
  ),
})

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const CupResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type CupResponseInfo = v.InferOutput<typeof CupResponseInfoSchema>

export const CustomNotificationSchema = v.partial(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    eventCode: v.pipe(
      v.string(),
      v.description(
        'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
      ),
    ),
    eventDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
      ),
    ),
    merchantReference: v.pipe(
      v.string(),
      v.description('Your reference for the custom test notification.'),
    ),
    paymentMethod: v.pipe(
      v.string(),
      v.description(
        'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
      ),
    ),
    reason: v.pipe(v.string(), v.description('A description of what caused the notification.')),
    success: v.pipe(
      v.boolean(),
      v.description(
        'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
      ),
    ),
  }),
)

export type CustomNotification = v.InferOutput<typeof CustomNotificationSchema>

export const DccSchema = v.partial(
  v.strictObject({
    enableDcc: v.pipe(
      v.boolean(),
      v.description(
        'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
      ),
    ),
  }),
)

export type Dcc = v.InferOutput<typeof DccSchema>

export const DinersInfoSchema = v.strictObject({
  midNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(14)),
      v.description(
        'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
      ),
    ),
  ),
  reuseMidNumber: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
    ),
  ),
  serviceLevel: v.optional(
    v.pipe(
      v.picklist(['noContract', 'gatewayContract']),
      v.description(
        'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      ),
    ),
  ),
  transactionDescription: v.optional(
    v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  ),
})

export type DinersInfo = v.InferOutput<typeof DinersInfoSchema>

export const DinersResponseInfoSchema = v.partial(
  v.strictObject({
    midNumber: v.pipe(v.string(), v.description('MID (Merchant ID) number.')),
    reuseMidNumber: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
      ),
    ),
    serviceLevel: v.pipe(
      v.string(),
      v.description(
        'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type DinersResponseInfo = v.InferOutput<typeof DinersResponseInfoSchema>

export const DiscoverResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type DiscoverResponseInfo = v.InferOutput<typeof DiscoverResponseInfoSchema>

export const EFTDirectDebitCAResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type EFTDirectDebitCAResponseInfo = v.InferOutput<typeof EFTDirectDebitCAResponseInfoSchema>

export const EbtInfoSchema = v.strictObject({
  fnaNumber: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{7}$/), v.maxCodePoints(7)),
    v.description('Food and Nutrition Administration (FNA) number for EBT.'),
  ),
})

export type EbtInfo = v.InferOutput<typeof EbtInfoSchema>

export const EbtResponseInfoSchema = v.partial(
  v.strictObject({
    fnaNumber: v.pipe(
      v.string(),
      v.description('Food and Nutrition Administration (FNA) number for EBT.'),
    ),
  }),
)

export type EbtResponseInfo = v.InferOutput<typeof EbtResponseInfoSchema>

export const EbtUpdateInfoSchema = v.strictObject({
  fnaNumber: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{7}$/), v.maxCodePoints(7)),
    v.description('Food and Nutrition Administration (FNA) number for EBT.'),
  ),
})

export type EbtUpdateInfo = v.InferOutput<typeof EbtUpdateInfoSchema>

export const EftPosAustraliaResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type EftPosAustraliaResponseInfo = v.InferOutput<typeof EftPosAustraliaResponseInfoSchema>

export const ExternalTerminalActionSchema = v.partial(
  v.strictObject({
    actionType: v.pipe(
      v.string(),
      v.description(
        'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
      ),
    ),
    config: v.pipe(v.string(), v.description('Technical information about the terminal action.')),
    confirmedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the action was carried out.'),
    ),
    id: v.pipe(v.string(), v.description('The unique ID of the terminal action.')),
    result: v.pipe(v.string(), v.description('The result message for the action.')),
    scheduledAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the action was scheduled to happen.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
      ),
    ),
    terminalId: v.pipe(
      v.string(),
      v.description('The unique ID of the terminal that the action applies to.'),
    ),
  }),
)

export type ExternalTerminalAction = v.InferOutput<typeof ExternalTerminalActionSchema>

export const FileSchema = v.strictObject({
  data: v.pipe(
    v.string(),
    v.description('The certificate content converted to a Base64-encoded string.'),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the certificate. Must be unique across Wi-Fi profiles.'),
  ),
})

export type File = v.InferOutput<typeof FileSchema>

export const ForceRebootDetailsSchema = v.strictObject({
  type: v.pipe(
    v.optional(v.literal('ForceReboot'), 'ForceReboot'),
    v.description(
      'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
    ),
  ),
})

export type ForceRebootDetails = v.InferOutput<typeof ForceRebootDetailsSchema>

export const GenerateApiKeyResponseSchema = v.strictObject({
  apiKey: v.pipe(v.string(), v.description('The generated API key.')),
})

export type GenerateApiKeyResponse = v.InferOutput<typeof GenerateApiKeyResponseSchema>

export const GenerateClientKeyResponseSchema = v.strictObject({
  clientKey: v.pipe(v.string(), v.description('Generated client key')),
})

export type GenerateClientKeyResponse = v.InferOutput<typeof GenerateClientKeyResponseSchema>

export const GenerateHmacKeyResponseSchema = v.strictObject({
  hmacKey: v.pipe(v.string(), v.description('The HMAC key generated for this webhook.')),
})

export type GenerateHmacKeyResponse = v.InferOutput<typeof GenerateHmacKeyResponseSchema>

export const GenericPmWithTdiInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type GenericPmWithTdiInfo = v.InferOutput<typeof GenericPmWithTdiInfoSchema>

export const GenericPmWithTdiUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type GenericPmWithTdiUpdateInfo = v.InferOutput<typeof GenericPmWithTdiUpdateInfoSchema>

export const GirocardResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type GirocardResponseInfo = v.InferOutput<typeof GirocardResponseInfoSchema>

export const GivexInfoSchema = v.strictObject({
  currencyCode: v.pipe(
    v.string(),
    v.description('The three-character ISO currency code, such as **EUR**.'),
  ),
  password: v.pipe(v.string(), v.description('The password provided by the acquirer.')),
  paymentFlow: v.pipe(
    v.picklist(['Ecommerce', 'POS']),
    v.description('The sales channel used for the payment.'),
  ),
  username: v.pipe(v.string(), v.description('The username provided by the acquirer.')),
})

export type GivexInfo = v.InferOutput<typeof GivexInfoSchema>

export const GivexResponseInfoSchema = v.partial(
  v.strictObject({
    currencyCode: v.pipe(v.string(), v.description('The three-character ISO currency code')),
    password: v.pipe(v.string(), v.description('The password provided by the acquirer.')),
    paymentFlow: v.pipe(v.string(), v.description('The sales channel used for the payment.')),
    username: v.pipe(v.string(), v.description('The username provided by the acquirer.')),
  }),
)

export type GivexResponseInfo = v.InferOutput<typeof GivexResponseInfoSchema>

export const GooglePayInfoSchema = v.strictObject({
  merchantId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(20)),
    v.description(
      'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    ),
  ),
  reuseMerchantId: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
      ),
    ),
  ),
})

export type GooglePayInfo = v.InferOutput<typeof GooglePayInfoSchema>

export const GooglePayResponseInfoSchema = v.partial(
  v.strictObject({
    merchantId: v.pipe(v.string(), v.description('Google Pay [Merchant ID]')),
    reuseMerchantId: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
      ),
    ),
  }),
)

export type GooglePayResponseInfo = v.InferOutput<typeof GooglePayResponseInfoSchema>

export const GratuitySchema = v.partial(
  v.strictObject({
    allowCustomAmount: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
      ),
    ),
    currency: v.pipe(v.string(), v.description('The currency that the tipping settings apply to.')),
    predefinedTipEntries: v.pipe(
      v.array(v.string()),
      v.description(
        'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
      ),
    ),
    usePredefinedTipEntries: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
      ),
    ),
  }),
)

export type Gratuity = v.InferOutput<typeof GratuitySchema>

export const HardwareSchema = v.partial(
  v.strictObject({
    displayMaximumBackLight: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The brightness of the display when the terminal is being used, expressed as a percentage.',
      ),
    ),
    resetTotalsHour: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      ),
    ),
    restartHour: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      ),
    ),
  }),
)

export type Hardware = v.InferOutput<typeof HardwareSchema>

export const HomeScreenSettingsSchema = v.partial(
  v.strictObject({
    hideNavigationBar: v.pipe(v.boolean(), v.description('Hide/show the navigation bar.')),
    showPaymentsMenu: v.pipe(v.boolean(), v.description('Show/hide the payments menu.')),
    showSettingsMenu: v.pipe(v.boolean(), v.description('Show/hide the settings menu.')),
  }),
)

export type HomeScreenSettings = v.InferOutput<typeof HomeScreenSettingsSchema>

export const IdNameSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The identifier of the terminal model.')),
    name: v.pipe(v.string(), v.description('The name of the terminal model.')),
  }),
)

export type IdName = v.InferOutput<typeof IdNameSchema>

export const IdealResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type IdealResponseInfo = v.InferOutput<typeof IdealResponseInfoSchema>

export const InstallAndroidAppDetailsSchema = v.strictObject({
  appId: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the app to be installed.')),
  ),
  type: v.pipe(
    v.optional(v.literal('InstallAndroidApp'), 'InstallAndroidApp'),
    v.description('Type of terminal action: Install an Android app.'),
  ),
})

export type InstallAndroidAppDetails = v.InferOutput<typeof InstallAndroidAppDetailsSchema>

export const InstallAndroidCertificateDetailsSchema = v.strictObject({
  certificateId: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the certificate to be installed.')),
  ),
  type: v.pipe(
    v.optional(v.literal('InstallAndroidCertificate'), 'InstallAndroidCertificate'),
    v.description('Type of terminal action: Install an Android certificate.'),
  ),
})

export type InstallAndroidCertificateDetails = v.InferOutput<
  typeof InstallAndroidCertificateDetailsSchema
>

export const InstalledAPKsSchema = v.partial(
  v.strictObject({
    confirmationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the app was installed.'),
    ),
    packageName: v.pipe(v.string(), v.description('The package name of the app.')),
    versionName: v.pipe(v.string(), v.description('The version name of the app.')),
  }),
)

export type InstalledAPKs = v.InferOutput<typeof InstalledAPKsSchema>

export const InteracCardResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type InteracCardResponseInfo = v.InferOutput<typeof InteracCardResponseInfoSchema>

export const InvalidFieldSchema = v.object({
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
})

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const JCBInfoSchema = v.strictObject({
  midNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(14)),
      v.description(
        'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
      ),
    ),
  ),
  reuseMidNumber: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
    ),
  ),
  serviceLevel: v.optional(
    v.pipe(
      v.picklist(['noContract', 'gatewayContract', 'paymentDesignatorContract']),
      v.description(
        'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
      ),
    ),
  ),
  transactionDescription: v.optional(
    v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  ),
})

export type JCBInfo = v.InferOutput<typeof JCBInfoSchema>

export const JCBResponseInfoSchema = v.partial(
  v.strictObject({
    midNumber: v.pipe(v.string(), v.description('MID (Merchant ID) number.')),
    reuseMidNumber: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
      ),
    ),
    serviceLevel: v.pipe(
      v.string(),
      v.description('Specifies the service level (settlement type) of this payment method.'),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type JCBResponseInfo = v.InferOutput<typeof JCBResponseInfoSchema>

export const JSONObjectSchema = v.object({})

export type JSONObject = v.InferOutput<typeof JSONObjectSchema>

export const JapaneseLocalizedAddressFieldsSchema = v.strictObject({
  building: v.optional(
    v.pipe(
      v.string(),
      v.description('The building name, floor, and room number (建物名・階・部屋番号).'),
    ),
  ),
  city: v.pipe(
    v.string(),
    v.description('The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.'),
  ),
  district: v.optional(v.pipe(v.string(), v.description('The town or locality  (町域 / 町名).'))),
  line1: v.pipe(
    v.string(),
    v.description(
      'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    ),
  ),
  postalCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
      ),
    ),
  ),
  prefecture: v.pipe(
    v.string(),
    v.description(
      'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    ),
  ),
})

export type JapaneseLocalizedAddressFields = v.InferOutput<
  typeof JapaneseLocalizedAddressFieldsSchema
>

export const JapaneseLocalizedAddressSchema = v.strictObject({
  fields: v.pipe(
    JapaneseLocalizedAddressFieldsSchema,
    v.description('The address fields in the specified character set.'),
  ),
  script: v.pipe(
    v.optional(v.picklist(['ja-Kana', 'ja-Hani']), 'ja-Kana'),
    v.description(
      'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    ),
  ),
})

export type JapaneseLocalizedAddress = v.InferOutput<typeof JapaneseLocalizedAddressSchema>

export const KeySchema = v.partial(
  v.strictObject({
    identifier: v.pipe(v.string(), v.description('The unique identifier of the shared key.')),
    passphrase: v.pipe(
      v.string(),
      v.description(
        'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
      ),
    ),
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The version number of the shared key.'),
    ),
  }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KioskModeSettingsSchema = v.partial(
  v.strictObject({
    allowedAppsInKioskMode: v.pipe(
      v.array(v.string()),
      v.description('List of package names for apps allowed to run in kiosk mode.'),
    ),
    kioskAppOnStartup: v.pipe(
      v.string(),
      v.description(
        'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
      ),
    ),
  }),
)

export type KioskModeSettings = v.InferOutput<typeof KioskModeSettingsSchema>

export const KlarnaInfoSchema = v.strictObject({
  autoCapture: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
      ),
    ),
  ),
  disputeEmail: v.pipe(v.string(), v.description('The email address for disputes.')),
  region: v.pipe(
    v.picklist(['NA', 'EU', 'CH', 'AU']),
    v.description('The region of operation. For example, **NA**, **EU**, **CH**, **AU**.'),
  ),
  supportEmail: v.pipe(v.string(), v.description('The email address of merchant support.')),
})

export type KlarnaInfo = v.InferOutput<typeof KlarnaInfoSchema>

export const KlarnaResponseInfoSchema = v.partial(
  v.strictObject({
    autoCapture: v.pipe(
      v.boolean(),
      v.description(
        'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
      ),
    ),
    disputeEmail: v.pipe(v.string(), v.description('The email address for disputes.')),
    region: v.pipe(v.picklist(['AU', 'CH', 'EU', 'NA']), v.description('The region of operation.')),
    supportEmail: v.pipe(v.string(), v.description('The email address of merchant support.')),
  }),
)

export type KlarnaResponseInfo = v.InferOutput<typeof KlarnaResponseInfoSchema>

export const PaginationLinksSchema = v.object({
  first: v.pipe(LinksElementSchema, v.description('The first page.')),
  last: v.pipe(LinksElementSchema, v.description('The last page.')),
  next: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description('The next page. Only present if there is a next page.'),
    ),
  ),
  prev: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description('The previous page. Only present if there is a previous page.'),
    ),
  ),
  self: v.pipe(LinksElementSchema, v.description('The current page.')),
})

export type PaginationLinks = v.InferOutput<typeof PaginationLinksSchema>

export const ListCompanyApiCredentialsResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(
    v.pipe(v.array(CompanyApiCredentialSchema), v.description('The list of API credentials.')),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListCompanyApiCredentialsResponse = v.InferOutput<
  typeof ListCompanyApiCredentialsResponseSchema
>

export const ListCompanyResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(v.pipe(v.array(CompanySchema), v.description('The list of companies.'))),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListCompanyResponse = v.InferOutput<typeof ListCompanyResponseSchema>

export const ListCompanyUsersResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(v.pipe(v.array(CompanyUserSchema), v.description('The list of users.'))),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListCompanyUsersResponse = v.InferOutput<typeof ListCompanyUsersResponseSchema>

export const ListExternalTerminalActionsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(ExternalTerminalActionSchema),
      v.description('The list of terminal actions.'),
    ),
  }),
)

export type ListExternalTerminalActionsResponse = v.InferOutput<
  typeof ListExternalTerminalActionsResponseSchema
>

export const ListMerchantApiCredentialsResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(
    v.pipe(v.array(ApiCredentialSchema), v.description('The list of API credentials.')),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListMerchantApiCredentialsResponse = v.InferOutput<
  typeof ListMerchantApiCredentialsResponseSchema
>

export const MerchantLinksSchema = v.strictObject({
  apiCredentials: v.optional(LinksElementSchema),
  self: v.pipe(LinksElementSchema, v.description('Link to the resource itself.')),
  users: v.optional(LinksElementSchema),
  webhooks: v.optional(LinksElementSchema),
})

export type MerchantLinks = v.InferOutput<typeof MerchantLinksSchema>

export const MerchantSchema = v.partial(
  v.strictObject({
    _links: v.pipe(
      MerchantLinksSchema,
      v.description('References to resources connected with this merchant.'),
    ),
    captureDelay: v.pipe(
      v.string(),
      v.description(
        'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
      ),
    ),
    companyId: v.pipe(
      v.string(),
      v.description('The unique identifier of the company account this merchant belongs to'),
    ),
    dataCenters: v.pipe(
      v.array(DataCenterSchema),
      v.description(
        'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      ),
    ),
    defaultShopperInteraction: v.pipe(
      v.string(),
      v.description(
        'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Your description for the merchant account, maximum 300 characters'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the merchant account.')),
    merchantCity: v.pipe(
      v.string(),
      v.description('The city where the legal entity of this merchant account is registered.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the legal entity associated with the merchant account.'),
    ),
    pricingPlan: v.pipe(
      v.string(),
      v.description(
        "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
      ),
    ),
    primarySettlementCurrency: v.pipe(
      v.string(),
      v.description(
        'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
      ),
    ),
    reference: v.pipe(v.string(), v.description('Reference of the merchant account.')),
    shopWebAddress: v.pipe(
      v.string(),
      v.description('The URL for the ecommerce website used with this merchant account.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      ),
    ),
  }),
)

export type Merchant = v.InferOutput<typeof MerchantSchema>

export const ListMerchantResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(
    v.pipe(v.array(MerchantSchema), v.description('The list of merchant accounts.')),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListMerchantResponse = v.InferOutput<typeof ListMerchantResponseSchema>

export const UserSchema = v.strictObject({
  _links: v.optional(
    v.pipe(LinksSchema, v.description('References to resources connected with this user.')),
  ),
  accountGroups: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
  ),
  active: v.optional(v.pipe(v.boolean(), v.description('Indicates whether this user is active.'))),
  apps: v.optional(
    v.pipe(v.array(v.string()), v.description('Set of apps available to this user')),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user.')),
  id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
  name: v.optional(v.pipe(NameSchema, v.description("The user's full name."))),
  roles: v.pipe(
    v.array(v.string()),
    v.description('The list of [roles](https://docs.adyen.com/account/user-roles) for this user.'),
  ),
  timeZoneCode: v.pipe(
    v.string(),
    v.description(
      'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    ),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The username for this user.'),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const ListMerchantUsersResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(v.pipe(v.array(UserSchema), v.description('The list of users.'))),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListMerchantUsersResponse = v.InferOutput<typeof ListMerchantUsersResponseSchema>

export const StoreLocationSchema = v.strictObject({
  city: v.optional(v.pipe(v.string(), v.description('The name of the city.'))),
  country: v.pipe(
    v.string(),
    v.description(
      'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  ),
  line1: v.optional(v.pipe(v.string(), v.description('The street address.'))),
  line2: v.optional(v.pipe(v.string(), v.description('Second address line.'))),
  line3: v.optional(v.pipe(v.string(), v.description('Third address line.'))),
  postalCode: v.optional(v.pipe(v.string(), v.description('The postal code.'))),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      ),
    ),
  ),
})

export type StoreLocation = v.InferOutput<typeof StoreLocationSchema>

export const LocalShopperStatementSchema = v.strictObject({
  script: v.pipe(
    v.string(),
    v.description(
      'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    ),
  ),
  value: v.pipe(
    v.string(),
    v.description(
      'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
    ),
  ),
})

export type LocalShopperStatement = v.InferOutput<typeof LocalShopperStatementSchema>

export const LocalStoreNameSchema = v.strictObject({
  script: v.pipe(
    v.string(),
    v.description(
      'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    ),
  ),
  value: v.pipe(
    v.string(),
    v.description(
      'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
    ),
  ),
})

export type LocalStoreName = v.InferOutput<typeof LocalStoreNameSchema>

export const LocalizedInformationSchema = v.strictObject({
  localShopperStatement: v.pipe(
    v.array(LocalShopperStatementSchema),
    v.description(
      'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    ),
  ),
  localStoreName: v.optional(
    v.pipe(
      v.array(LocalStoreNameSchema),
      v.description(
        'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
      ),
    ),
  ),
  localizedAddress: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([
            JapaneseLocalizedAddressSchema,
            v.object({ script: v.picklist(['ja-Kana', 'ja-Hani']) }),
          ]),
        ]),
      ),
      v.description(
        'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
      ),
    ),
  ),
})

export type LocalizedInformation = v.InferOutput<typeof LocalizedInformationSchema>

export const StoreSplitConfigurationSchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
      ),
    ),
    splitConfigurationId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
      ),
    ),
  }),
)

export type StoreSplitConfiguration = v.InferOutput<typeof StoreSplitConfigurationSchema>

export const SubMerchantDataSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(320)),
    v.description("The email associated with the sub-merchant's account."),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
    ),
  ),
  mcc: v.pipe(
    v.string(),
    v.description(
      "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
    ),
  ),
})

export type SubMerchantData = v.InferOutput<typeof SubMerchantDataSchema>

export const StoreSchema = v.partial(
  v.strictObject({
    _links: v.pipe(LinksSchema, v.description('Reference to resources connected with the store.')),
    address: v.pipe(StoreLocationSchema, v.description('The address of the store.')),
    businessLineIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      ),
    ),
    description: v.pipe(v.string(), v.description('The description of the store.')),
    externalReferenceId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the store. This value is generated by Adyen.'),
    ),
    localizedInformation: v.pipe(
      LocalizedInformationSchema,
      v.description('The localized information of the store.'),
    ),
    merchantId: v.pipe(
      v.string(),
      v.description('The unique identifier of the merchant account that the store belongs to.'),
    ),
    phoneNumber: v.pipe(
      v.string(),
      v.description(
        "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
      ),
    ),
    shopperStatement: v.pipe(
      v.string(),
      v.description(
        "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
      ),
    ),
    splitConfiguration: v.pipe(
      StoreSplitConfigurationSchema,
      v.description(
        'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'closed', 'inactive']),
      v.description(
        'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
      ),
    ),
    subMerchantData: v.pipe(
      SubMerchantDataSchema,
      v.description(
        'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      ),
    ),
  }),
)

export type Store = v.InferOutput<typeof StoreSchema>

export const ListStoresResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(v.pipe(v.array(StoreSchema), v.description('List of stores'))),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListStoresResponse = v.InferOutput<typeof ListStoresResponseSchema>

export const TerminalReassignmentTargetSchema = v.strictObject({
  companyId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the company account to which the terminal is reassigned.',
      ),
    ),
  ),
  inventory: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
    ),
  ),
  merchantId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the merchant account to which the terminal is reassigned.',
      ),
    ),
  ),
  storeId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the store to which the terminal is reassigned.'),
    ),
  ),
})

export type TerminalReassignmentTarget = v.InferOutput<typeof TerminalReassignmentTargetSchema>

export const TerminalAssignmentSchema = v.strictObject({
  companyId: v.pipe(
    v.string(),
    v.description('The unique identifier of the company account to which terminal is assigned.'),
  ),
  merchantId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the merchant account to which terminal is assigned.'),
    ),
  ),
  reassignmentTarget: v.optional(
    v.pipe(
      TerminalReassignmentTargetSchema,
      v.description('Indicates where the terminal is in the process of being reassigned to.'),
    ),
  ),
  status: v.pipe(
    v.picklist(['boarded', 'deployed', 'inventory', 'reassignmentInProgress']),
    v.description(
      'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
    ),
  ),
  storeId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the store to which terminal is assigned.'),
    ),
  ),
})

export type TerminalAssignment = v.InferOutput<typeof TerminalAssignmentSchema>

export const TerminalConnectivityBluetoothSchema = v.partial(
  v.strictObject({
    ipAddress: v.pipe(v.string(), v.description("The terminal's Bluetooth IP address.")),
    macAddress: v.pipe(v.string(), v.description("The terminal's Bluetooth MAC address.")),
  }),
)

export type TerminalConnectivityBluetooth = v.InferOutput<
  typeof TerminalConnectivityBluetoothSchema
>

export const TerminalConnectivityCellularSchema = v.partial(
  v.strictObject({
    iccid: v.pipe(
      v.string(),
      v.description(
        'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
      ),
    ),
    iccid2: v.pipe(
      v.string(),
      v.description(
        'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
      ),
    ),
    status: v.pipe(
      v.picklist(['activated', 'deactivated', 'deprecated', 'inventory', 'readyForActivation']),
      v.description(
        'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
      ),
    ),
  }),
)

export type TerminalConnectivityCellular = v.InferOutput<typeof TerminalConnectivityCellularSchema>

export const TerminalConnectivityEthernetSchema = v.partial(
  v.strictObject({
    ipAddress: v.pipe(v.string(), v.description("The terminal's ethernet IP address.")),
    linkNegotiation: v.pipe(
      v.string(),
      v.description('The ethernet link negotiation that the terminal uses.'),
    ),
    macAddress: v.pipe(v.string(), v.description("The terminal's ethernet MAC address.")),
  }),
)

export type TerminalConnectivityEthernet = v.InferOutput<typeof TerminalConnectivityEthernetSchema>

export const TerminalConnectivityWifiSchema = v.partial(
  v.strictObject({
    ipAddress: v.pipe(v.string(), v.description("The terminal's IP address in the Wi-Fi network.")),
    macAddress: v.pipe(
      v.string(),
      v.description("The terminal's MAC address in the Wi-Fi network."),
    ),
    ssid: v.pipe(
      v.string(),
      v.description('The SSID of the Wi-Fi network that the terminal is connected to.'),
    ),
  }),
)

export type TerminalConnectivityWifi = v.InferOutput<typeof TerminalConnectivityWifiSchema>

export const TerminalConnectivitySchema = v.partial(
  v.strictObject({
    bluetooth: TerminalConnectivityBluetoothSchema,
    cellular: TerminalConnectivityCellularSchema,
    ethernet: TerminalConnectivityEthernetSchema,
    wifi: TerminalConnectivityWifiSchema,
  }),
)

export type TerminalConnectivity = v.InferOutput<typeof TerminalConnectivitySchema>

export const TerminalSchema = v.partial(
  v.strictObject({
    assignment: v.pipe(
      TerminalAssignmentSchema,
      v.description(
        'Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to.',
      ),
    ),
    cloudDeviceApiEndpoint: v.pipe(
      v.string(),
      v.description(
        'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
      ),
    ),
    connectivity: v.pipe(
      TerminalConnectivitySchema,
      v.description(
        'Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description('The country code of the country where the terminal is located.'),
    ),
    firmwareVersion: v.pipe(
      v.string(),
      v.description('The software release currently in use on the terminal.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the terminal.')),
    installedAPKs: v.pipe(
      v.array(InstalledAPKsSchema),
      v.description('A list of Android apps installed on the terminal.'),
    ),
    lastActivityAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
      ),
    ),
    lastTransactionAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
      ),
    ),
    model: v.pipe(v.string(), v.description('The model name of the terminal.')),
    restartLocalTime: v.pipe(
      v.string(),
      v.description(
        'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
      ),
    ),
    serialNumber: v.pipe(v.string(), v.description('The serial number of the terminal.')),
  }),
)

export type Terminal = v.InferOutput<typeof TerminalSchema>

export const ListTerminalsResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(
    v.pipe(v.array(TerminalSchema), v.description('The list of terminals and their details.')),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListTerminalsResponse = v.InferOutput<typeof ListTerminalsResponseSchema>

export const WebhookLinksSchema = v.strictObject({
  company: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'The company account that the webhook is configured for. Only present for company-level webhooks.',
      ),
    ),
  ),
  generateHmac: v.pipe(LinksElementSchema, v.description('Generate an HMAC key.')),
  merchant: v.optional(
    v.pipe(
      LinksElementSchema,
      v.description(
        'The merchant account that the webhook is configured for. Only present for merchant-level webhooks.',
      ),
    ),
  ),
  self: v.pipe(LinksElementSchema, v.description('Link to the resource itself.')),
  testWebhook: v.pipe(LinksElementSchema, v.description('Test the webhook setup.')),
})

export type WebhookLinks = v.InferOutput<typeof WebhookLinksSchema>

export const WebhookSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      WebhookLinksSchema,
      v.description('References to resources connected with this webhook.'),
    ),
  ),
  acceptsExpiredCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsSelfSignedCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  acceptsUntrustedRootCertificate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      ),
    ),
  ),
  accountReference: v.optional(
    v.pipe(v.string(), v.description('Reference to the account the webook is set on.')),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
    ),
  ),
  additionalSettings: v.optional(
    v.pipe(
      AdditionalSettingsResponseSchema,
      v.description(
        'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      ),
    ),
  ),
  certificateAlias: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
      ),
    ),
  ),
  communicationFormat: v.pipe(
    v.picklist(['http', 'json', 'soap']),
    v.description(
      'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
    ),
    v.metadata({ examples: ['soap'] }),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
  ),
  encryptionProtocol: v.optional(
    v.pipe(
      v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
      v.description(
        'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
      ),
      v.metadata({ examples: ['TLSv1.2'] }),
    ),
  ),
  filterMerchantAccountType: v.optional(
    v.pipe(
      v.picklist(['allAccounts', 'excludeAccounts', 'includeAccounts']),
      v.description(
        'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
      ),
    ),
  ),
  filterMerchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      ),
    ),
  ),
  hasError: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
      ),
    ),
  ),
  hasPassword: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the webhook is password protected.')),
  ),
  hmacKeyCheckValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier for this webhook.'))),
  networkType: v.optional(
    v.pipe(
      v.picklist(['local', 'public']),
      v.description('Network type for Terminal API details webhooks.'),
    ),
  ),
  populateSoapActionHeader: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    ),
    v.metadata({ examples: ['http://www.adyen.com'] }),
  ),
  username: v.optional(v.pipe(v.string(), v.description('Username to access the webhook URL.'))),
})

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ListWebhooksResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  accountReference: v.optional(v.pipe(v.string(), v.description('Reference to the account.'))),
  data: v.optional(
    v.pipe(
      v.array(WebhookSchema),
      v.description('The list of webhooks configured for this account.'),
    ),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListWebhooksResponse = v.InferOutput<typeof ListWebhooksResponseSchema>

export const LocalizationSchema = v.partial(
  v.strictObject({
    language: v.pipe(v.string(), v.description('Language of the terminal.')),
    secondaryLanguage: v.pipe(v.string(), v.description('Secondary language of the terminal.')),
    timezone: v.pipe(v.string(), v.description('The time zone of the terminal.')),
  }),
)

export type Localization = v.InferOutput<typeof LocalizationSchema>

export const LogoSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(350000)),
      v.description(
        'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
      ),
    ),
  }),
)

export type Logo = v.InferOutput<typeof LogoSchema>

export const MCResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type MCResponseInfo = v.InferOutput<typeof MCResponseInfoSchema>

export const MaestroResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type MaestroResponseInfo = v.InferOutput<typeof MaestroResponseInfoSchema>

export const MaestroUSAResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type MaestroUSAResponseInfo = v.InferOutput<typeof MaestroUSAResponseInfoSchema>

export const MeApiCredentialSchema = v.strictObject({
  _links: v.optional(
    v.pipe(
      ApiCredentialLinksSchema,
      v.description('References to resources linked to the API credential.'),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    ),
  ),
  allowedIpAddresses: v.pipe(
    v.array(v.string()),
    v.description(
      'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    ),
  ),
  allowedOrigins: v.optional(
    v.pipe(
      v.array(AllowedOriginSchema),
      v.description(
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      ),
    ),
  ),
  clientKey: v.pipe(
    v.string(),
    v.description(
      'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    ),
  ),
  companyName: v.optional(
    v.pipe(v.string(), v.description('Name of the company linked to the API credential.')),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Description of the API credential.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the API credential.')),
  roles: v.pipe(
    v.array(v.string()),
    v.description(
      'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    ),
  ),
  subjectDN: v.optional(
    v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
  ),
  username: v.pipe(
    v.string(),
    v.description(
      'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    ),
  ),
})

export type MeApiCredential = v.InferOutput<typeof MeApiCredentialSchema>

export const MealVoucherFRInfoSchema = v.strictObject({
  conecsId: v.pipe(v.string(), v.description('Meal Voucher conecsId. Format: digits only')),
  siret: v.pipe(
    v.pipe(v.string(), v.codePoints(14)),
    v.description('Meal Voucher siret. Format: 14 digits.'),
  ),
  subTypes: v.pipe(
    v.array(v.string()),
    v.description(
      'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
    ),
  ),
})

export type MealVoucherFRInfo = v.InferOutput<typeof MealVoucherFRInfoSchema>

export const MealVoucherFRResponseInfoSchema = v.partial(
  v.strictObject({
    conecsId: v.pipe(v.string(), v.description('Meal Voucher conecsId.')),
    siret: v.pipe(v.string(), v.description('Meal Voucher siret.')),
    subTypes: v.pipe(v.array(v.string()), v.description('The list of additional payment methods.')),
  }),
)

export type MealVoucherFRResponseInfo = v.InferOutput<typeof MealVoucherFRResponseInfoSchema>

export const MinorUnitsMonetaryValueSchema = v.partial(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    currencyCode: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
)

export type MinorUnitsMonetaryValue = v.InferOutput<typeof MinorUnitsMonetaryValueSchema>

export const MotoSchema = v.partial(
  v.strictObject({
    enableMoto: v.pipe(v.boolean(), v.description('Enable MOTO transactions.')),
    maxAmount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
      ),
    ),
  }),
)

export type Moto = v.InferOutput<typeof MotoSchema>

export const Name2Schema = v.partial(
  v.strictObject({
    firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
    lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
  }),
)

export type Name2 = v.InferOutput<typeof Name2Schema>

export const NotificationUrlSchema = v.partial(
  v.strictObject({
    localUrls: v.pipe(
      v.array(UrlSchema),
      v.description('One or more local URLs to send notifications to when using Terminal API.'),
    ),
    publicUrls: v.pipe(
      v.array(UrlSchema),
      v.description('One or more public URLs to send notifications to when using Terminal API.'),
    ),
  }),
)

export type NotificationUrl = v.InferOutput<typeof NotificationUrlSchema>

export const NotificationSchema = v.partial(
  v.strictObject({
    category: v.pipe(
      v.picklist(['SaleWakeUp', 'KeyPressed', '']),
      v.description('The type of event notification sent when you select the notification button.'),
    ),
    details: v.pipe(
      v.string(),
      v.description(
        'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
      ),
    ),
    showButton: v.pipe(
      v.boolean(),
      v.description(
        'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The name of the notification button on the terminal screen.'),
    ),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NexoSchema = v.partial(
  v.strictObject({
    displayUrls: v.pipe(
      NotificationUrlSchema,
      v.description(
        'The list of local and public URLs to send display notifications to when using Terminal API.',
      ),
    ),
    encryptionKey: v.pipe(
      KeySchema,
      v.description(
        'The key you share with Adyen to secure local communications when using Terminal API.',
      ),
    ),
    eventUrls: v.pipe(
      EventUrlSchema,
      v.description(
        'The list of local and public URLs to send event notifications to when using Terminal API.',
      ),
    ),
    nexoEventUrls: v.pipe(
      v.array(v.string()),
      v.description('One or more URLs to send event messages to when using Terminal API.'),
      v.metadata({ deprecated: true }),
    ),
    notification: v.pipe(
      NotificationSchema,
      v.description(
        'Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table.',
      ),
    ),
  }),
)

export type Nexo = v.InferOutput<typeof NexoSchema>

export const NyceInfoSchema = v.partial(
  v.strictObject({
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type NyceInfo = v.InferOutput<typeof NyceInfoSchema>

export const NyceResponseInfoSchema = v.partial(
  v.strictObject({
    networkProcessingMode: v.pipe(
      v.picklist(['auth', 'sale']),
      v.description(
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      ),
    ),
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type NyceResponseInfo = v.InferOutput<typeof NyceResponseInfoSchema>

export const NyceUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type NyceUpdateInfo = v.InferOutput<typeof NyceUpdateInfoSchema>

export const OfflineProcessingSchema = v.partial(
  v.strictObject({
    chipFloorLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
)

export type OfflineProcessing = v.InferOutput<typeof OfflineProcessingSchema>

export const OpiSchema = v.partial(
  v.strictObject({
    enablePayAtTable: v.pipe(v.boolean(), v.description('Indicates if Pay at table is enabled.')),
    payAtTableStoreNumber: v.pipe(
      v.string(),
      v.description('The store number to use for Pay at Table.'),
    ),
    payAtTableURL: v.pipe(
      v.string(),
      v.description('The URL and port number used for Pay at Table communication.'),
    ),
  }),
)

export type Opi = v.InferOutput<typeof OpiSchema>

export const OrderItemSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the product.')),
    installments: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of installments for the specified product `id`.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the product.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of items with the specified product `id` included in the order.'),
    ),
  }),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const PasscodesSchema = v.partial(
  v.strictObject({
    adminMenuPin: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(6)),
      v.description('The passcode for the Admin menu and the Settings menu.'),
    ),
    refundPin: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(6)),
      v.description(
        'The passcode for referenced and unreferenced refunds on standalone terminals.',
      ),
    ),
    screenLockPin: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(6)),
      v.description('The passcode to unlock the terminal screen after a timeout.'),
    ),
    txMenuPin: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(6)),
      v.description('The passcode for the Transactions menu.'),
    ),
  }),
)

export type Passcodes = v.InferOutput<typeof PasscodesSchema>

export const PayAtTableSchema = v.partial(
  v.strictObject({
    authenticationMethod: v.pipe(
      v.picklist(['MAGSWIPE', 'MKE']),
      v.description('Allowed authentication methods: Magswipe, Manual Entry.'),
    ),
    enablePayAtTable: v.pipe(v.boolean(), v.description('Enable Pay at table.')),
    paymentInstrument: v.pipe(
      v.nullable(v.picklist(['Cash', 'Card'])),
      v.description(
        'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
      ),
    ),
  }),
)

export type PayAtTable = v.InferOutput<typeof PayAtTableSchema>

export const PayByBankPlaidInfoSchema = v.partial(
  v.strictObject({
    logo: v.pipe(
      v.string(),
      v.description('Merchant logo (max. size 150kB). Format: Base64-encoded string.'),
      v.metadata({ deprecated: true }),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type PayByBankPlaidInfo = v.InferOutput<typeof PayByBankPlaidInfoSchema>

export const PayByBankPlaidResponseInfoSchema = v.partial(
  v.strictObject({
    logo: v.pipe(v.string(), v.description('Merchant logo'), v.metadata({ deprecated: true })),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type PayByBankPlaidResponseInfo = v.InferOutput<typeof PayByBankPlaidResponseInfoSchema>

export const PayByBankPlaidUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type PayByBankPlaidUpdateInfo = v.InferOutput<typeof PayByBankPlaidUpdateInfoSchema>

export const PayMeInfoSchema = v.strictObject({
  displayName: v.pipe(v.string(), v.description('Merchant display name')),
  logo: v.pipe(v.string(), v.description('Merchant logo. Format: Base64-encoded string.')),
  supportEmail: v.pipe(v.string(), v.description('The email address of merchant support.')),
})

export type PayMeInfo = v.InferOutput<typeof PayMeInfoSchema>

export const PayMeResponseInfoSchema = v.partial(
  v.strictObject({
    displayName: v.pipe(v.string(), v.description('Merchant display name')),
    logo: v.pipe(v.string(), v.description('Merchant logo. Format: Base64-encoded string.')),
    supportEmail: v.pipe(v.string(), v.description('The email address of merchant support.')),
  }),
)

export type PayMeResponseInfo = v.InferOutput<typeof PayMeResponseInfoSchema>

export const PayPalInfoSchema = v.strictObject({
  directCapture: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      ),
    ),
  ),
  payerId: v.pipe(
    v.pipe(v.string(), v.codePoints(13)),
    v.description(
      'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    ),
  ),
  subject: v.pipe(v.string(), v.description('Your business email address.')),
})

export type PayPalInfo = v.InferOutput<typeof PayPalInfoSchema>

export const PayPalResponseInfoSchema = v.partial(
  v.strictObject({
    directCapture: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      ),
    ),
    payerId: v.pipe(
      v.pipe(v.string(), v.codePoints(13)),
      v.description(
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
      ),
    ),
    subject: v.pipe(v.string(), v.description('Your business email address.')),
  }),
)

export type PayPalResponseInfo = v.InferOutput<typeof PayPalResponseInfoSchema>

export const PayToInfoSchema = v.strictObject({
  merchantName: v.pipe(
    v.string(),
    v.description('Merchant name displayed to the shopper in the Agreements'),
  ),
  payToPurpose: v.pipe(
    v.string(),
    v.description(
      'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    ),
  ),
})

export type PayToInfo = v.InferOutput<typeof PayToInfoSchema>

export const PayToResponseInfoSchema = v.partial(
  v.strictObject({
    merchantName: v.pipe(
      v.string(),
      v.description('Merchant name displayed to the shopper in the Agreements'),
    ),
    payToPurpose: v.pipe(
      v.string(),
      v.description(
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
      ),
    ),
  }),
)

export type PayToResponseInfo = v.InferOutput<typeof PayToResponseInfoSchema>

export const PaymentSchema = v.partial(
  v.strictObject({
    contactlessCurrency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description(
        'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
      ),
    ),
    hideMinorUnitsInCurrencies: v.pipe(
      v.array(v.string()),
      v.description(
        'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
      ),
    ),
  }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const PixResponseInfoSchema = v.partial(
  v.strictObject({
    allowRecurring: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
      ),
    ),
    allowPayByBank: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
      ),
    ),
  }),
)

export type PixResponseInfo = v.InferOutput<typeof PixResponseInfoSchema>

export const PulseResponseInfoSchema = v.partial(
  v.strictObject({
    networkProcessingMode: v.pipe(
      v.picklist(['auth', 'sale']),
      v.description(
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      ),
    ),
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type PulseResponseInfo = v.InferOutput<typeof PulseResponseInfoSchema>

export const SepaDirectDebitResponseInfoSchema = v.partial(
  v.strictObject({
    creditorId: v.pipe(v.string(), v.description('Creditor id')),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type SepaDirectDebitResponseInfo = v.InferOutput<typeof SepaDirectDebitResponseInfoSchema>

export const SodexoResponseInfoSchema = v.partial(
  v.strictObject({
    merchantContactPhone: v.pipe(v.string(), v.description('Sodexo merchantContactPhone')),
  }),
)

export type SodexoResponseInfo = v.InferOutput<typeof SodexoResponseInfoSchema>

export const SofortResponseInfoSchema = v.partial(
  v.strictObject({
    currencyCode: v.pipe(v.string(), v.description('Sofort currency code. For example, **EUR**.')),
    logo: v.pipe(v.string(), v.description('Sofort logo. Format: Base64-encoded string.')),
  }),
)

export type SofortResponseInfo = v.InferOutput<typeof SofortResponseInfoSchema>

export const StarResponseInfoSchema = v.partial(
  v.strictObject({
    networkProcessingMode: v.pipe(
      v.picklist(['auth', 'sale']),
      v.description(
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      ),
    ),
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type StarResponseInfo = v.InferOutput<typeof StarResponseInfoSchema>

export const SvsResponseInfoSchema = v.partial(
  v.strictObject({
    authorisationMid: v.pipe(
      v.string(),
      v.description('The merchant ID (MID) that the acquirer recognizes you by.'),
    ),
    currencyCode: v.pipe(
      v.string(),
      v.description('The three-character ISO currency code, example **USD**'),
    ),
  }),
)

export type SvsResponseInfo = v.InferOutput<typeof SvsResponseInfoSchema>

export const SwishResponseInfoSchema = v.partial(
  v.strictObject({
    swishNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(10)),
      v.description('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
    ),
  }),
)

export type SwishResponseInfo = v.InferOutput<typeof SwishResponseInfoSchema>

export const TicketResponseInfoSchema = v.partial(
  v.strictObject({ requestorId: v.pipe(v.string(), v.description('Ticket requestorId')) }),
)

export type TicketResponseInfo = v.InferOutput<typeof TicketResponseInfoSchema>

export const TwintResponseInfoSchema = v.partial(
  v.strictObject({
    logo: v.pipe(v.string(), v.description('Twint logo. Format: Base64-encoded string.')),
  }),
)

export type TwintResponseInfo = v.InferOutput<typeof TwintResponseInfoSchema>

export const ValuelinkResponseInfoSchema = v.partial(
  v.strictObject({
    alternateMerchantNumber: v.pipe(v.string(), v.description('Alternate Merchant Number')),
    authorisationMid: v.pipe(v.string(), v.description('Authorisation Mid')),
    pinSupport: v.pipe(
      v.picklist(['PIN', 'NO PIN']),
      v.description('PIN Support. For ecommerce, PIN is required.'),
    ),
    terminalId: v.pipe(v.string(), v.description('Terminal ID')),
  }),
)

export type ValuelinkResponseInfo = v.InferOutput<typeof ValuelinkResponseInfoSchema>

export const VippsResponseInfoSchema = v.partial(
  v.strictObject({
    logo: v.pipe(v.string(), v.description('Vipps logo. Format: Base64-encoded string.')),
    subscriptionCancelUrl: v.pipe(
      v.string(),
      v.description(
        'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      ),
    ),
  }),
)

export type VippsResponseInfo = v.InferOutput<typeof VippsResponseInfoSchema>

export const VisaResponseInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionResponseInfoSchema,
      v.description('Information regarding the transaction description.'),
    ),
  }),
)

export type VisaResponseInfo = v.InferOutput<typeof VisaResponseInfoSchema>

export const WeChatPayResponseInfoSchema = v.partial(
  v.strictObject({
    contactPersonName: v.pipe(
      v.string(),
      v.description('The name of the contact person from merchant support.'),
    ),
    email: v.pipe(v.string(), v.description('The email address of merchant support.')),
  }),
)

export type WeChatPayResponseInfo = v.InferOutput<typeof WeChatPayResponseInfoSchema>

export const WeChatPayPosResponseInfoSchema = v.partial(
  v.strictObject({
    contactPersonName: v.pipe(
      v.string(),
      v.description('The name of the contact person from merchant support.'),
    ),
    email: v.pipe(v.string(), v.description('The email address of merchant support.')),
  }),
)

export type WeChatPayPosResponseInfo = v.InferOutput<typeof WeChatPayPosResponseInfoSchema>

export const PaymentMethodSchema = v.strictObject({
  accel: v.optional(v.pipe(AccelResponseInfoSchema, v.description('**accel** details'))),
  affirm: v.optional(v.pipe(AffirmResponseInfoSchema, v.description('**affirm** details'))),
  afterpayTouch: v.optional(
    v.pipe(AfterpayTouchResponseInfoSchema, v.description('**afterpaytouch** details')),
  ),
  alipayPlus: v.optional(
    v.pipe(AlipayPlusResponseInfoSchema, v.description('**alipay_plus** details')),
  ),
  allowed: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
      ),
    ),
  ),
  amex: v.optional(v.pipe(AmexResponseInfoSchema, v.description('**amex** details'))),
  ancv: v.optional(v.pipe(AncvResponseInfoSchema, v.description('**ancv** details'))),
  applePay: v.optional(v.pipe(ApplePayResponseInfoSchema, v.description('**applepay** details'))),
  associatedPaymentMethods: v.optional(
    v.pipe(
      v.array(AssociatedPaymentMethodSchema),
      v.description('Payment methods that were also updated as part of an associated transition.'),
    ),
  ),
  bcmc: v.optional(v.pipe(BcmcResponseInfoSchema, v.description('**bcmc** (Bancontact) details'))),
  boncard: v.optional(v.pipe(BoncardResponseInfoSchema, v.description('**boncard** details'))),
  businessLineId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      ),
    ),
  ),
  carnet: v.optional(v.pipe(CarnetResponseInfoSchema, v.description('**carnet** details'))),
  cartesBancaires: v.optional(
    v.pipe(CartesBancairesResponseInfoSchema, v.description('**cartesbancaires** details')),
  ),
  clearpay: v.optional(v.pipe(ClearpayResponseInfoSchema, v.description('**clearpay** details'))),
  countries: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      ),
    ),
  ),
  cup: v.optional(
    v.pipe(CupResponseInfoSchema, v.description('**cup** (China Union Pay) details')),
  ),
  currencies: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      ),
    ),
  ),
  customRoutingFlags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The list of custom routing flags to route payment to the intended acquirer.'),
    ),
  ),
  diners: v.optional(v.pipe(DinersResponseInfoSchema, v.description('**diners** details'))),
  discover: v.optional(v.pipe(DiscoverResponseInfoSchema, v.description('**discover** details'))),
  ebt: v.optional(v.pipe(EbtResponseInfoSchema, v.description('**ebt** details'))),
  eft_directdebit_CA: v.optional(
    v.pipe(
      EFTDirectDebitCAResponseInfoSchema,
      v.description('**eft_directdebit_CA** (EFT PAD) details'),
    ),
  ),
  eftpos_australia: v.optional(
    v.pipe(EftPosAustraliaResponseInfoSchema, v.description('**eftpos_australia** details')),
  ),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      ),
    ),
  ),
  girocard: v.optional(v.pipe(GirocardResponseInfoSchema, v.description('**girocard** details'))),
  givex: v.optional(v.pipe(GivexResponseInfoSchema, v.description('**givex** details'))),
  googlePay: v.optional(
    v.pipe(GooglePayResponseInfoSchema, v.description('**googlepay** details')),
  ),
  id: v.pipe(v.string(), v.description('The identifier of the resource.')),
  ideal: v.optional(v.pipe(IdealResponseInfoSchema, v.description('**ideal** details'))),
  interac_card: v.optional(
    v.pipe(InteracCardResponseInfoSchema, v.description('**interac_card** details')),
  ),
  jcb: v.optional(v.pipe(JCBResponseInfoSchema, v.description('**jcb** details'))),
  klarna: v.optional(
    v.pipe(KlarnaResponseInfoSchema, v.description('**klarna** or its variant details')),
  ),
  maestro: v.optional(v.pipe(MaestroResponseInfoSchema, v.description('**maestro** details'))),
  maestro_usa: v.optional(
    v.pipe(MaestroUSAResponseInfoSchema, v.description('**maestro_usa** details')),
  ),
  mc: v.optional(v.pipe(MCResponseInfoSchema, v.description('**mc** details'))),
  mealVoucher_FR: v.optional(
    v.pipe(MealVoucherFRResponseInfoSchema, v.description('**mealVoucher_FR** details')),
  ),
  merchantCategoryCode: v.optional(
    v.pipe(
      v.string(),
      v.description('The Merchant Category Code (MCC) associated with the payment method.'),
    ),
  ),
  mid: v.optional(
    v.pipe(
      v.string(),
      v.description('The Merchant Identifier (MID) associated with the payment method.'),
    ),
  ),
  nyce: v.optional(v.pipe(NyceResponseInfoSchema, v.description('**nyce** details'))),
  paybybank_plaid: v.optional(
    v.pipe(PayByBankPlaidResponseInfoSchema, v.description('**paybybank_plaid** details')),
  ),
  paybybank_plaid_ca: v.optional(
    v.pipe(PayByBankPlaidResponseInfoSchema, v.description('**paybybank_plaid_ca** details')),
  ),
  payme: v.optional(v.pipe(PayMeResponseInfoSchema, v.description('**payme** details'))),
  paypal: v.optional(v.pipe(PayPalResponseInfoSchema, v.description('**paypal** details'))),
  payto: v.optional(v.pipe(PayToResponseInfoSchema, v.description('**payto** details'))),
  pix: v.optional(v.pipe(PixResponseInfoSchema, v.description('**pix** details'))),
  pulse: v.optional(v.pipe(PulseResponseInfoSchema, v.description('**pulse** details'))),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
    ),
  ),
  sepadirectdebit: v.optional(
    v.pipe(SepaDirectDebitResponseInfoSchema, v.description('**sepadirectdebit** details')),
  ),
  shopperInteraction: v.optional(v.pipe(v.string(), v.description('The sales channel.'))),
  sodexo: v.optional(v.pipe(SodexoResponseInfoSchema, v.description('**sodexo** details'))),
  sofort: v.optional(
    v.pipe(
      SofortResponseInfoSchema,
      v.description('Sofort details.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  star: v.optional(v.pipe(StarResponseInfoSchema, v.description('**star** details'))),
  storeIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifier of the store for which to configure the payment method, if any.',
      ),
    ),
  ),
  svs: v.optional(v.pipe(SvsResponseInfoSchema, v.description('**svs** details'))),
  swish: v.optional(
    v.pipe(SwishResponseInfoSchema, v.description('**swish** or its variant details')),
  ),
  ticket: v.optional(
    v.pipe(TicketResponseInfoSchema, v.description('**ticket** (Edenred Brazil) details')),
  ),
  twint: v.optional(v.pipe(TwintResponseInfoSchema, v.description('**twint** details'))),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
      ),
    ),
  ),
  valuelink: v.optional(
    v.pipe(ValuelinkResponseInfoSchema, v.description('**valuelink** details')),
  ),
  verificationStatus: v.optional(
    v.pipe(
      v.picklist(['valid', 'pending', 'invalid', 'rejected']),
      v.description(
        'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
      ),
    ),
  ),
  vipps: v.optional(v.pipe(VippsResponseInfoSchema, v.description('**vipps** details'))),
  visa: v.optional(v.pipe(VisaResponseInfoSchema, v.description('**visa** details'))),
  wechatpay: v.optional(
    v.pipe(WeChatPayResponseInfoSchema, v.description('**wechatpay** details')),
  ),
  wechatpay_pos: v.optional(
    v.pipe(WeChatPayPosResponseInfoSchema, v.description('**wechatpay_pos** details')),
  ),
})

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodResponseSchema = v.strictObject({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  data: v.optional(
    v.pipe(
      v.array(PaymentMethodSchema),
      v.description('The list of supported payment methods and their details.'),
    ),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
  typesWithErrors: v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
        ]),
      ),
      v.description(
        'The payment method types that were not successfully requested and their corresponding errors.',
      ),
    ),
  ),
})

export type PaymentMethodResponse = v.InferOutput<typeof PaymentMethodResponseSchema>

export const PixInfoSchema = v.strictObject({
  allowRecurring: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
    ),
  ),
  allowPayByBank: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
    ),
  ),
})

export type PixInfo = v.InferOutput<typeof PixInfoSchema>

export const PulseInfoSchema = v.partial(
  v.strictObject({
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type PulseInfo = v.InferOutput<typeof PulseInfoSchema>

export const SepaDirectDebitInfoSchema = v.partial(
  v.strictObject({
    creditorId: v.pipe(v.string(), v.description('Creditor id')),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type SepaDirectDebitInfo = v.InferOutput<typeof SepaDirectDebitInfoSchema>

export const SodexoInfoSchema = v.strictObject({
  merchantContactPhone: v.pipe(v.string(), v.description('Sodexo merchantContactPhone')),
})

export type SodexoInfo = v.InferOutput<typeof SodexoInfoSchema>

export const SofortInfoSchema = v.strictObject({
  currencyCode: v.pipe(v.string(), v.description('Sofort currency code. For example, **EUR**.')),
  logo: v.pipe(v.string(), v.description('Sofort logo. Format: Base64-encoded string.')),
})

export type SofortInfo = v.InferOutput<typeof SofortInfoSchema>

export const StarInfoSchema = v.partial(
  v.strictObject({
    processingType: v.pipe(
      v.picklist(['billpay', 'ecom', 'pos']),
      v.description(
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      ),
    ),
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type StarInfo = v.InferOutput<typeof StarInfoSchema>

export const SvsInfoSchema = v.strictObject({
  authorisationMid: v.pipe(
    v.string(),
    v.description('The merchant ID (MID) that the acquirer recognizes you by.'),
  ),
  currencyCode: v.pipe(
    v.string(),
    v.description('The three-character ISO currency code, example **USD**'),
  ),
})

export type SvsInfo = v.InferOutput<typeof SvsInfoSchema>

export const SwishInfoSchema = v.strictObject({
  swishNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(10)),
    v.description('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
  ),
})

export type SwishInfo = v.InferOutput<typeof SwishInfoSchema>

export const TicketInfoSchema = v.partial(
  v.strictObject({ requestorId: v.pipe(v.string(), v.description('Ticket requestorId')) }),
)

export type TicketInfo = v.InferOutput<typeof TicketInfoSchema>

export const TwintInfoSchema = v.strictObject({
  logo: v.pipe(v.string(), v.description('Twint logo. Format: Base64-encoded string.')),
})

export type TwintInfo = v.InferOutput<typeof TwintInfoSchema>

export const ValuelinkInfoSchema = v.strictObject({
  alternateMerchantNumber: v.optional(
    v.pipe(v.string(), v.description('Alternate Merchant Number')),
  ),
  authorisationMid: v.pipe(v.string(), v.description('Authorisation Mid')),
  pinSupport: v.pipe(
    v.picklist(['PIN', 'NO PIN']),
    v.description('PIN Support. For ecommerce, PIN is required.'),
  ),
  terminalId: v.optional(v.pipe(v.string(), v.description('Terminal ID'))),
})

export type ValuelinkInfo = v.InferOutput<typeof ValuelinkInfoSchema>

export const VippsInfoSchema = v.strictObject({
  logo: v.pipe(v.string(), v.description('Vipps logo. Format: Base64-encoded string.')),
  subscriptionCancelUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      ),
    ),
  ),
})

export type VippsInfo = v.InferOutput<typeof VippsInfoSchema>

export const WeChatPayInfoSchema = v.strictObject({
  contactPersonName: v.pipe(
    v.string(),
    v.description('The name of the contact person from merchant support.'),
  ),
  email: v.pipe(v.string(), v.description('The email address of merchant support.')),
})

export type WeChatPayInfo = v.InferOutput<typeof WeChatPayInfoSchema>

export const WeChatPayPosInfoSchema = v.strictObject({
  contactPersonName: v.pipe(
    v.string(),
    v.description('The name of the contact person from merchant support.'),
  ),
  email: v.pipe(v.string(), v.description('The email address of merchant support.')),
})

export type WeChatPayPosInfo = v.InferOutput<typeof WeChatPayPosInfoSchema>

export const PaymentMethodSetupInfoSchema = v.strictObject({
  accel: v.optional(
    v.pipe(AccelInfoSchema, v.description('Details to provide if `type` is **accel**.')),
  ),
  affirm: v.optional(
    v.pipe(AffirmInfoSchema, v.description('Details to provide if `type` is **affirm**.')),
  ),
  afterpayTouch: v.optional(
    v.pipe(
      AfterpayTouchInfoSchema,
      v.description('Details to provide if `type` is **afterpaytouch**.'),
    ),
  ),
  alipayPlus: v.optional(
    v.pipe(AlipayPlusInfoSchema, v.description('Details to provide if `type` is **alipay_plus**.')),
  ),
  amex: v.optional(
    v.pipe(
      AmexInfoSchema,
      v.description(
        'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
      ),
    ),
  ),
  ancv: v.optional(
    v.pipe(AncvInfoSchema, v.description('Details to provide if `type` is **ancv**.')),
  ),
  applePay: v.optional(
    v.pipe(ApplePayInfoSchema, v.description('Details to provide if `type` is **applepay**.')),
  ),
  bcmc: v.optional(
    v.pipe(BcmcInfoSchema, v.description('Details to provide if `type` is **bcmc** (Bancontact).')),
  ),
  boncard: v.optional(
    v.pipe(BoncardInfoSchema, v.description('Details to provide if `type` is **boncard**.')),
  ),
  businessLineId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      ),
    ),
  ),
  carnet: v.optional(
    v.pipe(CarnetInfoSchema, v.description('Details to provide if `type` is **carnet**.')),
  ),
  cartesBancaires: v.optional(
    v.pipe(
      CartesBancairesInfoSchema,
      v.description('Details to provide if `type` is **cartebancaire**.'),
    ),
  ),
  clearpay: v.optional(
    v.pipe(ClearpayInfoSchema, v.description('Details to provide if `type` is **clearpay**.')),
  ),
  countries: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      ),
    ),
  ),
  cup: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description('Details to provide if `type` is **cup** (China Union Pay).'),
    ),
  ),
  currencies: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      ),
    ),
  ),
  customRoutingFlags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The list of custom routing flags to route payment to the intended acquirer.'),
    ),
  ),
  diners: v.optional(
    v.pipe(
      DinersInfoSchema,
      v.description(
        'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
      ),
    ),
  ),
  discover: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description(
        'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
      ),
    ),
  ),
  ebt: v.optional(v.pipe(EbtInfoSchema, v.description('Details to provide if `type` is **ebt**.'))),
  eft_directdebit_CA: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description('Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).'),
    ),
  ),
  eftpos_australia: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description('Details to provide if `type` is **eftpos_australia**.'),
    ),
  ),
  girocard: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description('Details to provide if `type` is **girocard**.'),
    ),
  ),
  givex: v.optional(
    v.pipe(GivexInfoSchema, v.description('Details to provide if `type` is **givex**.')),
  ),
  googlePay: v.optional(
    v.pipe(GooglePayInfoSchema, v.description('Details to provide if `type` is **googlepay**.')),
  ),
  ideal: v.optional(
    v.pipe(GenericPmWithTdiInfoSchema, v.description('Details to provide if `type` is **ideal**.')),
  ),
  interac_card: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description('Details to provide if `type` is **interac_card**.'),
    ),
  ),
  jcb: v.optional(
    v.pipe(
      JCBInfoSchema,
      v.description(
        'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
      ),
    ),
  ),
  klarna: v.optional(
    v.pipe(
      KlarnaInfoSchema,
      v.description(
        'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
      ),
    ),
  ),
  maestro: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description(
        'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
      ),
    ),
  ),
  maestro_usa: v.optional(
    v.pipe(
      GenericPmWithTdiInfoSchema,
      v.description(
        'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
      ),
    ),
  ),
  mc: v.optional(
    v.pipe(GenericPmWithTdiInfoSchema, v.description('Details to provide if `type` is **mc**.')),
  ),
  mealVoucher_FR: v.optional(
    v.pipe(
      MealVoucherFRInfoSchema,
      v.description('Details to provide if `type` is **mealVoucher_FR**.'),
    ),
  ),
  nyce: v.optional(
    v.pipe(NyceInfoSchema, v.description('Details to provide if `type` is **nyce**.')),
  ),
  paybybank_plaid: v.optional(
    v.pipe(
      PayByBankPlaidInfoSchema,
      v.description('Details to provide if `type` is **paybybank_plaid**.'),
    ),
  ),
  paybybank_plaid_ca: v.optional(
    v.pipe(
      PayByBankPlaidInfoSchema,
      v.description('Details to provide if `type` is **paybybank_plaid_ca**.'),
    ),
  ),
  payme: v.optional(
    v.pipe(PayMeInfoSchema, v.description('Details to provide if `type` is **payme**.')),
  ),
  paypal: v.optional(
    v.pipe(PayPalInfoSchema, v.description('Details to provide if `type` is **paypal**.')),
  ),
  payto: v.optional(
    v.pipe(PayToInfoSchema, v.description('Details to provide if `type` is **payto**.')),
  ),
  pix: v.optional(v.pipe(PixInfoSchema, v.description('Details to provide if `type` is **pix**.'))),
  pulse: v.optional(
    v.pipe(PulseInfoSchema, v.description('Details to provide if `type` is **pulse**.')),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
    ),
  ),
  sepadirectdebit: v.optional(
    v.pipe(
      SepaDirectDebitInfoSchema,
      v.description('Details to provide if `type` is **sepadirectdebit**.'),
    ),
  ),
  shopperInteraction: v.optional(
    v.pipe(
      v.picklist(['eCommerce', 'pos', 'moto', 'contAuth']),
      v.description(
        'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
      ),
    ),
  ),
  sodexo: v.optional(
    v.pipe(SodexoInfoSchema, v.description('Details to provide if `type` is **sodexo**.')),
  ),
  sofort: v.optional(
    v.pipe(SofortInfoSchema, v.description('Sofort details.'), v.metadata({ deprecated: true })),
  ),
  star: v.optional(
    v.pipe(StarInfoSchema, v.description('Details to provide if `type` is **star**.')),
  ),
  storeIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifier of the store for which to configure the payment method, if any.',
      ),
    ),
  ),
  svs: v.optional(v.pipe(SvsInfoSchema, v.description('Details to provide if `type` is **svs**.'))),
  swish: v.optional(
    v.pipe(
      SwishInfoSchema,
      v.description(
        "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
      ),
    ),
  ),
  ticket: v.optional(
    v.pipe(
      TicketInfoSchema,
      v.description('Details to provide if `type` is **ticket** (Edenred Brazil).'),
    ),
  ),
  twint: v.optional(
    v.pipe(TwintInfoSchema, v.description('Details to provide if `type` is **twint**.')),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    ),
  ),
  valuelink: v.optional(
    v.pipe(ValuelinkInfoSchema, v.description('Details to provide if `type` is **valuelink**.')),
  ),
  vipps: v.optional(
    v.pipe(VippsInfoSchema, v.description('Details to provide if `type` is **vipps**.')),
  ),
  visa: v.optional(
    v.pipe(GenericPmWithTdiInfoSchema, v.description('Details to provide if `type` is **visa**.')),
  ),
  wechatpay: v.optional(
    v.pipe(WeChatPayInfoSchema, v.description('Details to provide if `type` is **wechatpay**.')),
  ),
  wechatpay_pos: v.optional(
    v.pipe(
      WeChatPayPosInfoSchema,
      v.description('Details to provide if `type` is **wechatpay_pos**.'),
    ),
  ),
})

export type PaymentMethodSetupInfo = v.InferOutput<typeof PaymentMethodSetupInfoSchema>

export const PayoutSettingsSchema = v.strictObject({
  allowed: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
      ),
    ),
  ),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      ),
    ),
  ),
  enabledFromDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the payout setting.')),
  priority: v.optional(
    v.pipe(
      v.picklist(['first', 'normal', 'urgent']),
      v.description(
        'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
      ),
    ),
  ),
  transferInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    ),
  ),
  verificationStatus: v.optional(
    v.pipe(
      v.picklist(['invalid', 'pending', 'rejected', 'valid']),
      v.description(
        'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
      ),
    ),
  ),
})

export type PayoutSettings = v.InferOutput<typeof PayoutSettingsSchema>

export const PayoutSettingsRequestSchema = v.strictObject({
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      ),
    ),
  ),
  enabledFromDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      ),
    ),
  ),
  transferInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    ),
  ),
})

export type PayoutSettingsRequest = v.InferOutput<typeof PayoutSettingsRequestSchema>

export const PayoutSettingsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(v.array(PayoutSettingsSchema), v.description('The list of payout accounts.')),
  }),
)

export type PayoutSettingsResponse = v.InferOutput<typeof PayoutSettingsResponseSchema>

export const ProfileSchema = v.strictObject({
  authType: v.pipe(
    v.string(),
    v.description(
      'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
    ),
  ),
  autoWifi: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
      ),
    ),
  ),
  bssType: v.pipe(
    v.string(),
    v.description(
      'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
    ),
  ),
  channel: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
      ),
    ),
  ),
  defaultProfile: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
      ),
    ),
  ),
  domainSuffix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
      ),
    ),
  ),
  eap: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
      ),
    ),
  ),
  eapCaCert: v.optional(
    v.pipe(
      FileSchema,
      v.description(
        'For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network.',
      ),
    ),
  ),
  eapClientCert: v.optional(
    v.pipe(
      FileSchema,
      v.description(
        'For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate.',
      ),
    ),
  ),
  eapClientKey: v.optional(
    v.pipe(
      FileSchema,
      v.description(
        'For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY.',
      ),
    ),
  ),
  eapClientPwd: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
      ),
    ),
  ),
  eapIdentity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      ),
    ),
  ),
  eapIntermediateCert: v.optional(
    v.pipe(FileSchema, v.description('For `eap` **tls**. The EAP intermediate certificate.')),
  ),
  eapPwd: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      ),
    ),
  ),
  hiddenSsid: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Your name for the Wi-Fi profile.'))),
  psk: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
      ),
    ),
  ),
  ssid: v.pipe(v.string(), v.description('The name of the wireless network.')),
  wsec: v.pipe(
    v.string(),
    v.description(
      'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
    ),
  ),
})

export type Profile = v.InferOutput<typeof ProfileSchema>

export const PulseUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type PulseUpdateInfo = v.InferOutput<typeof PulseUpdateInfoSchema>

export const ReceiptOptionsSchema = v.partial(
  v.strictObject({
    headerLine1: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The text of the first header line to be shown on the receipt.'),
    ),
    headerLine2: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The text of the second header line to be shown on the receipt.'),
    ),
    logo: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(350000)),
      v.description(
        'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
      ),
    ),
    promptBeforePrinting: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether a screen appears asking if you want to print the shopper receipt.',
      ),
    ),
    qrCodeData: v.pipe(
      v.string(),
      v.description(
        'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
      ),
    ),
  }),
)

export type ReceiptOptions = v.InferOutput<typeof ReceiptOptionsSchema>

export const ReceiptPrintingSchema = v.partial(
  v.strictObject({
    merchantApproved: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when the payment is approved.'),
    ),
    merchantCancelled: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when the transaction is cancelled.'),
    ),
    merchantCaptureApproved: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when capturing the payment is approved.'),
    ),
    merchantCaptureRefused: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when capturing the payment is refused.'),
    ),
    merchantRefundApproved: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when the refund is approved.'),
    ),
    merchantRefundRefused: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when the refund is refused.'),
    ),
    merchantRefused: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when the payment is refused.'),
    ),
    merchantVoid: v.pipe(
      v.boolean(),
      v.description('Print a merchant receipt when a previous transaction is voided.'),
    ),
    shopperApproved: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when the payment is approved.'),
    ),
    shopperCancelled: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when the transaction is cancelled.'),
    ),
    shopperCaptureApproved: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when capturing the payment is approved.'),
    ),
    shopperCaptureRefused: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when capturing the payment is refused.'),
    ),
    shopperRefundApproved: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when the refund is approved.'),
    ),
    shopperRefundRefused: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when the refund is refused.'),
    ),
    shopperRefused: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when the payment is refused.'),
    ),
    shopperVoid: v.pipe(
      v.boolean(),
      v.description('Print a shopper receipt when a previous transaction is voided.'),
    ),
  }),
)

export type ReceiptPrinting = v.InferOutput<typeof ReceiptPrintingSchema>

export const ReferencedSchema = v.partial(
  v.strictObject({
    enableStandaloneRefunds: v.pipe(
      v.boolean(),
      v.description('Indicates whether referenced refunds are enabled on the standalone terminal.'),
    ),
  }),
)

export type Referenced = v.InferOutput<typeof ReferencedSchema>

export const UnreferencedSchema = v.partial(
  v.strictObject({
    enableUnreferencedRefunds: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
      ),
    ),
  }),
)

export type Unreferenced = v.InferOutput<typeof UnreferencedSchema>

export const RefundsSchema = v.partial(
  v.strictObject({
    referenced: v.pipe(ReferencedSchema, v.description('Settings for referenced refunds.')),
    unreferenced: v.pipe(UnreferencedSchema, v.description('Settings for unreferenced refunds.')),
  }),
)

export type Refunds = v.InferOutput<typeof RefundsSchema>

export const ReleaseUpdateDetailsSchema = v.strictObject({
  type: v.pipe(
    v.optional(v.literal('ReleaseUpdate'), 'ReleaseUpdate'),
    v.description('Type of terminal action: Update Release.'),
  ),
  updateAtFirstMaintenanceCall: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
      ),
    ),
  ),
})

export type ReleaseUpdateDetails = v.InferOutput<typeof ReleaseUpdateDetailsSchema>

export const ReprocessAndroidAppResponseSchema = v.partial(
  v.strictObject({ Message: v.pipe(v.string(), v.description('The result of the reprocess.')) }),
)

export type ReprocessAndroidAppResponse = v.InferOutput<typeof ReprocessAndroidAppResponseSchema>

export const RequestActivationResponseSchema = v.partial(
  v.strictObject({
    companyId: v.pipe(v.string(), v.description('The unique identifier of the company account.')),
    merchantId: v.pipe(
      v.string(),
      v.description('The unique identifier of the merchant account you requested to activate.'),
    ),
  }),
)

export type RequestActivationResponse = v.InferOutput<typeof RequestActivationResponseSchema>

export const RestServiceErrorSchema = v.strictObject({
  detail: v.pipe(
    v.string(),
    v.description('A human-readable explanation specific to this occurrence of the problem.'),
  ),
  errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
  instance: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique URI that identifies the specific occurrence of the problem.'),
    ),
  ),
  invalidFields: v.optional(
    v.pipe(
      v.array(InvalidFieldSchema),
      v.description('Detailed explanation of each validation error, when applicable.'),
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique reference for the request, essentially the same as `pspReference`.'),
    ),
  ),
  response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status code.'),
  ),
  title: v.pipe(v.string(), v.description('A short, human-readable summary of the problem type.')),
  type: v.pipe(
    v.string(),
    v.description(
      'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    ),
  ),
})

export type RestServiceError = v.InferOutput<typeof RestServiceErrorSchema>

export const UninstallAndroidAppDetailsSchema = v.strictObject({
  appId: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the app to be uninstalled.')),
  ),
  type: v.pipe(
    v.optional(v.literal('UninstallAndroidApp'), 'UninstallAndroidApp'),
    v.description('Type of terminal action: Uninstall an Android app.'),
  ),
})

export type UninstallAndroidAppDetails = v.InferOutput<typeof UninstallAndroidAppDetailsSchema>

export const UninstallAndroidCertificateDetailsSchema = v.strictObject({
  certificateId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the certificate to be uninstalled.'),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('UninstallAndroidCertificate'), 'UninstallAndroidCertificate'),
    v.description('Type of terminal action: Uninstall an Android certificate.'),
  ),
})

export type UninstallAndroidCertificateDetails = v.InferOutput<
  typeof UninstallAndroidCertificateDetailsSchema
>

export const ScheduleTerminalActionsRequestSchema = v.partial(
  v.strictObject({
    actionDetails: v.pipe(
      v.union([
        v.intersect([ForceRebootDetailsSchema, v.object({ type: v.literal('ForceReboot') })]),
        v.intersect([
          InstallAndroidAppDetailsSchema,
          v.object({ type: v.literal('InstallAndroidApp') }),
        ]),
        v.intersect([
          InstallAndroidCertificateDetailsSchema,
          v.object({ type: v.literal('InstallAndroidCertificate') }),
        ]),
        v.intersect([ReleaseUpdateDetailsSchema, v.object({ type: v.literal('ReleaseUpdate') })]),
        v.intersect([
          UninstallAndroidAppDetailsSchema,
          v.object({ type: v.literal('UninstallAndroidApp') }),
        ]),
        v.intersect([
          UninstallAndroidCertificateDetailsSchema,
          v.object({ type: v.literal('UninstallAndroidCertificate') }),
        ]),
      ]),
      v.description('Information about the action to take.'),
    ),
    scheduledAt: v.pipe(
      v.string(),
      v.description(
        'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      ),
    ),
    storeId: v.pipe(
      v.string(),
      v.description(
        'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      ),
    ),
    terminalIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
      ),
    ),
  }),
)

export type ScheduleTerminalActionsRequest = v.InferOutput<
  typeof ScheduleTerminalActionsRequestSchema
>

export const TerminalActionScheduleDetailSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the action on the specified terminal.')),
    terminalId: v.pipe(
      v.string(),
      v.description('The unique ID of the terminal that the action applies to.'),
    ),
  }),
)

export type TerminalActionScheduleDetail = v.InferOutput<typeof TerminalActionScheduleDetailSchema>

export const ScheduleTerminalActionsResponseSchema = v.partial(
  v.strictObject({
    actionDetails: v.pipe(
      v.union([
        v.intersect([ForceRebootDetailsSchema, v.object({ type: v.literal('ForceReboot') })]),
        v.intersect([
          InstallAndroidAppDetailsSchema,
          v.object({ type: v.literal('InstallAndroidApp') }),
        ]),
        v.intersect([
          InstallAndroidCertificateDetailsSchema,
          v.object({ type: v.literal('InstallAndroidCertificate') }),
        ]),
        v.intersect([ReleaseUpdateDetailsSchema, v.object({ type: v.literal('ReleaseUpdate') })]),
        v.intersect([
          UninstallAndroidAppDetailsSchema,
          v.object({ type: v.literal('UninstallAndroidApp') }),
        ]),
        v.intersect([
          UninstallAndroidCertificateDetailsSchema,
          v.object({ type: v.literal('UninstallAndroidCertificate') }),
        ]),
      ]),
      v.description('Information about the action to take.'),
    ),
    items: v.pipe(
      v.array(TerminalActionScheduleDetailSchema),
      v.description(
        'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
      ),
    ),
    scheduledAt: v.pipe(
      v.string(),
      v.description(
        'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      ),
    ),
    storeId: v.pipe(
      v.string(),
      v.description(
        'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      ),
    ),
    terminalsWithErrors: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
      ),
    ),
    totalErrors: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of terminals for which scheduling the action failed.'),
    ),
    totalScheduled: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
      ),
    ),
  }),
)

export type ScheduleTerminalActionsResponse = v.InferOutput<
  typeof ScheduleTerminalActionsResponseSchema
>

export const SepaDirectDebitUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type SepaDirectDebitUpdateInfo = v.InferOutput<typeof SepaDirectDebitUpdateInfoSchema>

export const SettingsSchema = v.partial(
  v.strictObject({
    band: v.pipe(
      v.string(),
      v.description(
        'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
      ),
    ),
    roaming: v.pipe(
      v.boolean(),
      v.description('Indicates whether roaming is enabled on the terminals.'),
    ),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The connection time-out in seconds. Minimum value: 0.'),
    ),
  }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const ShippingLocationSchema = v.partial(
  v.strictObject({
    address: v.pipe(AddressSchema, v.description('The address details of the shipping location.')),
    contact: v.pipe(ContactSchema, v.description('The contact details for the shipping location.')),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The unique name of the shipping location.')),
  }),
)

export type ShippingLocation = v.InferOutput<typeof ShippingLocationSchema>

export const ShippingLocationsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(ShippingLocationSchema),
      v.description('Physical locations where orders can be shipped to.'),
    ),
  }),
)

export type ShippingLocationsResponse = v.InferOutput<typeof ShippingLocationsResponseSchema>

export const SignatureSchema = v.partial(
  v.strictObject({
    askSignatureOnScreen: v.pipe(
      v.boolean(),
      v.description(
        'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
      ),
    ),
    deviceName: v.pipe(v.string(), v.description('Name that identifies the terminal.')),
    deviceSlogan: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Slogan shown on the start screen of the device.'),
    ),
    skipSignature: v.pipe(
      v.boolean(),
      v.description(
        'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
      ),
    ),
  }),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const SplitDccSchema = v.partial(
  v.strictObject({
    accountHolderPercentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SplitDcc = v.InferOutput<typeof SplitDccSchema>

export const SplitConfigurationLogicSchema = v.strictObject({
  acquiringFees: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  additionalCommission: v.optional(
    v.pipe(
      AdditionalCommissionSchema,
      v.description(
        "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
      ),
    ),
  ),
  adyenCommission: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  adyenFees: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  adyenMarkup: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  chargeback: v.optional(
    v.pipe(
      v.picklist([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]),
      v.description(
        'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      ),
    ),
  ),
  chargebackCostAllocation: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      ),
    ),
  ),
  commission: v.pipe(
    CommissionSchema,
    v.description(
      "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
    ),
  ),
  dcc: v.optional(
    v.pipe(
      SplitDccSchema,
      v.description(
        'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
      ),
    ),
  ),
  interchange: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  paymentFee: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
      ),
    ),
  ),
  refund: v.optional(
    v.pipe(
      v.picklist([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]),
      v.description(
        'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
      ),
    ),
  ),
  refundCostAllocation: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      ),
    ),
  ),
  remainder: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      ),
    ),
  ),
  schemeFee: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  splitLogicId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  surcharge: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      ),
    ),
  ),
  tip: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      ),
    ),
  ),
})

export type SplitConfigurationLogic = v.InferOutput<typeof SplitConfigurationLogicSchema>

export const SplitConfigurationRuleSchema = v.strictObject({
  cardRegion: v.optional(
    v.pipe(
      v.picklist([
        'international',
        'intraEEA',
        'intraRegional',
        'interRegional',
        'domestic',
        'ANY',
      ]),
      v.description(
        'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
      ),
    ),
  ),
  cardUsageType: v.optional(
    v.pipe(
      v.picklist(['commercial', 'consumer', 'ANY']),
      v.description(
        'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      ),
    ),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    ),
  ),
  fundingSource: v.pipe(
    v.picklist(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY']),
    v.description(
      'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    ),
  ),
  paymentMethod: v.pipe(
    v.string(),
    v.description(
      'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    ),
  ),
  ruleId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the split configuration rule.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  shopperInteraction: v.pipe(
    v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY']),
    v.description(
      'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    ),
  ),
  splitLogic: v.pipe(
    SplitConfigurationLogicSchema,
    v.description('Contains the split logic that is applied if the rule conditions are met.'),
  ),
})

export type SplitConfigurationRule = v.InferOutput<typeof SplitConfigurationRuleSchema>

export const SplitConfigurationSchema = v.strictObject({
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('Your description for the split configuration.'),
  ),
  rules: v.pipe(
    v.array(SplitConfigurationRuleSchema),
    v.description('Array of rules that define the split configuration behavior.'),
  ),
  splitConfigurationId: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the split configuration.'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type SplitConfiguration = v.InferOutput<typeof SplitConfigurationSchema>

export const SplitConfigurationListSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(SplitConfigurationSchema),
      v.description(
        'List of split configurations applied to the stores under the merchant account.',
      ),
    ),
  }),
)

export type SplitConfigurationList = v.InferOutput<typeof SplitConfigurationListSchema>

export const StandaloneSchema = v.partial(
  v.strictObject({
    currencyCode: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description(
        'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
      ),
    ),
    enableGratuities: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
      ),
    ),
    enableStandalone: v.pipe(v.boolean(), v.description('Enable standalone mode.')),
    merchantReference: v.pipe(
      v.string(),
      v.description(
        'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
      ),
    ),
  }),
)

export type Standalone = v.InferOutput<typeof StandaloneSchema>

export const StarUpdateInfoSchema = v.partial(
  v.strictObject({
    transactionDescription: v.pipe(
      TransactionDescriptionInfoSchema,
      v.description(
        'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      ),
    ),
  }),
)

export type StarUpdateInfo = v.InferOutput<typeof StarUpdateInfoSchema>

export const SupportedCardTypesSchema = v.partial(
  v.strictObject({
    credit: v.pipe(v.boolean(), v.description('Set to **true** to accept credit cards.')),
    debit: v.pipe(v.boolean(), v.description('Set to **true** to accept debit cards.')),
    deferredDebit: v.pipe(
      v.boolean(),
      v.description('Set to **true** to accept cards that allow deferred debit.'),
    ),
    prepaid: v.pipe(v.boolean(), v.description('Set to **true** to accept prepaid cards.')),
    unknown: v.pipe(
      v.boolean(),
      v.description(
        "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
      ),
    ),
  }),
)

export type SupportedCardTypes = v.InferOutput<typeof SupportedCardTypesSchema>

export const StoreAndForwardSchema = v.partial(
  v.strictObject({
    maxAmount: v.pipe(
      v.array(MinorUnitsMonetaryValueSchema),
      v.description(
        'The maximum amount that the terminal accepts for a single store-and-forward payment.',
      ),
    ),
    maxPayments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
      ),
    ),
    supportedCardTypes: v.pipe(
      SupportedCardTypesSchema,
      v.description(
        'The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. ',
      ),
    ),
  }),
)

export type StoreAndForward = v.InferOutput<typeof StoreAndForwardSchema>

export const StoreCreationRequestSchema = v.strictObject({
  address: v.pipe(StoreLocationSchema, v.description('The address of the store.')),
  businessLineIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      ),
    ),
  ),
  description: v.pipe(v.string(), v.description('Your description of the store.')),
  externalReferenceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      ),
    ),
  ),
  localizedInformation: v.optional(
    v.pipe(LocalizedInformationSchema, v.description('Localized information about the store.')),
  ),
  phoneNumber: v.pipe(
    v.string(),
    v.description(
      'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      ),
    ),
  ),
  shopperStatement: v.pipe(
    v.string(),
    v.description(
      "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    ),
  ),
  splitConfiguration: v.optional(
    v.pipe(
      StoreSplitConfigurationSchema,
      v.description(
        'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      ),
    ),
  ),
  subMerchantData: v.optional(
    v.pipe(
      SubMerchantDataSchema,
      v.description(
        'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      ),
    ),
  ),
})

export type StoreCreationRequest = v.InferOutput<typeof StoreCreationRequestSchema>

export const StoreCreationWithMerchantCodeRequestSchema = v.strictObject({
  address: v.pipe(StoreLocationSchema, v.description('The address of the store.')),
  businessLineIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      ),
    ),
  ),
  description: v.pipe(v.string(), v.description('Your description of the store.')),
  externalReferenceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      ),
    ),
  ),
  localizedInformation: v.optional(
    v.pipe(LocalizedInformationSchema, v.description('Localized information about the store.')),
  ),
  merchantId: v.pipe(
    v.string(),
    v.description('The unique identifier of the merchant account that the store belongs to.'),
  ),
  phoneNumber: v.pipe(
    v.string(),
    v.description(
      'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      ),
    ),
  ),
  shopperStatement: v.pipe(
    v.string(),
    v.description(
      "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    ),
  ),
  splitConfiguration: v.optional(
    v.pipe(
      StoreSplitConfigurationSchema,
      v.description(
        'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      ),
    ),
  ),
  subMerchantData: v.optional(
    v.pipe(
      SubMerchantDataSchema,
      v.description(
        'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      ),
    ),
  ),
})

export type StoreCreationWithMerchantCodeRequest = v.InferOutput<
  typeof StoreCreationWithMerchantCodeRequestSchema
>

export const SurchargeSchema = v.partial(
  v.strictObject({
    askConfirmation: v.pipe(
      v.boolean(),
      v.description('Show the surcharge details on the terminal, so the shopper can confirm.'),
    ),
    configurations: v.pipe(
      v.array(ConfigurationSchema),
      v.description(
        'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
      ),
    ),
    disclosureOnPresentCard: v.pipe(
      v.boolean(),
      v.description(
        'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
      ),
      v.metadata({ deprecated: true }),
    ),
    excludeGratuityFromSurcharge: v.pipe(
      v.boolean(),
      v.description('Exclude the tip amount from the surcharge calculation.'),
    ),
  }),
)

export type Surcharge = v.InferOutput<typeof SurchargeSchema>

export const TapToPaySchema = v.partial(
  v.strictObject({
    merchantDisplayName: v.pipe(
      v.string(),
      v.description('The text shown on the screen during the Tap to Pay transaction.'),
    ),
  }),
)

export type TapToPay = v.InferOutput<typeof TapToPaySchema>

export const TerminalInstructionsSchema = v.partial(
  v.strictObject({
    adyenAppRestart: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
      ),
    ),
  }),
)

export type TerminalInstructions = v.InferOutput<typeof TerminalInstructionsSchema>

export const TerminalModelsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(IdNameSchema),
      v.description('The terminal models that the API credential has access to.'),
    ),
  }),
)

export type TerminalModelsResponse = v.InferOutput<typeof TerminalModelsResponseSchema>

export const TerminalOrderSchema = v.partial(
  v.strictObject({
    billingEntity: v.pipe(
      BillingEntitySchema,
      v.description('The details of the entity that the order is billed to.'),
    ),
    customerOrderReference: v.pipe(
      v.string(),
      v.description(
        'The merchant-defined purchase order number. This will be printed on the packing list.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the order.')),
    items: v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
    orderDate: v.pipe(
      v.string(),
      v.description(
        'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
      ),
    ),
    shippingLocation: v.pipe(
      ShippingLocationSchema,
      v.description('The details of the location where the order is shipped to.'),
    ),
    status: v.pipe(v.string(), v.description('The processing status of the order.')),
    trackingUrl: v.pipe(
      v.string(),
      v.description('The URL, provided by the carrier company, where the shipment can be tracked.'),
    ),
  }),
)

export type TerminalOrder = v.InferOutput<typeof TerminalOrderSchema>

export const TerminalOrderRequestSchema = v.partial(
  v.strictObject({
    billingEntityId: v.pipe(
      v.string(),
      v.description(
        'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
      ),
    ),
    customerOrderReference: v.pipe(
      v.string(),
      v.description('The merchant-defined purchase order reference.'),
    ),
    items: v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
    orderType: v.pipe(v.string(), v.description('Type of order')),
    shippingLocationId: v.pipe(
      v.string(),
      v.description('The identification of the shipping location to use for the order.'),
    ),
    taxId: v.pipe(v.string(), v.description('The tax number of the billing entity.')),
  }),
)

export type TerminalOrderRequest = v.InferOutput<typeof TerminalOrderRequestSchema>

export const TerminalOrdersResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(TerminalOrderSchema),
      v.description('List of orders for payment terminal packages and parts.'),
    ),
  }),
)

export type TerminalOrdersResponse = v.InferOutput<typeof TerminalOrdersResponseSchema>

export const TerminalProductPriceSchema = v.partial(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    value: v.pipe(v.number(), v.description('The price of the item.')),
  }),
)

export type TerminalProductPrice = v.InferOutput<typeof TerminalProductPriceSchema>

export const TerminalProductSchema = v.partial(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Information about items included and integration options.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the product.')),
    itemsIncluded: v.pipe(
      v.array(v.string()),
      v.description('A list of parts included in the terminal package.'),
    ),
    name: v.pipe(v.string(), v.description('The descriptive name of the product.')),
    price: v.pipe(TerminalProductPriceSchema, v.description('The price of the product.')),
  }),
)

export type TerminalProduct = v.InferOutput<typeof TerminalProductSchema>

export const TerminalProductsResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(TerminalProductSchema),
      v.description('Terminal products that can be ordered.'),
    ),
  }),
)

export type TerminalProductsResponse = v.InferOutput<typeof TerminalProductsResponseSchema>

export const TerminalReassignmentRequestSchema = v.partial(
  v.strictObject({
    companyId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the company account to which the terminal is reassigned.',
      ),
    ),
    inventory: v.pipe(
      v.boolean(),
      v.description(
        'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
      ),
    ),
    merchantId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
      ),
    ),
    storeId: v.pipe(
      v.string(),
      v.description('The unique identifier of the store to which the terminal is reassigned.'),
    ),
  }),
)

export type TerminalReassignmentRequest = v.InferOutput<typeof TerminalReassignmentRequestSchema>

export const TimeoutsSchema = v.partial(
  v.strictObject({
    fromActiveToSleep: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
      ),
    ),
  }),
)

export type Timeouts = v.InferOutput<typeof TimeoutsSchema>

export const WifiProfilesSchema = v.partial(
  v.strictObject({
    profiles: v.pipe(v.array(ProfileSchema), v.description('List of remote Wi-Fi profiles.')),
    settings: v.pipe(SettingsSchema, v.description('General Wi-Fi settings.')),
  }),
)

export type WifiProfiles = v.InferOutput<typeof WifiProfilesSchema>

export const TerminalSettingsSchema = v.partial(
  v.strictObject({
    cardholderReceipt: v.pipe(
      v.nullable(CardholderReceiptSchema),
      v.description('Settings to define the header of the shopper receipt.'),
    ),
    connectivity: v.pipe(
      v.nullable(ConnectivitySchema),
      v.description('Settings for terminal connectivity features.'),
    ),
    dcc: v.pipe(
      v.nullable(DccSchema),
      v.description('Settings for Dynamic Currency Conversion (DCC).'),
    ),
    gratuities: v.pipe(
      v.nullable(v.array(GratuitySchema)),
      v.description(
        'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
      ),
    ),
    hardware: v.pipe(
      v.nullable(HardwareSchema),
      v.description('Settings for terminal hardware features.'),
    ),
    homeScreen: v.pipe(
      v.nullable(HomeScreenSettingsSchema),
      v.description('Settings for the home screen.'),
    ),
    kioskMode: v.pipe(
      v.nullable(KioskModeSettingsSchema),
      v.description('Settings for kiosk mode.'),
    ),
    localization: v.pipe(
      v.nullable(LocalizationSchema),
      v.description('Settings for localization.'),
    ),
    moto: v.pipe(
      v.nullable(MotoSchema),
      v.description('Settings for Mail Order/Telephone Order transactions.'),
    ),
    nexo: v.pipe(v.nullable(NexoSchema), v.description('Settings for a Terminal API integration.')),
    offlineProcessing: v.pipe(
      v.nullable(OfflineProcessingSchema),
      v.description(
        'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
      ),
    ),
    opi: v.pipe(
      v.nullable(OpiSchema),
      v.description('Settings for an Oracle Payment Interface (OPI) integration.'),
    ),
    passcodes: v.pipe(
      v.nullable(PasscodesSchema),
      v.description(
        'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
      ),
    ),
    payAtTable: v.pipe(
      v.nullable(PayAtTableSchema),
      v.description(
        'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
      ),
    ),
    payment: v.pipe(v.nullable(PaymentSchema), v.description('Settings for payment features.')),
    receiptOptions: v.pipe(
      v.nullable(ReceiptOptionsSchema),
      v.description('Generic receipt settings.'),
    ),
    receiptPrinting: v.pipe(
      v.nullable(ReceiptPrintingSchema),
      v.description(
        'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
      ),
    ),
    refunds: v.pipe(v.nullable(RefundsSchema), v.description('Settings for refunds.')),
    showCalculatedPercentageTippingAmount: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
      ),
    ),
    signature: v.pipe(
      v.nullable(SignatureSchema),
      v.description('Settings to skip signature, sign on display, or sign on receipt.'),
    ),
    skipTipConfirmationOnTerminal: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
      ),
    ),
    standalone: v.pipe(
      v.nullable(StandaloneSchema),
      v.description(
        'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
      ),
    ),
    storeAndForward: v.pipe(
      v.nullable(StoreAndForwardSchema),
      v.description(
        'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
      ),
    ),
    surcharge: v.pipe(
      v.nullable(SurchargeSchema),
      v.description(
        'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
      ),
    ),
    tapToPay: v.pipe(v.nullable(TapToPaySchema), v.description('Settings for Tap to Pay.')),
    terminalInstructions: v.pipe(
      v.nullable(TerminalInstructionsSchema),
      v.description('Settings to define the behaviour of the payment terminal.'),
    ),
    timeouts: v.pipe(
      v.nullable(TimeoutsSchema),
      v.description(
        'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
      ),
    ),
    wifiProfiles: v.pipe(
      v.nullable(WifiProfilesSchema),
      v.description('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
    ),
  }),
)

export type TerminalSettings = v.InferOutput<typeof TerminalSettingsSchema>

export const TestCompanyWebhookRequestSchema = v.partial(
  v.strictObject({
    merchantIds: v.pipe(
      v.array(v.string()),
      v.description(
        'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
      ),
    ),
    notification: v.pipe(
      CustomNotificationSchema,
      v.description(
        'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
      ),
    ),
    types: v.pipe(
      v.array(v.string()),
      v.description(
        'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      ),
    ),
  }),
)

export type TestCompanyWebhookRequest = v.InferOutput<typeof TestCompanyWebhookRequestSchema>

export const TestOutputSchema = v.strictObject({
  merchantId: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the merchant account that the notification is about.'),
    ),
  ),
  output: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
      ),
    ),
  ),
  requestSent: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
      ),
    ),
  ),
  responseCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
      ),
      v.metadata({ examples: ['200'] }),
    ),
  ),
  responseTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
      ),
    ),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
    ),
  ),
})

export type TestOutput = v.InferOutput<typeof TestOutputSchema>

export const TestWebhookRequestSchema = v.partial(
  v.strictObject({
    notification: v.pipe(
      CustomNotificationSchema,
      v.description(
        'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
      ),
    ),
    types: v.pipe(
      v.array(v.string()),
      v.description(
        'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      ),
    ),
  }),
)

export type TestWebhookRequest = v.InferOutput<typeof TestWebhookRequestSchema>

export const TestWebhookResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(TestOutputSchema),
      v.description(
        'List with test results. Each test webhook we send has a list element with the result.',
      ),
    ),
  }),
)

export type TestWebhookResponse = v.InferOutput<typeof TestWebhookResponseSchema>

export const UpdatableAddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(v.string(), v.description('The name of the city.')),
    line1: v.pipe(v.string(), v.description('The street address.')),
    line2: v.pipe(v.string(), v.description('Second address line.')),
    line3: v.pipe(v.string(), v.description('Third address line.')),
    postalCode: v.pipe(v.string(), v.description('The postal code.')),
    stateOrProvince: v.pipe(
      v.string(),
      v.description(
        'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      ),
    ),
  }),
)

export type UpdatableAddress = v.InferOutput<typeof UpdatableAddressSchema>

export const UpdateCompanyApiCredentialRequestSchema = v.partial(
  v.strictObject({
    active: v.pipe(v.boolean(), v.description('Indicates if the API credential is enabled.')),
    allowedOrigins: v.pipe(
      v.array(v.string()),
      v.description(
        'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      ),
    ),
    associatedMerchantAccounts: v.pipe(
      v.array(v.string()),
      v.description('List of merchant accounts that the API credential has access to.'),
    ),
    description: v.pipe(v.string(), v.description('Description of the API credential.')),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      ),
    ),
    subjectDN: v.pipe(
      v.string(),
      v.description('The subject DN of the certificate issued by Adyen.'),
    ),
  }),
)

export type UpdateCompanyApiCredentialRequest = v.InferOutput<
  typeof UpdateCompanyApiCredentialRequestSchema
>

export const UpdateCompanyUserRequestSchema = v.partial(
  v.strictObject({
    accountGroups: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
    active: v.pipe(v.boolean(), v.description('Indicates whether this user is active.')),
    associatedMerchantAccounts: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
      ),
    ),
    email: v.pipe(v.string(), v.description('The email address of the user.')),
    loginMethod: v.pipe(
      v.string(),
      v.description(
        'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      ),
    ),
    name: v.pipe(Name2Schema, v.description("The user's full name.")),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      ),
    ),
    timeZoneCode: v.pipe(
      v.string(),
      v.description(
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      ),
    ),
  }),
)

export type UpdateCompanyUserRequest = v.InferOutput<typeof UpdateCompanyUserRequestSchema>

export const UpdateCompanyWebhookRequestSchema = v.partial(
  v.strictObject({
    acceptsExpiredCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    acceptsSelfSignedCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    acceptsUntrustedRootCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    active: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      ),
    ),
    additionalSettings: v.pipe(
      AdditionalSettingsSchema,
      v.description(
        'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      ),
    ),
    communicationFormat: v.pipe(
      v.picklist(['http', 'json', 'soap']),
      v.description(
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      ),
      v.metadata({ examples: ['soap'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Your description for this webhook configuration.'),
    ),
    encryptionProtocol: v.pipe(
      v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
      v.description(
        'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
      ),
      v.metadata({ examples: ['TLSv1.2'] }),
    ),
    filterMerchantAccountType: v.pipe(
      v.picklist(['allAccounts', 'excludeAccounts', 'includeAccounts']),
      v.description(
        'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
      ),
    ),
    filterMerchantAccounts: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      ),
    ),
    networkType: v.pipe(
      v.picklist(['local', 'public']),
      v.description(
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      ),
    ),
    password: v.pipe(v.string(), v.description('Password to access the webhook URL.')),
    populateSoapActionHeader: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      ),
      v.metadata({ examples: ['http://www.adyen.com'] }),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Username to access the webhook URL.'),
    ),
  }),
)

export type UpdateCompanyWebhookRequest = v.InferOutput<typeof UpdateCompanyWebhookRequestSchema>

export const UpdateMerchantApiCredentialRequestSchema = v.partial(
  v.strictObject({
    active: v.pipe(v.boolean(), v.description('Indicates if the API credential is enabled.')),
    allowedOrigins: v.pipe(
      v.array(v.string()),
      v.description(
        'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of the API credential.')),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      ),
    ),
    subjectDN: v.pipe(
      v.string(),
      v.description('The subject DN of the certificate issued by Adyen.'),
    ),
  }),
)

export type UpdateMerchantApiCredentialRequest = v.InferOutput<
  typeof UpdateMerchantApiCredentialRequestSchema
>

export const UpdateMerchantUserRequestSchema = v.partial(
  v.strictObject({
    accountGroups: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      ),
    ),
    active: v.pipe(
      v.boolean(),
      v.description('Sets the status of the user to active (**true**) or inactive (**false**).'),
    ),
    email: v.pipe(v.string(), v.description('The email address of the user.')),
    loginMethod: v.pipe(
      v.string(),
      v.description(
        'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      ),
    ),
    name: v.pipe(Name2Schema, v.description("The user's full name.")),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      ),
    ),
    timeZoneCode: v.pipe(
      v.string(),
      v.description(
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      ),
    ),
  }),
)

export type UpdateMerchantUserRequest = v.InferOutput<typeof UpdateMerchantUserRequestSchema>

export const UpdateMerchantWebhookRequestSchema = v.partial(
  v.strictObject({
    acceptsExpiredCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    acceptsSelfSignedCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    acceptsUntrustedRootCertificate: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      ),
    ),
    active: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      ),
    ),
    additionalSettings: v.pipe(
      AdditionalSettingsSchema,
      v.description(
        'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      ),
    ),
    communicationFormat: v.pipe(
      v.picklist(['http', 'json', 'soap']),
      v.description(
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      ),
      v.metadata({ examples: ['soap'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Your description for this webhook configuration.'),
    ),
    encryptionProtocol: v.pipe(
      v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
      v.description(
        'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
      ),
      v.metadata({ examples: ['TLSv1.2'] }),
    ),
    networkType: v.pipe(
      v.picklist(['local', 'public']),
      v.description(
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      ),
    ),
    password: v.pipe(v.string(), v.description('Password to access the webhook URL.')),
    populateSoapActionHeader: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      ),
      v.metadata({ examples: ['http://www.adyen.com'] }),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Username to access the webhook URL.'),
    ),
  }),
)

export type UpdateMerchantWebhookRequest = v.InferOutput<typeof UpdateMerchantWebhookRequestSchema>

export const UpdatePaymentMethodInfoSchema = v.partial(
  v.strictObject({
    accel: v.pipe(
      AccelUpdateInfoSchema,
      v.description('Details to provide if `type` is **accel**.'),
    ),
    affirm: v.pipe(
      AffirmUpdateInfoSchema,
      v.description('Details to provide if `type` is **affirm**.'),
    ),
    bcmc: v.pipe(
      BcmcUpdateInfoSchema,
      v.description('Details to provide if `type` is **bcmc** (Bancontact).'),
    ),
    boncard: v.pipe(
      BoncardUpdateInfoSchema,
      v.description('Details to provide if `type` is **boncard**.'),
    ),
    carnet: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **carnet**.'),
    ),
    cartesBancaires: v.pipe(
      CartesBancairesUpdateInfoSchema,
      v.description('Details to provide if `type` is **cartebancaire**.'),
    ),
    cashapp: v.pipe(
      CashAppUpdateInfoSchema,
      v.description('Details to provide if `type` is **cashapp**.'),
    ),
    countries: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      ),
    ),
    cup: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **cup** (China Union Pay).'),
    ),
    currencies: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      ),
    ),
    customRoutingFlags: v.pipe(
      v.array(v.string()),
      v.description('Custom routing flags for acquirer routing.'),
    ),
    diners: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description(
        'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
      ),
    ),
    discover: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description(
        'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
      ),
    ),
    ebt: v.pipe(EbtUpdateInfoSchema, v.description('Details to provide if `type` is **ebt**.')),
    eft_directdebit_CA: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).'),
    ),
    eftpos_australia: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **eftpos_australia**.'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      ),
    ),
    girocard: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **girocard**.'),
    ),
    ideal: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **ideal**.'),
    ),
    interac_card: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **interac_card**.'),
    ),
    jcb: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description(
        'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
      ),
    ),
    maestro: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description(
        'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
      ),
    ),
    maestro_usa: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description(
        'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
      ),
    ),
    mc: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **mc**.'),
    ),
    nyce: v.pipe(NyceUpdateInfoSchema, v.description('Details to provide if `type` is **nyce**.')),
    paybybank_plaid: v.pipe(
      PayByBankPlaidUpdateInfoSchema,
      v.description('Details to provide if `type` is **paybybank_plaid**.'),
    ),
    paybybank_plaid_ca: v.pipe(
      PayByBankPlaidUpdateInfoSchema,
      v.description('Details to provide if `type` is **paybybank_plaid_ca**.'),
    ),
    pulse: v.pipe(
      PulseUpdateInfoSchema,
      v.description('Details to provide if `type` is **pulse**.'),
    ),
    sepadirectdebit: v.pipe(
      SepaDirectDebitUpdateInfoSchema,
      v.description('Details to provide if `type` is **sepadirectdebit**.'),
    ),
    star: v.pipe(StarUpdateInfoSchema, v.description('Details to provide if `type` is **star**.')),
    storeId: v.pipe(v.string(), v.description('The store for this payment method')),
    storeIds: v.pipe(
      v.array(v.string()),
      v.description('The list of stores for this payment method'),
      v.metadata({ deprecated: true }),
    ),
    visa: v.pipe(
      GenericPmWithTdiUpdateInfoSchema,
      v.description('Details to provide if `type` is **visa**.'),
    ),
  }),
)

export type UpdatePaymentMethodInfo = v.InferOutput<typeof UpdatePaymentMethodInfoSchema>

export const UpdatePayoutSettingsRequestSchema = v.partial(
  v.strictObject({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      ),
    ),
  }),
)

export type UpdatePayoutSettingsRequest = v.InferOutput<typeof UpdatePayoutSettingsRequestSchema>

export const UpdateSplitConfigurationLogicRequestSchema = v.strictObject({
  acquiringFees: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  additionalCommission: v.optional(
    v.pipe(
      AdditionalCommissionSchema,
      v.description(
        "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
      ),
    ),
  ),
  adyenCommission: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  adyenFees: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  adyenMarkup: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  chargeback: v.optional(
    v.pipe(
      v.picklist([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]),
      v.description(
        'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      ),
    ),
  ),
  chargebackCostAllocation: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      ),
    ),
  ),
  commission: v.pipe(
    CommissionSchema,
    v.description(
      "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
    ),
  ),
  dcc: v.optional(
    v.pipe(
      SplitDccSchema,
      v.description(
        'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
      ),
    ),
  ),
  interchange: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  paymentFee: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
      ),
    ),
  ),
  refund: v.optional(
    v.pipe(
      v.picklist([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]),
      v.description(
        'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
      ),
    ),
  ),
  refundCostAllocation: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      ),
    ),
  ),
  remainder: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      ),
    ),
  ),
  schemeFee: v.optional(
    v.pipe(
      v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
      v.description(
        'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      ),
    ),
  ),
  splitLogicId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  surcharge: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      ),
    ),
  ),
  tip: v.optional(
    v.pipe(
      v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
      v.description(
        'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      ),
    ),
  ),
})

export type UpdateSplitConfigurationLogicRequest = v.InferOutput<
  typeof UpdateSplitConfigurationLogicRequestSchema
>

export const UpdateSplitConfigurationRequestSchema = v.strictObject({
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('Your description for the split configuration.'),
  ),
})

export type UpdateSplitConfigurationRequest = v.InferOutput<
  typeof UpdateSplitConfigurationRequestSchema
>

export const UpdateSplitConfigurationRuleRequestSchema = v.strictObject({
  cardUsageType: v.optional(
    v.pipe(
      v.picklist(['commercial', 'consumer', 'ANY']),
      v.description(
        'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      ),
    ),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    ),
  ),
  fundingSource: v.pipe(
    v.string(),
    v.description(
      'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    ),
  ),
  paymentMethod: v.pipe(
    v.string(),
    v.description(
      'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    ),
  ),
  shopperInteraction: v.pipe(
    v.string(),
    v.description(
      'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    ),
  ),
})

export type UpdateSplitConfigurationRuleRequest = v.InferOutput<
  typeof UpdateSplitConfigurationRuleRequestSchema
>

export const UpdateStoreRequestSchema = v.partial(
  v.strictObject({
    address: v.pipe(
      UpdatableAddressSchema,
      v.description(
        'The address of the store. It is not possible to update the country of the store.',
      ),
    ),
    businessLineIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
      ),
    ),
    description: v.pipe(v.string(), v.description('The description of the store.')),
    externalReferenceId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      ),
    ),
    phoneNumber: v.pipe(
      v.string(),
      v.description(
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
      ),
    ),
    splitConfiguration: v.pipe(
      StoreSplitConfigurationSchema,
      v.description(
        'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'closed', 'inactive']),
      v.description(
        "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
      ),
    ),
    subMerchantData: v.pipe(
      SubMerchantDataSchema,
      v.description(
        'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      ),
    ),
  }),
)

export type UpdateStoreRequest = v.InferOutput<typeof UpdateStoreRequestSchema>

export const UploadAndroidAppResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the uploaded Android app.')),
  }),
)

export type UploadAndroidAppResponse = v.InferOutput<typeof UploadAndroidAppResponseSchema>

export const UploadAndroidCertificateResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the uploaded Android certificate.'),
    ),
  }),
)

export type UploadAndroidCertificateResponse = v.InferOutput<
  typeof UploadAndroidCertificateResponseSchema
>

export const AssetUploadRequestSchema = v.pipe(
  v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      ),
    ),
  }),
  v.description('Multipart form data for uploading a single terminal theme asset.'),
)

export type AssetUploadRequest = v.InferOutput<typeof AssetUploadRequestSchema>

export const CampaignStatusTransitionSchema = v.picklist(['activate', 'end'])

export type CampaignStatusTransition = v.InferOutput<typeof CampaignStatusTransitionSchema>

export const ClientCertificateWithChainSchema = v.object({
  caChain: v.pipe(
    v.array(v.string()),
    v.description(
      'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
    ),
  ),
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The unique identifier of the client certificate'),
  ),
  leaf: v.pipe(
    v.string(),
    v.description('Signed client certificate as a Base64-encoded DER string'),
  ),
  serialNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Serial number of client certificate'),
  ),
  subjectDN: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
    ),
  ),
})

export type ClientCertificateWithChain = v.InferOutput<typeof ClientCertificateWithChainSchema>

export const CertificateSearchResponseSchema = v.object({
  data: v.array(ClientCertificateWithChainSchema),
})

export type CertificateSearchResponse = v.InferOutput<typeof CertificateSearchResponseSchema>

export const ClientCertificateRequestSchema = v.object({
  apiCredential: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
    ),
  ),
  certificateSigningRequest: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
    ),
  ),
})

export type ClientCertificateRequest = v.InferOutput<typeof ClientCertificateRequestSchema>

export const ThemeModeSchema = v.pipe(
  v.picklist(['dark', 'light']),
  v.description('The terminal display mode. Possible values: **dark**, **light**.'),
)

export type ThemeMode = v.InferOutput<typeof ThemeModeSchema>

export const CreateThemeRequestSchema = v.pipe(
  v.object({
    mode: v.pipe(
      ThemeModeSchema,
      v.description(
        'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description(
        'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
      ),
    ),
  }),
  v.description('The request body for creating a new terminal theme.'),
)

export type CreateThemeRequest = v.InferOutput<typeof CreateThemeRequestSchema>

export const CreateThemeResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the theme. This value is generated by Adyen.'),
    ),
    mode: v.pipe(
      ThemeModeSchema,
      v.description('The terminal display mode. Possible values: **dark**, **light**.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the theme.')),
  }),
  v.description('The response containing the created terminal theme details.'),
)

export type CreateThemeResponse = v.InferOutput<typeof CreateThemeResponseSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
      instance: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the specific occurrence of the problem if applicable.',
        ),
      ),
      invalidFields: v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Array of fields with validation errors when applicable.'),
      ),
      requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
        ),
      ),
    }),
  ),
  v.description('Standardized error response following RFC-7807 format'),
  v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const DisplayTextFieldSchema = v.picklist(['causeName', 'nonprofitName'])

export type DisplayTextField = v.InferOutput<typeof DisplayTextFieldSchema>

export const DonationAmountSchema = v.object({
  amounts: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.minLength(1),
      v.maxLength(3),
    ),
    v.description(
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    ),
  ),
  currencyCode: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    ),
  ),
})

export type DonationAmount = v.InferOutput<typeof DonationAmountSchema>

export const DonationAmountUpdateSchema = v.partial(
  v.object({
    amounts: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.minLength(1),
        v.maxLength(3),
      ),
      v.description(
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
      ),
    ),
    currencyCode: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      ),
    ),
  }),
)

export type DonationAmountUpdate = v.InferOutput<typeof DonationAmountUpdateSchema>

export const DonationFlowSchema = v.picklist(['oneStep', 'twoStep'])

export type DonationFlow = v.InferOutput<typeof DonationFlowSchema>

export const DonationTypeSchema = v.picklist(['roundup', 'fixedAmounts', 'fixedAmountsRoundup'])

export type DonationType = v.InferOutput<typeof DonationTypeSchema>

export const InPersonDonationSettingsResponseSchema = v.partial(
  v.object({
    amounts: v.pipe(
      v.array(DonationAmountSchema),
      v.description(
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
      ),
    ),
    defaultCurrency: v.pipe(
      v.string(),
      v.description(
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      ),
    ),
    displayTextField: v.pipe(
      DisplayTextFieldSchema,
      v.description('The text shown on the payment terminal, asking the shopper for a donation.'),
    ),
    donationFlow: v.pipe(
      DonationFlowSchema,
      v.description(
        'The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately.',
      ),
    ),
    donationType: v.pipe(
      DonationTypeSchema,
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
    merchantAccounts: v.pipe(
      v.array(v.string()),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
    presentCardTimeoutMs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
      ),
    ),
    promptTimeoutMs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
      ),
    ),
    storeIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  }),
)

export type InPersonDonationSettingsResponse = v.InferOutput<
  typeof InPersonDonationSettingsResponseSchema
>

export const DonationCampaignNonprofitCauseSchema = v.partial(
  v.object({
    bannerUrl: v.pipe(
      v.string(),
      v.description(
        'The URL to the banner showing the cause that the nonprofit organization supports.',
      ),
    ),
    causeId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the cause that the nonprofit supports.'),
    ),
    globalWebsiteUrl: v.pipe(
      v.string(),
      v.description('The URL to the website of the nonprofit organization.'),
    ),
    goals: v.pipe(
      v.array(v.string()),
      v.description(
        'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
      ),
    ),
    logoUrl: v.pipe(
      v.string(),
      v.description('The URL to the logo of the nonprofit organization.'),
    ),
    nonprofitName: v.pipe(v.string(), v.description('The name of the nonprofit organization.')),
    termsAndConditionsUrl: v.pipe(
      v.string(),
      v.description('The URL to the terms and conditions of the nonprofit organization.'),
    ),
  }),
)

export type DonationCampaignNonprofitCause = v.InferOutput<
  typeof DonationCampaignNonprofitCauseSchema
>

export const OnlineDonationSettingsResponseSchema = v.partial(
  v.object({
    amounts: v.pipe(
      v.array(DonationAmountSchema),
      v.description(
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
      ),
    ),
    defaultCurrency: v.pipe(
      v.string(),
      v.description(
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
      ),
    ),
    donationType: v.pipe(
      DonationTypeSchema,
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
    merchantAccounts: v.pipe(
      v.array(v.string()),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
    storeIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  }),
)

export type OnlineDonationSettingsResponse = v.InferOutput<
  typeof OnlineDonationSettingsResponseSchema
>

export const DonationCampaignStatusSchema = v.picklist(['active', 'inactive', 'ended'])

export type DonationCampaignStatus = v.InferOutput<typeof DonationCampaignStatusSchema>

export const DonationCampaignSchema = v.object({
  accountHolderIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the account holders associated with the donation campaign.',
      ),
    ),
  ),
  activatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  endedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the donation campaign. This value is generated by Adyen.',
    ),
    v.metadata({ readOnly: true }),
  ),
  inPerson: v.optional(
    v.pipe(
      InPersonDonationSettingsResponseSchema,
      v.description('The settings for in-person donations collected as part of the campaign.'),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the donation campaign.')),
  nonprofitCause: v.pipe(
    DonationCampaignNonprofitCauseSchema,
    v.description('The nonprofit cause that the campaign supports.'),
  ),
  online: v.optional(
    v.pipe(
      OnlineDonationSettingsResponseSchema,
      v.description('The settings for online donations collected as part of the campaign.'),
    ),
  ),
  status: v.pipe(
    DonationCampaignStatusSchema,
    v.description('The current status of the donation campaign.'),
  ),
})

export type DonationCampaign = v.InferOutput<typeof DonationCampaignSchema>

export const InPersonDonationSettingsSchema = v.object({
  defaultAmount: v.optional(
    v.pipe(DonationAmountSchema, v.description('The default amount for donations.')),
  ),
  displayTextField: v.pipe(
    DisplayTextFieldSchema,
    v.description(
      'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
    ),
  ),
  donationFlow: v.pipe(
    DonationFlowSchema,
    v.description(
      'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
    ),
  ),
  donationType: v.optional(
    v.pipe(
      DonationTypeSchema,
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
  ),
  merchantAccounts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
  ),
  presentCardTimeoutMs: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      ),
    ),
  ),
  promptTimeoutMs: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      ),
    ),
  ),
  storeIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  ),
})

export type InPersonDonationSettings = v.InferOutput<typeof InPersonDonationSettingsSchema>

export const OnlineDonationSettingsSchema = v.partial(
  v.object({
    defaultAmount: v.pipe(DonationAmountSchema, v.description('The default amount for donations.')),
    donationType: v.pipe(
      DonationTypeSchema,
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
    merchantAccounts: v.pipe(
      v.array(v.string()),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
    storeIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  }),
)

export type OnlineDonationSettings = v.InferOutput<typeof OnlineDonationSettingsSchema>

export const DonationCampaignRequestSchema = v.object({
  accountHolderIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the account holders associated with the donation campaign.',
      ),
    ),
  ),
  inPerson: v.optional(
    v.pipe(
      InPersonDonationSettingsSchema,
      v.description('The settings for in-person donations collected as part of the campaign.'),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The name of the donation campaign.'),
  ),
  nonprofitCauseId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The unique identifier of the nonprofit cause that the campaign supports.'),
  ),
  online: v.optional(
    v.pipe(
      OnlineDonationSettingsSchema,
      v.description('The settings for online donations collected as part of the campaign.'),
    ),
  ),
})

export type DonationCampaignRequest = v.InferOutput<typeof DonationCampaignRequestSchema>

export const InPersonDonationSettingsUpdateSchema = v.partial(
  v.object({
    defaultAmount: v.pipe(
      v.union([DonationAmountUpdateSchema, v.null()]),
      v.description('The default amount for donations.'),
    ),
    displayTextField: v.pipe(
      DisplayTextFieldSchema,
      v.description(
        'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
      ),
    ),
    donationFlow: v.pipe(
      DonationFlowSchema,
      v.description(
        'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
      ),
    ),
    donationType: v.pipe(
      v.union([DonationTypeSchema, v.null()]),
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
    merchantAccounts: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
    presentCardTimeoutMs: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      ),
    ),
    promptTimeoutMs: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      ),
    ),
    storeIds: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  }),
)

export type InPersonDonationSettingsUpdate = v.InferOutput<
  typeof InPersonDonationSettingsUpdateSchema
>

export const OnlineDonationSettingsUpdateSchema = v.partial(
  v.object({
    defaultAmount: v.pipe(
      v.union([DonationAmountUpdateSchema, v.null()]),
      v.description('The default amount for donations.'),
    ),
    donationType: v.pipe(
      v.union([DonationTypeSchema, v.null()]),
      v.description(
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
      ),
    ),
    merchantAccounts: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
      ),
    ),
    storeIds: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      ),
    ),
  }),
)

export type OnlineDonationSettingsUpdate = v.InferOutput<typeof OnlineDonationSettingsUpdateSchema>

export const DonationCampaignUpdateSchema = v.partial(
  v.object({
    accountHolderIds: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The unique identifiers of the account holders associated with the donation campaign.',
      ),
    ),
    inPerson: v.pipe(
      v.union([InPersonDonationSettingsUpdateSchema, v.null()]),
      v.description('The settings for in-person donations collected as part of the campaign.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the donation campaign.'),
    ),
    online: v.pipe(
      v.union([OnlineDonationSettingsUpdateSchema, v.null()]),
      v.description('The settings for online donations collected as part of the campaign.'),
    ),
  }),
)

export type DonationCampaignUpdate = v.InferOutput<typeof DonationCampaignUpdateSchema>

export const ListDonationCampaignsResponseSchema = v.object({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  campaigns: v.optional(
    v.pipe(v.array(DonationCampaignSchema), v.description('The list of donation campaigns.')),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListDonationCampaignsResponse = v.InferOutput<
  typeof ListDonationCampaignsResponseSchema
>

export const ListNonprofitsRequestSchema = v.object({
  accountHolderIds: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'The unique identifiers of the account holders to be included in a donation campaign.',
    ),
  ),
})

export type ListNonprofitsRequest = v.InferOutput<typeof ListNonprofitsRequestSchema>

export const NonprofitCauseSchema = v.object({
  bannerUrl: v.pipe(v.string(), v.description('The URL to the banner of the cause.')),
  description: v.pipe(v.string(), v.description('The description of the cause.')),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the cause. This value is generated by Adyen.'),
    ),
  ),
  locales: v.pipe(
    v.array(v.string()),
    v.description(
      'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the cause.')),
})

export type NonprofitCause = v.InferOutput<typeof NonprofitCauseSchema>

export const NonprofitSchema = v.object({
  causes: v.pipe(
    v.pipe(v.array(NonprofitCauseSchema), v.minLength(1)),
    v.description('The causes that the nonprofit supports.'),
  ),
  description: v.pipe(v.string(), v.description('The description of the nonprofit.')),
  goals: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description('The goals of the nonprofit.'),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
      ),
    ),
  ),
  locales: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    ),
  ),
  logoUrl: v.pipe(v.string(), v.description('The URL to the logo of the nonprofit.')),
  name: v.pipe(v.string(), v.description('The name of the nonprofit.')),
  regions: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  ),
  termsAndConditionsUrl: v.pipe(
    v.string(),
    v.description('The URL to the terms and conditions of the nonprofit.'),
  ),
  website: v.pipe(v.string(), v.description('The URL to the website of the nonprofit.')),
})

export type Nonprofit = v.InferOutput<typeof NonprofitSchema>

export const ListNonprofitsResponseSchema = v.object({
  _links: v.optional(v.pipe(PaginationLinksSchema, v.description('Pagination references.'))),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of items.'),
  ),
  nonprofits: v.optional(
    v.pipe(v.array(NonprofitSchema), v.description('The supported nonprofit organizations.')),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of pages.'),
  ),
})

export type ListNonprofitsResponse = v.InferOutput<typeof ListNonprofitsResponseSchema>

export const ThemeSummarySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the theme.')),
    mode: v.pipe(
      ThemeModeSchema,
      v.description('The terminal display mode. Possible values: **dark**, **light**.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the theme.')),
  }),
  v.description('The summary for a terminal theme in a list response.'),
)

export type ThemeSummary = v.InferOutput<typeof ThemeSummarySchema>

export const ListThemesResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(ThemeSummarySchema),
      v.description('The list of themes for the requested page.'),
    ),
    hasNextPage: v.pipe(
      v.boolean(),
      v.description('Indicates whether there are more themes after the current page.'),
    ),
  }),
  v.description(
    'The response with the paginated list of terminal themes containing the metadata of the themes.',
  ),
)

export type ListThemesResponse = v.InferOutput<typeof ListThemesResponseSchema>

export const ThemeAssetSchema = v.pipe(
  v.object({
    model: v.pipe(
      v.string(),
      v.description(
        'The terminal model that the asset is for. Must be one of the supported terminal models.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
      ),
    ),
  }),
  v.description('A single asset within a terminal theme, with a CDN URL.'),
)

export type ThemeAsset = v.InferOutput<typeof ThemeAssetSchema>

export const ThemeUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['dark', 'light']),
        v.description('The terminal display mode. Possible values: **dark**, **light**.'),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the theme. Must be unique per account within the same company context.',
        ),
      ),
    }),
  ),
  v.description('The request body for updating the metadata of a terminal theme.'),
)

export type ThemeUpdateRequest = v.InferOutput<typeof ThemeUpdateRequestSchema>

export const ThemeWithAssetDetailsSchema = v.pipe(
  v.object({
    assets: v.pipe(
      v.array(ThemeAssetSchema),
      v.description(
        'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the theme.')),
    mode: v.pipe(
      ThemeModeSchema,
      v.description('The terminal display mode. Possible values: **dark**, **light**.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the theme.')),
  }),
  v.description('The response containing full terminal theme details including asset CDN URLs.'),
)

export type ThemeWithAssetDetails = v.InferOutput<typeof ThemeWithAssetDetailsSchema>

export const UpdateThemeResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the theme.')),
    mode: v.pipe(
      ThemeModeSchema,
      v.description('The terminal display mode. Possible values: **dark**, **light**.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the theme.')),
  }),
  v.description('The response containing the updated terminal theme details.'),
)

export type UpdateThemeResponse = v.InferOutput<typeof UpdateThemeResponseSchema>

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
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListCompanyResponseSchema,
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  response: CompanySchema,
})

export const getCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      packageName: v.string(),
      versionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: AndroidAppsResponseSchema,
})

export const postCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  response: UploadAndroidAppResponseSchema,
})

export const getCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  response: AndroidAppSchema,
})

export const patchCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  response: ReprocessAndroidAppResponseSchema,
})

export const getCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      certificateName: v.string(),
    }),
  ),
  response: AndroidCertificatesResponseSchema,
})

export const postCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  response: UploadAndroidCertificateResponseSchema,
})

export const getCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListCompanyApiCredentialsResponseSchema,
})

export const postCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: CreateCompanyApiCredentialRequestSchema,
  response: CreateCompanyApiCredentialResponseSchema,
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
  response: CompanyApiCredentialSchema,
})

export const patchCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
  json: UpdateCompanyApiCredentialRequestSchema,
  response: CompanyApiCredentialSchema,
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
    response: AllowedOriginsResponseSchema,
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
    json: AllowedOriginSchema,
    response: AllowedOriginSchema,
  })

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    response: AllowedOriginSchema,
  })

export const deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
    response: GenerateApiKeyResponseSchema,
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), apiCredentialId: v.string() }),
    response: GenerateClientKeyResponseSchema,
  })

export const getCompaniesCompanyIdBillingEntitiesHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(v.object({ name: v.string() })),
  response: BillingEntitiesResponseSchema,
})

export const getCompaniesCompanyIdMerchantsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListMerchantResponseSchema,
})

export const getCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      name: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ShippingLocationsResponseSchema,
})

export const postCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: ShippingLocationSchema,
  response: ShippingLocationSchema,
})

export const getCompaniesCompanyIdTerminalActionsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      status: v.string(),
      type: v.string(),
    }),
  ),
  response: ListExternalTerminalActionsResponseSchema,
})

export const getCompaniesCompanyIdTerminalActionsActionIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), actionId: v.string() }),
  response: ExternalTerminalActionSchema,
})

export const getCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.object({ model: v.string() }),
  response: LogoSchema,
})

export const patchCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.object({ model: v.string() }),
  json: LogoSchema,
  response: LogoSchema,
})

export const getCompaniesCompanyIdTerminalModelsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  response: TerminalModelsResponseSchema,
})

export const getCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      customerOrderReference: v.string(),
      status: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: TerminalOrdersResponseSchema,
})

export const postCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: TerminalOrderRequestSchema,
  response: TerminalOrderSchema,
})

export const getCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), orderId: v.string() }),
  response: TerminalOrderSchema,
})

export const patchCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), orderId: v.string() }),
  json: TerminalOrderRequestSchema,
  response: TerminalOrderSchema,
})

export const postCompaniesCompanyIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: v.object({ companyId: v.string(), orderId: v.string() }),
  response: TerminalOrderSchema,
})

export const getCompaniesCompanyIdTerminalProductsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.object({
    country: v.string(),
    terminalModelId: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: TerminalProductsResponseSchema,
})

export const getCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  response: TerminalSettingsSchema,
})

export const patchCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: TerminalSettingsSchema,
  response: TerminalSettingsSchema,
})

export const getCompaniesCompanyIdUsersHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      username: v.string(),
    }),
  ),
  response: ListCompanyUsersResponseSchema,
})

export const postCompaniesCompanyIdUsersHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: CreateCompanyUserRequestSchema,
  response: CreateCompanyUserResponseSchema,
})

export const getCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), userId: v.string() }),
  response: CompanyUserSchema,
})

export const patchCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), userId: v.string() }),
  json: UpdateCompanyUserRequestSchema,
  response: CompanyUserSchema,
})

export const getCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListWebhooksResponseSchema,
})

export const postCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: CreateCompanyWebhookRequestSchema,
  response: WebhookSchema,
})

export const getCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), webhookId: v.string() }),
  response: WebhookSchema,
})

export const deleteCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), webhookId: v.string() }),
})

export const patchCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), webhookId: v.string() }),
  json: UpdateCompanyWebhookRequestSchema,
  response: WebhookSchema,
})

export const postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: v.object({ companyId: v.string(), webhookId: v.string() }),
  response: GenerateHmacKeyResponseSchema,
})

export const postCompaniesCompanyIdWebhooksWebhookIdTestHandler = defineHandler({
  param: v.object({ companyId: v.string(), webhookId: v.string() }),
  json: TestCompanyWebhookRequestSchema,
  response: TestWebhookResponseSchema,
})

export const postCompaniesCompanyIdCampaignManagementHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: DonationCampaignRequestSchema,
  response: DonationCampaignSchema,
})

export const getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdHandler =
  defineHandler({
    param: v.object({ companyId: v.string(), accountHolderId: v.string() }),
    query: v.object({
      status: v.optional(v.string()),
      pageNumber: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
    }),
    response: ListDonationCampaignsResponseSchema,
  })

export const deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), donationCampaignId: v.string() }),
})

export const patchCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), donationCampaignId: v.string() }),
  json: DonationCampaignUpdateSchema,
  response: DonationCampaignSchema,
})

export const postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusHandler =
  defineHandler({
    param: v.object({
      companyId: v.string(),
      donationCampaignId: v.string(),
      status: CampaignStatusTransitionSchema,
    }),
    response: DonationCampaignSchema,
  })

export const getCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unique identifier of the company account.'),
    ),
  }),
  response: CertificateSearchResponseSchema,
})

export const postCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unique identifier of the company account.'),
    ),
  }),
  json: ClientCertificateRequestSchema,
  response: ClientCertificateWithChainSchema,
})

export const postCompaniesCompanyIdNonprofitsHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.object({
    searchTerm: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    pageNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    goal: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  json: ListNonprofitsRequestSchema,
  response: ListNonprofitsResponseSchema,
})

export const getCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  query: v.object({
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    search: v.optional(v.string()),
  }),
  response: ListThemesResponseSchema,
})

export const postCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: CreateThemeRequestSchema,
  response: CreateThemeResponseSchema,
})

export const postCompaniesCompanyIdTerminalThemesUnapplyHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
})

export const getCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  response: ThemeWithAssetDetailsSchema,
})

export const deleteCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
})

export const patchCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  json: ThemeUpdateRequestSchema,
  response: UpdateThemeResponseSchema,
})

export const postCompaniesCompanyIdTerminalThemesIdApplyHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
  form: AssetUploadRequestSchema,
  response: ThemeAssetSchema,
})

export const deleteCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: v.object({ companyId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
  form: AssetUploadRequestSchema,
  response: ThemeAssetSchema,
})

export const getMeHandler = defineHandler({ response: MeApiCredentialSchema })

export const getMeAllowedOriginsHandler = defineHandler({ response: AllowedOriginsResponseSchema })

export const postMeAllowedOriginsHandler = defineHandler({
  json: CreateAllowedOriginRequestSchema,
  response: AllowedOriginSchema,
})

export const getMeAllowedOriginsOriginIdHandler = defineHandler({
  param: v.object({ originId: v.string() }),
  response: AllowedOriginSchema,
})

export const deleteMeAllowedOriginsOriginIdHandler = defineHandler({
  param: v.object({ originId: v.string() }),
})

export const postMeGenerateClientKeyHandler = defineHandler({
  response: GenerateClientKeyResponseSchema,
})

export const getMerchantsHandler = defineHandler({
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListMerchantResponseSchema,
})

export const postMerchantsHandler = defineHandler({
  json: CreateMerchantRequestSchema,
  response: CreateMerchantResponseSchema,
})

export const getMerchantsMerchantIdHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: MerchantSchema,
})

export const postMerchantsMerchantIdActivateHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: RequestActivationResponseSchema,
})

export const getMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListMerchantApiCredentialsResponseSchema,
})

export const postMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: CreateMerchantApiCredentialRequestSchema,
  response: CreateApiCredentialResponseSchema,
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
  response: ApiCredentialSchema,
})

export const patchMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
  json: UpdateMerchantApiCredentialRequestSchema,
  response: ApiCredentialSchema,
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
    response: AllowedOriginsResponseSchema,
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
    json: AllowedOriginSchema,
    response: AllowedOriginSchema,
  })

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    response: AllowedOriginSchema,
  })

export const deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
    response: GenerateApiKeyResponseSchema,
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), apiCredentialId: v.string() }),
    response: GenerateClientKeyResponseSchema,
  })

export const getMerchantsMerchantIdBillingEntitiesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(v.object({ name: v.string() })),
  response: BillingEntitiesResponseSchema,
})

export const getMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      storeId: v.string(),
      businessLineId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaymentMethodResponseSchema,
})

export const postMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: PaymentMethodSetupInfoSchema,
  response: PaymentMethodSchema,
})

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), paymentMethodId: v.string() }),
  response: PaymentMethodSchema,
})

export const patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), paymentMethodId: v.string() }),
  json: UpdatePaymentMethodInfoSchema,
  response: PaymentMethodSchema,
})

export const postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), paymentMethodId: v.string() }),
    json: ApplePayInfoSchema,
  })

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), paymentMethodId: v.string() }),
    response: ApplePayResponseInfoSchema,
  })

export const getMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: PayoutSettingsResponseSchema,
})

export const postMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: PayoutSettingsRequestSchema,
  response: PayoutSettingsSchema,
})

export const getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), payoutSettingsId: v.string() }),
  response: PayoutSettingsSchema,
})

export const deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), payoutSettingsId: v.string() }),
})

export const patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), payoutSettingsId: v.string() }),
  json: UpdatePayoutSettingsRequestSchema,
  response: PayoutSettingsSchema,
})

export const getMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      name: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ShippingLocationsResponseSchema,
})

export const postMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: ShippingLocationSchema,
  response: ShippingLocationSchema,
})

export const getMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: SplitConfigurationListSchema,
})

export const postMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: SplitConfigurationSchema,
  response: SplitConfigurationSchema,
})

export const getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), splitConfigurationId: v.string() }),
  response: SplitConfigurationSchema,
})

export const postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), splitConfigurationId: v.string() }),
  json: SplitConfigurationRuleSchema,
  response: SplitConfigurationSchema,
})

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), splitConfigurationId: v.string() }),
    response: SplitConfigurationSchema,
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler(
  {
    param: v.object({ merchantId: v.string(), splitConfigurationId: v.string() }),
    json: UpdateSplitConfigurationRequestSchema,
    response: SplitConfigurationSchema,
  },
)

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: v.object({
      merchantId: v.string(),
      splitConfigurationId: v.string(),
      ruleId: v.string(),
    }),
    response: SplitConfigurationSchema,
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: v.object({
      merchantId: v.string(),
      splitConfigurationId: v.string(),
      ruleId: v.string(),
    }),
    json: UpdateSplitConfigurationRuleRequestSchema,
    response: SplitConfigurationSchema,
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdHandler =
  defineHandler({
    param: v.object({
      merchantId: v.string(),
      splitConfigurationId: v.string(),
      ruleId: v.string(),
      splitLogicId: v.string(),
    }),
    json: UpdateSplitConfigurationLogicRequestSchema,
    response: SplitConfigurationSchema,
  })

export const getMerchantsMerchantIdStoresHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reference: v.string(),
    }),
  ),
  response: ListStoresResponseSchema,
})

export const postMerchantsMerchantIdStoresHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: StoreCreationRequestSchema,
  response: StoreSchema,
})

export const getMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: v.object({ merchantId: v.string(), reference: v.string() }),
  query: v.object({ model: v.string() }),
  response: LogoSchema,
})

export const patchMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: v.object({ merchantId: v.string(), reference: v.string() }),
  query: v.object({ model: v.string() }),
  json: LogoSchema,
  response: LogoSchema,
})

export const getMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), reference: v.string() }),
  response: TerminalSettingsSchema,
})

export const patchMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), reference: v.string() }),
  json: TerminalSettingsSchema,
  response: TerminalSettingsSchema,
})

export const getMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), storeId: v.string() }),
  response: StoreSchema,
})

export const patchMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), storeId: v.string() }),
  json: UpdateStoreRequestSchema,
  response: StoreSchema,
})

export const getMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.object({ model: v.string() }),
  response: LogoSchema,
})

export const patchMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.object({ model: v.string() }),
  json: LogoSchema,
  response: LogoSchema,
})

export const getMerchantsMerchantIdTerminalModelsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: TerminalModelsResponseSchema,
})

export const getMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      customerOrderReference: v.string(),
      status: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: TerminalOrdersResponseSchema,
})

export const postMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: TerminalOrderRequestSchema,
  response: TerminalOrderSchema,
})

export const getMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  response: TerminalOrderSchema,
})

export const patchMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  json: TerminalOrderRequestSchema,
  response: TerminalOrderSchema,
})

export const postMerchantsMerchantIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  response: TerminalOrderSchema,
})

export const getMerchantsMerchantIdTerminalProductsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.object({
    country: v.string(),
    terminalModelId: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: TerminalProductsResponseSchema,
})

export const getMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  response: TerminalSettingsSchema,
})

export const patchMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: TerminalSettingsSchema,
  response: TerminalSettingsSchema,
})

export const getMerchantsMerchantIdUsersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      username: v.string(),
    }),
  ),
  response: ListMerchantUsersResponseSchema,
})

export const postMerchantsMerchantIdUsersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: CreateMerchantUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const getMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), userId: v.string() }),
  response: UserSchema,
})

export const patchMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), userId: v.string() }),
  json: UpdateMerchantUserRequestSchema,
  response: UserSchema,
})

export const getMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListWebhooksResponseSchema,
})

export const postMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: CreateMerchantWebhookRequestSchema,
  response: WebhookSchema,
})

export const getMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), webhookId: v.string() }),
  response: WebhookSchema,
})

export const deleteMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), webhookId: v.string() }),
})

export const patchMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), webhookId: v.string() }),
  json: UpdateMerchantWebhookRequestSchema,
  response: WebhookSchema,
})

export const postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: v.object({ merchantId: v.string(), webhookId: v.string() }),
  response: GenerateHmacKeyResponseSchema,
})

export const postMerchantsMerchantIdWebhooksWebhookIdTestHandler = defineHandler({
  param: v.object({ merchantId: v.string(), webhookId: v.string() }),
  json: TestWebhookRequestSchema,
  response: TestWebhookResponseSchema,
})

export const getMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.object({
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    search: v.optional(v.string()),
  }),
  response: ListThemesResponseSchema,
})

export const postMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  json: CreateThemeRequestSchema,
  response: CreateThemeResponseSchema,
})

export const postMerchantsMerchantIdTerminalThemesUnapplyHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
})

export const getMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  response: ThemeWithAssetDetailsSchema,
})

export const deleteMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
})

export const patchMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  json: ThemeUpdateRequestSchema,
  response: UpdateThemeResponseSchema,
})

export const postMerchantsMerchantIdTerminalThemesIdApplyHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
  form: AssetUploadRequestSchema,
  response: ThemeAssetSchema,
})

export const deleteMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  query: v.object({
    type: v.picklist([
      'logo',
      'homeScreen',
      'idleScreen',
      'afterPaymentScreen',
      'shopperEngagementScreen',
    ]),
    model: v.picklist([
      'All',
      'SFO1',
      'M450',
      'S1F2',
      'S1E2L',
      'S1F2L',
      'S1F4Pro',
      'S1E4Pro',
      'S1U2',
      'S1U2M4',
      'LDN1',
      'AMS1',
      'P630',
    ]),
  }),
  form: AssetUploadRequestSchema,
  response: ThemeAssetSchema,
})

export const getStoresHandler = defineHandler({
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reference: v.string(),
      merchantId: v.string(),
    }),
  ),
  response: ListStoresResponseSchema,
})

export const postStoresHandler = defineHandler({
  json: StoreCreationWithMerchantCodeRequestSchema,
  response: StoreSchema,
})

export const getStoresStoreIdHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  response: StoreSchema,
})

export const patchStoresStoreIdHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  json: UpdateStoreRequestSchema,
  response: StoreSchema,
})

export const getStoresStoreIdTerminalLogosHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  query: v.object({ model: v.string() }),
  response: LogoSchema,
})

export const patchStoresStoreIdTerminalLogosHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  query: v.object({ model: v.string() }),
  json: LogoSchema,
  response: LogoSchema,
})

export const getStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  response: TerminalSettingsSchema,
})

export const patchStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
  json: TerminalSettingsSchema,
  response: TerminalSettingsSchema,
})

export const postStoresStoreIdTerminalThemesUnapplyHandler = defineHandler({
  param: v.object({ storeId: v.string() }),
})

export const postStoresStoreIdTerminalThemesIdApplyHandler = defineHandler({
  param: v.object({ storeId: v.string(), id: v.string() }),
})

export const getTerminalsHandler = defineHandler({
  query: v.partial(
    v.object({
      searchQuery: v.string(),
      otpQuery: v.string(),
      countries: v.string(),
      merchantIds: v.string(),
      storeIds: v.string(),
      brandModels: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ListTerminalsResponseSchema,
})

export const postTerminalsScheduleActionsHandler = defineHandler({
  json: ScheduleTerminalActionsRequestSchema,
  response: ScheduleTerminalActionsResponseSchema,
})

export const postTerminalsTerminalIdReassignHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
  json: TerminalReassignmentRequestSchema,
})

export const getTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
  response: LogoSchema,
})

export const patchTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
  json: LogoSchema,
  response: LogoSchema,
})

export const getTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
  response: TerminalSettingsSchema,
})

export const patchTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
  json: TerminalSettingsSchema,
  response: TerminalSettingsSchema,
})

export const postTerminalsTerminalIdTerminalThemesUnapplyHandler = defineHandler({
  param: v.object({ terminalId: v.string() }),
})

export const postTerminalsTerminalIdTerminalThemesIdApplyHandler = defineHandler({
  param: v.object({ terminalId: v.string(), id: v.string() }),
})
