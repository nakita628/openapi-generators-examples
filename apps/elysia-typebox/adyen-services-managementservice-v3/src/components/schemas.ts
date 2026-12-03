import { t } from 'elysia'

export const TransactionDescriptionInfoSchema = t.Object(
  {
    doingBusinessAsName: t.Optional(
      t.String({
        maxLength: 22,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['append', 'dynamic', 'fixed'], {
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
        default: 'dynamic',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccelInfoSchema = t.Object(
  {
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const TransactionDescriptionResponseInfoSchema = t.Object(
  {
    doingBusinessAsName: t.Optional(
      t.String({
        maxLength: 22,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['append', 'dynamic', 'fixed'], {
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
        default: 'dynamic',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccelResponseInfoSchema = t.Object(
  {
    networkProcessingMode: t.Optional(
      t.UnionEnum(['auth', 'sale'], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
        default: undefined,
      }),
    ),
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const AccelUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const AdditionalCommissionSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'Unique identifier of the balance account to which the additional commission is booked.',
      }),
    ),
    fixedAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A fixed commission fee, in minor units.',
      }),
    ),
    variablePercentage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A variable commission fee, in basis points.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalSettingsSchema = t.Object(
  {
    includeEventCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalSettingsResponseSchema = t.Object(
  {
    excludeEventCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Object containing list of event codes for which the notification will not be sent. ',
      }),
    ),
    includeEventCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    companyName: t.Optional(t.String({ description: 'The name of the company.' })),
    country: t.Optional(
      t.String({
        description:
          'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      }),
    ),
    postalCode: t.Optional(t.String({ description: 'The postal code.' })),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
    streetAddress: t.Optional(
      t.String({ description: 'The name of the street, and the house or building number.' }),
    ),
    streetAddress2: t.Optional(t.String({ description: 'Additional address details, if any.' })),
  },
  { additionalProperties: false },
)

export const AffirmInfoSchema = t.Object(
  {
    pricePlan: t.Optional(
      t.String({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
    supportEmail: t.String({ description: 'Merchant support email used to manage disputes.' }),
  },
  { additionalProperties: false },
)

export const AffirmResponseInfoSchema = t.Object(
  { publicApiKey: t.Optional(t.String({ description: 'Affirm public API key' })) },
  { additionalProperties: false },
)

export const AffirmUpdateInfoSchema = t.Object(
  {
    pricePlan: t.Optional(
      t.String({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AfterpayTouchInfoSchema = t.Object(
  {
    supportEmail: t.Optional(t.String({ description: 'Support Email' })),
    supportUrl: t.String({ description: 'Support Url' }),
  },
  { additionalProperties: false },
)

export const AfterpayTouchResponseInfoSchema = t.Object(
  {
    supportEmail: t.Optional(t.String({ description: 'Support Email' })),
    supportUrl: t.Optional(t.String({ description: 'Support Url' })),
  },
  { additionalProperties: false },
)

export const AlipayPlusInfoSchema = t.Object(
  {
    branchName: t.Optional(
      t.String({ description: 'The name of the company branch. Required for TrueMoney.' }),
    ),
    merchantMobileAppName: t.Optional(
      t.String({ description: 'The name of your mobile app. Required for TrueMoney.' }),
    ),
    productServiceDescription: t.Optional(
      t.String({
        description: 'The description of the product or service. Required for TrueMoney.',
      }),
    ),
    settlementCurrencyCode: t.Optional(
      t.String({ description: 'The currency used for settlement. Defaults to USD.' }),
    ),
  },
  { additionalProperties: false },
)

export const AlipayPlusResponseInfoSchema = t.Object(
  {
    settlementCurrencyCode: t.Optional(
      t.String({ description: 'The currency used for settlement.' }),
    ),
  },
  { additionalProperties: false },
)

export const LinksElementSchema = t.Object({ href: t.Optional(t.String()) })

export const LinksSchema = t.Object({ self: LinksElementSchema }, { additionalProperties: false })

export const AllowedOriginSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    domain: t.String({
      example: 'https://adyen.com',
      description: 'Domain of the allowed origin.',
    }),
    id: t.Optional(t.String({ description: 'Unique identifier of the allowed origin.' })),
  },
  { additionalProperties: false },
)

export const AllowedOriginsResponseSchema = t.Object(
  { data: t.Optional(t.Array(AllowedOriginSchema, { description: 'List of allowed origins.' })) },
  { additionalProperties: false },
)

export const AmexInfoSchema = t.Object(
  {
    midNumber: t.Optional(
      t.String({
        maxLength: 10,
        description:
          'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
      }),
    ),
    reuseMidNumber: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
        default: false,
      }),
    ),
    serviceLevel: t.UnionEnum(['noContract', 'gatewayContract', 'paymentDesignatorContract'], {
      description:
        'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AmexResponseInfoSchema = t.Object(
  {
    midNumber: t.Optional(t.String({ description: 'Merchant ID (MID) number.' })),
    reuseMidNumber: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
      }),
    ),
    serviceLevel: t.Optional(
      t.String({
        description:
          ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const AncvInfoSchema = t.Object(
  {
    shopId: t.String({
      pattern: '^[19][0-9]{7}$',
      minLength: 8,
      maxLength: 8,
      description:
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    }),
  },
  { additionalProperties: false },
)

export const AncvResponseInfoSchema = t.Object(
  {
    shopId: t.Optional(
      t.String({
        description:
          'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AndroidAppErrorSchema = t.Object(
  {
    errorCode: t.Optional(
      t.String({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
      }),
    ),
    terminalModels: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of payment terminal models to which the returned `errorCode` applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AndroidAppSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description that was provided when uploading the app. The description is not shown on the terminal.',
      }),
    ),
    errorCode: t.Optional(
      t.String({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
        deprecated: true,
      }),
    ),
    errors: t.Optional(
      t.Array(AndroidAppErrorSchema, { description: 'The list of errors of the Android app.' }),
    ),
    id: t.String({ description: 'The unique identifier of the app.' }),
    label: t.Optional(t.String({ description: 'The app name that is shown on the terminal.' })),
    packageName: t.Optional(
      t.String({ description: 'The package name that uniquely identifies the Android app.' }),
    ),
    status: t.UnionEnum(['archived', 'error', 'invalid', 'processing', 'ready'], {
      description:
        'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
      default: undefined,
    }),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version number of the app.',
      }),
    ),
    versionName: t.Optional(
      t.String({ description: 'The app version number that is shown on the terminal.' }),
    ),
  },
  { additionalProperties: false },
)

export const AndroidAppsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(AndroidAppSchema, { description: 'Apps uploaded for Android payment terminals.' }),
    ),
  },
  { additionalProperties: false },
)

export const AndroidCertificateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description that was provided when uploading the certificate.',
      }),
    ),
    extension: t.Optional(
      t.String({
        description:
          'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the certificate.' }),
    name: t.Optional(
      t.String({ description: 'The file name of the certificate. For example, **mycert**.' }),
    ),
    notAfter: t.Optional(
      t.Date({ description: 'The date when the certificate stops to be valid.' }),
    ),
    notBefore: t.Optional(
      t.Date({ description: 'The date when the certificate starts to be valid.' }),
    ),
    status: t.Optional(t.String({ description: 'The status of the certificate.' })),
  },
  { additionalProperties: false },
)

export const AndroidCertificatesResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(AndroidCertificateSchema, {
        description: 'Uploaded Android certificates for Android payment terminals.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApiCredentialLinksSchema = t.Object(
  {
    allowedOrigins: t.Optional(LinksElementSchema),
    company: t.Optional(LinksElementSchema),
    generateApiKey: t.Optional(LinksElementSchema),
    generateClientKey: t.Optional(LinksElementSchema),
    merchant: t.Optional(LinksElementSchema),
    self: LinksElementSchema,
  },
  { additionalProperties: false },
)

export const ApiCredentialSchema = t.Object(
  {
    _links: t.Optional(ApiCredentialLinksSchema),
    active: t.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: t.Array(t.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: t.Optional(
      t.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: t.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: t.Optional(
      t.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: t.String({ description: 'Unique identifier of the API credential.' }),
    roles: t.Array(t.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: t.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { additionalProperties: false },
)

export const ApplePayInfoSchema = t.Object(
  {
    domains: t.Array(t.String(), {
      description:
        'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    }),
  },
  { additionalProperties: false },
)

export const ApplePayResponseInfoSchema = t.Object(
  {
    domains: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AssociatedPaymentMethodSchema = t.Object(
  {
    enabled: t.Boolean({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    }),
    id: t.String({ description: 'The identifier of the payment method.' }),
    type: t.String({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    }),
  },
  { additionalProperties: false },
)

export const BcmcInfoSchema = t.Object(
  {
    enableBcmcMobile: t.Optional(
      t.Boolean({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BcmcResponseInfoSchema = t.Object(
  {
    enableBcmcMobile: t.Optional(
      t.Boolean({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const BcmcUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const BoncardInfoSchema = t.Object(
  {
    terminalId: t.String({
      pattern: '^[A-Za-z0-9]{6,10}$',
      minLength: 6,
      maxLength: 10,
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    }),
  },
  { additionalProperties: false },
)

export const BoncardResponseInfoSchema = t.Object(
  {
    terminalId: t.Optional(
      t.String({
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BoncardUpdateInfoSchema = t.Object(
  {
    terminalId: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9]{6,10}$',
        minLength: 6,
        maxLength: 10,
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BillingEntitySchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    email: t.Optional(t.String({ description: 'The email address of the billing entity.' })),
    id: t.Optional(
      t.String({
        description:
          'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The unique name of the billing entity.' })),
    taxId: t.Optional(t.String({ description: 'The tax number of the billing entity.' })),
  },
  { additionalProperties: false },
)

export const BillingEntitiesResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(BillingEntitySchema, {
        description: 'List of legal entities that can be used for the billing of orders.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardholderReceiptSchema = t.Object(
  {
    headerForAuthorizedReceipt: t.Optional(
      t.String({
        description:
          'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CarnetInfoSchema = t.Object(
  {
    addMccAcronym: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const CarnetResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const CartesBancairesInfoSchema = t.Object(
  {
    siret: t.String({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const CartesBancairesResponseInfoSchema = t.Object(
  {
    siret: t.Optional(t.String({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' })),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const CartesBancairesUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const CashAppUpdateInfoSchema = t.Object(
  {
    logoUrl: t.Optional(
      t.String({
        description: 'The URL of the logo image shown in Cash App checkout next to payments.',
      }),
    ),
    merchantName: t.Optional(
      t.String({ description: 'The merchant display name shown in Cash App checkout.' }),
    ),
  },
  { additionalProperties: false },
)

export const ClearpayInfoSchema = t.Object(
  { supportUrl: t.String({ description: 'Support Url' }) },
  { additionalProperties: false },
)

export const ClearpayResponseInfoSchema = t.Object(
  { supportUrl: t.Optional(t.String({ description: 'Support Url' })) },
  { additionalProperties: false },
)

export const CommissionSchema = t.Object(
  {
    fixedAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A fixed commission fee, in minor units.',
      }),
    ),
    variablePercentage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A variable commission fee, in basis points.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CompanyLinksSchema = t.Object(
  {
    apiCredentials: t.Optional(LinksElementSchema),
    self: LinksElementSchema,
    users: t.Optional(LinksElementSchema),
    webhooks: t.Optional(LinksElementSchema),
  },
  { additionalProperties: false },
)

export const DataCenterSchema = t.Object(
  {
    livePrefix: t.Optional(
      t.String({
        description:
          'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CompanySchema = t.Object(
  {
    _links: t.Optional(CompanyLinksSchema),
    dataCenters: t.Optional(
      t.Array(DataCenterSchema, {
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Your description for the company account, maximum 300 characters' }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the company account.' })),
    name: t.Optional(t.String({ description: 'The legal or trading name of the company.' })),
    reference: t.Optional(t.String({ description: 'Your reference to the account' })),
    status: t.Optional(
      t.String({
        description:
          'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CompanyApiCredentialSchema = t.Object(
  {
    _links: t.Optional(ApiCredentialLinksSchema),
    active: t.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: t.Array(t.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: t.Optional(
      t.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
      }),
    ),
    clientKey: t.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: t.Optional(
      t.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: t.String({ description: 'Unique identifier of the API credential.' }),
    roles: t.Array(t.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: t.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { additionalProperties: false },
)

export const NameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const CompanyUserSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: t.Optional(t.Array(t.String(), { description: 'Set of apps available to this user' })),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: t.String({ description: 'The email address of the user.' }),
    id: t.String({ description: 'The unique identifier of the user.' }),
    name: t.Optional(NameSchema),
    roles: t.Array(t.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: t.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { additionalProperties: false },
)

export const CurrencySchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: t.String({
      description:
        'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
    }),
    maxAmount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    percentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ConfigurationSchema = t.Object(
  {
    brand: t.String({
      description:
        'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
    }),
    commercial: t.Optional(
      t.Boolean({
        description: 'Set to **true** to apply surcharges only to commercial/business cards.',
      }),
    ),
    country: t.Optional(
      t.Array(t.String(), {
        description:
          'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
      }),
    ),
    currencies: t.Array(CurrencySchema, {
      description: 'Currency and percentage or amount of the surcharge.',
    }),
    sources: t.Optional(
      t.Array(t.String(), {
        description: 'Funding source. Possible values:\n* **Credit**\n* **Debit**',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UrlSchema = t.Object(
  {
    encrypted: t.Optional(
      t.Boolean({ description: 'Indicates if the message sent to this URL should be encrypted.' }),
    ),
    password: t.Optional(
      t.String({ description: 'The password for authentication of the notifications.' }),
    ),
    url: t.Optional(t.String({ description: 'The URL in the format: http(s)://domain.com.' })),
    username: t.Optional(
      t.String({ description: 'The username for authentication of the notifications.' }),
    ),
  },
  { additionalProperties: false },
)

export const EventUrlSchema = t.Object(
  {
    eventLocalUrls: t.Optional(
      t.Array(UrlSchema, {
        description:
          'One or more local URLs to send event notifications to when using Terminal API.',
      }),
    ),
    eventPublicUrls: t.Optional(
      t.Array(UrlSchema, {
        description:
          'One or more public URLs to send event notifications to when using Terminal API.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ConnectivitySchema = t.Object(
  {
    simcardStatus: t.Optional(
      t.UnionEnum(['ACTIVATED', 'INVENTORY'], {
        description:
          "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
        default: undefined,
      }),
    ),
    terminalIPAddressURL: t.Optional(EventUrlSchema),
  },
  { additionalProperties: false },
)

export const ContactSchema = t.Object(
  {
    email: t.Optional(t.String({ description: "The individual's email address." })),
    firstName: t.Optional(t.String({ description: "The individual's first name." })),
    infix: t.Optional(t.String({ description: "The infix in the individual's name, if any." })),
    lastName: t.Optional(t.String({ description: "The individual's last name." })),
    phoneNumber: t.Optional(
      t.String({
        description:
          "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAllowedOriginRequestSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    domain: t.String({
      example: 'https://adyen.com',
      description: 'Domain of the allowed origin.',
    }),
    id: t.Optional(t.String({ description: 'Unique identifier of the allowed origin.' })),
  },
  { additionalProperties: false },
)

export const CreateApiCredentialResponseSchema = t.Object(
  {
    _links: t.Optional(ApiCredentialLinksSchema),
    active: t.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: t.Array(t.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: t.Optional(
      t.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: t.String({ description: 'The API key for the API credential that was created.' }),
    clientKey: t.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: t.Optional(
      t.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: t.String({ description: 'Unique identifier of the API credential.' }),
    password: t.String({ description: 'The password for the API credential that was created.' }),
    roles: t.Array(t.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: t.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { additionalProperties: false },
)

export const CreateCompanyApiCredentialRequestSchema = t.Object(
  {
    allowedOrigins: t.Optional(
      t.Array(t.String(), {
        description:
          'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the API credential.' })),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateCompanyApiCredentialResponseSchema = t.Object(
  {
    _links: t.Optional(ApiCredentialLinksSchema),
    active: t.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: t.Array(t.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: t.Optional(
      t.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: t.String({ description: 'The API key for the API credential that was created.' }),
    associatedMerchantAccounts: t.Array(t.String(), {
      description: 'List of merchant accounts that the API credential has access to.',
    }),
    clientKey: t.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: t.Optional(
      t.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: t.String({ description: 'Unique identifier of the API credential.' }),
    password: t.String({ description: 'The password for the API credential that was created.' }),
    roles: t.Array(t.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: t.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { additionalProperties: false },
)

export const CreateCompanyUserRequestSchema = t.Object(
  {
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: t.String({ description: 'The email address of the user.' }),
    loginMethod: t.Optional(
      t.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema,
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: t.Optional(
      t.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  },
  { additionalProperties: false },
)

export const CreateCompanyUserResponseSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: t.Optional(t.Array(t.String(), { description: 'Set of apps available to this user' })),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: t.String({ description: 'The email address of the user.' }),
    id: t.String({ description: 'The unique identifier of the user.' }),
    name: t.Optional(NameSchema),
    roles: t.Array(t.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: t.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { additionalProperties: false },
)

export const CreateCompanyWebhookRequestSchema = t.Object(
  {
    acceptsExpiredCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: t.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: t.Optional(AdditionalSettingsSchema),
    communicationFormat: t.UnionEnum(['http', 'json', 'soap'], {
      example: 'soap',
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      default: undefined,
    }),
    description: t.Optional(
      t.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'TLSv1.2', 'TLSv1.3'], {
        example: 'TLSv1.2',
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        default: undefined,
      }),
    ),
    filterMerchantAccountType: t.UnionEnum(['allAccounts', 'excludeAccounts', 'includeAccounts'], {
      description:
        'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
      default: undefined,
    }),
    filterMerchantAccounts: t.Array(t.String(), {
      description:
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
    }),
    networkType: t.Optional(
      t.UnionEnum(['local', 'public'], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: t.Optional(
      t.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: t.String({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: t.String({
      example: 'http://www.adyen.com',
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    }),
    username: t.Optional(
      t.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMerchantApiCredentialRequestSchema = t.Object(
  {
    allowedOrigins: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the API credential.' })),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMerchantRequestSchema = t.Object(
  {
    businessLineId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    companyId: t.String({ description: 'The unique identifier of the company account.' }),
    description: t.Optional(
      t.String({
        maxLength: 300,
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    legalEntityId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    pricingPlan: t.Optional(
      t.String({
        description:
          'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
      }),
    ),
    salesChannels: t.Optional(
      t.Array(t.String(), {
        description: 'List of sales channels that the merchant will process payments with',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMerchantResponseSchema = t.Object(
  {
    businessLineId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
      }),
    ),
    companyId: t.Optional(
      t.String({ description: 'The unique identifier of the company account.' }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 300,
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
      }),
    ),
    legalEntityId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
      }),
    ),
    pricingPlan: t.Optional(
      t.String({
        description:
          'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
      }),
    ),
    reference: t.Optional(t.String({ description: 'Your reference for the merchant account.' })),
  },
  { additionalProperties: false },
)

export const CreateMerchantUserRequestSchema = t.Object(
  {
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    email: t.String({ description: 'The email address of the user.' }),
    loginMethod: t.Optional(
      t.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema,
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: t.Optional(
      t.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  },
  { additionalProperties: false },
)

export const CreateMerchantWebhookRequestSchema = t.Object(
  {
    acceptsExpiredCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: t.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: t.Optional(AdditionalSettingsSchema),
    communicationFormat: t.UnionEnum(['http', 'json', 'soap'], {
      example: 'soap',
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      default: undefined,
    }),
    description: t.Optional(
      t.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'TLSv1.2', 'TLSv1.3'], {
        example: 'TLSv1.2',
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        default: undefined,
      }),
    ),
    networkType: t.Optional(
      t.UnionEnum(['local', 'public'], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: t.Optional(
      t.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: t.String({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: t.String({
      example: 'http://www.adyen.com',
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    }),
    username: t.Optional(
      t.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { additionalProperties: false },
)

export const CreateUserResponseSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: t.Optional(t.Array(t.String(), { description: 'Set of apps available to this user' })),
    email: t.String({ description: 'The email address of the user.' }),
    id: t.String({ description: 'The unique identifier of the user.' }),
    name: t.Optional(NameSchema),
    roles: t.Array(t.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: t.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { additionalProperties: false },
)

export const CupResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const CustomNotificationSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    eventCode: t.Optional(
      t.String({
        description:
          'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
      }),
    ),
    eventDate: t.Optional(
      t.Date({
        description:
          'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
      }),
    ),
    merchantReference: t.Optional(
      t.String({ description: 'Your reference for the custom test notification.' }),
    ),
    paymentMethod: t.Optional(
      t.String({
        description:
          'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
      }),
    ),
    reason: t.Optional(t.String({ description: 'A description of what caused the notification.' })),
    success: t.Optional(
      t.Boolean({
        description:
          'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DccSchema = t.Object(
  {
    enableDcc: t.Optional(
      t.Boolean({
        description:
          'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DinersInfoSchema = t.Object(
  {
    midNumber: t.Optional(
      t.String({
        maxLength: 14,
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
      }),
    ),
    reuseMidNumber: t.Boolean({
      description:
        'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
      default: false,
    }),
    serviceLevel: t.Optional(
      t.UnionEnum(['noContract', 'gatewayContract'], {
        description:
          'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const DinersResponseInfoSchema = t.Object(
  {
    midNumber: t.Optional(t.String({ description: 'MID (Merchant ID) number.' })),
    reuseMidNumber: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
      }),
    ),
    serviceLevel: t.Optional(
      t.String({
        description:
          'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const DiscoverResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const EFTDirectDebitCAResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const EbtInfoSchema = t.Object(
  {
    fnaNumber: t.String({
      pattern: '^[0-9]{7}$',
      maxLength: 7,
      description: 'Food and Nutrition Administration (FNA) number for EBT.',
    }),
  },
  { additionalProperties: false },
)

export const EbtResponseInfoSchema = t.Object(
  {
    fnaNumber: t.Optional(
      t.String({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
    ),
  },
  { additionalProperties: false },
)

export const EbtUpdateInfoSchema = t.Object(
  {
    fnaNumber: t.String({
      pattern: '^[0-9]{7}$',
      maxLength: 7,
      description: 'Food and Nutrition Administration (FNA) number for EBT.',
    }),
  },
  { additionalProperties: false },
)

export const EftPosAustraliaResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const ExternalTerminalActionSchema = t.Object(
  {
    actionType: t.Optional(
      t.String({
        description:
          'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
      }),
    ),
    config: t.Optional(
      t.String({ description: 'Technical information about the terminal action.' }),
    ),
    confirmedAt: t.Optional(
      t.Date({ description: 'The date and time when the action was carried out.' }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID of the terminal action.' })),
    result: t.Optional(t.String({ description: 'The result message for the action.' })),
    scheduledAt: t.Optional(
      t.Date({ description: 'The date and time when the action was scheduled to happen.' }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
      }),
    ),
    terminalId: t.Optional(
      t.String({ description: 'The unique ID of the terminal that the action applies to.' }),
    ),
  },
  { additionalProperties: false },
)

export const FileSchema = t.Object(
  {
    data: t.String({
      description: 'The certificate content converted to a Base64-encoded string.',
    }),
    name: t.String({
      description: 'The name of the certificate. Must be unique across Wi-Fi profiles.',
    }),
  },
  { additionalProperties: false },
)

export const ForceRebootDetailsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('ForceReboot', {
        description:
          'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
        default: 'ForceReboot',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GenerateApiKeyResponseSchema = t.Object(
  { apiKey: t.String({ description: 'The generated API key.' }) },
  { additionalProperties: false },
)

export const GenerateClientKeyResponseSchema = t.Object(
  { clientKey: t.String({ description: 'Generated client key' }) },
  { additionalProperties: false },
)

export const GenerateHmacKeyResponseSchema = t.Object(
  { hmacKey: t.String({ description: 'The HMAC key generated for this webhook.' }) },
  { additionalProperties: false },
)

export const GenericPmWithTdiInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const GenericPmWithTdiUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const GirocardResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const GivexInfoSchema = t.Object(
  {
    currencyCode: t.String({
      description: 'The three-character ISO currency code, such as **EUR**.',
    }),
    password: t.String({ description: 'The password provided by the acquirer.' }),
    paymentFlow: t.UnionEnum(['Ecommerce', 'POS'], {
      description: 'The sales channel used for the payment.',
      default: undefined,
    }),
    username: t.String({ description: 'The username provided by the acquirer.' }),
  },
  { additionalProperties: false },
)

export const GivexResponseInfoSchema = t.Object(
  {
    currencyCode: t.Optional(t.String({ description: 'The three-character ISO currency code' })),
    password: t.Optional(t.String({ description: 'The password provided by the acquirer.' })),
    paymentFlow: t.Optional(t.String({ description: 'The sales channel used for the payment.' })),
    username: t.Optional(t.String({ description: 'The username provided by the acquirer.' })),
  },
  { additionalProperties: false },
)

export const GooglePayInfoSchema = t.Object(
  {
    merchantId: t.String({
      minLength: 16,
      maxLength: 20,
      description:
        'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    }),
    reuseMerchantId: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GooglePayResponseInfoSchema = t.Object(
  {
    merchantId: t.Optional(t.String({ description: 'Google Pay [Merchant ID]' })),
    reuseMerchantId: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GratuitySchema = t.Object(
  {
    allowCustomAmount: t.Optional(
      t.Boolean({
        description:
          'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
      }),
    ),
    currency: t.Optional(
      t.String({ description: 'The currency that the tipping settings apply to.' }),
    ),
    predefinedTipEntries: t.Optional(
      t.Array(t.String(), {
        description:
          'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
      }),
    ),
    usePredefinedTipEntries: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const HardwareSchema = t.Object(
  {
    displayMaximumBackLight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The brightness of the display when the terminal is being used, expressed as a percentage.',
      }),
    ),
    resetTotalsHour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
    restartHour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const HomeScreenSettingsSchema = t.Object(
  {
    hideNavigationBar: t.Optional(t.Boolean({ description: 'Hide/show the navigation bar.' })),
    showPaymentsMenu: t.Optional(t.Boolean({ description: 'Show/hide the payments menu.' })),
    showSettingsMenu: t.Optional(t.Boolean({ description: 'Show/hide the settings menu.' })),
  },
  { additionalProperties: false },
)

export const IdNameSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The identifier of the terminal model.' })),
    name: t.Optional(t.String({ description: 'The name of the terminal model.' })),
  },
  { additionalProperties: false },
)

export const IdealResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const InstallAndroidAppDetailsSchema = t.Object(
  {
    appId: t.Optional(
      t.String({ description: 'The unique identifier of the app to be installed.' }),
    ),
    type: t.Optional(
      t.Literal('InstallAndroidApp', {
        description: 'Type of terminal action: Install an Android app.',
        default: 'InstallAndroidApp',
      }),
    ),
  },
  { additionalProperties: false },
)

export const InstallAndroidCertificateDetailsSchema = t.Object(
  {
    certificateId: t.Optional(
      t.String({ description: 'The unique identifier of the certificate to be installed.' }),
    ),
    type: t.Optional(
      t.Literal('InstallAndroidCertificate', {
        description: 'Type of terminal action: Install an Android certificate.',
        default: 'InstallAndroidCertificate',
      }),
    ),
  },
  { additionalProperties: false },
)

export const InstalledAPKsSchema = t.Object(
  {
    confirmationDate: t.Optional(
      t.Date({ description: 'The date and time when the app was installed.' }),
    ),
    packageName: t.Optional(t.String({ description: 'The package name of the app.' })),
    versionName: t.Optional(t.String({ description: 'The version name of the app.' })),
  },
  { additionalProperties: false },
)

export const InteracCardResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const JCBInfoSchema = t.Object(
  {
    midNumber: t.Optional(
      t.String({
        maxLength: 14,
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
      }),
    ),
    reuseMidNumber: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
        default: false,
      }),
    ),
    serviceLevel: t.Optional(
      t.UnionEnum(['noContract', 'gatewayContract', 'paymentDesignatorContract'], {
        description:
          'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const JCBResponseInfoSchema = t.Object(
  {
    midNumber: t.Optional(t.String({ description: 'MID (Merchant ID) number.' })),
    reuseMidNumber: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
      }),
    ),
    serviceLevel: t.Optional(
      t.String({
        description: 'Specifies the service level (settlement type) of this payment method.',
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const JSONObjectSchema = t.Object({})

export const JapaneseLocalizedAddressFieldsSchema = t.Object(
  {
    building: t.Optional(
      t.String({
        description: 'The building name, floor, and room number (建物名・階・部屋番号).',
      }),
    ),
    city: t.String({
      description: 'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    district: t.Optional(t.String({ description: 'The town or locality  (町域 / 町名).' })),
    line1: t.String({
      description:
        'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
      }),
    ),
    prefecture: t.String({
      description:
        'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
  },
  { additionalProperties: false },
)

export const JapaneseLocalizedAddressSchema = t.Object(
  {
    fields: JapaneseLocalizedAddressFieldsSchema,
    script: t.UnionEnum(['ja-Kana', 'ja-Hani'], {
      description:
        'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
      default: 'ja-Kana',
    }),
  },
  { additionalProperties: false },
)

export const KeySchema = t.Object(
  {
    identifier: t.Optional(t.String({ description: 'The unique identifier of the shared key.' })),
    passphrase: t.Optional(
      t.String({
        description:
          'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version number of the shared key.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KioskModeSettingsSchema = t.Object(
  {
    allowedAppsInKioskMode: t.Optional(
      t.Array(t.String(), {
        description: 'List of package names for apps allowed to run in kiosk mode.',
      }),
    ),
    kioskAppOnStartup: t.Optional(
      t.String({
        description:
          'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KlarnaInfoSchema = t.Object(
  {
    autoCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
      }),
    ),
    disputeEmail: t.String({ description: 'The email address for disputes.' }),
    region: t.UnionEnum(['NA', 'EU', 'CH', 'AU'], {
      description: 'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.',
      default: undefined,
    }),
    supportEmail: t.String({ description: 'The email address of merchant support.' }),
  },
  { additionalProperties: false },
)

export const KlarnaResponseInfoSchema = t.Object(
  {
    autoCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
      }),
    ),
    disputeEmail: t.Optional(t.String({ description: 'The email address for disputes.' })),
    region: t.Optional(
      t.UnionEnum(['AU', 'CH', 'EU', 'NA'], {
        description: 'The region of operation.',
        default: undefined,
      }),
    ),
    supportEmail: t.Optional(t.String({ description: 'The email address of merchant support.' })),
  },
  { additionalProperties: false },
)

export const PaginationLinksSchema = t.Object({
  first: LinksElementSchema,
  last: LinksElementSchema,
  next: t.Optional(LinksElementSchema),
  prev: t.Optional(LinksElementSchema),
  self: LinksElementSchema,
})

export const ListCompanyApiCredentialsResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(
      t.Array(CompanyApiCredentialSchema, { description: 'The list of API credentials.' }),
    ),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const ListCompanyResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(CompanySchema, { description: 'The list of companies.' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const ListCompanyUsersResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(CompanyUserSchema, { description: 'The list of users.' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const ListExternalTerminalActionsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(ExternalTerminalActionSchema, { description: 'The list of terminal actions.' }),
    ),
  },
  { additionalProperties: false },
)

export const ListMerchantApiCredentialsResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(ApiCredentialSchema, { description: 'The list of API credentials.' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const MerchantLinksSchema = t.Object(
  {
    apiCredentials: t.Optional(LinksElementSchema),
    self: LinksElementSchema,
    users: t.Optional(LinksElementSchema),
    webhooks: t.Optional(LinksElementSchema),
  },
  { additionalProperties: false },
)

export const MerchantSchema = t.Object(
  {
    _links: t.Optional(MerchantLinksSchema),
    captureDelay: t.Optional(
      t.String({
        description:
          'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
      }),
    ),
    companyId: t.Optional(
      t.String({
        description: 'The unique identifier of the company account this merchant belongs to',
      }),
    ),
    dataCenters: t.Optional(
      t.Array(DataCenterSchema, {
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    defaultShopperInteraction: t.Optional(
      t.String({
        description:
          'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'Your description for the merchant account, maximum 300 characters',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the merchant account.' })),
    merchantCity: t.Optional(
      t.String({
        description: 'The city where the legal entity of this merchant account is registered.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the legal entity associated with the merchant account.',
      }),
    ),
    pricingPlan: t.Optional(
      t.String({
        description:
          "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
      }),
    ),
    primarySettlementCurrency: t.Optional(
      t.String({
        description:
          'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
      }),
    ),
    reference: t.Optional(t.String({ description: 'Reference of the merchant account.' })),
    shopWebAddress: t.Optional(
      t.String({
        description: 'The URL for the ecommerce website used with this merchant account.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ListMerchantResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(MerchantSchema, { description: 'The list of merchant accounts.' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const UserSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Indicates whether this user is active.' })),
    apps: t.Optional(t.Array(t.String(), { description: 'Set of apps available to this user' })),
    email: t.String({ description: 'The email address of the user.' }),
    id: t.String({ description: 'The unique identifier of the user.' }),
    name: t.Optional(NameSchema),
    roles: t.Array(t.String(), {
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: t.String({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The username for this user.',
    }),
  },
  { additionalProperties: false },
)

export const ListMerchantUsersResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(UserSchema, { description: 'The list of users.' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const StoreLocationSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    country: t.String({
      description:
        'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    line1: t.Optional(t.String({ description: 'The street address.' })),
    line2: t.Optional(t.String({ description: 'Second address line.' })),
    line3: t.Optional(t.String({ description: 'Third address line.' })),
    postalCode: t.Optional(t.String({ description: 'The postal code.' })),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LocalShopperStatementSchema = t.Object(
  {
    script: t.String({
      description:
        'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: t.String({
      description:
        'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
    }),
  },
  { additionalProperties: false },
)

export const LocalStoreNameSchema = t.Object(
  {
    script: t.String({
      description:
        'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: t.String({
      description:
        'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
    }),
  },
  { additionalProperties: false },
)

export const LocalizedInformationSchema = t.Object(
  {
    localShopperStatement: t.Array(LocalShopperStatementSchema, {
      description:
        'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    }),
    localStoreName: t.Optional(
      t.Array(LocalStoreNameSchema, {
        description:
          'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
      }),
    ),
    localizedAddress: t.Optional(
      t.Array(JapaneseLocalizedAddressSchema, {
        description:
          'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoreSplitConfigurationSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
      }),
    ),
    splitConfigurationId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SubMerchantDataSchema = t.Object(
  {
    email: t.String({
      maxLength: 320,
      description: "The email associated with the sub-merchant's account.",
    }),
    id: t.String({
      description:
        'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
    }),
    mcc: t.String({
      description:
        "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
    }),
    name: t.String({
      description:
        'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
    }),
  },
  { additionalProperties: false },
)

export const StoreSchema = t.Object(
  {
    _links: t.Optional(LinksSchema),
    address: t.Optional(StoreLocationSchema),
    businessLineIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the store.' })),
    externalReferenceId: t.Optional(
      t.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'The unique identifier of the store. This value is generated by Adyen.',
      }),
    ),
    localizedInformation: t.Optional(LocalizedInformationSchema),
    merchantId: t.Optional(
      t.String({
        description: 'The unique identifier of the merchant account that the store belongs to.',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        description:
          "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
      }),
    ),
    splitConfiguration: t.Optional(StoreSplitConfigurationSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'inactive'], {
        description:
          'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
        default: undefined,
      }),
    ),
    subMerchantData: t.Optional(SubMerchantDataSchema),
  },
  { additionalProperties: false },
)

export const ListStoresResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(t.Array(StoreSchema, { description: 'List of stores' })),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const TerminalReassignmentTargetSchema = t.Object(
  {
    companyId: t.Optional(
      t.String({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: t.Boolean({
      description:
        'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
    }),
    merchantId: t.Optional(
      t.String({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalAssignmentSchema = t.Object(
  {
    companyId: t.String({
      description: 'The unique identifier of the company account to which terminal is assigned.',
    }),
    merchantId: t.Optional(
      t.String({
        description: 'The unique identifier of the merchant account to which terminal is assigned.',
      }),
    ),
    reassignmentTarget: t.Optional(TerminalReassignmentTargetSchema),
    status: t.UnionEnum(['boarded', 'deployed', 'inventory', 'reassignmentInProgress'], {
      description:
        'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
      default: undefined,
    }),
    storeId: t.Optional(
      t.String({
        description: 'The unique identifier of the store to which terminal is assigned.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalConnectivityBluetoothSchema = t.Object(
  {
    ipAddress: t.Optional(t.String({ description: "The terminal's Bluetooth IP address." })),
    macAddress: t.Optional(t.String({ description: "The terminal's Bluetooth MAC address." })),
  },
  { additionalProperties: false },
)

export const TerminalConnectivityCellularSchema = t.Object(
  {
    iccid: t.Optional(
      t.String({
        description:
          'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
      }),
    ),
    iccid2: t.Optional(
      t.String({
        description:
          'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['activated', 'deactivated', 'deprecated', 'inventory', 'readyForActivation'], {
        description:
          'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalConnectivityEthernetSchema = t.Object(
  {
    ipAddress: t.Optional(t.String({ description: "The terminal's ethernet IP address." })),
    linkNegotiation: t.Optional(
      t.String({ description: 'The ethernet link negotiation that the terminal uses.' }),
    ),
    macAddress: t.Optional(t.String({ description: "The terminal's ethernet MAC address." })),
  },
  { additionalProperties: false },
)

export const TerminalConnectivityWifiSchema = t.Object(
  {
    ipAddress: t.Optional(
      t.String({ description: "The terminal's IP address in the Wi-Fi network." }),
    ),
    macAddress: t.Optional(
      t.String({ description: "The terminal's MAC address in the Wi-Fi network." }),
    ),
    ssid: t.Optional(
      t.String({ description: 'The SSID of the Wi-Fi network that the terminal is connected to.' }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalConnectivitySchema = t.Object(
  {
    bluetooth: t.Optional(TerminalConnectivityBluetoothSchema),
    cellular: t.Optional(TerminalConnectivityCellularSchema),
    ethernet: t.Optional(TerminalConnectivityEthernetSchema),
    wifi: t.Optional(TerminalConnectivityWifiSchema),
  },
  { additionalProperties: false },
)

export const TerminalSchema = t.Object(
  {
    assignment: t.Optional(TerminalAssignmentSchema),
    cloudDeviceApiEndpoint: t.Optional(
      t.String({
        description:
          'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
      }),
    ),
    connectivity: t.Optional(TerminalConnectivitySchema),
    countryCode: t.Optional(
      t.String({ description: 'The country code of the country where the terminal is located.' }),
    ),
    firmwareVersion: t.Optional(
      t.String({ description: 'The software release currently in use on the terminal.' }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the terminal.' })),
    installedAPKs: t.Optional(
      t.Array(InstalledAPKsSchema, {
        description: 'A list of Android apps installed on the terminal.',
      }),
    ),
    lastActivityAt: t.Optional(
      t.Date({
        description:
          'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
      }),
    ),
    lastTransactionAt: t.Optional(
      t.Date({
        description:
          'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
      }),
    ),
    model: t.Optional(t.String({ description: 'The model name of the terminal.' })),
    restartLocalTime: t.Optional(
      t.String({
        description:
          'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
      }),
    ),
    serialNumber: t.Optional(t.String({ description: 'The serial number of the terminal.' })),
  },
  { additionalProperties: false },
)

export const ListTerminalsResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(
      t.Array(TerminalSchema, { description: 'The list of terminals and their details.' }),
    ),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const WebhookLinksSchema = t.Object(
  {
    company: t.Optional(LinksElementSchema),
    generateHmac: LinksElementSchema,
    merchant: t.Optional(LinksElementSchema),
    self: LinksElementSchema,
    testWebhook: LinksElementSchema,
  },
  { additionalProperties: false },
)

export const WebhookSchema = t.Object(
  {
    _links: t.Optional(WebhookLinksSchema),
    acceptsExpiredCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    accountReference: t.Optional(
      t.String({ description: 'Reference to the account the webook is set on.' }),
    ),
    active: t.Boolean({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
    }),
    additionalSettings: t.Optional(AdditionalSettingsResponseSchema),
    certificateAlias: t.Optional(
      t.String({
        description:
          'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
      }),
    ),
    communicationFormat: t.UnionEnum(['http', 'json', 'soap'], {
      example: 'soap',
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      default: undefined,
    }),
    description: t.Optional(
      t.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'TLSv1.2', 'TLSv1.3'], {
        example: 'TLSv1.2',
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        default: undefined,
      }),
    ),
    filterMerchantAccountType: t.Optional(
      t.UnionEnum(['allAccounts', 'excludeAccounts', 'includeAccounts'], {
        description:
          'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
        default: undefined,
      }),
    ),
    filterMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    hasError: t.Optional(
      t.Boolean({
        description:
          'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
      }),
    ),
    hasPassword: t.Optional(
      t.Boolean({ description: 'Indicates if the webhook is password protected.' }),
    ),
    hmacKeyCheckValue: t.Optional(
      t.String({
        description:
          'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier for this webhook.' })),
    networkType: t.Optional(
      t.UnionEnum(['local', 'public'], {
        description: 'Network type for Terminal API details webhooks.',
        default: undefined,
      }),
    ),
    populateSoapActionHeader: t.Optional(
      t.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: t.String({
      description:
        'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: t.String({
      example: 'http://www.adyen.com',
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
    }),
    username: t.Optional(t.String({ description: 'Username to access the webhook URL.' })),
  },
  { additionalProperties: false },
)

export const ListWebhooksResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    accountReference: t.Optional(t.String({ description: 'Reference to the account.' })),
    data: t.Optional(
      t.Array(WebhookSchema, { description: 'The list of webhooks configured for this account.' }),
    ),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
  },
  { additionalProperties: false },
)

export const LocalizationSchema = t.Object(
  {
    language: t.Optional(t.String({ description: 'Language of the terminal.' })),
    secondaryLanguage: t.Optional(t.String({ description: 'Secondary language of the terminal.' })),
    timezone: t.Optional(t.String({ description: 'The time zone of the terminal.' })),
  },
  { additionalProperties: false },
)

export const LogoSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        maxLength: 350000,
        description:
          'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MCResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const MaestroResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const MaestroUSAResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const MeApiCredentialSchema = t.Object(
  {
    _links: t.Optional(ApiCredentialLinksSchema),
    active: t.Boolean({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: t.Array(t.String(), {
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: t.Optional(
      t.Array(AllowedOriginSchema, {
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: t.String({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    companyName: t.Optional(
      t.String({ description: 'Name of the company linked to the API credential.' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 50, description: 'Description of the API credential.' }),
    ),
    id: t.String({ description: 'Unique identifier of the API credential.' }),
    roles: t.Array(t.String(), {
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: t.String({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  },
  { additionalProperties: false },
)

export const MealVoucherFRInfoSchema = t.Object(
  {
    conecsId: t.String({ description: 'Meal Voucher conecsId. Format: digits only' }),
    siret: t.String({
      minLength: 14,
      maxLength: 14,
      description: 'Meal Voucher siret. Format: 14 digits.',
    }),
    subTypes: t.Array(t.String(), {
      description:
        'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
    }),
  },
  { additionalProperties: false },
)

export const MealVoucherFRResponseInfoSchema = t.Object(
  {
    conecsId: t.Optional(t.String({ description: 'Meal Voucher conecsId.' })),
    siret: t.Optional(t.String({ description: 'Meal Voucher siret.' })),
    subTypes: t.Optional(
      t.Array(t.String(), { description: 'The list of additional payment methods.' }),
    ),
  },
  { additionalProperties: false },
)

export const MinorUnitsMonetaryValueSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MotoSchema = t.Object(
  {
    enableMoto: t.Optional(t.Boolean({ description: 'Enable MOTO transactions.' })),
    maxAmount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const Name2Schema = t.Object(
  {
    firstName: t.Optional(t.String({ maxLength: 80, description: 'The first name.' })),
    lastName: t.Optional(t.String({ maxLength: 80, description: 'The last name.' })),
  },
  { additionalProperties: false },
)

export const NotificationUrlSchema = t.Object(
  {
    localUrls: t.Optional(
      t.Array(UrlSchema, {
        description: 'One or more local URLs to send notifications to when using Terminal API.',
      }),
    ),
    publicUrls: t.Optional(
      t.Array(UrlSchema, {
        description: 'One or more public URLs to send notifications to when using Terminal API.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['SaleWakeUp', 'KeyPressed', ''], {
        description: 'The type of event notification sent when you select the notification button.',
        default: undefined,
      }),
    ),
    details: t.Optional(
      t.String({
        description:
          'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
      }),
    ),
    showButton: t.Optional(
      t.Boolean({
        description:
          'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'The name of the notification button on the terminal screen.' }),
    ),
  },
  { additionalProperties: false },
)

export const NexoSchema = t.Object(
  {
    displayUrls: t.Optional(NotificationUrlSchema),
    encryptionKey: t.Optional(KeySchema),
    eventUrls: t.Optional(EventUrlSchema),
    nexoEventUrls: t.Optional(
      t.Array(t.String(), {
        description: 'One or more URLs to send event messages to when using Terminal API.',
        deprecated: true,
      }),
    ),
    notification: t.Optional(NotificationSchema),
  },
  { additionalProperties: false },
)

export const NyceInfoSchema = t.Object(
  {
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const NyceResponseInfoSchema = t.Object(
  {
    networkProcessingMode: t.Optional(
      t.UnionEnum(['auth', 'sale'], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
        default: undefined,
      }),
    ),
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const NyceUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const OfflineProcessingSchema = t.Object(
  {
    chipFloorLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OpiSchema = t.Object(
  {
    enablePayAtTable: t.Optional(
      t.Boolean({ description: 'Indicates if Pay at table is enabled.' }),
    ),
    payAtTableStoreNumber: t.Optional(
      t.String({ description: 'The store number to use for Pay at Table.' }),
    ),
    payAtTableURL: t.Optional(
      t.String({ description: 'The URL and port number used for Pay at Table communication.' }),
    ),
  },
  { additionalProperties: false },
)

export const OrderItemSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier of the product.' })),
    installments: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of installments for the specified product `id`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the product.' })),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items with the specified product `id` included in the order.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PasscodesSchema = t.Object(
  {
    adminMenuPin: t.Optional(
      t.String({
        maxLength: 6,
        description: 'The passcode for the Admin menu and the Settings menu.',
      }),
    ),
    refundPin: t.Optional(
      t.String({
        maxLength: 6,
        description:
          'The passcode for referenced and unreferenced refunds on standalone terminals.',
      }),
    ),
    screenLockPin: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 6,
        description: 'The passcode to unlock the terminal screen after a timeout.',
      }),
    ),
    txMenuPin: t.Optional(
      t.String({ maxLength: 6, description: 'The passcode for the Transactions menu.' }),
    ),
  },
  { additionalProperties: false },
)

export const PayAtTableSchema = t.Object(
  {
    authenticationMethod: t.Optional(
      t.UnionEnum(['MAGSWIPE', 'MKE'], {
        description: 'Allowed authentication methods: Magswipe, Manual Entry.',
        default: undefined,
      }),
    ),
    enablePayAtTable: t.Optional(t.Boolean({ description: 'Enable Pay at table.' })),
    paymentInstrument: t.Optional(
      t.Union([
        t.UnionEnum(['Cash', 'Card'], {
          description:
            'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PayByBankPlaidInfoSchema = t.Object(
  {
    logo: t.Optional(
      t.String({
        description: 'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
        deprecated: true,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const PayByBankPlaidResponseInfoSchema = t.Object(
  {
    logo: t.Optional(t.String({ description: 'Merchant logo', deprecated: true })),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const PayByBankPlaidUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const PayMeInfoSchema = t.Object(
  {
    displayName: t.String({ description: 'Merchant display name' }),
    logo: t.String({ description: 'Merchant logo. Format: Base64-encoded string.' }),
    supportEmail: t.String({ description: 'The email address of merchant support.' }),
  },
  { additionalProperties: false },
)

export const PayMeResponseInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Merchant display name' })),
    logo: t.Optional(t.String({ description: 'Merchant logo. Format: Base64-encoded string.' })),
    supportEmail: t.Optional(t.String({ description: 'The email address of merchant support.' })),
  },
  { additionalProperties: false },
)

export const PayPalInfoSchema = t.Object(
  {
    directCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: t.String({
      minLength: 13,
      maxLength: 13,
      description:
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    }),
    subject: t.String({ description: 'Your business email address.' }),
  },
  { additionalProperties: false },
)

export const PayPalResponseInfoSchema = t.Object(
  {
    directCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: t.Optional(
      t.String({
        minLength: 13,
        maxLength: 13,
        description:
          'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    subject: t.Optional(t.String({ description: 'Your business email address.' })),
  },
  { additionalProperties: false },
)

export const PayToInfoSchema = t.Object(
  {
    merchantName: t.String({
      description: 'Merchant name displayed to the shopper in the Agreements',
    }),
    payToPurpose: t.String({
      description:
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    }),
  },
  { additionalProperties: false },
)

export const PayToResponseInfoSchema = t.Object(
  {
    merchantName: t.Optional(
      t.String({ description: 'Merchant name displayed to the shopper in the Agreements' }),
    ),
    payToPurpose: t.Optional(
      t.String({
        description:
          'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentSchema = t.Object(
  {
    contactlessCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
      }),
    ),
    hideMinorUnitsInCurrencies: t.Optional(
      t.Array(t.String(), {
        description:
          'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PixResponseInfoSchema = t.Object(
  {
    allowRecurring: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
      }),
    ),
    allowPayByBank: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PulseResponseInfoSchema = t.Object(
  {
    networkProcessingMode: t.Optional(
      t.UnionEnum(['auth', 'sale'], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
        default: undefined,
      }),
    ),
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const SepaDirectDebitResponseInfoSchema = t.Object(
  {
    creditorId: t.Optional(t.String({ description: 'Creditor id' })),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const SodexoResponseInfoSchema = t.Object(
  { merchantContactPhone: t.Optional(t.String({ description: 'Sodexo merchantContactPhone' })) },
  { additionalProperties: false },
)

export const SofortResponseInfoSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'Sofort currency code. For example, **EUR**.' }),
    ),
    logo: t.Optional(t.String({ description: 'Sofort logo. Format: Base64-encoded string.' })),
  },
  { additionalProperties: false },
)

export const StarResponseInfoSchema = t.Object(
  {
    networkProcessingMode: t.Optional(
      t.UnionEnum(['auth', 'sale'], {
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
        default: undefined,
      }),
    ),
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const SvsResponseInfoSchema = t.Object(
  {
    authorisationMid: t.Optional(
      t.String({ description: 'The merchant ID (MID) that the acquirer recognizes you by.' }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'The three-character ISO currency code, example **USD**' }),
    ),
  },
  { additionalProperties: false },
)

export const SwishResponseInfoSchema = t.Object(
  {
    swishNumber: t.Optional(
      t.String({
        minLength: 10,
        maxLength: 10,
        description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TicketResponseInfoSchema = t.Object(
  { requestorId: t.Optional(t.String({ description: 'Ticket requestorId' })) },
  { additionalProperties: false },
)

export const TwintResponseInfoSchema = t.Object(
  { logo: t.Optional(t.String({ description: 'Twint logo. Format: Base64-encoded string.' })) },
  { additionalProperties: false },
)

export const ValuelinkResponseInfoSchema = t.Object(
  {
    alternateMerchantNumber: t.Optional(t.String({ description: 'Alternate Merchant Number' })),
    authorisationMid: t.Optional(t.String({ description: 'Authorisation Mid' })),
    pinSupport: t.Optional(
      t.UnionEnum(['PIN', 'NO PIN'], {
        description: 'PIN Support. For ecommerce, PIN is required.',
        default: undefined,
      }),
    ),
    terminalId: t.Optional(t.String({ description: 'Terminal ID' })),
  },
  { additionalProperties: false },
)

export const VippsResponseInfoSchema = t.Object(
  {
    logo: t.Optional(t.String({ description: 'Vipps logo. Format: Base64-encoded string.' })),
    subscriptionCancelUrl: t.Optional(
      t.String({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  },
  { additionalProperties: false },
)

export const VisaResponseInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionResponseInfoSchema) },
  { additionalProperties: false },
)

export const WeChatPayResponseInfoSchema = t.Object(
  {
    contactPersonName: t.Optional(
      t.String({ description: 'The name of the contact person from merchant support.' }),
    ),
    email: t.Optional(t.String({ description: 'The email address of merchant support.' })),
  },
  { additionalProperties: false },
)

export const WeChatPayPosResponseInfoSchema = t.Object(
  {
    contactPersonName: t.Optional(
      t.String({ description: 'The name of the contact person from merchant support.' }),
    ),
    email: t.Optional(t.String({ description: 'The email address of merchant support.' })),
  },
  { additionalProperties: false },
)

export const PaymentMethodSchema = t.Object(
  {
    accel: t.Optional(AccelResponseInfoSchema),
    affirm: t.Optional(AffirmResponseInfoSchema),
    afterpayTouch: t.Optional(AfterpayTouchResponseInfoSchema),
    alipayPlus: t.Optional(AlipayPlusResponseInfoSchema),
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
      }),
    ),
    amex: t.Optional(AmexResponseInfoSchema),
    ancv: t.Optional(AncvResponseInfoSchema),
    applePay: t.Optional(ApplePayResponseInfoSchema),
    associatedPaymentMethods: t.Optional(
      t.Array(AssociatedPaymentMethodSchema, {
        description: 'Payment methods that were also updated as part of an associated transition.',
      }),
    ),
    bcmc: t.Optional(BcmcResponseInfoSchema),
    boncard: t.Optional(BoncardResponseInfoSchema),
    businessLineId: t.Optional(
      t.String({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: t.Optional(CarnetResponseInfoSchema),
    cartesBancaires: t.Optional(CartesBancairesResponseInfoSchema),
    clearpay: t.Optional(ClearpayResponseInfoSchema),
    countries: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: t.Optional(CupResponseInfoSchema),
    currencies: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: t.Optional(
      t.Array(t.String(), {
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: t.Optional(DinersResponseInfoSchema),
    discover: t.Optional(DiscoverResponseInfoSchema),
    ebt: t.Optional(EbtResponseInfoSchema),
    eft_directdebit_CA: t.Optional(EFTDirectDebitCAResponseInfoSchema),
    eftpos_australia: t.Optional(EftPosAustraliaResponseInfoSchema),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: t.Optional(GirocardResponseInfoSchema),
    givex: t.Optional(GivexResponseInfoSchema),
    googlePay: t.Optional(GooglePayResponseInfoSchema),
    id: t.String({ description: 'The identifier of the resource.' }),
    ideal: t.Optional(IdealResponseInfoSchema),
    interac_card: t.Optional(InteracCardResponseInfoSchema),
    jcb: t.Optional(JCBResponseInfoSchema),
    klarna: t.Optional(KlarnaResponseInfoSchema),
    maestro: t.Optional(MaestroResponseInfoSchema),
    maestro_usa: t.Optional(MaestroUSAResponseInfoSchema),
    mc: t.Optional(MCResponseInfoSchema),
    mealVoucher_FR: t.Optional(MealVoucherFRResponseInfoSchema),
    merchantCategoryCode: t.Optional(
      t.String({
        description: 'The Merchant Category Code (MCC) associated with the payment method.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description: 'The Merchant Identifier (MID) associated with the payment method.',
      }),
    ),
    nyce: t.Optional(NyceResponseInfoSchema),
    paybybank_plaid: t.Optional(PayByBankPlaidResponseInfoSchema),
    paybybank_plaid_ca: t.Optional(PayByBankPlaidResponseInfoSchema),
    payme: t.Optional(PayMeResponseInfoSchema),
    paypal: t.Optional(PayPalResponseInfoSchema),
    payto: t.Optional(PayToResponseInfoSchema),
    pix: t.Optional(PixResponseInfoSchema),
    pulse: t.Optional(PulseResponseInfoSchema),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: t.Optional(SepaDirectDebitResponseInfoSchema),
    shopperInteraction: t.Optional(t.String({ description: 'The sales channel.' })),
    sodexo: t.Optional(SodexoResponseInfoSchema),
    sofort: t.Optional(SofortResponseInfoSchema),
    star: t.Optional(StarResponseInfoSchema),
    storeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: t.Optional(SvsResponseInfoSchema),
    swish: t.Optional(SwishResponseInfoSchema),
    ticket: t.Optional(TicketResponseInfoSchema),
    twint: t.Optional(TwintResponseInfoSchema),
    type: t.Optional(
      t.String({
        description:
          'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
      }),
    ),
    valuelink: t.Optional(ValuelinkResponseInfoSchema),
    verificationStatus: t.Optional(
      t.UnionEnum(['valid', 'pending', 'invalid', 'rejected'], {
        description:
          'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
        default: undefined,
      }),
    ),
    vipps: t.Optional(VippsResponseInfoSchema),
    visa: t.Optional(VisaResponseInfoSchema),
    wechatpay: t.Optional(WeChatPayResponseInfoSchema),
    wechatpay_pos: t.Optional(WeChatPayPosResponseInfoSchema),
  },
  { additionalProperties: false },
)

export const PaymentMethodResponseSchema = t.Object(
  {
    _links: t.Optional(PaginationLinksSchema),
    data: t.Optional(
      t.Array(PaymentMethodSchema, {
        description: 'The list of supported payment methods and their details.',
      }),
    ),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items.',
    }),
    pagesTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pages.',
    }),
    typesWithErrors: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The payment method types that were not successfully requested and their corresponding errors.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PixInfoSchema = t.Object(
  {
    allowRecurring: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
        default: false,
      }),
    ),
    allowPayByBank: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PulseInfoSchema = t.Object(
  {
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const SepaDirectDebitInfoSchema = t.Object(
  {
    creditorId: t.Optional(t.String({ description: 'Creditor id' })),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const SodexoInfoSchema = t.Object(
  { merchantContactPhone: t.String({ description: 'Sodexo merchantContactPhone' }) },
  { additionalProperties: false },
)

export const SofortInfoSchema = t.Object(
  {
    currencyCode: t.String({ description: 'Sofort currency code. For example, **EUR**.' }),
    logo: t.String({ description: 'Sofort logo. Format: Base64-encoded string.' }),
  },
  { additionalProperties: false },
)

export const StarInfoSchema = t.Object(
  {
    processingType: t.Optional(
      t.UnionEnum(['billpay', 'ecom', 'pos'], {
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
        default: undefined,
      }),
    ),
    transactionDescription: t.Optional(TransactionDescriptionInfoSchema),
  },
  { additionalProperties: false },
)

export const SvsInfoSchema = t.Object(
  {
    authorisationMid: t.String({
      description: 'The merchant ID (MID) that the acquirer recognizes you by.',
    }),
    currencyCode: t.String({
      description: 'The three-character ISO currency code, example **USD**',
    }),
  },
  { additionalProperties: false },
)

export const SwishInfoSchema = t.Object(
  {
    swishNumber: t.String({
      minLength: 10,
      maxLength: 10,
      description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
    }),
  },
  { additionalProperties: false },
)

export const TicketInfoSchema = t.Object(
  { requestorId: t.Optional(t.String({ description: 'Ticket requestorId' })) },
  { additionalProperties: false },
)

export const TwintInfoSchema = t.Object(
  { logo: t.String({ description: 'Twint logo. Format: Base64-encoded string.' }) },
  { additionalProperties: false },
)

export const ValuelinkInfoSchema = t.Object(
  {
    alternateMerchantNumber: t.Optional(t.String({ description: 'Alternate Merchant Number' })),
    authorisationMid: t.String({ description: 'Authorisation Mid' }),
    pinSupport: t.UnionEnum(['PIN', 'NO PIN'], {
      description: 'PIN Support. For ecommerce, PIN is required.',
      default: undefined,
    }),
    terminalId: t.Optional(t.String({ description: 'Terminal ID' })),
  },
  { additionalProperties: false },
)

export const VippsInfoSchema = t.Object(
  {
    logo: t.String({ description: 'Vipps logo. Format: Base64-encoded string.' }),
    subscriptionCancelUrl: t.Optional(
      t.String({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WeChatPayInfoSchema = t.Object(
  {
    contactPersonName: t.String({
      description: 'The name of the contact person from merchant support.',
    }),
    email: t.String({ description: 'The email address of merchant support.' }),
  },
  { additionalProperties: false },
)

export const WeChatPayPosInfoSchema = t.Object(
  {
    contactPersonName: t.String({
      description: 'The name of the contact person from merchant support.',
    }),
    email: t.String({ description: 'The email address of merchant support.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodSetupInfoSchema = t.Object(
  {
    accel: t.Optional(AccelInfoSchema),
    affirm: t.Optional(AffirmInfoSchema),
    afterpayTouch: t.Optional(AfterpayTouchInfoSchema),
    alipayPlus: t.Optional(AlipayPlusInfoSchema),
    amex: t.Optional(AmexInfoSchema),
    ancv: t.Optional(AncvInfoSchema),
    applePay: t.Optional(ApplePayInfoSchema),
    bcmc: t.Optional(BcmcInfoSchema),
    boncard: t.Optional(BoncardInfoSchema),
    businessLineId: t.Optional(
      t.String({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: t.Optional(CarnetInfoSchema),
    cartesBancaires: t.Optional(CartesBancairesInfoSchema),
    clearpay: t.Optional(ClearpayInfoSchema),
    countries: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: t.Optional(GenericPmWithTdiInfoSchema),
    currencies: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: t.Optional(
      t.Array(t.String(), {
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: t.Optional(DinersInfoSchema),
    discover: t.Optional(GenericPmWithTdiInfoSchema),
    ebt: t.Optional(EbtInfoSchema),
    eft_directdebit_CA: t.Optional(GenericPmWithTdiInfoSchema),
    eftpos_australia: t.Optional(GenericPmWithTdiInfoSchema),
    girocard: t.Optional(GenericPmWithTdiInfoSchema),
    givex: t.Optional(GivexInfoSchema),
    googlePay: t.Optional(GooglePayInfoSchema),
    ideal: t.Optional(GenericPmWithTdiInfoSchema),
    interac_card: t.Optional(GenericPmWithTdiInfoSchema),
    jcb: t.Optional(JCBInfoSchema),
    klarna: t.Optional(KlarnaInfoSchema),
    maestro: t.Optional(GenericPmWithTdiInfoSchema),
    maestro_usa: t.Optional(GenericPmWithTdiInfoSchema),
    mc: t.Optional(GenericPmWithTdiInfoSchema),
    mealVoucher_FR: t.Optional(MealVoucherFRInfoSchema),
    nyce: t.Optional(NyceInfoSchema),
    paybybank_plaid: t.Optional(PayByBankPlaidInfoSchema),
    paybybank_plaid_ca: t.Optional(PayByBankPlaidInfoSchema),
    payme: t.Optional(PayMeInfoSchema),
    paypal: t.Optional(PayPalInfoSchema),
    payto: t.Optional(PayToInfoSchema),
    pix: t.Optional(PixInfoSchema),
    pulse: t.Optional(PulseInfoSchema),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: t.Optional(SepaDirectDebitInfoSchema),
    shopperInteraction: t.Optional(
      t.UnionEnum(['eCommerce', 'pos', 'moto', 'contAuth'], {
        description:
          'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
        default: undefined,
      }),
    ),
    sodexo: t.Optional(SodexoInfoSchema),
    sofort: t.Optional(SofortInfoSchema),
    star: t.Optional(StarInfoSchema),
    storeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: t.Optional(SvsInfoSchema),
    swish: t.Optional(SwishInfoSchema),
    ticket: t.Optional(TicketInfoSchema),
    twint: t.Optional(TwintInfoSchema),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
        default: undefined,
      },
    ),
    valuelink: t.Optional(ValuelinkInfoSchema),
    vipps: t.Optional(VippsInfoSchema),
    visa: t.Optional(GenericPmWithTdiInfoSchema),
    wechatpay: t.Optional(WeChatPayInfoSchema),
    wechatpay_pos: t.Optional(WeChatPayPosInfoSchema),
  },
  { additionalProperties: false },
)

export const PayoutSettingsSchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: t.Optional(
      t.String({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the payout setting.' }),
    priority: t.Optional(
      t.UnionEnum(['first', 'normal', 'urgent'], {
        description:
          'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
        default: undefined,
      }),
    ),
    transferInstrumentId: t.String({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
    verificationStatus: t.Optional(
      t.UnionEnum(['invalid', 'pending', 'rejected', 'valid'], {
        description:
          'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutSettingsRequestSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: t.Optional(
      t.String({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    transferInstrumentId: t.String({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
  },
  { additionalProperties: false },
)

export const PayoutSettingsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(PayoutSettingsSchema, { description: 'The list of payout accounts.' }),
    ),
  },
  { additionalProperties: false },
)

export const ProfileSchema = t.Object(
  {
    authType: t.String({
      description:
        'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
    }),
    autoWifi: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
      }),
    ),
    bssType: t.String({
      description:
        'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
    }),
    channel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
      }),
    ),
    defaultProfile: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
      }),
    ),
    domainSuffix: t.Optional(
      t.String({
        description:
          'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
      }),
    ),
    eap: t.Optional(
      t.String({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
      }),
    ),
    eapCaCert: t.Optional(FileSchema),
    eapClientCert: t.Optional(FileSchema),
    eapClientKey: t.Optional(FileSchema),
    eapClientPwd: t.Optional(
      t.String({
        description:
          'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
      }),
    ),
    eapIdentity: t.Optional(
      t.String({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    eapIntermediateCert: t.Optional(FileSchema),
    eapPwd: t.Optional(
      t.String({
        description:
          'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    hiddenSsid: t.Optional(
      t.Boolean({
        description:
          "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
      }),
    ),
    name: t.Optional(t.String({ description: 'Your name for the Wi-Fi profile.' })),
    psk: t.Optional(
      t.String({
        description:
          'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
      }),
    ),
    ssid: t.String({ description: 'The name of the wireless network.' }),
    wsec: t.String({
      description:
        'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
    }),
  },
  { additionalProperties: false },
)

export const PulseUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const ReceiptOptionsSchema = t.Object(
  {
    headerLine1: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The text of the first header line to be shown on the receipt.',
      }),
    ),
    headerLine2: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The text of the second header line to be shown on the receipt.',
      }),
    ),
    logo: t.Optional(
      t.String({
        maxLength: 350000,
        description:
          'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
      }),
    ),
    promptBeforePrinting: t.Optional(
      t.Boolean({
        description:
          'Indicates whether a screen appears asking if you want to print the shopper receipt.',
      }),
    ),
    qrCodeData: t.Optional(
      t.String({
        description:
          'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReceiptPrintingSchema = t.Object(
  {
    merchantApproved: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when the payment is approved.' }),
    ),
    merchantCancelled: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when the transaction is cancelled.' }),
    ),
    merchantCaptureApproved: t.Optional(
      t.Boolean({
        description: 'Print a merchant receipt when capturing the payment is approved.',
      }),
    ),
    merchantCaptureRefused: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when capturing the payment is refused.' }),
    ),
    merchantRefundApproved: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when the refund is approved.' }),
    ),
    merchantRefundRefused: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when the refund is refused.' }),
    ),
    merchantRefused: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when the payment is refused.' }),
    ),
    merchantVoid: t.Optional(
      t.Boolean({ description: 'Print a merchant receipt when a previous transaction is voided.' }),
    ),
    shopperApproved: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when the payment is approved.' }),
    ),
    shopperCancelled: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when the transaction is cancelled.' }),
    ),
    shopperCaptureApproved: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when capturing the payment is approved.' }),
    ),
    shopperCaptureRefused: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when capturing the payment is refused.' }),
    ),
    shopperRefundApproved: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when the refund is approved.' }),
    ),
    shopperRefundRefused: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when the refund is refused.' }),
    ),
    shopperRefused: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when the payment is refused.' }),
    ),
    shopperVoid: t.Optional(
      t.Boolean({ description: 'Print a shopper receipt when a previous transaction is voided.' }),
    ),
  },
  { additionalProperties: false },
)

export const ReferencedSchema = t.Object(
  {
    enableStandaloneRefunds: t.Optional(
      t.Boolean({
        description: 'Indicates whether referenced refunds are enabled on the standalone terminal.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UnreferencedSchema = t.Object(
  {
    enableUnreferencedRefunds: t.Optional(
      t.Boolean({
        description:
          "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundsSchema = t.Object(
  { referenced: t.Optional(ReferencedSchema), unreferenced: t.Optional(UnreferencedSchema) },
  { additionalProperties: false },
)

export const ReleaseUpdateDetailsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('ReleaseUpdate', {
        description: 'Type of terminal action: Update Release.',
        default: 'ReleaseUpdate',
      }),
    ),
    updateAtFirstMaintenanceCall: t.Optional(
      t.Boolean({
        description:
          'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReprocessAndroidAppResponseSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'The result of the reprocess.' })) },
  { additionalProperties: false },
)

export const RequestActivationResponseSchema = t.Object(
  {
    companyId: t.Optional(
      t.String({ description: 'The unique identifier of the company account.' }),
    ),
    merchantId: t.Optional(
      t.String({
        description: 'The unique identifier of the merchant account you requested to activate.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RestServiceErrorSchema = t.Object(
  {
    detail: t.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: t.String({ description: 'A code that identifies the problem type.' }),
    instance: t.Optional(
      t.String({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: t.Optional(JSONObjectSchema),
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP status code.',
    }),
    title: t.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: t.String({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  },
  { additionalProperties: false },
)

export const UninstallAndroidAppDetailsSchema = t.Object(
  {
    appId: t.Optional(
      t.String({ description: 'The unique identifier of the app to be uninstalled.' }),
    ),
    type: t.Optional(
      t.Literal('UninstallAndroidApp', {
        description: 'Type of terminal action: Uninstall an Android app.',
        default: 'UninstallAndroidApp',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UninstallAndroidCertificateDetailsSchema = t.Object(
  {
    certificateId: t.Optional(
      t.String({ description: 'The unique identifier of the certificate to be uninstalled.' }),
    ),
    type: t.Optional(
      t.Literal('UninstallAndroidCertificate', {
        description: 'Type of terminal action: Uninstall an Android certificate.',
        default: 'UninstallAndroidCertificate',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduleTerminalActionsRequestSchema = t.Object(
  {
    actionDetails: t.Optional(
      t.Union(
        [
          ForceRebootDetailsSchema,
          InstallAndroidAppDetailsSchema,
          InstallAndroidCertificateDetailsSchema,
          ReleaseUpdateDetailsSchema,
          UninstallAndroidAppDetailsSchema,
          UninstallAndroidCertificateDetailsSchema,
        ],
        { description: 'Information about the action to take.' },
      ),
    ),
    scheduledAt: t.Optional(
      t.String({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalActionScheduleDetailSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the action on the specified terminal.' })),
    terminalId: t.Optional(
      t.String({ description: 'The unique ID of the terminal that the action applies to.' }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduleTerminalActionsResponseSchema = t.Object(
  {
    actionDetails: t.Optional(
      t.Union(
        [
          ForceRebootDetailsSchema,
          InstallAndroidAppDetailsSchema,
          InstallAndroidCertificateDetailsSchema,
          ReleaseUpdateDetailsSchema,
          UninstallAndroidAppDetailsSchema,
          UninstallAndroidCertificateDetailsSchema,
        ],
        { description: 'Information about the action to take.' },
      ),
    ),
    items: t.Optional(
      t.Array(TerminalActionScheduleDetailSchema, {
        description:
          'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
      }),
    ),
    scheduledAt: t.Optional(
      t.String({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalsWithErrors: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description:
          'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
      }),
    ),
    totalErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of terminals for which scheduling the action failed.',
      }),
    ),
    totalScheduled: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const SepaDirectDebitUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const SettingsSchema = t.Object(
  {
    band: t.Optional(
      t.String({
        description:
          'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
      }),
    ),
    roaming: t.Optional(
      t.Boolean({ description: 'Indicates whether roaming is enabled on the terminals.' }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The connection time-out in seconds. Minimum value: 0.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ShippingLocationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    contact: t.Optional(ContactSchema),
    id: t.Optional(
      t.String({
        description:
          'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The unique name of the shipping location.' })),
  },
  { additionalProperties: false },
)

export const ShippingLocationsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(ShippingLocationSchema, {
        description: 'Physical locations where orders can be shipped to.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SignatureSchema = t.Object(
  {
    askSignatureOnScreen: t.Optional(
      t.Boolean({
        description:
          'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
      }),
    ),
    deviceName: t.Optional(t.String({ description: 'Name that identifies the terminal.' })),
    deviceSlogan: t.Optional(
      t.String({ maxLength: 50, description: 'Slogan shown on the start screen of the device.' }),
    ),
    skipSignature: t.Optional(
      t.Boolean({
        description:
          'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SplitDccSchema = t.Object(
  {
    accountHolderPercentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SplitConfigurationLogicSchema = t.Object(
  {
    acquiringFees: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    additionalCommission: t.Optional(AdditionalCommissionSchema),
    adyenCommission: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    adyenFees: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    adyenMarkup: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    chargeback: t.Optional(
      t.UnionEnum(
        ['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
          default: undefined,
        },
      ),
    ),
    chargebackCostAllocation: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        default: undefined,
      }),
    ),
    commission: CommissionSchema,
    dcc: t.Optional(SplitDccSchema),
    interchange: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    paymentFee: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
        default: undefined,
      }),
    ),
    refund: t.Optional(
      t.UnionEnum(
        ['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
          default: undefined,
        },
      ),
    ),
    refundCostAllocation: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        default: undefined,
      }),
    ),
    remainder: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    schemeFee: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    splitLogicId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
        default: undefined,
      }),
    ),
    tip: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SplitConfigurationRuleSchema = t.Object(
  {
    cardRegion: t.Optional(
      t.UnionEnum(
        ['international', 'intraEEA', 'intraRegional', 'interRegional', 'domestic', 'ANY'],
        {
          description:
            'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
          default: undefined,
        },
      ),
    ),
    cardUsageType: t.Optional(
      t.UnionEnum(['commercial', 'consumer', 'ANY'], {
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
        default: undefined,
      }),
    ),
    currency: t.String({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: t.UnionEnum(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY'], {
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
      default: undefined,
    }),
    paymentMethod: t.String({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    ruleId: t.ReadonlyOptional(
      t.String({
        description: 'The unique identifier of the split configuration rule.',
        readOnly: true,
      }),
    ),
    shopperInteraction: t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY'], {
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
      default: undefined,
    }),
    splitLogic: SplitConfigurationLogicSchema,
  },
  { additionalProperties: false },
)

export const SplitConfigurationSchema = t.Object(
  {
    description: t.String({
      maxLength: 300,
      description: 'Your description for the split configuration.',
    }),
    rules: t.Array(SplitConfigurationRuleSchema, {
      description: 'Array of rules that define the split configuration behavior.',
    }),
    splitConfigurationId: t.ReadonlyOptional(
      t.String({ description: 'Unique identifier of the split configuration.', readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const SplitConfigurationListSchema = t.Object(
  {
    data: t.Optional(
      t.Array(SplitConfigurationSchema, {
        description:
          'List of split configurations applied to the stores under the merchant account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StandaloneSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
      }),
    ),
    enableGratuities: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
      }),
    ),
    enableStandalone: t.Optional(t.Boolean({ description: 'Enable standalone mode.' })),
    merchantReference: t.Optional(
      t.String({
        description:
          'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StarUpdateInfoSchema = t.Object(
  { transactionDescription: t.Optional(TransactionDescriptionInfoSchema) },
  { additionalProperties: false },
)

export const SupportedCardTypesSchema = t.Object(
  {
    credit: t.Optional(t.Boolean({ description: 'Set to **true** to accept credit cards.' })),
    debit: t.Optional(t.Boolean({ description: 'Set to **true** to accept debit cards.' })),
    deferredDebit: t.Optional(
      t.Boolean({ description: 'Set to **true** to accept cards that allow deferred debit.' }),
    ),
    prepaid: t.Optional(t.Boolean({ description: 'Set to **true** to accept prepaid cards.' })),
    unknown: t.Optional(
      t.Boolean({
        description:
          "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoreAndForwardSchema = t.Object(
  {
    maxAmount: t.Optional(
      t.Array(MinorUnitsMonetaryValueSchema, {
        description:
          'The maximum amount that the terminal accepts for a single store-and-forward payment.',
      }),
    ),
    maxPayments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
      }),
    ),
    supportedCardTypes: t.Optional(SupportedCardTypesSchema),
  },
  { additionalProperties: false },
)

export const StoreCreationRequestSchema = t.Object(
  {
    address: StoreLocationSchema,
    businessLineIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: t.String({ description: 'Your description of the store.' }),
    externalReferenceId: t.Optional(
      t.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: t.Optional(LocalizedInformationSchema),
    phoneNumber: t.String({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: t.Optional(
      t.String({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: t.String({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: t.Optional(StoreSplitConfigurationSchema),
    subMerchantData: t.Optional(SubMerchantDataSchema),
  },
  { additionalProperties: false },
)

export const StoreCreationWithMerchantCodeRequestSchema = t.Object(
  {
    address: StoreLocationSchema,
    businessLineIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: t.String({ description: 'Your description of the store.' }),
    externalReferenceId: t.Optional(
      t.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: t.Optional(LocalizedInformationSchema),
    merchantId: t.String({
      description: 'The unique identifier of the merchant account that the store belongs to.',
    }),
    phoneNumber: t.String({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: t.Optional(
      t.String({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: t.String({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: t.Optional(StoreSplitConfigurationSchema),
    subMerchantData: t.Optional(SubMerchantDataSchema),
  },
  { additionalProperties: false },
)

export const SurchargeSchema = t.Object(
  {
    askConfirmation: t.Optional(
      t.Boolean({
        description: 'Show the surcharge details on the terminal, so the shopper can confirm.',
      }),
    ),
    configurations: t.Optional(
      t.Array(ConfigurationSchema, {
        description:
          'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
      }),
    ),
    disclosureOnPresentCard: t.Optional(
      t.Boolean({
        description:
          'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
        deprecated: true,
      }),
    ),
    excludeGratuityFromSurcharge: t.Optional(
      t.Boolean({ description: 'Exclude the tip amount from the surcharge calculation.' }),
    ),
  },
  { additionalProperties: false },
)

export const TapToPaySchema = t.Object(
  {
    merchantDisplayName: t.Optional(
      t.String({ description: 'The text shown on the screen during the Tap to Pay transaction.' }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalInstructionsSchema = t.Object(
  {
    adyenAppRestart: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalModelsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(IdNameSchema, {
        description: 'The terminal models that the API credential has access to.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalOrderSchema = t.Object(
  {
    billingEntity: t.Optional(BillingEntitySchema),
    customerOrderReference: t.Optional(
      t.String({
        description:
          'The merchant-defined purchase order number. This will be printed on the packing list.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the order.' })),
    items: t.Optional(
      t.Array(OrderItemSchema, { description: 'The products included in the order.' }),
    ),
    orderDate: t.Optional(
      t.String({
        description:
          'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
      }),
    ),
    shippingLocation: t.Optional(ShippingLocationSchema),
    status: t.Optional(t.String({ description: 'The processing status of the order.' })),
    trackingUrl: t.Optional(
      t.String({
        description: 'The URL, provided by the carrier company, where the shipment can be tracked.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalOrderRequestSchema = t.Object(
  {
    billingEntityId: t.Optional(
      t.String({
        description:
          'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
      }),
    ),
    customerOrderReference: t.Optional(
      t.String({ description: 'The merchant-defined purchase order reference.' }),
    ),
    items: t.Optional(
      t.Array(OrderItemSchema, { description: 'The products included in the order.' }),
    ),
    orderType: t.Optional(t.String({ description: 'Type of order' })),
    shippingLocationId: t.Optional(
      t.String({
        description: 'The identification of the shipping location to use for the order.',
      }),
    ),
    taxId: t.Optional(t.String({ description: 'The tax number of the billing entity.' })),
  },
  { additionalProperties: false },
)

export const TerminalOrdersResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(TerminalOrderSchema, {
        description: 'List of orders for payment terminal packages and parts.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalProductPriceSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    value: t.Optional(t.Number({ format: 'double', description: 'The price of the item.' })),
  },
  { additionalProperties: false },
)

export const TerminalProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Information about items included and integration options.' }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the product.' })),
    itemsIncluded: t.Optional(
      t.Array(t.String(), { description: 'A list of parts included in the terminal package.' }),
    ),
    name: t.Optional(t.String({ description: 'The descriptive name of the product.' })),
    price: t.Optional(TerminalProductPriceSchema),
  },
  { additionalProperties: false },
)

export const TerminalProductsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(TerminalProductSchema, { description: 'Terminal products that can be ordered.' }),
    ),
  },
  { additionalProperties: false },
)

export const TerminalReassignmentRequestSchema = t.Object(
  {
    companyId: t.Optional(
      t.String({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: t.Optional(
      t.Boolean({
        description:
          'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
      }),
    ),
    merchantId: t.Optional(
      t.String({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TimeoutsSchema = t.Object(
  {
    fromActiveToSleep: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WifiProfilesSchema = t.Object(
  {
    profiles: t.Optional(t.Array(ProfileSchema, { description: 'List of remote Wi-Fi profiles.' })),
    settings: t.Optional(SettingsSchema),
  },
  { additionalProperties: false },
)

export const TerminalSettingsSchema = t.Object(
  {
    cardholderReceipt: t.Optional(CardholderReceiptSchema),
    connectivity: t.Optional(ConnectivitySchema),
    dcc: t.Optional(DccSchema),
    gratuities: t.Optional(
      t.Union([
        t.Array(GratuitySchema, {
          description:
            'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
        }),
        t.Null(),
      ]),
    ),
    hardware: t.Optional(HardwareSchema),
    homeScreen: t.Optional(HomeScreenSettingsSchema),
    kioskMode: t.Optional(KioskModeSettingsSchema),
    localization: t.Optional(LocalizationSchema),
    moto: t.Optional(MotoSchema),
    nexo: t.Optional(NexoSchema),
    offlineProcessing: t.Optional(OfflineProcessingSchema),
    opi: t.Optional(OpiSchema),
    passcodes: t.Optional(PasscodesSchema),
    payAtTable: t.Optional(PayAtTableSchema),
    payment: t.Optional(PaymentSchema),
    receiptOptions: t.Optional(ReceiptOptionsSchema),
    receiptPrinting: t.Optional(ReceiptPrintingSchema),
    refunds: t.Optional(RefundsSchema),
    showCalculatedPercentageTippingAmount: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
        }),
        t.Null(),
      ]),
    ),
    signature: t.Optional(SignatureSchema),
    skipTipConfirmationOnTerminal: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
        }),
        t.Null(),
      ]),
    ),
    standalone: t.Optional(StandaloneSchema),
    storeAndForward: t.Optional(StoreAndForwardSchema),
    surcharge: t.Optional(SurchargeSchema),
    tapToPay: t.Optional(TapToPaySchema),
    terminalInstructions: t.Optional(TerminalInstructionsSchema),
    timeouts: t.Optional(TimeoutsSchema),
    wifiProfiles: t.Optional(WifiProfilesSchema),
  },
  { additionalProperties: false },
)

export const TestCompanyWebhookRequestSchema = t.Object(
  {
    merchantIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
      }),
    ),
    notification: t.Optional(CustomNotificationSchema),
    types: t.Optional(
      t.Array(t.String(), {
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TestOutputSchema = t.Object(
  {
    merchantId: t.Optional(
      t.String({
        description: 'Unique identifier of the merchant account that the notification is about.',
      }),
    ),
    output: t.Optional(
      t.String({
        description:
          'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
      }),
    ),
    requestSent: t.Optional(
      t.String({
        description:
          'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
      }),
    ),
    responseCode: t.Optional(
      t.String({
        example: '200',
        description:
          "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
      }),
    ),
    responseTime: t.Optional(
      t.String({
        description:
          'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
      }),
    ),
    status: t.String({
      description:
        'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
    }),
  },
  { additionalProperties: false },
)

export const TestWebhookRequestSchema = t.Object(
  {
    notification: t.Optional(CustomNotificationSchema),
    types: t.Optional(
      t.Array(t.String(), {
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TestWebhookResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(TestOutputSchema, {
        description:
          'List with test results. Each test webhook we send has a list element with the result.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdatableAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    line1: t.Optional(t.String({ description: 'The street address.' })),
    line2: t.Optional(t.String({ description: 'Second address line.' })),
    line3: t.Optional(t.String({ description: 'Third address line.' })),
    postalCode: t.Optional(t.String({ description: 'The postal code.' })),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateCompanyApiCredentialRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Indicates if the API credential is enabled.' })),
    allowedOrigins: t.Optional(
      t.Array(t.String(), {
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the API credential.' })),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateCompanyUserRequestSchema = t.Object(
  {
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Indicates whether this user is active.' })),
    associatedMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
      }),
    ),
    email: t.Optional(t.String({ description: 'The email address of the user.' })),
    loginMethod: t.Optional(
      t.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: t.Optional(Name2Schema),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: t.Optional(
      t.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateCompanyWebhookRequestSchema = t.Object(
  {
    acceptsExpiredCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: t.Optional(AdditionalSettingsSchema),
    communicationFormat: t.Optional(
      t.UnionEnum(['http', 'json', 'soap'], {
        example: 'soap',
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'TLSv1.2', 'TLSv1.3'], {
        example: 'TLSv1.2',
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        default: undefined,
      }),
    ),
    filterMerchantAccountType: t.Optional(
      t.UnionEnum(['allAccounts', 'excludeAccounts', 'includeAccounts'], {
        description:
          'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
        default: undefined,
      }),
    ),
    filterMerchantAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    networkType: t.Optional(
      t.UnionEnum(['local', 'public'], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: t.Optional(
      t.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'http://www.adyen.com',
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      }),
    ),
    username: t.Optional(
      t.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateMerchantApiCredentialRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Indicates if the API credential is enabled.' })),
    allowedOrigins: t.Optional(
      t.Array(t.String(), {
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the API credential.' })),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: t.Optional(
      t.String({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateMerchantUserRequestSchema = t.Object(
  {
    accountGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description: 'Sets the status of the user to active (**true**) or inactive (**false**).',
      }),
    ),
    email: t.Optional(t.String({ description: 'The email address of the user.' })),
    loginMethod: t.Optional(
      t.String({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: t.Optional(Name2Schema),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: t.Optional(
      t.String({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateMerchantWebhookRequestSchema = t.Object(
  {
    acceptsExpiredCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: t.Optional(
      t.Boolean({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: t.Optional(AdditionalSettingsSchema),
    communicationFormat: t.Optional(
      t.UnionEnum(['http', 'json', 'soap'], {
        example: 'soap',
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: t.Optional(
      t.UnionEnum(['HTTP', 'TLSv1.2', 'TLSv1.3'], {
        example: 'TLSv1.2',
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        default: undefined,
      }),
    ),
    networkType: t.Optional(
      t.UnionEnum(['local', 'public'], {
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password to access the webhook URL.' })),
    populateSoapActionHeader: t.Optional(
      t.Boolean({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'http://www.adyen.com',
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      }),
    ),
    username: t.Optional(
      t.String({ maxLength: 255, description: 'Username to access the webhook URL.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdatePaymentMethodInfoSchema = t.Object(
  {
    accel: t.Optional(AccelUpdateInfoSchema),
    affirm: t.Optional(AffirmUpdateInfoSchema),
    bcmc: t.Optional(BcmcUpdateInfoSchema),
    boncard: t.Optional(BoncardUpdateInfoSchema),
    carnet: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    cartesBancaires: t.Optional(CartesBancairesUpdateInfoSchema),
    cashapp: t.Optional(CashAppUpdateInfoSchema),
    countries: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    currencies: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: t.Optional(
      t.Array(t.String(), { description: 'Custom routing flags for acquirer routing.' }),
    ),
    diners: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    discover: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    ebt: t.Optional(EbtUpdateInfoSchema),
    eft_directdebit_CA: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    eftpos_australia: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    ideal: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    interac_card: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    jcb: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    maestro: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    maestro_usa: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    mc: t.Optional(GenericPmWithTdiUpdateInfoSchema),
    nyce: t.Optional(NyceUpdateInfoSchema),
    paybybank_plaid: t.Optional(PayByBankPlaidUpdateInfoSchema),
    paybybank_plaid_ca: t.Optional(PayByBankPlaidUpdateInfoSchema),
    pulse: t.Optional(PulseUpdateInfoSchema),
    sepadirectdebit: t.Optional(SepaDirectDebitUpdateInfoSchema),
    star: t.Optional(StarUpdateInfoSchema),
    storeId: t.Optional(t.String({ description: 'The store for this payment method' })),
    storeIds: t.Optional(
      t.Array(t.String(), {
        description: 'The list of stores for this payment method',
        deprecated: true,
      }),
    ),
    visa: t.Optional(GenericPmWithTdiUpdateInfoSchema),
  },
  { additionalProperties: false },
)

export const UpdatePayoutSettingsRequestSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSplitConfigurationLogicRequestSchema = t.Object(
  {
    acquiringFees: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    additionalCommission: t.Optional(AdditionalCommissionSchema),
    adyenCommission: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    adyenFees: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    adyenMarkup: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    chargeback: t.Optional(
      t.UnionEnum(
        ['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
          default: undefined,
        },
      ),
    ),
    chargebackCostAllocation: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        default: undefined,
      }),
    ),
    commission: CommissionSchema,
    dcc: t.Optional(SplitDccSchema),
    interchange: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    paymentFee: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
        default: undefined,
      }),
    ),
    refund: t.Optional(
      t.UnionEnum(
        ['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'],
        {
          description:
            'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
          default: undefined,
        },
      ),
    ),
    refundCostAllocation: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
        default: undefined,
      }),
    ),
    remainder: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    schemeFee: t.Optional(
      t.UnionEnum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'], {
        description:
          'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
        default: undefined,
      }),
    ),
    splitLogicId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
        default: undefined,
      }),
    ),
    tip: t.Optional(
      t.UnionEnum(['addToLiableAccount', 'addToOneBalanceAccount'], {
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSplitConfigurationRequestSchema = t.Object(
  {
    description: t.String({
      maxLength: 300,
      description: 'Your description for the split configuration.',
    }),
  },
  { additionalProperties: false },
)

export const UpdateSplitConfigurationRuleRequestSchema = t.Object(
  {
    cardUsageType: t.Optional(
      t.UnionEnum(['commercial', 'consumer', 'ANY'], {
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
        default: undefined,
      }),
    ),
    currency: t.String({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: t.String({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
    paymentMethod: t.String({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    shopperInteraction: t.String({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
  },
  { additionalProperties: false },
)

export const UpdateStoreRequestSchema = t.Object(
  {
    address: t.Optional(UpdatableAddressSchema),
    businessLineIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the store.' })),
    externalReferenceId: t.Optional(
      t.String({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
      }),
    ),
    splitConfiguration: t.Optional(StoreSplitConfigurationSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'inactive'], {
        description:
          "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
        default: undefined,
      }),
    ),
    subMerchantData: t.Optional(SubMerchantDataSchema),
  },
  { additionalProperties: false },
)

export const UploadAndroidAppResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier of the uploaded Android app.' })),
  },
  { additionalProperties: false },
)

export const UploadAndroidCertificateResponseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The unique identifier of the uploaded Android certificate.' }),
    ),
  },
  { additionalProperties: false },
)

export const AssetUploadRequestSchema = t.Object(
  {
    file: t.File({
      description:
        'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
    }),
  },
  { description: 'Multipart form data for uploading a single terminal theme asset.' },
)

export const CampaignStatusTransitionSchema = t.UnionEnum(['activate', 'end'], {
  default: undefined,
})

export const ClientCertificateWithChainSchema = t.Object({
  caChain: t.Array(t.String({ format: 'byte' }), {
    description:
      'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
  }),
  id: t.String({ minLength: 1, description: 'The unique identifier of the client certificate' }),
  leaf: t.String({
    format: 'byte',
    description: 'Signed client certificate as a Base64-encoded DER string',
  }),
  serialNumber: t.String({ minLength: 1, description: 'Serial number of client certificate' }),
  subjectDN: t.String({
    minLength: 1,
    description:
      'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
  }),
})

export const CertificateSearchResponseSchema = t.Object({
  data: t.Array(ClientCertificateWithChainSchema),
})

export const ClientCertificateRequestSchema = t.Object({
  apiCredential: t.String({
    minLength: 1,
    description:
      "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
  }),
  certificateSigningRequest: t.String({
    minLength: 1,
    description:
      'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
  }),
})

export const ThemeModeSchema = t.UnionEnum(['dark', 'light'], {
  description: 'The terminal display mode. Possible values: **dark**, **light**.',
  default: undefined,
})

export const CreateThemeRequestSchema = t.Object(
  {
    mode: ThemeModeSchema,
    name: t.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
    }),
  },
  { description: 'The request body for creating a new terminal theme.' },
)

export const CreateThemeResponseSchema = t.Object(
  {
    id: t.String({
      description: 'The unique identifier of the theme. This value is generated by Adyen.',
    }),
    mode: ThemeModeSchema,
    name: t.String({ description: 'The name of the theme.' }),
  },
  { description: 'The response containing the created terminal theme details.' },
)

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

export const DisplayTextFieldSchema = t.UnionEnum(['causeName', 'nonprofitName'], {
  default: undefined,
})

export const DonationAmountSchema = t.Object({
  amounts: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
    minItems: 1,
    maxItems: 3,
    description:
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
  }),
  currencyCode: t.String({
    pattern: '^[A-Z]{3}$',
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  }),
})

export const DonationAmountUpdateSchema = t.Object({
  amounts: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      minItems: 1,
      maxItems: 3,
      description:
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    }),
  ),
  currencyCode: t.Optional(
    t.String({
      pattern: '^[A-Z]{3}$',
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
})

export const DonationFlowSchema = t.UnionEnum(['oneStep', 'twoStep'], { default: undefined })

export const DonationTypeSchema = t.UnionEnum(['roundup', 'fixedAmounts', 'fixedAmountsRoundup'], {
  default: undefined,
})

export const InPersonDonationSettingsResponseSchema = t.Object({
  amounts: t.Optional(
    t.Array(DonationAmountSchema, {
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    }),
  ),
  defaultCurrency: t.Optional(
    t.String({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
  displayTextField: t.Optional(DisplayTextFieldSchema),
  donationFlow: t.Optional(DonationFlowSchema),
  donationType: t.Optional(DonationTypeSchema),
  merchantAccounts: t.Optional(
    t.Array(t.String(), {
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  presentCardTimeoutMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
    }),
  ),
  promptTimeoutMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
    }),
  ),
  storeIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export const DonationCampaignNonprofitCauseSchema = t.Object({
  bannerUrl: t.Optional(
    t.String({
      description:
        'The URL to the banner showing the cause that the nonprofit organization supports.',
    }),
  ),
  causeId: t.Optional(
    t.String({
      description:
        'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
    }),
  ),
  description: t.Optional(
    t.String({ description: 'The description of the cause that the nonprofit supports.' }),
  ),
  globalWebsiteUrl: t.Optional(
    t.String({ description: 'The URL to the website of the nonprofit organization.' }),
  ),
  goals: t.Optional(
    t.Array(t.String(), {
      description:
        'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
    }),
  ),
  logoUrl: t.Optional(
    t.String({ description: 'The URL to the logo of the nonprofit organization.' }),
  ),
  nonprofitName: t.Optional(t.String({ description: 'The name of the nonprofit organization.' })),
  termsAndConditionsUrl: t.Optional(
    t.String({ description: 'The URL to the terms and conditions of the nonprofit organization.' }),
  ),
})

export const OnlineDonationSettingsResponseSchema = t.Object({
  amounts: t.Optional(
    t.Array(DonationAmountSchema, {
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    }),
  ),
  defaultCurrency: t.Optional(
    t.String({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
  donationType: t.Optional(DonationTypeSchema),
  merchantAccounts: t.Optional(
    t.Array(t.String(), {
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  storeIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export const DonationCampaignStatusSchema = t.UnionEnum(['active', 'inactive', 'ended'], {
  default: undefined,
})

export const DonationCampaignSchema = t.Object({
  accountHolderIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    }),
  ),
  activatedAt: t.ReadonlyOptional(
    t.Date({
      description:
        'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
      readOnly: true,
    }),
  ),
  endedAt: t.ReadonlyOptional(
    t.Date({
      description:
        'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      description:
        'The unique identifier of the donation campaign. This value is generated by Adyen.',
      readOnly: true,
    }),
  ),
  inPerson: t.Optional(InPersonDonationSettingsResponseSchema),
  name: t.String({ description: 'The name of the donation campaign.' }),
  nonprofitCause: DonationCampaignNonprofitCauseSchema,
  online: t.Optional(OnlineDonationSettingsResponseSchema),
  status: DonationCampaignStatusSchema,
})

export const InPersonDonationSettingsSchema = t.Object({
  defaultAmount: t.Optional(DonationAmountSchema),
  displayTextField: DisplayTextFieldSchema,
  donationFlow: DonationFlowSchema,
  donationType: t.Optional(DonationTypeSchema),
  merchantAccounts: t.Optional(
    t.Array(t.String(), {
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  presentCardTimeoutMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    }),
  ),
  promptTimeoutMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    }),
  ),
  storeIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export const OnlineDonationSettingsSchema = t.Object({
  defaultAmount: t.Optional(DonationAmountSchema),
  donationType: t.Optional(DonationTypeSchema),
  merchantAccounts: t.Optional(
    t.Array(t.String(), {
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  storeIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export const DonationCampaignRequestSchema = t.Object({
  accountHolderIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    }),
  ),
  inPerson: t.Optional(InPersonDonationSettingsSchema),
  name: t.String({ minLength: 1, description: 'The name of the donation campaign.' }),
  nonprofitCauseId: t.String({
    minLength: 1,
    description: 'The unique identifier of the nonprofit cause that the campaign supports.',
  }),
  online: t.Optional(OnlineDonationSettingsSchema),
})

export const InPersonDonationSettingsUpdateSchema = t.Object({
  defaultAmount: t.Optional(
    t.Union([DonationAmountUpdateSchema, t.Null()], {
      description: 'The default amount for donations.',
    }),
  ),
  displayTextField: t.Optional(DisplayTextFieldSchema),
  donationFlow: t.Optional(DonationFlowSchema),
  donationType: t.Optional(
    t.Union([DonationTypeSchema, t.Null()], {
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
      t.Null(),
    ]),
  ),
  presentCardTimeoutMs: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
      t.Null(),
    ]),
  ),
  promptTimeoutMs: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
      t.Null(),
    ]),
  ),
  storeIds: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
      t.Null(),
    ]),
  ),
})

export const OnlineDonationSettingsUpdateSchema = t.Object({
  defaultAmount: t.Optional(
    t.Union([DonationAmountUpdateSchema, t.Null()], {
      description: 'The default amount for donations.',
    }),
  ),
  donationType: t.Optional(
    t.Union([DonationTypeSchema, t.Null()], {
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The merchant accounts for this sales channel that are associated with the donation campaign.',
      }),
      t.Null(),
    ]),
  ),
  storeIds: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
      }),
      t.Null(),
    ]),
  ),
})

export const DonationCampaignUpdateSchema = t.Object({
  accountHolderIds: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The unique identifiers of the account holders associated with the donation campaign.',
      }),
      t.Null(),
    ]),
  ),
  inPerson: t.Optional(
    t.Union([InPersonDonationSettingsUpdateSchema, t.Null()], {
      description: 'The settings for in-person donations collected as part of the campaign.',
    }),
  ),
  name: t.Optional(t.String({ minLength: 1, description: 'The name of the donation campaign.' })),
  online: t.Optional(
    t.Union([OnlineDonationSettingsUpdateSchema, t.Null()], {
      description: 'The settings for online donations collected as part of the campaign.',
    }),
  ),
})

export const ListDonationCampaignsResponseSchema = t.Object({
  _links: t.Optional(PaginationLinksSchema),
  campaigns: t.Optional(
    t.Array(DonationCampaignSchema, { description: 'The list of donation campaigns.' }),
  ),
  itemsTotal: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of items.',
  }),
  pagesTotal: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of pages.',
  }),
})

export const ListNonprofitsRequestSchema = t.Object({
  accountHolderIds: t.Array(t.String(), {
    minItems: 1,
    description:
      'The unique identifiers of the account holders to be included in a donation campaign.',
  }),
})

export const NonprofitCauseSchema = t.Object({
  bannerUrl: t.String({ description: 'The URL to the banner of the cause.' }),
  description: t.String({ description: 'The description of the cause.' }),
  id: t.Optional(
    t.String({
      description: 'The unique identifier of the cause. This value is generated by Adyen.',
    }),
  ),
  locales: t.Array(t.String(), {
    description:
      'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
  }),
  name: t.String({ description: 'The name of the cause.' }),
})

export const NonprofitSchema = t.Object({
  causes: t.Array(NonprofitCauseSchema, {
    minItems: 1,
    description: 'The causes that the nonprofit supports.',
  }),
  description: t.String({ description: 'The description of the nonprofit.' }),
  goals: t.Array(t.String(), { minItems: 1, description: 'The goals of the nonprofit.' }),
  id: t.Optional(
    t.String({
      description:
        'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
    }),
  ),
  locales: t.Array(t.String(), {
    minItems: 1,
    description:
      'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
  }),
  logoUrl: t.String({ description: 'The URL to the logo of the nonprofit.' }),
  name: t.String({ description: 'The name of the nonprofit.' }),
  regions: t.Array(t.String(), {
    minItems: 1,
    description:
      'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  }),
  termsAndConditionsUrl: t.String({
    description: 'The URL to the terms and conditions of the nonprofit.',
  }),
  website: t.String({ description: 'The URL to the website of the nonprofit.' }),
})

export const ListNonprofitsResponseSchema = t.Object({
  _links: t.Optional(PaginationLinksSchema),
  itemsTotal: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of items.',
  }),
  nonprofits: t.Optional(
    t.Array(NonprofitSchema, { description: 'The supported nonprofit organizations.' }),
  ),
  pagesTotal: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of pages.',
  }),
})

export const ThemeSummarySchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: t.String({ description: 'The name of the theme.' }),
  },
  { description: 'The summary for a terminal theme in a list response.' },
)

export const ListThemesResponseSchema = t.Object(
  {
    data: t.Array(ThemeSummarySchema, {
      description: 'The list of themes for the requested page.',
    }),
    hasNextPage: t.Boolean({
      description: 'Indicates whether there are more themes after the current page.',
    }),
  },
  {
    description:
      'The response with the paginated list of terminal themes containing the metadata of the themes.',
  },
)

export const ThemeAssetSchema = t.Object(
  {
    model: t.String({
      description:
        'The terminal model that the asset is for. Must be one of the supported terminal models.',
    }),
    type: t.String({
      description:
        'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
    }),
    url: t.String({
      description:
        'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
    }),
  },
  { description: 'A single asset within a terminal theme, with a CDN URL.' },
)

export const ThemeUpdateRequestSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['dark', 'light'], {
        description: 'The terminal display mode. Possible values: **dark**, **light**.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the theme. Must be unique per account within the same company context.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The request body for updating the metadata of a terminal theme.' },
)

export const ThemeWithAssetDetailsSchema = t.Object(
  {
    assets: t.Array(ThemeAssetSchema, {
      description:
        'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
    }),
    id: t.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: t.String({ description: 'The name of the theme.' }),
  },
  { description: 'The response containing full terminal theme details including asset CDN URLs.' },
)

export const UpdateThemeResponseSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema,
    name: t.String({ description: 'The name of the theme.' }),
  },
  { description: 'The response containing the updated terminal theme details.' },
)
