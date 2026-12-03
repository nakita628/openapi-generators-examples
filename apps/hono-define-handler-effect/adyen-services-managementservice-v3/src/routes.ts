import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TransactionDescriptionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    doingBusinessAsName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 22, {
          expected: 'a string of at most 22 characters',
        }),
      ).annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: Schema.Literals(['append', 'dynamic', 'fixed'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('dynamic')))
      .annotate({
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['doingBusinessAsName', 'type'].includes(key)),
  ),
)

export type TransactionDescriptionInfo = Schema.Schema.Type<typeof TransactionDescriptionInfoSchema>

export const AccelInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['processingType', 'transactionDescription'].includes(key)),
  ),
)

export type AccelInfo = Schema.Schema.Type<typeof AccelInfoSchema>

export const TransactionDescriptionResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    doingBusinessAsName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 22, {
          expected: 'a string of at most 22 characters',
        }),
      ).annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    type: Schema.Literals(['append', 'dynamic', 'fixed'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('dynamic')))
      .annotate({
        description:
          'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['doingBusinessAsName', 'type'].includes(key)),
  ),
)

export type TransactionDescriptionResponseInfo = Schema.Schema.Type<
  typeof TransactionDescriptionResponseInfoSchema
>

export const AccelResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    networkProcessingMode: Schema.optionalKey(
      Schema.Literals(['auth', 'sale']).annotate({
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['networkProcessingMode', 'processingType', 'transactionDescription'].includes(key),
    ),
  ),
)

export type AccelResponseInfo = Schema.Schema.Type<typeof AccelResponseInfoSchema>

export const AccelUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type AccelUpdateInfo = Schema.Schema.Type<typeof AccelUpdateInfoSchema>

export const AdditionalCommissionSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique identifier of the balance account to which the additional commission is booked.',
      }),
    ),
    fixedAmount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A fixed commission fee, in minor units.' }),
    ),
    variablePercentage: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A variable commission fee, in basis points.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'fixedAmount', 'variablePercentage'].includes(key),
    ),
  ),
)

export type AdditionalCommission = Schema.Schema.Type<typeof AdditionalCommissionSchema>

export const AdditionalSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    includeEventCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Boolean).annotate({
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['includeEventCodes', 'properties'].includes(key)),
  ),
)

export type AdditionalSettings = Schema.Schema.Type<typeof AdditionalSettingsSchema>

export const AdditionalSettingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    excludeEventCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Object containing list of event codes for which the notification will not be sent. ',
      }),
    ),
    includeEventCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Object containing list of event codes for which the notification will be sent. ',
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Boolean).annotate({
        description:
          'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['excludeEventCodes', 'includeEventCodes', 'properties'].includes(key),
    ),
  ),
)

export type AdditionalSettingsResponse = Schema.Schema.Type<typeof AdditionalSettingsResponseSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the city.' })),
    companyName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the company.' }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      }),
    ),
    postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
    streetAddress: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the street, and the house or building number.',
      }),
    ),
    streetAddress2: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional address details, if any.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'companyName',
        'country',
        'postalCode',
        'stateOrProvince',
        'streetAddress',
        'streetAddress2',
      ].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AffirmInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    pricePlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
    supportEmail: Schema.String.annotate({
      description: 'Merchant support email used to manage disputes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pricePlan', 'supportEmail'].includes(key)),
  ),
)

export type AffirmInfo = Schema.Schema.Type<typeof AffirmInfoSchema>

export const AffirmResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    publicApiKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'Affirm public API key' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['publicApiKey'].includes(key))),
)

export type AffirmResponseInfo = Schema.Schema.Type<typeof AffirmResponseInfoSchema>

export const AffirmUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    pricePlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['pricePlan'].includes(key))),
)

export type AffirmUpdateInfo = Schema.Schema.Type<typeof AffirmUpdateInfoSchema>

export const AfterpayTouchInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    supportEmail: Schema.optionalKey(Schema.String.annotate({ description: 'Support Email' })),
    supportUrl: Schema.String.annotate({ description: 'Support Url' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['supportEmail', 'supportUrl'].includes(key)),
  ),
)

export type AfterpayTouchInfo = Schema.Schema.Type<typeof AfterpayTouchInfoSchema>

export const AfterpayTouchResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    supportEmail: Schema.optionalKey(Schema.String.annotate({ description: 'Support Email' })),
    supportUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Support Url' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['supportEmail', 'supportUrl'].includes(key)),
  ),
)

export type AfterpayTouchResponseInfo = Schema.Schema.Type<typeof AfterpayTouchResponseInfoSchema>

export const AlipayPlusInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the company branch. Required for TrueMoney.',
      }),
    ),
    merchantMobileAppName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of your mobile app. Required for TrueMoney.',
      }),
    ),
    productServiceDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the product or service. Required for TrueMoney.',
      }),
    ),
    settlementCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency used for settlement. Defaults to USD.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'branchName',
        'merchantMobileAppName',
        'productServiceDescription',
        'settlementCurrencyCode',
      ].includes(key),
    ),
  ),
)

export type AlipayPlusInfo = Schema.Schema.Type<typeof AlipayPlusInfoSchema>

export const AlipayPlusResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    settlementCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency used for settlement.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['settlementCurrencyCode'].includes(key)),
  ),
)

export type AlipayPlusResponseInfo = Schema.Schema.Type<typeof AlipayPlusResponseInfoSchema>

export const LinksElementSchema = Schema.Struct({ href: Schema.optionalKey(Schema.String) })

export type LinksElement = Schema.Schema.Type<typeof LinksElementSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    self: LinksElementSchema.annotate({ description: 'Link to the resource itself.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))))

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const AllowedOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({
        description: 'References to resources linked to the allowed origin.',
      }),
    ),
    domain: Schema.String.annotate({
      description: 'Domain of the allowed origin.',
      jsonSchemaExamples: ['https://adyen.com'],
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the allowed origin.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'domain', 'id'].includes(key)),
  ),
)

export type AllowedOrigin = Schema.Schema.Type<typeof AllowedOriginSchema>

export const AllowedOriginsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({ description: 'List of allowed origins.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type AllowedOriginsResponse = Schema.Schema.Type<typeof AllowedOriginsResponseSchema>

export const AmexInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
      }),
    ),
    reuseMidNumber: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
      },
    ),
    serviceLevel: Schema.Literals([
      'noContract',
      'gatewayContract',
      'paymentDesignatorContract',
    ]).annotate({
      description:
        'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel'].includes(key),
    ),
  ),
)

export type AmexInfo = Schema.Schema.Type<typeof AmexInfoSchema>

export const AmexResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant ID (MID) number.' }),
    ),
    reuseMidNumber: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
      }),
    ),
    serviceLevel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel'].includes(key),
    ),
  ),
)

export type AmexResponseInfo = Schema.Schema.Type<typeof AmexResponseInfoSchema>

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AncvInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    shopId: Schema.String.check(
      Schema.isPattern(/^[19][0-9]{7}$/),
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    ).annotate({
      description:
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['shopId'].includes(key))))

export type AncvInfo = Schema.Schema.Type<typeof AncvInfoSchema>

export const AncvResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    shopId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['shopId'].includes(key))))

export type AncvResponseInfo = Schema.Schema.Type<typeof AncvResponseInfoSchema>

export const AndroidAppErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
      }),
    ),
    terminalModels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of payment terminal models to which the returned `errorCode` applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errorCode', 'terminalModels'].includes(key)),
  ),
)

export type AndroidAppError = Schema.Schema.Type<typeof AndroidAppErrorSchema>

export const AndroidAppSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description that was provided when uploading the app. The description is not shown on the terminal.',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The error code of the Android app with the `status` of either **error** or **invalid**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(AndroidAppErrorSchema).annotate({
        description: 'The list of errors of the Android app.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the app.' }),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The app name that is shown on the terminal.' }),
    ),
    packageName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The package name that uniquely identifies the Android app.',
      }),
    ),
    status: Schema.Literals(['archived', 'error', 'invalid', 'processing', 'ready']).annotate({
      description:
        'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
    }),
    versionCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The version number of the app.',
      }),
    ),
    versionName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The app version number that is shown on the terminal.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'description',
        'errorCode',
        'errors',
        'id',
        'label',
        'packageName',
        'status',
        'versionCode',
        'versionName',
      ].includes(key),
    ),
  ),
)

export type AndroidApp = Schema.Schema.Type<typeof AndroidAppSchema>

export const AndroidAppsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(AndroidAppSchema).annotate({
        description: 'Apps uploaded for Android payment terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type AndroidAppsResponse = Schema.Schema.Type<typeof AndroidAppsResponseSchema>

export const AndroidCertificateSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description that was provided when uploading the certificate.',
      }),
    ),
    extension: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the certificate.' }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The file name of the certificate. For example, **mycert**.',
      }),
    ),
    notAfter: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the certificate stops to be valid.' }),
    ),
    notBefore: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the certificate starts to be valid.' }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({ description: 'The status of the certificate.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'extension', 'id', 'name', 'notAfter', 'notBefore', 'status'].includes(key),
    ),
  ),
)

export type AndroidCertificate = Schema.Schema.Type<typeof AndroidCertificateSchema>

export const AndroidCertificatesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(AndroidCertificateSchema).annotate({
        description: 'Uploaded Android certificates for Android payment terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type AndroidCertificatesResponse = Schema.Schema.Type<
  typeof AndroidCertificatesResponseSchema
>

export const ApiCredentialLinksSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedOrigins: Schema.optionalKey(
      LinksElementSchema.annotate({ description: 'List of allowed origins.' }),
    ),
    company: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'Company account that the API credential is linked to. Only present for company-level webhooks.',
      }),
    ),
    generateApiKey: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. ',
      }),
    ),
    generateClientKey: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours.',
      }),
    ),
    merchant: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'The merchant account that the API credential is linked to. Only present for merchant-level API credentials.',
      }),
    ),
    self: LinksElementSchema.annotate({ description: 'Link to the resource itself.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowedOrigins',
        'company',
        'generateApiKey',
        'generateClientKey',
        'merchant',
        'self',
      ].includes(key),
    ),
  ),
)

export type ApiCredentialLinks = Schema.Schema.Type<typeof ApiCredentialLinksSchema>

export const ApiCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      ApiCredentialLinksSchema.annotate({
        description: 'References to resources linked to the API credential.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Schema.Array(Schema.String).annotate({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: Schema.String.annotate({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Description of the API credential.' }),
    ),
    id: Schema.String.annotate({ description: 'Unique identifier of the API credential.' }),
    roles: Schema.Array(Schema.String).annotate({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Schema.String.annotate({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'active',
        'allowedIpAddresses',
        'allowedOrigins',
        'clientKey',
        'description',
        'id',
        'roles',
        'subjectDN',
        'username',
      ].includes(key),
    ),
  ),
)

export type ApiCredential = Schema.Schema.Type<typeof ApiCredentialSchema>

export const ApplePayInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    domains: Schema.Array(Schema.String).annotate({
      description:
        'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domains'].includes(key))))

export type ApplePayInfo = Schema.Schema.Type<typeof ApplePayInfoSchema>

export const ApplePayResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    domains: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['domains'].includes(key))))

export type ApplePayResponseInfo = Schema.Schema.Type<typeof ApplePayResponseInfoSchema>

export const AssociatedPaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    }),
    id: Schema.String.annotate({ description: 'The identifier of the payment method.' }),
    type: Schema.String.annotate({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'id', 'type'].includes(key)),
  ),
)

export type AssociatedPaymentMethod = Schema.Schema.Type<typeof AssociatedPaymentMethodSchema>

export const BcmcInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    enableBcmcMobile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enableBcmcMobile'].includes(key)),
  ),
)

export type BcmcInfo = Schema.Schema.Type<typeof BcmcInfoSchema>

export const BcmcResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    enableBcmcMobile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enableBcmcMobile', 'transactionDescription'].includes(key)),
  ),
)

export type BcmcResponseInfo = Schema.Schema.Type<typeof BcmcResponseInfoSchema>

export const BcmcUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type BcmcUpdateInfo = Schema.Schema.Type<typeof BcmcUpdateInfoSchema>

export const BoncardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    terminalId: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9]{6,10}$/),
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['terminalId'].includes(key))),
)

export type BoncardInfo = Schema.Schema.Type<typeof BoncardInfoSchema>

export const BoncardResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    terminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['terminalId'].includes(key))),
)

export type BoncardResponseInfo = Schema.Schema.Type<typeof BoncardResponseInfoSchema>

export const BoncardUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    terminalId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9]{6,10}$/),
        Schema.makeFilter((input) => [...input].length >= 6, {
          expected: 'a string of at least 6 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['terminalId'].includes(key))),
)

export type BoncardUpdateInfo = Schema.Schema.Type<typeof BoncardUpdateInfoSchema>

export const BillingEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address details of the billing entity.' }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the billing entity.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the billing entity.' }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tax number of the billing entity.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['address', 'email', 'id', 'name', 'taxId'].includes(key)),
  ),
)

export type BillingEntity = Schema.Schema.Type<typeof BillingEntitySchema>

export const BillingEntitiesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(BillingEntitySchema).annotate({
        description: 'List of legal entities that can be used for the billing of orders.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type BillingEntitiesResponse = Schema.Schema.Type<typeof BillingEntitiesResponseSchema>

export const CardholderReceiptSchema = Schema.StructWithRest(
  Schema.Struct({
    headerForAuthorizedReceipt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['headerForAuthorizedReceipt'].includes(key)),
  ),
)

export type CardholderReceipt = Schema.Schema.Type<typeof CardholderReceiptSchema>

export const CarnetInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    addMccAcronym: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['addMccAcronym', 'transactionDescription'].includes(key)),
  ),
)

export type CarnetInfo = Schema.Schema.Type<typeof CarnetInfoSchema>

export const CarnetResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type CarnetResponseInfo = Schema.Schema.Type<typeof CarnetResponseInfoSchema>

export const CartesBancairesInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    siret: Schema.String.annotate({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['siret', 'transactionDescription'].includes(key)),
  ),
)

export type CartesBancairesInfo = Schema.Schema.Type<typeof CartesBancairesInfoSchema>

export const CartesBancairesResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    siret: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['siret', 'transactionDescription'].includes(key)),
  ),
)

export type CartesBancairesResponseInfo = Schema.Schema.Type<
  typeof CartesBancairesResponseInfoSchema
>

export const CartesBancairesUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type CartesBancairesUpdateInfo = Schema.Schema.Type<typeof CartesBancairesUpdateInfoSchema>

export const CashAppUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logoUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the logo image shown in Cash App checkout next to payments.',
      }),
    ),
    merchantName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The merchant display name shown in Cash App checkout.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['logoUrl', 'merchantName'].includes(key)),
  ),
)

export type CashAppUpdateInfo = Schema.Schema.Type<typeof CashAppUpdateInfoSchema>

export const ClearpayInfoSchema = Schema.StructWithRest(
  Schema.Struct({ supportUrl: Schema.String.annotate({ description: 'Support Url' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['supportUrl'].includes(key))),
)

export type ClearpayInfo = Schema.Schema.Type<typeof ClearpayInfoSchema>

export const ClearpayResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    supportUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Support Url' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['supportUrl'].includes(key))),
)

export type ClearpayResponseInfo = Schema.Schema.Type<typeof ClearpayResponseInfoSchema>

export const CommissionSchema = Schema.StructWithRest(
  Schema.Struct({
    fixedAmount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A fixed commission fee, in minor units.' }),
    ),
    variablePercentage: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A variable commission fee, in basis points.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fixedAmount', 'variablePercentage'].includes(key)),
  ),
)

export type Commission = Schema.Schema.Type<typeof CommissionSchema>

export const CompanyLinksSchema = Schema.StructWithRest(
  Schema.Struct({
    apiCredentials: Schema.optionalKey(LinksElementSchema),
    self: LinksElementSchema.annotate({ description: 'Link to the resource itself.' }),
    users: Schema.optionalKey(LinksElementSchema),
    webhooks: Schema.optionalKey(LinksElementSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['apiCredentials', 'self', 'users', 'webhooks'].includes(key),
    ),
  ),
)

export type CompanyLinks = Schema.Schema.Type<typeof CompanyLinksSchema>

export const DataCenterSchema = Schema.StructWithRest(
  Schema.Struct({
    livePrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['livePrefix', 'name'].includes(key)),
  ),
)

export type DataCenter = Schema.Schema.Type<typeof DataCenterSchema>

export const CompanySchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      CompanyLinksSchema.annotate({
        description: 'References to resources connected with this company.',
      }),
    ),
    dataCenters: Schema.optionalKey(
      Schema.Array(DataCenterSchema).annotate({
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your description for the company account, maximum 300 characters',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the company account.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The legal or trading name of the company.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference to the account' }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'dataCenters', 'description', 'id', 'name', 'reference', 'status'].includes(key),
    ),
  ),
)

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const CompanyApiCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      ApiCredentialLinksSchema.annotate({
        description: 'References to resources linked to the API credential.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Schema.Array(Schema.String).annotate({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
      }),
    ),
    clientKey: Schema.String.annotate({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Description of the API credential.' }),
    ),
    id: Schema.String.annotate({ description: 'Unique identifier of the API credential.' }),
    roles: Schema.Array(Schema.String).annotate({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Schema.String.annotate({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'active',
        'allowedIpAddresses',
        'allowedOrigins',
        'associatedMerchantAccounts',
        'clientKey',
        'description',
        'id',
        'roles',
        'subjectDN',
        'username',
      ].includes(key),
    ),
  ),
)

export type CompanyApiCredential = Schema.Schema.Type<typeof CompanyApiCredentialSchema>

export const NameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The first name.' }),
    lastName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The last name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
  ),
)

export type Name = Schema.Schema.Type<typeof NameSchema>

export const CompanyUserSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({ description: 'References to resources connected with this user.' }),
    ),
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
    ),
    apps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Set of apps available to this user' }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
    name: Schema.optionalKey(NameSchema.annotate({ description: "The user's full name." })),
    roles: Schema.Array(Schema.String).annotate({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Schema.String.annotate({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The username for this user.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'accountGroups',
        'active',
        'apps',
        'associatedMerchantAccounts',
        'email',
        'id',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type CompanyUser = Schema.Schema.Type<typeof CompanyUserSchema>

export const CurrencySchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: Schema.String.annotate({
      description:
        'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
    }),
    maxAmount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    percentage: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'currencyCode', 'maxAmount', 'percentage'].includes(key),
    ),
  ),
)

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const ConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.String.annotate({
      description:
        'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
    }),
    commercial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** to apply surcharges only to commercial/business cards.',
      }),
    ),
    country: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
      }),
    ),
    currencies: Schema.Array(CurrencySchema).annotate({
      description: 'Currency and percentage or amount of the surcharge.',
    }),
    sources: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Funding source. Possible values:\n* **Credit**\n* **Debit**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['brand', 'commercial', 'country', 'currencies', 'sources'].includes(key),
    ),
  ),
)

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const UrlSchema = Schema.StructWithRest(
  Schema.Struct({
    encrypted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the message sent to this URL should be encrypted.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The password for authentication of the notifications.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL in the format: http(s)://domain.com.' }),
    ),
    username: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The username for authentication of the notifications.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['encrypted', 'password', 'url', 'username'].includes(key)),
  ),
)

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const EventUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    eventLocalUrls: Schema.optionalKey(
      Schema.Array(UrlSchema).annotate({
        description:
          'One or more local URLs to send event notifications to when using Terminal API.',
      }),
    ),
    eventPublicUrls: Schema.optionalKey(
      Schema.Array(UrlSchema).annotate({
        description:
          'One or more public URLs to send event notifications to when using Terminal API.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['eventLocalUrls', 'eventPublicUrls'].includes(key)),
  ),
)

export type EventUrl = Schema.Schema.Type<typeof EventUrlSchema>

export const ConnectivitySchema = Schema.StructWithRest(
  Schema.Struct({
    simcardStatus: Schema.optionalKey(
      Schema.Literals(['ACTIVATED', 'INVENTORY']).annotate({
        description:
          "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
      }),
    ),
    terminalIPAddressURL: Schema.optionalKey(
      EventUrlSchema.annotate({
        description:
          'The list of local and public URLs to send notifications to when using local integrations.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['simcardStatus', 'terminalIPAddressURL'].includes(key)),
  ),
)

export type Connectivity = Schema.Schema.Type<typeof ConnectivitySchema>

export const ContactSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({ description: "The individual's email address." }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({ description: "The individual's first name." }),
    ),
    infix: Schema.optionalKey(
      Schema.String.annotate({ description: "The infix in the individual's name, if any." }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({ description: "The individual's last name." }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'firstName', 'infix', 'lastName', 'phoneNumber'].includes(key),
    ),
  ),
)

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CreateAllowedOriginRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({
        description: 'References to resources linked to the allowed origin.',
      }),
    ),
    domain: Schema.String.annotate({
      description: 'Domain of the allowed origin.',
      jsonSchemaExamples: ['https://adyen.com'],
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the allowed origin.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'domain', 'id'].includes(key)),
  ),
)

export type CreateAllowedOriginRequest = Schema.Schema.Type<typeof CreateAllowedOriginRequestSchema>

export const CreateApiCredentialResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      ApiCredentialLinksSchema.annotate({
        description: 'References to resources linked to the API credential.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Schema.Array(Schema.String).annotate({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: Schema.String.annotate({
      description: 'The API key for the API credential that was created.',
    }),
    clientKey: Schema.String.annotate({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Description of the API credential.' }),
    ),
    id: Schema.String.annotate({ description: 'Unique identifier of the API credential.' }),
    password: Schema.String.annotate({
      description: 'The password for the API credential that was created.',
    }),
    roles: Schema.Array(Schema.String).annotate({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Schema.String.annotate({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'active',
        'allowedIpAddresses',
        'allowedOrigins',
        'apiKey',
        'clientKey',
        'description',
        'id',
        'password',
        'roles',
        'subjectDN',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateApiCredentialResponse = Schema.Schema.Type<
  typeof CreateApiCredentialResponseSchema
>

export const CreateCompanyApiCredentialRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the API credential.' }),
    ),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allowedOrigins', 'associatedMerchantAccounts', 'description', 'roles'].includes(key),
    ),
  ),
)

export type CreateCompanyApiCredentialRequest = Schema.Schema.Type<
  typeof CreateCompanyApiCredentialRequestSchema
>

export const CreateCompanyApiCredentialResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      ApiCredentialLinksSchema.annotate({
        description: 'References to resources linked to the API credential.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Schema.Array(Schema.String).annotate({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    apiKey: Schema.String.annotate({
      description: 'The API key for the API credential that was created.',
    }),
    associatedMerchantAccounts: Schema.Array(Schema.String).annotate({
      description: 'List of merchant accounts that the API credential has access to.',
    }),
    clientKey: Schema.String.annotate({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Description of the API credential.' }),
    ),
    id: Schema.String.annotate({ description: 'Unique identifier of the API credential.' }),
    password: Schema.String.annotate({
      description: 'The password for the API credential that was created.',
    }),
    roles: Schema.Array(Schema.String).annotate({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Schema.String.annotate({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'active',
        'allowedIpAddresses',
        'allowedOrigins',
        'apiKey',
        'associatedMerchantAccounts',
        'clientKey',
        'description',
        'id',
        'password',
        'roles',
        'subjectDN',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateCompanyApiCredentialResponse = Schema.Schema.Type<
  typeof CreateCompanyApiCredentialResponseSchema
>

export const CreateCompanyUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    loginMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema.annotate({
      description: "The user's full name.\n\nAllowed length: 1—80 characters.",
    }),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountGroups',
        'associatedMerchantAccounts',
        'email',
        'loginMethod',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateCompanyUserRequest = Schema.Schema.Type<typeof CreateCompanyUserRequestSchema>

export const CreateCompanyUserResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({ description: 'References to resources connected with this user.' }),
    ),
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
    ),
    apps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Set of apps available to this user' }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
      }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
    name: Schema.optionalKey(NameSchema.annotate({ description: "The user's full name." })),
    roles: Schema.Array(Schema.String).annotate({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Schema.String.annotate({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The username for this user.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'accountGroups',
        'active',
        'apps',
        'associatedMerchantAccounts',
        'email',
        'id',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateCompanyUserResponse = Schema.Schema.Type<typeof CreateCompanyUserResponseSchema>

export const CreateCompanyWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptsExpiredCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: Schema.optionalKey(
      AdditionalSettingsSchema.annotate({
        description:
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      }),
    ),
    communicationFormat: Schema.Literals(['http', 'json', 'soap']).annotate({
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      jsonSchemaExamples: ['soap'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Schema.optionalKey(
      Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        jsonSchemaExamples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Schema.Literals([
      'allAccounts',
      'excludeAccounts',
      'includeAccounts',
    ]).annotate({
      description:
        'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
    }),
    filterMerchantAccounts: Schema.Array(Schema.String).annotate({
      description:
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
    }),
    networkType: Schema.optionalKey(
      Schema.Literals(['local', 'public']).annotate({
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
    ),
    populateSoapActionHeader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Schema.String.annotate({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Schema.String.annotate({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      jsonSchemaExamples: ['http://www.adyen.com'],
    }),
    username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Username to access the webhook URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acceptsExpiredCertificate',
        'acceptsSelfSignedCertificate',
        'acceptsUntrustedRootCertificate',
        'active',
        'additionalSettings',
        'communicationFormat',
        'description',
        'encryptionProtocol',
        'filterMerchantAccountType',
        'filterMerchantAccounts',
        'networkType',
        'password',
        'populateSoapActionHeader',
        'type',
        'url',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateCompanyWebhookRequest = Schema.Schema.Type<
  typeof CreateCompanyWebhookRequestSchema
>

export const CreateMerchantApiCredentialRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the API credential.' }),
    ),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowedOrigins', 'description', 'roles'].includes(key)),
  ),
)

export type CreateMerchantApiCredentialRequest = Schema.Schema.Type<
  typeof CreateMerchantApiCredentialRequestSchema
>

export const CreateMerchantRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    businessLineId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    companyId: Schema.String.annotate({
      description: 'The unique identifier of the company account.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    legalEntityId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
      }),
    ),
    pricingPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
      }),
    ),
    salesChannels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of sales channels that the merchant will process payments with',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'businessLineId',
        'companyId',
        'description',
        'legalEntityId',
        'pricingPlan',
        'reference',
        'salesChannels',
      ].includes(key),
    ),
  ),
)

export type CreateMerchantRequest = Schema.Schema.Type<typeof CreateMerchantRequestSchema>

export const CreateMerchantResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    businessLineId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
      }),
    ),
    companyId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the company account.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description: 'Your description for the merchant account, maximum 300 characters.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
      }),
    ),
    legalEntityId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
      }),
    ),
    pricingPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the merchant account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'businessLineId',
        'companyId',
        'description',
        'id',
        'legalEntityId',
        'pricingPlan',
        'reference',
      ].includes(key),
    ),
  ),
)

export type CreateMerchantResponse = Schema.Schema.Type<typeof CreateMerchantResponseSchema>

export const CreateMerchantUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    loginMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: NameSchema.annotate({
      description: "The user's full name.\n\nAllowed length: 1—80 characters.",
    }),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountGroups',
        'email',
        'loginMethod',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateMerchantUserRequest = Schema.Schema.Type<typeof CreateMerchantUserRequestSchema>

export const CreateMerchantWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptsExpiredCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
    }),
    additionalSettings: Schema.optionalKey(
      AdditionalSettingsSchema.annotate({
        description:
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      }),
    ),
    communicationFormat: Schema.Literals(['http', 'json', 'soap']).annotate({
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      jsonSchemaExamples: ['soap'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Schema.optionalKey(
      Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        jsonSchemaExamples: ['TLSv1.2'],
      }),
    ),
    networkType: Schema.optionalKey(
      Schema.Literals(['local', 'public']).annotate({
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
    ),
    populateSoapActionHeader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Schema.String.annotate({
      description:
        'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Schema.String.annotate({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      jsonSchemaExamples: ['http://www.adyen.com'],
    }),
    username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Username to access the webhook URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acceptsExpiredCertificate',
        'acceptsSelfSignedCertificate',
        'acceptsUntrustedRootCertificate',
        'active',
        'additionalSettings',
        'communicationFormat',
        'description',
        'encryptionProtocol',
        'networkType',
        'password',
        'populateSoapActionHeader',
        'type',
        'url',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateMerchantWebhookRequest = Schema.Schema.Type<
  typeof CreateMerchantWebhookRequestSchema
>

export const CreateUserResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({ description: 'References to resources connected with this user.' }),
    ),
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
    ),
    apps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Set of apps available to this user' }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
    name: Schema.optionalKey(NameSchema.annotate({ description: "The user's full name." })),
    roles: Schema.Array(Schema.String).annotate({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Schema.String.annotate({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The username for this user.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'accountGroups',
        'active',
        'apps',
        'email',
        'id',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type CreateUserResponse = Schema.Schema.Type<typeof CreateUserResponseSchema>

export const CupResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type CupResponseInfo = Schema.Schema.Type<typeof CupResponseInfoSchema>

export const CustomNotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    eventCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
      }),
    ),
    eventDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the custom test notification.' }),
    ),
    paymentMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of what caused the notification.' }),
    ),
    success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'eventCode',
        'eventDate',
        'merchantReference',
        'paymentMethod',
        'reason',
        'success',
      ].includes(key),
    ),
  ),
)

export type CustomNotification = Schema.Schema.Type<typeof CustomNotificationSchema>

export const DccSchema = Schema.StructWithRest(
  Schema.Struct({
    enableDcc: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['enableDcc'].includes(key))),
)

export type Dcc = Schema.Schema.Type<typeof DccSchema>

export const DinersInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 14, {
          expected: 'a string of at most 14 characters',
        }),
      ).annotate({
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
      }),
    ),
    reuseMidNumber: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
      },
    ),
    serviceLevel: Schema.optionalKey(
      Schema.Literals(['noContract', 'gatewayContract']).annotate({
        description:
          'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel', 'transactionDescription'].includes(key),
    ),
  ),
)

export type DinersInfo = Schema.Schema.Type<typeof DinersInfoSchema>

export const DinersResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'MID (Merchant ID) number.' }),
    ),
    reuseMidNumber: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
      }),
    ),
    serviceLevel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel', 'transactionDescription'].includes(key),
    ),
  ),
)

export type DinersResponseInfo = Schema.Schema.Type<typeof DinersResponseInfoSchema>

export const DiscoverResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type DiscoverResponseInfo = Schema.Schema.Type<typeof DiscoverResponseInfoSchema>

export const EFTDirectDebitCAResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type EFTDirectDebitCAResponseInfo = Schema.Schema.Type<
  typeof EFTDirectDebitCAResponseInfoSchema
>

export const EbtInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    fnaNumber: Schema.String.check(
      Schema.isPattern(/^[0-9]{7}$/),
      Schema.makeFilter((input) => [...input].length <= 7, {
        expected: 'a string of at most 7 characters',
      }),
    ).annotate({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['fnaNumber'].includes(key))),
)

export type EbtInfo = Schema.Schema.Type<typeof EbtInfoSchema>

export const EbtResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    fnaNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Food and Nutrition Administration (FNA) number for EBT.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['fnaNumber'].includes(key))),
)

export type EbtResponseInfo = Schema.Schema.Type<typeof EbtResponseInfoSchema>

export const EbtUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    fnaNumber: Schema.String.check(
      Schema.isPattern(/^[0-9]{7}$/),
      Schema.makeFilter((input) => [...input].length <= 7, {
        expected: 'a string of at most 7 characters',
      }),
    ).annotate({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['fnaNumber'].includes(key))),
)

export type EbtUpdateInfo = Schema.Schema.Type<typeof EbtUpdateInfoSchema>

export const EftPosAustraliaResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type EftPosAustraliaResponseInfo = Schema.Schema.Type<
  typeof EftPosAustraliaResponseInfoSchema
>

export const ExternalTerminalActionSchema = Schema.StructWithRest(
  Schema.Struct({
    actionType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
      }),
    ),
    config: Schema.optionalKey(
      Schema.String.annotate({ description: 'Technical information about the terminal action.' }),
    ),
    confirmedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time when the action was carried out.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique ID of the terminal action.' }),
    ),
    result: Schema.optionalKey(
      Schema.String.annotate({ description: 'The result message for the action.' }),
    ),
    scheduledAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time when the action was scheduled to happen.' }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
      }),
    ),
    terminalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the terminal that the action applies to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actionType',
        'config',
        'confirmedAt',
        'id',
        'result',
        'scheduledAt',
        'status',
        'terminalId',
      ].includes(key),
    ),
  ),
)

export type ExternalTerminalAction = Schema.Schema.Type<typeof ExternalTerminalActionSchema>

export const FileSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.String.annotate({
      description: 'The certificate content converted to a Base64-encoded string.',
    }),
    name: Schema.String.annotate({
      description: 'The name of the certificate. Must be unique across Wi-Fi profiles.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['data', 'name'].includes(key))),
)

export type File = Schema.Schema.Type<typeof FileSchema>

export const ForceRebootDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('ForceReboot')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ForceReboot')))
      .annotate({
        description:
          'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type ForceRebootDetails = Schema.Schema.Type<typeof ForceRebootDetailsSchema>

export const GenerateApiKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({ apiKey: Schema.String.annotate({ description: 'The generated API key.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))))

export type GenerateApiKeyResponse = Schema.Schema.Type<typeof GenerateApiKeyResponseSchema>

export const GenerateClientKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({ clientKey: Schema.String.annotate({ description: 'Generated client key' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['clientKey'].includes(key))),
)

export type GenerateClientKeyResponse = Schema.Schema.Type<typeof GenerateClientKeyResponseSchema>

export const GenerateHmacKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hmacKey: Schema.String.annotate({ description: 'The HMAC key generated for this webhook.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['hmacKey'].includes(key))))

export type GenerateHmacKeyResponse = Schema.Schema.Type<typeof GenerateHmacKeyResponseSchema>

export const GenericPmWithTdiInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type GenericPmWithTdiInfo = Schema.Schema.Type<typeof GenericPmWithTdiInfoSchema>

export const GenericPmWithTdiUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type GenericPmWithTdiUpdateInfo = Schema.Schema.Type<typeof GenericPmWithTdiUpdateInfoSchema>

export const GirocardResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type GirocardResponseInfo = Schema.Schema.Type<typeof GirocardResponseInfoSchema>

export const GivexInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.String.annotate({
      description: 'The three-character ISO currency code, such as **EUR**.',
    }),
    password: Schema.String.annotate({ description: 'The password provided by the acquirer.' }),
    paymentFlow: Schema.Literals(['Ecommerce', 'POS']).annotate({
      description: 'The sales channel used for the payment.',
    }),
    username: Schema.String.annotate({ description: 'The username provided by the acquirer.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currencyCode', 'password', 'paymentFlow', 'username'].includes(key),
    ),
  ),
)

export type GivexInfo = Schema.Schema.Type<typeof GivexInfoSchema>

export const GivexResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The three-character ISO currency code' }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'The password provided by the acquirer.' }),
    ),
    paymentFlow: Schema.optionalKey(
      Schema.String.annotate({ description: 'The sales channel used for the payment.' }),
    ),
    username: Schema.optionalKey(
      Schema.String.annotate({ description: 'The username provided by the acquirer.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currencyCode', 'password', 'paymentFlow', 'username'].includes(key),
    ),
  ),
)

export type GivexResponseInfo = Schema.Schema.Type<typeof GivexResponseInfoSchema>

export const GooglePayInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 16, {
        expected: 'a string of at least 16 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    }),
    reuseMerchantId: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantId', 'reuseMerchantId'].includes(key)),
  ),
)

export type GooglePayInfo = Schema.Schema.Type<typeof GooglePayInfoSchema>

export const GooglePayResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Google Pay [Merchant ID]' }),
    ),
    reuseMerchantId: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantId', 'reuseMerchantId'].includes(key)),
  ),
)

export type GooglePayResponseInfo = Schema.Schema.Type<typeof GooglePayResponseInfoSchema>

export const GratuitySchema = Schema.StructWithRest(
  Schema.Struct({
    allowCustomAmount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency that the tipping settings apply to.' }),
    ),
    predefinedTipEntries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
      }),
    ),
    usePredefinedTipEntries: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allowCustomAmount', 'currency', 'predefinedTipEntries', 'usePredefinedTipEntries'].includes(
        key,
      ),
    ),
  ),
)

export type Gratuity = Schema.Schema.Type<typeof GratuitySchema>

export const HardwareSchema = Schema.StructWithRest(
  Schema.Struct({
    displayMaximumBackLight: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The brightness of the display when the terminal is being used, expressed as a percentage.',
      }),
    ),
    resetTotalsHour: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
    restartHour: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayMaximumBackLight', 'resetTotalsHour', 'restartHour'].includes(key),
    ),
  ),
)

export type Hardware = Schema.Schema.Type<typeof HardwareSchema>

export const HomeScreenSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    hideNavigationBar: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Hide/show the navigation bar.' }),
    ),
    showPaymentsMenu: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Show/hide the payments menu.' }),
    ),
    showSettingsMenu: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Show/hide the settings menu.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hideNavigationBar', 'showPaymentsMenu', 'showSettingsMenu'].includes(key),
    ),
  ),
)

export type HomeScreenSettings = Schema.Schema.Type<typeof HomeScreenSettingsSchema>

export const IdNameSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of the terminal model.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the terminal model.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type IdName = Schema.Schema.Type<typeof IdNameSchema>

export const IdealResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type IdealResponseInfo = Schema.Schema.Type<typeof IdealResponseInfoSchema>

export const InstallAndroidAppDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the app to be installed.' }),
    ),
    type: Schema.Literal('InstallAndroidApp')
      .pipe(Schema.withDecodingDefault(Effect.succeed('InstallAndroidApp')))
      .annotate({ description: 'Type of terminal action: Install an Android app.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['appId', 'type'].includes(key))),
)

export type InstallAndroidAppDetails = Schema.Schema.Type<typeof InstallAndroidAppDetailsSchema>

export const InstallAndroidCertificateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    certificateId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the certificate to be installed.',
      }),
    ),
    type: Schema.Literal('InstallAndroidCertificate')
      .pipe(Schema.withDecodingDefault(Effect.succeed('InstallAndroidCertificate')))
      .annotate({ description: 'Type of terminal action: Install an Android certificate.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['certificateId', 'type'].includes(key)),
  ),
)

export type InstallAndroidCertificateDetails = Schema.Schema.Type<
  typeof InstallAndroidCertificateDetailsSchema
>

export const InstalledAPKsSchema = Schema.StructWithRest(
  Schema.Struct({
    confirmationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time when the app was installed.' }),
    ),
    packageName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The package name of the app.' }),
    ),
    versionName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version name of the app.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['confirmationDate', 'packageName', 'versionName'].includes(key),
    ),
  ),
)

export type InstalledAPKs = Schema.Schema.Type<typeof InstalledAPKsSchema>

export const InteracCardResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type InteracCardResponseInfo = Schema.Schema.Type<typeof InteracCardResponseInfoSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const JCBInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 14, {
          expected: 'a string of at most 14 characters',
        }),
      ).annotate({
        description:
          'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
      }),
    ),
    reuseMidNumber: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
      },
    ),
    serviceLevel: Schema.optionalKey(
      Schema.Literals(['noContract', 'gatewayContract', 'paymentDesignatorContract']).annotate({
        description:
          'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel', 'transactionDescription'].includes(key),
    ),
  ),
)

export type JCBInfo = Schema.Schema.Type<typeof JCBInfoSchema>

export const JCBResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    midNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'MID (Merchant ID) number.' }),
    ),
    reuseMidNumber: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
      }),
    ),
    serviceLevel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the service level (settlement type) of this payment method.',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['midNumber', 'reuseMidNumber', 'serviceLevel', 'transactionDescription'].includes(key),
    ),
  ),
)

export type JCBResponseInfo = Schema.Schema.Type<typeof JCBResponseInfoSchema>

export const JSONObjectSchema = Schema.Struct({})

export type JSONObject = Schema.Schema.Type<typeof JSONObjectSchema>

export const JapaneseLocalizedAddressFieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    building: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The building name, floor, and room number (建物名・階・部屋番号).',
      }),
    ),
    city: Schema.String.annotate({
      description: 'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    district: Schema.optionalKey(
      Schema.String.annotate({ description: 'The town or locality  (町域 / 町名).' }),
    ),
    line1: Schema.String.annotate({
      description:
        'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
      }),
    ),
    prefecture: Schema.String.annotate({
      description:
        'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['building', 'city', 'district', 'line1', 'postalCode', 'prefecture'].includes(key),
    ),
  ),
)

export type JapaneseLocalizedAddressFields = Schema.Schema.Type<
  typeof JapaneseLocalizedAddressFieldsSchema
>

export const JapaneseLocalizedAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: JapaneseLocalizedAddressFieldsSchema.annotate({
      description: 'The address fields in the specified character set.',
    }),
    script: Schema.Literals(['ja-Kana', 'ja-Hani'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('ja-Kana')))
      .annotate({
        description:
          'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fields', 'script'].includes(key)),
  ),
)

export type JapaneseLocalizedAddress = Schema.Schema.Type<typeof JapaneseLocalizedAddressSchema>

export const KeySchema = Schema.StructWithRest(
  Schema.Struct({
    identifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the shared key.' }),
    ),
    passphrase: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
      }),
    ),
    version: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The version number of the shared key.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['identifier', 'passphrase', 'version'].includes(key)),
  ),
)

export type Key = Schema.Schema.Type<typeof KeySchema>

export const KioskModeSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedAppsInKioskMode: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of package names for apps allowed to run in kiosk mode.',
      }),
    ),
    kioskAppOnStartup: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allowedAppsInKioskMode', 'kioskAppOnStartup'].includes(key),
    ),
  ),
)

export type KioskModeSettings = Schema.Schema.Type<typeof KioskModeSettingsSchema>

export const KlarnaInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
      }),
    ),
    disputeEmail: Schema.String.annotate({ description: 'The email address for disputes.' }),
    region: Schema.Literals(['NA', 'EU', 'CH', 'AU']).annotate({
      description: 'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.',
    }),
    supportEmail: Schema.String.annotate({ description: 'The email address of merchant support.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['autoCapture', 'disputeEmail', 'region', 'supportEmail'].includes(key),
    ),
  ),
)

export type KlarnaInfo = Schema.Schema.Type<typeof KlarnaInfoSchema>

export const KlarnaResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
      }),
    ),
    disputeEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address for disputes.' }),
    ),
    region: Schema.optionalKey(
      Schema.Literals(['AU', 'CH', 'EU', 'NA']).annotate({
        description: 'The region of operation.',
      }),
    ),
    supportEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of merchant support.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['autoCapture', 'disputeEmail', 'region', 'supportEmail'].includes(key),
    ),
  ),
)

export type KlarnaResponseInfo = Schema.Schema.Type<typeof KlarnaResponseInfoSchema>

export const PaginationLinksSchema = Schema.Struct({
  first: LinksElementSchema.annotate({ description: 'The first page.' }),
  last: LinksElementSchema.annotate({ description: 'The last page.' }),
  next: Schema.optionalKey(
    LinksElementSchema.annotate({
      description: 'The next page. Only present if there is a next page.',
    }),
  ),
  prev: Schema.optionalKey(
    LinksElementSchema.annotate({
      description: 'The previous page. Only present if there is a previous page.',
    }),
  ),
  self: LinksElementSchema.annotate({ description: 'The current page.' }),
})

export type PaginationLinks = Schema.Schema.Type<typeof PaginationLinksSchema>

export const ListCompanyApiCredentialsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(CompanyApiCredentialSchema).annotate({
        description: 'The list of API credentials.',
      }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListCompanyApiCredentialsResponse = Schema.Schema.Type<
  typeof ListCompanyApiCredentialsResponseSchema
>

export const ListCompanyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(CompanySchema).annotate({ description: 'The list of companies.' }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListCompanyResponse = Schema.Schema.Type<typeof ListCompanyResponseSchema>

export const ListCompanyUsersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(CompanyUserSchema).annotate({ description: 'The list of users.' }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListCompanyUsersResponse = Schema.Schema.Type<typeof ListCompanyUsersResponseSchema>

export const ListExternalTerminalActionsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(ExternalTerminalActionSchema).annotate({
        description: 'The list of terminal actions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type ListExternalTerminalActionsResponse = Schema.Schema.Type<
  typeof ListExternalTerminalActionsResponseSchema
>

export const ListMerchantApiCredentialsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(ApiCredentialSchema).annotate({ description: 'The list of API credentials.' }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListMerchantApiCredentialsResponse = Schema.Schema.Type<
  typeof ListMerchantApiCredentialsResponseSchema
>

export const MerchantLinksSchema = Schema.StructWithRest(
  Schema.Struct({
    apiCredentials: Schema.optionalKey(LinksElementSchema),
    self: LinksElementSchema.annotate({ description: 'Link to the resource itself.' }),
    users: Schema.optionalKey(LinksElementSchema),
    webhooks: Schema.optionalKey(LinksElementSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['apiCredentials', 'self', 'users', 'webhooks'].includes(key),
    ),
  ),
)

export type MerchantLinks = Schema.Schema.Type<typeof MerchantLinksSchema>

export const MerchantSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      MerchantLinksSchema.annotate({
        description: 'References to resources connected with this merchant.',
      }),
    ),
    captureDelay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
      }),
    ),
    companyId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the company account this merchant belongs to',
      }),
    ),
    dataCenters: Schema.optionalKey(
      Schema.Array(DataCenterSchema).annotate({
        description:
          'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
      }),
    ),
    defaultShopperInteraction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your description for the merchant account, maximum 300 characters',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the merchant account.' }),
    ),
    merchantCity: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The city where the legal entity of this merchant account is registered.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the legal entity associated with the merchant account.',
      }),
    ),
    pricingPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
      }),
    ),
    primarySettlementCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reference of the merchant account.' }),
    ),
    shopWebAddress: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL for the ecommerce website used with this merchant account.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'captureDelay',
        'companyId',
        'dataCenters',
        'defaultShopperInteraction',
        'description',
        'id',
        'merchantCity',
        'name',
        'pricingPlan',
        'primarySettlementCurrency',
        'reference',
        'shopWebAddress',
        'status',
      ].includes(key),
    ),
  ),
)

export type Merchant = Schema.Schema.Type<typeof MerchantSchema>

export const ListMerchantResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(MerchantSchema).annotate({ description: 'The list of merchant accounts.' }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListMerchantResponse = Schema.Schema.Type<typeof ListMerchantResponseSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({ description: 'References to resources connected with this user.' }),
    ),
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
    ),
    apps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Set of apps available to this user' }),
    ),
    email: Schema.String.annotate({ description: 'The email address of the user.' }),
    id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
    name: Schema.optionalKey(NameSchema.annotate({ description: "The user's full name." })),
    roles: Schema.Array(Schema.String).annotate({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
    timeZoneCode: Schema.String.annotate({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The username for this user.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'accountGroups',
        'active',
        'apps',
        'email',
        'id',
        'name',
        'roles',
        'timeZoneCode',
        'username',
      ].includes(key),
    ),
  ),
)

export type User = Schema.Schema.Type<typeof UserSchema>

export const ListMerchantUsersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(UserSchema).annotate({ description: 'The list of users.' }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListMerchantUsersResponse = Schema.Schema.Type<typeof ListMerchantUsersResponseSchema>

export const StoreLocationSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the city.' })),
    country: Schema.String.annotate({
      description:
        'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    line1: Schema.optionalKey(Schema.String.annotate({ description: 'The street address.' })),
    line2: Schema.optionalKey(Schema.String.annotate({ description: 'Second address line.' })),
    line3: Schema.optionalKey(Schema.String.annotate({ description: 'Third address line.' })),
    postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'line1', 'line2', 'line3', 'postalCode', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type StoreLocation = Schema.Schema.Type<typeof StoreLocationSchema>

export const LocalShopperStatementSchema = Schema.StructWithRest(
  Schema.Struct({
    script: Schema.String.annotate({
      description:
        'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: Schema.String.annotate({
      description:
        'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['script', 'value'].includes(key)),
  ),
)

export type LocalShopperStatement = Schema.Schema.Type<typeof LocalShopperStatementSchema>

export const LocalStoreNameSchema = Schema.StructWithRest(
  Schema.Struct({
    script: Schema.String.annotate({
      description:
        'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
    value: Schema.String.annotate({
      description:
        'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['script', 'value'].includes(key)),
  ),
)

export type LocalStoreName = Schema.Schema.Type<typeof LocalStoreNameSchema>

export const LocalizedInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    localShopperStatement: Schema.Array(LocalShopperStatementSchema).annotate({
      description:
        'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    }),
    localStoreName: Schema.optionalKey(
      Schema.Array(LocalStoreNameSchema).annotate({
        description:
          'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
      }),
    ),
    localizedAddress: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = JapaneseLocalizedAddressSchema
            const M1 = Schema.Struct({ script: Schema.Literals(['ja-Kana', 'ja-Hani']) })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['localShopperStatement', 'localStoreName', 'localizedAddress'].includes(key),
    ),
  ),
)

export type LocalizedInformation = Schema.Schema.Type<typeof LocalizedInformationSchema>

export const StoreSplitConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
      }),
    ),
    splitConfigurationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['balanceAccountId', 'splitConfigurationId'].includes(key)),
  ),
)

export type StoreSplitConfiguration = Schema.Schema.Type<typeof StoreSplitConfigurationSchema>

export const SubMerchantDataSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 320, {
        expected: 'a string of at most 320 characters',
      }),
    ).annotate({ description: "The email associated with the sub-merchant's account." }),
    id: Schema.String.annotate({
      description:
        'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
    }),
    mcc: Schema.String.annotate({
      description:
        "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
    }),
    name: Schema.String.annotate({
      description:
        'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'mcc', 'name'].includes(key)),
  ),
)

export type SubMerchantData = Schema.Schema.Type<typeof SubMerchantDataSchema>

export const StoreSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({ description: 'Reference to resources connected with the store.' }),
    ),
    address: Schema.optionalKey(
      StoreLocationSchema.annotate({ description: 'The address of the store.' }),
    ),
    businessLineIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the store.' }),
    ),
    externalReferenceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the store. This value is generated by Adyen.',
      }),
    ),
    localizedInformation: Schema.optionalKey(
      LocalizedInformationSchema.annotate({
        description: 'The localized information of the store.',
      }),
    ),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the merchant account that the store belongs to.',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
      }),
    ),
    splitConfiguration: Schema.optionalKey(
      StoreSplitConfigurationSchema.annotate({
        description:
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive']).annotate({
        description:
          'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
      }),
    ),
    subMerchantData: Schema.optionalKey(
      SubMerchantDataSchema.annotate({
        description:
          'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'address',
        'businessLineIds',
        'description',
        'externalReferenceId',
        'id',
        'localizedInformation',
        'merchantId',
        'phoneNumber',
        'reference',
        'shopperStatement',
        'splitConfiguration',
        'status',
        'subMerchantData',
      ].includes(key),
    ),
  ),
)

export type Store = Schema.Schema.Type<typeof StoreSchema>

export const ListStoresResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(Schema.Array(StoreSchema).annotate({ description: 'List of stores' })),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListStoresResponse = Schema.Schema.Type<typeof ListStoresResponseSchema>

export const TerminalReassignmentTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    companyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: Schema.Boolean.annotate({
      description:
        'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
    }),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned.',
      }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyId', 'inventory', 'merchantId', 'storeId'].includes(key),
    ),
  ),
)

export type TerminalReassignmentTarget = Schema.Schema.Type<typeof TerminalReassignmentTargetSchema>

export const TerminalAssignmentSchema = Schema.StructWithRest(
  Schema.Struct({
    companyId: Schema.String.annotate({
      description: 'The unique identifier of the company account to which terminal is assigned.',
    }),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the merchant account to which terminal is assigned.',
      }),
    ),
    reassignmentTarget: Schema.optionalKey(
      TerminalReassignmentTargetSchema.annotate({
        description: 'Indicates where the terminal is in the process of being reassigned to.',
      }),
    ),
    status: Schema.Literals([
      'boarded',
      'deployed',
      'inventory',
      'reassignmentInProgress',
    ]).annotate({
      description:
        'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
    }),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the store to which terminal is assigned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyId', 'merchantId', 'reassignmentTarget', 'status', 'storeId'].includes(key),
    ),
  ),
)

export type TerminalAssignment = Schema.Schema.Type<typeof TerminalAssignmentSchema>

export const TerminalConnectivityBluetoothSchema = Schema.StructWithRest(
  Schema.Struct({
    ipAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's Bluetooth IP address." }),
    ),
    macAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's Bluetooth MAC address." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ipAddress', 'macAddress'].includes(key)),
  ),
)

export type TerminalConnectivityBluetooth = Schema.Schema.Type<
  typeof TerminalConnectivityBluetoothSchema
>

export const TerminalConnectivityCellularSchema = Schema.StructWithRest(
  Schema.Struct({
    iccid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
      }),
    ),
    iccid2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'activated',
        'deactivated',
        'deprecated',
        'inventory',
        'readyForActivation',
      ]).annotate({
        description:
          'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['iccid', 'iccid2', 'status'].includes(key)),
  ),
)

export type TerminalConnectivityCellular = Schema.Schema.Type<
  typeof TerminalConnectivityCellularSchema
>

export const TerminalConnectivityEthernetSchema = Schema.StructWithRest(
  Schema.Struct({
    ipAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's ethernet IP address." }),
    ),
    linkNegotiation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ethernet link negotiation that the terminal uses.',
      }),
    ),
    macAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's ethernet MAC address." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ipAddress', 'linkNegotiation', 'macAddress'].includes(key)),
  ),
)

export type TerminalConnectivityEthernet = Schema.Schema.Type<
  typeof TerminalConnectivityEthernetSchema
>

export const TerminalConnectivityWifiSchema = Schema.StructWithRest(
  Schema.Struct({
    ipAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's IP address in the Wi-Fi network." }),
    ),
    macAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's MAC address in the Wi-Fi network." }),
    ),
    ssid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SSID of the Wi-Fi network that the terminal is connected to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ipAddress', 'macAddress', 'ssid'].includes(key)),
  ),
)

export type TerminalConnectivityWifi = Schema.Schema.Type<typeof TerminalConnectivityWifiSchema>

export const TerminalConnectivitySchema = Schema.StructWithRest(
  Schema.Struct({
    bluetooth: Schema.optionalKey(TerminalConnectivityBluetoothSchema),
    cellular: Schema.optionalKey(TerminalConnectivityCellularSchema),
    ethernet: Schema.optionalKey(TerminalConnectivityEthernetSchema),
    wifi: Schema.optionalKey(TerminalConnectivityWifiSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bluetooth', 'cellular', 'ethernet', 'wifi'].includes(key)),
  ),
)

export type TerminalConnectivity = Schema.Schema.Type<typeof TerminalConnectivitySchema>

export const TerminalSchema = Schema.StructWithRest(
  Schema.Struct({
    assignment: Schema.optionalKey(
      TerminalAssignmentSchema.annotate({
        description:
          'Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to.',
      }),
    ),
    cloudDeviceApiEndpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
      }),
    ),
    connectivity: Schema.optionalKey(
      TerminalConnectivitySchema.annotate({
        description:
          'Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The country code of the country where the terminal is located.',
      }),
    ),
    firmwareVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The software release currently in use on the terminal.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the terminal.' }),
    ),
    installedAPKs: Schema.optionalKey(
      Schema.Array(InstalledAPKsSchema).annotate({
        description: 'A list of Android apps installed on the terminal.',
      }),
    ),
    lastActivityAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
      }),
    ),
    lastTransactionAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
      }),
    ),
    model: Schema.optionalKey(
      Schema.String.annotate({ description: 'The model name of the terminal.' }),
    ),
    restartLocalTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
      }),
    ),
    serialNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The serial number of the terminal.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'assignment',
        'cloudDeviceApiEndpoint',
        'connectivity',
        'countryCode',
        'firmwareVersion',
        'id',
        'installedAPKs',
        'lastActivityAt',
        'lastTransactionAt',
        'model',
        'restartLocalTime',
        'serialNumber',
      ].includes(key),
    ),
  ),
)

export type Terminal = Schema.Schema.Type<typeof TerminalSchema>

export const ListTerminalsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(TerminalSchema).annotate({
        description: 'The list of terminals and their details.',
      }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['_links', 'data', 'itemsTotal', 'pagesTotal'].includes(key)),
  ),
)

export type ListTerminalsResponse = Schema.Schema.Type<typeof ListTerminalsResponseSchema>

export const WebhookLinksSchema = Schema.StructWithRest(
  Schema.Struct({
    company: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'The company account that the webhook is configured for. Only present for company-level webhooks.',
      }),
    ),
    generateHmac: LinksElementSchema.annotate({ description: 'Generate an HMAC key.' }),
    merchant: Schema.optionalKey(
      LinksElementSchema.annotate({
        description:
          'The merchant account that the webhook is configured for. Only present for merchant-level webhooks.',
      }),
    ),
    self: LinksElementSchema.annotate({ description: 'Link to the resource itself.' }),
    testWebhook: LinksElementSchema.annotate({ description: 'Test the webhook setup.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['company', 'generateHmac', 'merchant', 'self', 'testWebhook'].includes(key),
    ),
  ),
)

export type WebhookLinks = Schema.Schema.Type<typeof WebhookLinksSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      WebhookLinksSchema.annotate({
        description: 'References to resources connected with this webhook.',
      }),
    ),
    acceptsExpiredCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    accountReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reference to the account the webook is set on.' }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
    }),
    additionalSettings: Schema.optionalKey(
      AdditionalSettingsResponseSchema.annotate({
        description:
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      }),
    ),
    certificateAlias: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
      }),
    ),
    communicationFormat: Schema.Literals(['http', 'json', 'soap']).annotate({
      description:
        'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
      jsonSchemaExamples: ['soap'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Schema.optionalKey(
      Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        jsonSchemaExamples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Schema.optionalKey(
      Schema.Literals(['allAccounts', 'excludeAccounts', 'includeAccounts']).annotate({
        description:
          'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
      }),
    ),
    filterMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    hasError: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
      }),
    ),
    hasPassword: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if the webhook is password protected.' }),
    ),
    hmacKeyCheckValue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for this webhook.' }),
    ),
    networkType: Schema.optionalKey(
      Schema.Literals(['local', 'public']).annotate({
        description: 'Network type for Terminal API details webhooks.',
      }),
    ),
    populateSoapActionHeader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    type: Schema.String.annotate({
      description:
        'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
    url: Schema.String.annotate({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      jsonSchemaExamples: ['http://www.adyen.com'],
    }),
    username: Schema.optionalKey(
      Schema.String.annotate({ description: 'Username to access the webhook URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'acceptsExpiredCertificate',
        'acceptsSelfSignedCertificate',
        'acceptsUntrustedRootCertificate',
        'accountReference',
        'active',
        'additionalSettings',
        'certificateAlias',
        'communicationFormat',
        'description',
        'encryptionProtocol',
        'filterMerchantAccountType',
        'filterMerchantAccounts',
        'hasError',
        'hasPassword',
        'hmacKeyCheckValue',
        'id',
        'networkType',
        'populateSoapActionHeader',
        'type',
        'url',
        'username',
      ].includes(key),
    ),
  ),
)

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ListWebhooksResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    accountReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reference to the account.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(WebhookSchema).annotate({
        description: 'The list of webhooks configured for this account.',
      }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'accountReference', 'data', 'itemsTotal', 'pagesTotal'].includes(key),
    ),
  ),
)

export type ListWebhooksResponse = Schema.Schema.Type<typeof ListWebhooksResponseSchema>

export const LocalizationSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(
      Schema.String.annotate({ description: 'Language of the terminal.' }),
    ),
    secondaryLanguage: Schema.optionalKey(
      Schema.String.annotate({ description: 'Secondary language of the terminal.' }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time zone of the terminal.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['language', 'secondaryLanguage', 'timezone'].includes(key)),
  ),
)

export type Localization = Schema.Schema.Type<typeof LocalizationSchema>

export const LogoSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 350000, {
          expected: 'a string of at most 350000 characters',
        }),
      ).annotate({
        description:
          'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type Logo = Schema.Schema.Type<typeof LogoSchema>

export const MCResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type MCResponseInfo = Schema.Schema.Type<typeof MCResponseInfoSchema>

export const MaestroResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type MaestroResponseInfo = Schema.Schema.Type<typeof MaestroResponseInfoSchema>

export const MaestroUSAResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type MaestroUSAResponseInfo = Schema.Schema.Type<typeof MaestroUSAResponseInfoSchema>

export const MeApiCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      ApiCredentialLinksSchema.annotate({
        description: 'References to resources linked to the API credential.',
      }),
    ),
    active: Schema.Boolean.annotate({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
    allowedIpAddresses: Schema.Array(Schema.String).annotate({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(AllowedOriginSchema).annotate({
        description:
          'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
      }),
    ),
    clientKey: Schema.String.annotate({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
    companyName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the company linked to the API credential.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Description of the API credential.' }),
    ),
    id: Schema.String.annotate({ description: 'Unique identifier of the API credential.' }),
    roles: Schema.Array(Schema.String).annotate({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
    username: Schema.String.annotate({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'active',
        'allowedIpAddresses',
        'allowedOrigins',
        'clientKey',
        'companyName',
        'description',
        'id',
        'roles',
        'subjectDN',
        'username',
      ].includes(key),
    ),
  ),
)

export type MeApiCredential = Schema.Schema.Type<typeof MeApiCredentialSchema>

export const MealVoucherFRInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    conecsId: Schema.String.annotate({ description: 'Meal Voucher conecsId. Format: digits only' }),
    siret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 14, {
        expected: 'a string of 14 characters',
      }),
    ).annotate({ description: 'Meal Voucher siret. Format: 14 digits.' }),
    subTypes: Schema.Array(Schema.String).annotate({
      description:
        'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['conecsId', 'siret', 'subTypes'].includes(key)),
  ),
)

export type MealVoucherFRInfo = Schema.Schema.Type<typeof MealVoucherFRInfoSchema>

export const MealVoucherFRResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    conecsId: Schema.optionalKey(Schema.String.annotate({ description: 'Meal Voucher conecsId.' })),
    siret: Schema.optionalKey(Schema.String.annotate({ description: 'Meal Voucher siret.' })),
    subTypes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of additional payment methods.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['conecsId', 'siret', 'subTypes'].includes(key)),
  ),
)

export type MealVoucherFRResponseInfo = Schema.Schema.Type<typeof MealVoucherFRResponseInfoSchema>

export const MinorUnitsMonetaryValueSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['amount', 'currencyCode'].includes(key)),
  ),
)

export type MinorUnitsMonetaryValue = Schema.Schema.Type<typeof MinorUnitsMonetaryValueSchema>

export const MotoSchema = Schema.StructWithRest(
  Schema.Struct({
    enableMoto: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable MOTO transactions.' }),
    ),
    maxAmount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enableMoto', 'maxAmount'].includes(key)),
  ),
)

export type Moto = Schema.Schema.Type<typeof MotoSchema>

export const Name2Schema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'The first name.' }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'The last name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
  ),
)

export type Name2 = Schema.Schema.Type<typeof Name2Schema>

export const NotificationUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    localUrls: Schema.optionalKey(
      Schema.Array(UrlSchema).annotate({
        description: 'One or more local URLs to send notifications to when using Terminal API.',
      }),
    ),
    publicUrls: Schema.optionalKey(
      Schema.Array(UrlSchema).annotate({
        description: 'One or more public URLs to send notifications to when using Terminal API.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['localUrls', 'publicUrls'].includes(key)),
  ),
)

export type NotificationUrl = Schema.Schema.Type<typeof NotificationUrlSchema>

export const NotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.Literals(['SaleWakeUp', 'KeyPressed', '']).annotate({
        description: 'The type of event notification sent when you select the notification button.',
      }),
    ),
    details: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
      }),
    ),
    showButton: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the notification button on the terminal screen.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'details', 'enabled', 'showButton', 'title'].includes(key),
    ),
  ),
)

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NexoSchema = Schema.StructWithRest(
  Schema.Struct({
    displayUrls: Schema.optionalKey(
      NotificationUrlSchema.annotate({
        description:
          'The list of local and public URLs to send display notifications to when using Terminal API.',
      }),
    ),
    encryptionKey: Schema.optionalKey(
      KeySchema.annotate({
        description:
          'The key you share with Adyen to secure local communications when using Terminal API.',
      }),
    ),
    eventUrls: Schema.optionalKey(
      EventUrlSchema.annotate({
        description:
          'The list of local and public URLs to send event notifications to when using Terminal API.',
      }),
    ),
    nexoEventUrls: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'One or more URLs to send event messages to when using Terminal API.',
        jsonSchemaDeprecated: true,
      }),
    ),
    notification: Schema.optionalKey(
      NotificationSchema.annotate({
        description:
          'Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayUrls', 'encryptionKey', 'eventUrls', 'nexoEventUrls', 'notification'].includes(key),
    ),
  ),
)

export type Nexo = Schema.Schema.Type<typeof NexoSchema>

export const NyceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['processingType', 'transactionDescription'].includes(key)),
  ),
)

export type NyceInfo = Schema.Schema.Type<typeof NyceInfoSchema>

export const NyceResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    networkProcessingMode: Schema.optionalKey(
      Schema.Literals(['auth', 'sale']).annotate({
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['networkProcessingMode', 'processingType', 'transactionDescription'].includes(key),
    ),
  ),
)

export type NyceResponseInfo = Schema.Schema.Type<typeof NyceResponseInfoSchema>

export const NyceUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type NyceUpdateInfo = Schema.Schema.Type<typeof NyceUpdateInfoSchema>

export const OfflineProcessingSchema = Schema.StructWithRest(
  Schema.Struct({
    chipFloorLimit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['chipFloorLimit'].includes(key))),
)

export type OfflineProcessing = Schema.Schema.Type<typeof OfflineProcessingSchema>

export const OpiSchema = Schema.StructWithRest(
  Schema.Struct({
    enablePayAtTable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if Pay at table is enabled.' }),
    ),
    payAtTableStoreNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The store number to use for Pay at Table.' }),
    ),
    payAtTableURL: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL and port number used for Pay at Table communication.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['enablePayAtTable', 'payAtTableStoreNumber', 'payAtTableURL'].includes(key),
    ),
  ),
)

export type Opi = Schema.Schema.Type<typeof OpiSchema>

export const OrderItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the product.' }),
    ),
    installments: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of installments for the specified product `id`.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the product.' })),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items with the specified product `id` included in the order.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'installments', 'name', 'quantity'].includes(key)),
  ),
)

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const PasscodesSchema = Schema.StructWithRest(
  Schema.Struct({
    adminMenuPin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 6, {
          expected: 'a string of at most 6 characters',
        }),
      ).annotate({ description: 'The passcode for the Admin menu and the Settings menu.' }),
    ),
    refundPin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 6, {
          expected: 'a string of at most 6 characters',
        }),
      ).annotate({
        description:
          'The passcode for referenced and unreferenced refunds on standalone terminals.',
      }),
    ),
    screenLockPin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 6, {
          expected: 'a string of at most 6 characters',
        }),
      ).annotate({ description: 'The passcode to unlock the terminal screen after a timeout.' }),
    ),
    txMenuPin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 6, {
          expected: 'a string of at most 6 characters',
        }),
      ).annotate({ description: 'The passcode for the Transactions menu.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['adminMenuPin', 'refundPin', 'screenLockPin', 'txMenuPin'].includes(key),
    ),
  ),
)

export type Passcodes = Schema.Schema.Type<typeof PasscodesSchema>

export const PayAtTableSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationMethod: Schema.optionalKey(
      Schema.Literals(['MAGSWIPE', 'MKE']).annotate({
        description: 'Allowed authentication methods: Magswipe, Manual Entry.',
      }),
    ),
    enablePayAtTable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable Pay at table.' }),
    ),
    paymentInstrument: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Cash', 'Card'])).annotate({
        description:
          'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authenticationMethod', 'enablePayAtTable', 'paymentInstrument'].includes(key),
    ),
  ),
)

export type PayAtTable = Schema.Schema.Type<typeof PayAtTableSchema>

export const PayByBankPlaidInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
        jsonSchemaDeprecated: true,
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['logo', 'transactionDescription'].includes(key)),
  ),
)

export type PayByBankPlaidInfo = Schema.Schema.Type<typeof PayByBankPlaidInfoSchema>

export const PayByBankPlaidResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant logo', jsonSchemaDeprecated: true }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['logo', 'transactionDescription'].includes(key)),
  ),
)

export type PayByBankPlaidResponseInfo = Schema.Schema.Type<typeof PayByBankPlaidResponseInfoSchema>

export const PayByBankPlaidUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type PayByBankPlaidUpdateInfo = Schema.Schema.Type<typeof PayByBankPlaidUpdateInfoSchema>

export const PayMeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.String.annotate({ description: 'Merchant display name' }),
    logo: Schema.String.annotate({ description: 'Merchant logo. Format: Base64-encoded string.' }),
    supportEmail: Schema.String.annotate({ description: 'The email address of merchant support.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'logo', 'supportEmail'].includes(key)),
  ),
)

export type PayMeInfo = Schema.Schema.Type<typeof PayMeInfoSchema>

export const PayMeResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant display name' }),
    ),
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant logo. Format: Base64-encoded string.' }),
    ),
    supportEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of merchant support.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'logo', 'supportEmail'].includes(key)),
  ),
)

export type PayMeResponseInfo = Schema.Schema.Type<typeof PayMeResponseInfoSchema>

export const PayPalInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    directCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    ).annotate({
      description:
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    }),
    subject: Schema.String.annotate({ description: 'Your business email address.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['directCapture', 'payerId', 'subject'].includes(key)),
  ),
)

export type PayPalInfo = Schema.Schema.Type<typeof PayPalInfoSchema>

export const PayPalResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    directCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
      }),
    ),
    payerId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 13, {
          expected: 'a string of 13 characters',
        }),
      ).annotate({
        description:
          'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    subject: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your business email address.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['directCapture', 'payerId', 'subject'].includes(key)),
  ),
)

export type PayPalResponseInfo = Schema.Schema.Type<typeof PayPalResponseInfoSchema>

export const PayToInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantName: Schema.String.annotate({
      description: 'Merchant name displayed to the shopper in the Agreements',
    }),
    payToPurpose: Schema.String.annotate({
      description:
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantName', 'payToPurpose'].includes(key)),
  ),
)

export type PayToInfo = Schema.Schema.Type<typeof PayToInfoSchema>

export const PayToResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Merchant name displayed to the shopper in the Agreements',
      }),
    ),
    payToPurpose: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantName', 'payToPurpose'].includes(key)),
  ),
)

export type PayToResponseInfo = Schema.Schema.Type<typeof PayToResponseInfoSchema>

export const PaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    contactlessCurrency: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({
        description:
          'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
      }),
    ),
    hideMinorUnitsInCurrencies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['contactlessCurrency', 'hideMinorUnitsInCurrencies'].includes(key),
    ),
  ),
)

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const PixResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    allowRecurring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
      }),
    ),
    allowPayByBank: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowRecurring', 'allowPayByBank'].includes(key)),
  ),
)

export type PixResponseInfo = Schema.Schema.Type<typeof PixResponseInfoSchema>

export const PulseResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    networkProcessingMode: Schema.optionalKey(
      Schema.Literals(['auth', 'sale']).annotate({
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['networkProcessingMode', 'processingType', 'transactionDescription'].includes(key),
    ),
  ),
)

export type PulseResponseInfo = Schema.Schema.Type<typeof PulseResponseInfoSchema>

export const SepaDirectDebitResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    creditorId: Schema.optionalKey(Schema.String.annotate({ description: 'Creditor id' })),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['creditorId', 'transactionDescription'].includes(key)),
  ),
)

export type SepaDirectDebitResponseInfo = Schema.Schema.Type<
  typeof SepaDirectDebitResponseInfoSchema
>

export const SodexoResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantContactPhone: Schema.optionalKey(
      Schema.String.annotate({ description: 'Sodexo merchantContactPhone' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantContactPhone'].includes(key)),
  ),
)

export type SodexoResponseInfo = Schema.Schema.Type<typeof SodexoResponseInfoSchema>

export const SofortResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Sofort currency code. For example, **EUR**.' }),
    ),
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Sofort logo. Format: Base64-encoded string.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currencyCode', 'logo'].includes(key)),
  ),
)

export type SofortResponseInfo = Schema.Schema.Type<typeof SofortResponseInfoSchema>

export const StarResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    networkProcessingMode: Schema.optionalKey(
      Schema.Literals(['auth', 'sale']).annotate({
        description:
          'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
      }),
    ),
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['networkProcessingMode', 'processingType', 'transactionDescription'].includes(key),
    ),
  ),
)

export type StarResponseInfo = Schema.Schema.Type<typeof StarResponseInfoSchema>

export const SvsResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    authorisationMid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The merchant ID (MID) that the acquirer recognizes you by.',
      }),
    ),
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The three-character ISO currency code, example **USD**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['authorisationMid', 'currencyCode'].includes(key)),
  ),
)

export type SvsResponseInfo = Schema.Schema.Type<typeof SvsResponseInfoSchema>

export const SwishResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    swishNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 10, {
          expected: 'a string of 10 characters',
        }),
      ).annotate({
        description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['swishNumber'].includes(key))),
)

export type SwishResponseInfo = Schema.Schema.Type<typeof SwishResponseInfoSchema>

export const TicketResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    requestorId: Schema.optionalKey(Schema.String.annotate({ description: 'Ticket requestorId' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['requestorId'].includes(key))),
)

export type TicketResponseInfo = Schema.Schema.Type<typeof TicketResponseInfoSchema>

export const TwintResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Twint logo. Format: Base64-encoded string.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['logo'].includes(key))))

export type TwintResponseInfo = Schema.Schema.Type<typeof TwintResponseInfoSchema>

export const ValuelinkResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    alternateMerchantNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Alternate Merchant Number' }),
    ),
    authorisationMid: Schema.optionalKey(
      Schema.String.annotate({ description: 'Authorisation Mid' }),
    ),
    pinSupport: Schema.optionalKey(
      Schema.Literals(['PIN', 'NO PIN']).annotate({
        description: 'PIN Support. For ecommerce, PIN is required.',
      }),
    ),
    terminalId: Schema.optionalKey(Schema.String.annotate({ description: 'Terminal ID' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['alternateMerchantNumber', 'authorisationMid', 'pinSupport', 'terminalId'].includes(key),
    ),
  ),
)

export type ValuelinkResponseInfo = Schema.Schema.Type<typeof ValuelinkResponseInfoSchema>

export const VippsResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Vipps logo. Format: Base64-encoded string.' }),
    ),
    subscriptionCancelUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['logo', 'subscriptionCancelUrl'].includes(key)),
  ),
)

export type VippsResponseInfo = Schema.Schema.Type<typeof VippsResponseInfoSchema>

export const VisaResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionResponseInfoSchema.annotate({
        description: 'Information regarding the transaction description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type VisaResponseInfo = Schema.Schema.Type<typeof VisaResponseInfoSchema>

export const WeChatPayResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    contactPersonName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the contact person from merchant support.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of merchant support.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contactPersonName', 'email'].includes(key)),
  ),
)

export type WeChatPayResponseInfo = Schema.Schema.Type<typeof WeChatPayResponseInfoSchema>

export const WeChatPayPosResponseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    contactPersonName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the contact person from merchant support.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of merchant support.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contactPersonName', 'email'].includes(key)),
  ),
)

export type WeChatPayPosResponseInfo = Schema.Schema.Type<typeof WeChatPayPosResponseInfoSchema>

export const PaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    accel: Schema.optionalKey(
      AccelResponseInfoSchema.annotate({ description: '**accel** details' }),
    ),
    affirm: Schema.optionalKey(
      AffirmResponseInfoSchema.annotate({ description: '**affirm** details' }),
    ),
    afterpayTouch: Schema.optionalKey(
      AfterpayTouchResponseInfoSchema.annotate({ description: '**afterpaytouch** details' }),
    ),
    alipayPlus: Schema.optionalKey(
      AlipayPlusResponseInfoSchema.annotate({ description: '**alipay_plus** details' }),
    ),
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
      }),
    ),
    amex: Schema.optionalKey(AmexResponseInfoSchema.annotate({ description: '**amex** details' })),
    ancv: Schema.optionalKey(AncvResponseInfoSchema.annotate({ description: '**ancv** details' })),
    applePay: Schema.optionalKey(
      ApplePayResponseInfoSchema.annotate({ description: '**applepay** details' }),
    ),
    associatedPaymentMethods: Schema.optionalKey(
      Schema.Array(AssociatedPaymentMethodSchema).annotate({
        description: 'Payment methods that were also updated as part of an associated transition.',
      }),
    ),
    bcmc: Schema.optionalKey(
      BcmcResponseInfoSchema.annotate({ description: '**bcmc** (Bancontact) details' }),
    ),
    boncard: Schema.optionalKey(
      BoncardResponseInfoSchema.annotate({ description: '**boncard** details' }),
    ),
    businessLineId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: Schema.optionalKey(
      CarnetResponseInfoSchema.annotate({ description: '**carnet** details' }),
    ),
    cartesBancaires: Schema.optionalKey(
      CartesBancairesResponseInfoSchema.annotate({ description: '**cartesbancaires** details' }),
    ),
    clearpay: Schema.optionalKey(
      ClearpayResponseInfoSchema.annotate({ description: '**clearpay** details' }),
    ),
    countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Schema.optionalKey(
      CupResponseInfoSchema.annotate({ description: '**cup** (China Union Pay) details' }),
    ),
    currencies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: Schema.optionalKey(
      DinersResponseInfoSchema.annotate({ description: '**diners** details' }),
    ),
    discover: Schema.optionalKey(
      DiscoverResponseInfoSchema.annotate({ description: '**discover** details' }),
    ),
    ebt: Schema.optionalKey(EbtResponseInfoSchema.annotate({ description: '**ebt** details' })),
    eft_directdebit_CA: Schema.optionalKey(
      EFTDirectDebitCAResponseInfoSchema.annotate({
        description: '**eft_directdebit_CA** (EFT PAD) details',
      }),
    ),
    eftpos_australia: Schema.optionalKey(
      EftPosAustraliaResponseInfoSchema.annotate({ description: '**eftpos_australia** details' }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: Schema.optionalKey(
      GirocardResponseInfoSchema.annotate({ description: '**girocard** details' }),
    ),
    givex: Schema.optionalKey(
      GivexResponseInfoSchema.annotate({ description: '**givex** details' }),
    ),
    googlePay: Schema.optionalKey(
      GooglePayResponseInfoSchema.annotate({ description: '**googlepay** details' }),
    ),
    id: Schema.String.annotate({ description: 'The identifier of the resource.' }),
    ideal: Schema.optionalKey(
      IdealResponseInfoSchema.annotate({ description: '**ideal** details' }),
    ),
    interac_card: Schema.optionalKey(
      InteracCardResponseInfoSchema.annotate({ description: '**interac_card** details' }),
    ),
    jcb: Schema.optionalKey(JCBResponseInfoSchema.annotate({ description: '**jcb** details' })),
    klarna: Schema.optionalKey(
      KlarnaResponseInfoSchema.annotate({ description: '**klarna** or its variant details' }),
    ),
    maestro: Schema.optionalKey(
      MaestroResponseInfoSchema.annotate({ description: '**maestro** details' }),
    ),
    maestro_usa: Schema.optionalKey(
      MaestroUSAResponseInfoSchema.annotate({ description: '**maestro_usa** details' }),
    ),
    mc: Schema.optionalKey(MCResponseInfoSchema.annotate({ description: '**mc** details' })),
    mealVoucher_FR: Schema.optionalKey(
      MealVoucherFRResponseInfoSchema.annotate({ description: '**mealVoucher_FR** details' }),
    ),
    merchantCategoryCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Merchant Category Code (MCC) associated with the payment method.',
      }),
    ),
    mid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Merchant Identifier (MID) associated with the payment method.',
      }),
    ),
    nyce: Schema.optionalKey(NyceResponseInfoSchema.annotate({ description: '**nyce** details' })),
    paybybank_plaid: Schema.optionalKey(
      PayByBankPlaidResponseInfoSchema.annotate({ description: '**paybybank_plaid** details' }),
    ),
    paybybank_plaid_ca: Schema.optionalKey(
      PayByBankPlaidResponseInfoSchema.annotate({ description: '**paybybank_plaid_ca** details' }),
    ),
    payme: Schema.optionalKey(
      PayMeResponseInfoSchema.annotate({ description: '**payme** details' }),
    ),
    paypal: Schema.optionalKey(
      PayPalResponseInfoSchema.annotate({ description: '**paypal** details' }),
    ),
    payto: Schema.optionalKey(
      PayToResponseInfoSchema.annotate({ description: '**payto** details' }),
    ),
    pix: Schema.optionalKey(PixResponseInfoSchema.annotate({ description: '**pix** details' })),
    pulse: Schema.optionalKey(
      PulseResponseInfoSchema.annotate({ description: '**pulse** details' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: Schema.optionalKey(
      SepaDirectDebitResponseInfoSchema.annotate({ description: '**sepadirectdebit** details' }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.String.annotate({ description: 'The sales channel.' }),
    ),
    sodexo: Schema.optionalKey(
      SodexoResponseInfoSchema.annotate({ description: '**sodexo** details' }),
    ),
    sofort: Schema.optionalKey(
      SofortResponseInfoSchema.annotate({
        description: 'Sofort details.',
        jsonSchemaDeprecated: true,
      }),
    ),
    star: Schema.optionalKey(StarResponseInfoSchema.annotate({ description: '**star** details' })),
    storeIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: Schema.optionalKey(SvsResponseInfoSchema.annotate({ description: '**svs** details' })),
    swish: Schema.optionalKey(
      SwishResponseInfoSchema.annotate({ description: '**swish** or its variant details' }),
    ),
    ticket: Schema.optionalKey(
      TicketResponseInfoSchema.annotate({ description: '**ticket** (Edenred Brazil) details' }),
    ),
    twint: Schema.optionalKey(
      TwintResponseInfoSchema.annotate({ description: '**twint** details' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
      }),
    ),
    valuelink: Schema.optionalKey(
      ValuelinkResponseInfoSchema.annotate({ description: '**valuelink** details' }),
    ),
    verificationStatus: Schema.optionalKey(
      Schema.Literals(['valid', 'pending', 'invalid', 'rejected']).annotate({
        description:
          'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
      }),
    ),
    vipps: Schema.optionalKey(
      VippsResponseInfoSchema.annotate({ description: '**vipps** details' }),
    ),
    visa: Schema.optionalKey(VisaResponseInfoSchema.annotate({ description: '**visa** details' })),
    wechatpay: Schema.optionalKey(
      WeChatPayResponseInfoSchema.annotate({ description: '**wechatpay** details' }),
    ),
    wechatpay_pos: Schema.optionalKey(
      WeChatPayPosResponseInfoSchema.annotate({ description: '**wechatpay_pos** details' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accel',
        'affirm',
        'afterpayTouch',
        'alipayPlus',
        'allowed',
        'amex',
        'ancv',
        'applePay',
        'associatedPaymentMethods',
        'bcmc',
        'boncard',
        'businessLineId',
        'carnet',
        'cartesBancaires',
        'clearpay',
        'countries',
        'cup',
        'currencies',
        'customRoutingFlags',
        'diners',
        'discover',
        'ebt',
        'eft_directdebit_CA',
        'eftpos_australia',
        'enabled',
        'girocard',
        'givex',
        'googlePay',
        'id',
        'ideal',
        'interac_card',
        'jcb',
        'klarna',
        'maestro',
        'maestro_usa',
        'mc',
        'mealVoucher_FR',
        'merchantCategoryCode',
        'mid',
        'nyce',
        'paybybank_plaid',
        'paybybank_plaid_ca',
        'payme',
        'paypal',
        'payto',
        'pix',
        'pulse',
        'reference',
        'sepadirectdebit',
        'shopperInteraction',
        'sodexo',
        'sofort',
        'star',
        'storeIds',
        'svs',
        'swish',
        'ticket',
        'twint',
        'type',
        'valuelink',
        'verificationStatus',
        'vipps',
        'visa',
        'wechatpay',
        'wechatpay_pos',
      ].includes(key),
    ),
  ),
)

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentMethodResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(PaymentMethodSchema).annotate({
        description: 'The list of supported payment methods and their details.',
      }),
    ),
    itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items.',
    }),
    pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of pages.',
    }),
    typesWithErrors: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description:
          'The payment method types that were not successfully requested and their corresponding errors.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'data', 'itemsTotal', 'pagesTotal', 'typesWithErrors'].includes(key),
    ),
  ),
)

export type PaymentMethodResponse = Schema.Schema.Type<typeof PaymentMethodResponseSchema>

export const PixInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    allowRecurring: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
      },
    ),
    allowPayByBank: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
      },
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowRecurring', 'allowPayByBank'].includes(key)),
  ),
)

export type PixInfo = Schema.Schema.Type<typeof PixInfoSchema>

export const PulseInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['processingType', 'transactionDescription'].includes(key)),
  ),
)

export type PulseInfo = Schema.Schema.Type<typeof PulseInfoSchema>

export const SepaDirectDebitInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    creditorId: Schema.optionalKey(Schema.String.annotate({ description: 'Creditor id' })),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['creditorId', 'transactionDescription'].includes(key)),
  ),
)

export type SepaDirectDebitInfo = Schema.Schema.Type<typeof SepaDirectDebitInfoSchema>

export const SodexoInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantContactPhone: Schema.String.annotate({ description: 'Sodexo merchantContactPhone' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantContactPhone'].includes(key)),
  ),
)

export type SodexoInfo = Schema.Schema.Type<typeof SodexoInfoSchema>

export const SofortInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.String.annotate({
      description: 'Sofort currency code. For example, **EUR**.',
    }),
    logo: Schema.String.annotate({ description: 'Sofort logo. Format: Base64-encoded string.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currencyCode', 'logo'].includes(key)),
  ),
)

export type SofortInfo = Schema.Schema.Type<typeof SofortInfoSchema>

export const StarInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    processingType: Schema.optionalKey(
      Schema.Literals(['billpay', 'ecom', 'pos']).annotate({
        description:
          'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
      }),
    ),
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['processingType', 'transactionDescription'].includes(key)),
  ),
)

export type StarInfo = Schema.Schema.Type<typeof StarInfoSchema>

export const SvsInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    authorisationMid: Schema.String.annotate({
      description: 'The merchant ID (MID) that the acquirer recognizes you by.',
    }),
    currencyCode: Schema.String.annotate({
      description: 'The three-character ISO currency code, example **USD**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['authorisationMid', 'currencyCode'].includes(key)),
  ),
)

export type SvsInfo = Schema.Schema.Type<typeof SvsInfoSchema>

export const SwishInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    swishNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 10, {
        expected: 'a string of 10 characters',
      }),
    ).annotate({
      description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['swishNumber'].includes(key))),
)

export type SwishInfo = Schema.Schema.Type<typeof SwishInfoSchema>

export const TicketInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    requestorId: Schema.optionalKey(Schema.String.annotate({ description: 'Ticket requestorId' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['requestorId'].includes(key))),
)

export type TicketInfo = Schema.Schema.Type<typeof TicketInfoSchema>

export const TwintInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.String.annotate({ description: 'Twint logo. Format: Base64-encoded string.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['logo'].includes(key))))

export type TwintInfo = Schema.Schema.Type<typeof TwintInfoSchema>

export const ValuelinkInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    alternateMerchantNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Alternate Merchant Number' }),
    ),
    authorisationMid: Schema.String.annotate({ description: 'Authorisation Mid' }),
    pinSupport: Schema.Literals(['PIN', 'NO PIN']).annotate({
      description: 'PIN Support. For ecommerce, PIN is required.',
    }),
    terminalId: Schema.optionalKey(Schema.String.annotate({ description: 'Terminal ID' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['alternateMerchantNumber', 'authorisationMid', 'pinSupport', 'terminalId'].includes(key),
    ),
  ),
)

export type ValuelinkInfo = Schema.Schema.Type<typeof ValuelinkInfoSchema>

export const VippsInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    logo: Schema.String.annotate({ description: 'Vipps logo. Format: Base64-encoded string.' }),
    subscriptionCancelUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['logo', 'subscriptionCancelUrl'].includes(key)),
  ),
)

export type VippsInfo = Schema.Schema.Type<typeof VippsInfoSchema>

export const WeChatPayInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    contactPersonName: Schema.String.annotate({
      description: 'The name of the contact person from merchant support.',
    }),
    email: Schema.String.annotate({ description: 'The email address of merchant support.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contactPersonName', 'email'].includes(key)),
  ),
)

export type WeChatPayInfo = Schema.Schema.Type<typeof WeChatPayInfoSchema>

export const WeChatPayPosInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    contactPersonName: Schema.String.annotate({
      description: 'The name of the contact person from merchant support.',
    }),
    email: Schema.String.annotate({ description: 'The email address of merchant support.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contactPersonName', 'email'].includes(key)),
  ),
)

export type WeChatPayPosInfo = Schema.Schema.Type<typeof WeChatPayPosInfoSchema>

export const PaymentMethodSetupInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accel: Schema.optionalKey(
      AccelInfoSchema.annotate({ description: 'Details to provide if `type` is **accel**.' }),
    ),
    affirm: Schema.optionalKey(
      AffirmInfoSchema.annotate({ description: 'Details to provide if `type` is **affirm**.' }),
    ),
    afterpayTouch: Schema.optionalKey(
      AfterpayTouchInfoSchema.annotate({
        description: 'Details to provide if `type` is **afterpaytouch**.',
      }),
    ),
    alipayPlus: Schema.optionalKey(
      AlipayPlusInfoSchema.annotate({
        description: 'Details to provide if `type` is **alipay_plus**.',
      }),
    ),
    amex: Schema.optionalKey(
      AmexInfoSchema.annotate({
        description:
          'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
      }),
    ),
    ancv: Schema.optionalKey(
      AncvInfoSchema.annotate({ description: 'Details to provide if `type` is **ancv**.' }),
    ),
    applePay: Schema.optionalKey(
      ApplePayInfoSchema.annotate({ description: 'Details to provide if `type` is **applepay**.' }),
    ),
    bcmc: Schema.optionalKey(
      BcmcInfoSchema.annotate({
        description: 'Details to provide if `type` is **bcmc** (Bancontact).',
      }),
    ),
    boncard: Schema.optionalKey(
      BoncardInfoSchema.annotate({ description: 'Details to provide if `type` is **boncard**.' }),
    ),
    businessLineId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
      }),
    ),
    carnet: Schema.optionalKey(
      CarnetInfoSchema.annotate({ description: 'Details to provide if `type` is **carnet**.' }),
    ),
    cartesBancaires: Schema.optionalKey(
      CartesBancairesInfoSchema.annotate({
        description: 'Details to provide if `type` is **cartebancaire**.',
      }),
    ),
    clearpay: Schema.optionalKey(
      ClearpayInfoSchema.annotate({ description: 'Details to provide if `type` is **clearpay**.' }),
    ),
    countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **cup** (China Union Pay).',
      }),
    ),
    currencies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of custom routing flags to route payment to the intended acquirer.',
      }),
    ),
    diners: Schema.optionalKey(
      DinersInfoSchema.annotate({
        description:
          'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
      }),
    ),
    discover: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description:
          'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
      }),
    ),
    ebt: Schema.optionalKey(
      EbtInfoSchema.annotate({ description: 'Details to provide if `type` is **ebt**.' }),
    ),
    eft_directdebit_CA: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
      }),
    ),
    eftpos_australia: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **eftpos_australia**.',
      }),
    ),
    girocard: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **girocard**.',
      }),
    ),
    givex: Schema.optionalKey(
      GivexInfoSchema.annotate({ description: 'Details to provide if `type` is **givex**.' }),
    ),
    googlePay: Schema.optionalKey(
      GooglePayInfoSchema.annotate({
        description: 'Details to provide if `type` is **googlepay**.',
      }),
    ),
    ideal: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **ideal**.',
      }),
    ),
    interac_card: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **interac_card**.',
      }),
    ),
    jcb: Schema.optionalKey(
      JCBInfoSchema.annotate({
        description:
          'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
      }),
    ),
    klarna: Schema.optionalKey(
      KlarnaInfoSchema.annotate({
        description:
          'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
      }),
    ),
    maestro: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description:
          'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
      }),
    ),
    maestro_usa: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description:
          'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
      }),
    ),
    mc: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **mc**.',
      }),
    ),
    mealVoucher_FR: Schema.optionalKey(
      MealVoucherFRInfoSchema.annotate({
        description: 'Details to provide if `type` is **mealVoucher_FR**.',
      }),
    ),
    nyce: Schema.optionalKey(
      NyceInfoSchema.annotate({ description: 'Details to provide if `type` is **nyce**.' }),
    ),
    paybybank_plaid: Schema.optionalKey(
      PayByBankPlaidInfoSchema.annotate({
        description: 'Details to provide if `type` is **paybybank_plaid**.',
      }),
    ),
    paybybank_plaid_ca: Schema.optionalKey(
      PayByBankPlaidInfoSchema.annotate({
        description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
      }),
    ),
    payme: Schema.optionalKey(
      PayMeInfoSchema.annotate({ description: 'Details to provide if `type` is **payme**.' }),
    ),
    paypal: Schema.optionalKey(
      PayPalInfoSchema.annotate({ description: 'Details to provide if `type` is **paypal**.' }),
    ),
    payto: Schema.optionalKey(
      PayToInfoSchema.annotate({ description: 'Details to provide if `type` is **payto**.' }),
    ),
    pix: Schema.optionalKey(
      PixInfoSchema.annotate({ description: 'Details to provide if `type` is **pix**.' }),
    ),
    pulse: Schema.optionalKey(
      PulseInfoSchema.annotate({ description: 'Details to provide if `type` is **pulse**.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
      }),
    ),
    sepadirectdebit: Schema.optionalKey(
      SepaDirectDebitInfoSchema.annotate({
        description: 'Details to provide if `type` is **sepadirectdebit**.',
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['eCommerce', 'pos', 'moto', 'contAuth']).annotate({
        description:
          'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
      }),
    ),
    sodexo: Schema.optionalKey(
      SodexoInfoSchema.annotate({ description: 'Details to provide if `type` is **sodexo**.' }),
    ),
    sofort: Schema.optionalKey(
      SofortInfoSchema.annotate({ description: 'Sofort details.', jsonSchemaDeprecated: true }),
    ),
    star: Schema.optionalKey(
      StarInfoSchema.annotate({ description: 'Details to provide if `type` is **star**.' }),
    ),
    storeIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifier of the store for which to configure the payment method, if any.',
      }),
    ),
    svs: Schema.optionalKey(
      SvsInfoSchema.annotate({ description: 'Details to provide if `type` is **svs**.' }),
    ),
    swish: Schema.optionalKey(
      SwishInfoSchema.annotate({
        description:
          "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
      }),
    ),
    ticket: Schema.optionalKey(
      TicketInfoSchema.annotate({
        description: 'Details to provide if `type` is **ticket** (Edenred Brazil).',
      }),
    ),
    twint: Schema.optionalKey(
      TwintInfoSchema.annotate({ description: 'Details to provide if `type` is **twint**.' }),
    ),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    }),
    valuelink: Schema.optionalKey(
      ValuelinkInfoSchema.annotate({
        description: 'Details to provide if `type` is **valuelink**.',
      }),
    ),
    vipps: Schema.optionalKey(
      VippsInfoSchema.annotate({ description: 'Details to provide if `type` is **vipps**.' }),
    ),
    visa: Schema.optionalKey(
      GenericPmWithTdiInfoSchema.annotate({
        description: 'Details to provide if `type` is **visa**.',
      }),
    ),
    wechatpay: Schema.optionalKey(
      WeChatPayInfoSchema.annotate({
        description: 'Details to provide if `type` is **wechatpay**.',
      }),
    ),
    wechatpay_pos: Schema.optionalKey(
      WeChatPayPosInfoSchema.annotate({
        description: 'Details to provide if `type` is **wechatpay_pos**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accel',
        'affirm',
        'afterpayTouch',
        'alipayPlus',
        'amex',
        'ancv',
        'applePay',
        'bcmc',
        'boncard',
        'businessLineId',
        'carnet',
        'cartesBancaires',
        'clearpay',
        'countries',
        'cup',
        'currencies',
        'customRoutingFlags',
        'diners',
        'discover',
        'ebt',
        'eft_directdebit_CA',
        'eftpos_australia',
        'girocard',
        'givex',
        'googlePay',
        'ideal',
        'interac_card',
        'jcb',
        'klarna',
        'maestro',
        'maestro_usa',
        'mc',
        'mealVoucher_FR',
        'nyce',
        'paybybank_plaid',
        'paybybank_plaid_ca',
        'payme',
        'paypal',
        'payto',
        'pix',
        'pulse',
        'reference',
        'sepadirectdebit',
        'shopperInteraction',
        'sodexo',
        'sofort',
        'star',
        'storeIds',
        'svs',
        'swish',
        'ticket',
        'twint',
        'type',
        'valuelink',
        'vipps',
        'visa',
        'wechatpay',
        'wechatpay_pos',
      ].includes(key),
    ),
  ),
)

export type PaymentMethodSetupInfo = Schema.Schema.Type<typeof PaymentMethodSetupInfoSchema>

export const PayoutSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the payout setting.' }),
    priority: Schema.optionalKey(
      Schema.Literals(['first', 'normal', 'urgent']).annotate({
        description:
          'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
      }),
    ),
    transferInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
    verificationStatus: Schema.optionalKey(
      Schema.Literals(['invalid', 'pending', 'rejected', 'valid']).annotate({
        description:
          'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed',
        'enabled',
        'enabledFromDate',
        'id',
        'priority',
        'transferInstrumentId',
        'verificationStatus',
      ].includes(key),
    ),
  ),
)

export type PayoutSettings = Schema.Schema.Type<typeof PayoutSettingsSchema>

export const PayoutSettingsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
    enabledFromDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
      }),
    ),
    transferInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['enabled', 'enabledFromDate', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type PayoutSettingsRequest = Schema.Schema.Type<typeof PayoutSettingsRequestSchema>

export const PayoutSettingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(PayoutSettingsSchema).annotate({ description: 'The list of payout accounts.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type PayoutSettingsResponse = Schema.Schema.Type<typeof PayoutSettingsResponseSchema>

export const ProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    authType: Schema.String.annotate({
      description:
        'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
    }),
    autoWifi: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
      }),
    ),
    bssType: Schema.String.annotate({
      description:
        'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
    }),
    channel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
      }),
    ),
    defaultProfile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
      }),
    ),
    domainSuffix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
      }),
    ),
    eap: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
      }),
    ),
    eapCaCert: Schema.optionalKey(
      FileSchema.annotate({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network.',
      }),
    ),
    eapClientCert: Schema.optionalKey(
      FileSchema.annotate({
        description:
          'For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate.',
      }),
    ),
    eapClientKey: Schema.optionalKey(
      FileSchema.annotate({
        description:
          'For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY.',
      }),
    ),
    eapClientPwd: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
      }),
    ),
    eapIdentity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    eapIntermediateCert: Schema.optionalKey(
      FileSchema.annotate({ description: 'For `eap` **tls**. The EAP intermediate certificate.' }),
    ),
    eapPwd: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
      }),
    ),
    hiddenSsid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your name for the Wi-Fi profile.' }),
    ),
    psk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
      }),
    ),
    ssid: Schema.String.annotate({ description: 'The name of the wireless network.' }),
    wsec: Schema.String.annotate({
      description:
        'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authType',
        'autoWifi',
        'bssType',
        'channel',
        'defaultProfile',
        'domainSuffix',
        'eap',
        'eapCaCert',
        'eapClientCert',
        'eapClientKey',
        'eapClientPwd',
        'eapIdentity',
        'eapIntermediateCert',
        'eapPwd',
        'hiddenSsid',
        'name',
        'psk',
        'ssid',
        'wsec',
      ].includes(key),
    ),
  ),
)

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const PulseUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type PulseUpdateInfo = Schema.Schema.Type<typeof PulseUpdateInfoSchema>

export const ReceiptOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    headerLine1: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The text of the first header line to be shown on the receipt.' }),
    ),
    headerLine2: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The text of the second header line to be shown on the receipt.' }),
    ),
    logo: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 350000, {
          expected: 'a string of at most 350000 characters',
        }),
      ).annotate({
        description:
          'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
      }),
    ),
    promptBeforePrinting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether a screen appears asking if you want to print the shopper receipt.',
      }),
    ),
    qrCodeData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['headerLine1', 'headerLine2', 'logo', 'promptBeforePrinting', 'qrCodeData'].includes(key),
    ),
  ),
)

export type ReceiptOptions = Schema.Schema.Type<typeof ReceiptOptionsSchema>

export const ReceiptPrintingSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when the payment is approved.',
      }),
    ),
    merchantCancelled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when the transaction is cancelled.',
      }),
    ),
    merchantCaptureApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when capturing the payment is approved.',
      }),
    ),
    merchantCaptureRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when capturing the payment is refused.',
      }),
    ),
    merchantRefundApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when the refund is approved.',
      }),
    ),
    merchantRefundRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when the refund is refused.',
      }),
    ),
    merchantRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when the payment is refused.',
      }),
    ),
    merchantVoid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a merchant receipt when a previous transaction is voided.',
      }),
    ),
    shopperApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when the payment is approved.',
      }),
    ),
    shopperCancelled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when the transaction is cancelled.',
      }),
    ),
    shopperCaptureApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when capturing the payment is approved.',
      }),
    ),
    shopperCaptureRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when capturing the payment is refused.',
      }),
    ),
    shopperRefundApproved: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when the refund is approved.',
      }),
    ),
    shopperRefundRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when the refund is refused.',
      }),
    ),
    shopperRefused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when the payment is refused.',
      }),
    ),
    shopperVoid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Print a shopper receipt when a previous transaction is voided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'merchantApproved',
        'merchantCancelled',
        'merchantCaptureApproved',
        'merchantCaptureRefused',
        'merchantRefundApproved',
        'merchantRefundRefused',
        'merchantRefused',
        'merchantVoid',
        'shopperApproved',
        'shopperCancelled',
        'shopperCaptureApproved',
        'shopperCaptureRefused',
        'shopperRefundApproved',
        'shopperRefundRefused',
        'shopperRefused',
        'shopperVoid',
      ].includes(key),
    ),
  ),
)

export type ReceiptPrinting = Schema.Schema.Type<typeof ReceiptPrintingSchema>

export const ReferencedSchema = Schema.StructWithRest(
  Schema.Struct({
    enableStandaloneRefunds: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether referenced refunds are enabled on the standalone terminal.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enableStandaloneRefunds'].includes(key)),
  ),
)

export type Referenced = Schema.Schema.Type<typeof ReferencedSchema>

export const UnreferencedSchema = Schema.StructWithRest(
  Schema.Struct({
    enableUnreferencedRefunds: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enableUnreferencedRefunds'].includes(key)),
  ),
)

export type Unreferenced = Schema.Schema.Type<typeof UnreferencedSchema>

export const RefundsSchema = Schema.StructWithRest(
  Schema.Struct({
    referenced: Schema.optionalKey(
      ReferencedSchema.annotate({ description: 'Settings for referenced refunds.' }),
    ),
    unreferenced: Schema.optionalKey(
      UnreferencedSchema.annotate({ description: 'Settings for unreferenced refunds.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['referenced', 'unreferenced'].includes(key)),
  ),
)

export type Refunds = Schema.Schema.Type<typeof RefundsSchema>

export const ReleaseUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('ReleaseUpdate')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ReleaseUpdate')))
      .annotate({ description: 'Type of terminal action: Update Release.' }),
    updateAtFirstMaintenanceCall: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'updateAtFirstMaintenanceCall'].includes(key)),
  ),
)

export type ReleaseUpdateDetails = Schema.Schema.Type<typeof ReleaseUpdateDetailsSchema>

export const ReprocessAndroidAppResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The result of the reprocess.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Message'].includes(key))))

export type ReprocessAndroidAppResponse = Schema.Schema.Type<
  typeof ReprocessAndroidAppResponseSchema
>

export const RequestActivationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    companyId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the company account.' }),
    ),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the merchant account you requested to activate.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['companyId', 'merchantId'].includes(key)),
  ),
)

export type RequestActivationResponse = Schema.Schema.Type<typeof RequestActivationResponseSchema>

export const RestServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Schema.String.annotate({ description: 'A code that identifies the problem type.' }),
    instance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(InvalidFieldSchema).annotate({
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Schema.optionalKey(
      JSONObjectSchema.annotate({ description: 'JSON response payload.' }),
    ),
    status: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status code.',
    }),
    title: Schema.String.annotate({
      description: 'A short, human-readable summary of the problem type.',
    }),
    type: Schema.String.annotate({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'detail',
        'errorCode',
        'instance',
        'invalidFields',
        'requestId',
        'response',
        'status',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type RestServiceError = Schema.Schema.Type<typeof RestServiceErrorSchema>

export const UninstallAndroidAppDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the app to be uninstalled.',
      }),
    ),
    type: Schema.Literal('UninstallAndroidApp')
      .pipe(Schema.withDecodingDefault(Effect.succeed('UninstallAndroidApp')))
      .annotate({ description: 'Type of terminal action: Uninstall an Android app.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['appId', 'type'].includes(key))),
)

export type UninstallAndroidAppDetails = Schema.Schema.Type<typeof UninstallAndroidAppDetailsSchema>

export const UninstallAndroidCertificateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    certificateId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the certificate to be uninstalled.',
      }),
    ),
    type: Schema.Literal('UninstallAndroidCertificate')
      .pipe(Schema.withDecodingDefault(Effect.succeed('UninstallAndroidCertificate')))
      .annotate({ description: 'Type of terminal action: Uninstall an Android certificate.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['certificateId', 'type'].includes(key)),
  ),
)

export type UninstallAndroidCertificateDetails = Schema.Schema.Type<
  typeof UninstallAndroidCertificateDetailsSchema
>

export const ScheduleTerminalActionsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    actionDetails: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = ForceRebootDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ForceReboot') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = InstallAndroidAppDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('InstallAndroidApp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = InstallAndroidCertificateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('InstallAndroidCertificate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = ReleaseUpdateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ReleaseUpdate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = UninstallAndroidAppDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('UninstallAndroidApp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = UninstallAndroidCertificateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('UninstallAndroidCertificate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({ description: 'Information about the action to take.' }),
    ),
    scheduledAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['actionDetails', 'scheduledAt', 'storeId', 'terminalIds'].includes(key),
    ),
  ),
)

export type ScheduleTerminalActionsRequest = Schema.Schema.Type<
  typeof ScheduleTerminalActionsRequestSchema
>

export const TerminalActionScheduleDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the action on the specified terminal.' }),
    ),
    terminalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the terminal that the action applies to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'terminalId'].includes(key)),
  ),
)

export type TerminalActionScheduleDetail = Schema.Schema.Type<
  typeof TerminalActionScheduleDetailSchema
>

export const ScheduleTerminalActionsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    actionDetails: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = ForceRebootDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ForceReboot') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = InstallAndroidAppDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('InstallAndroidApp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = InstallAndroidCertificateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('InstallAndroidCertificate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = ReleaseUpdateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ReleaseUpdate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = UninstallAndroidAppDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('UninstallAndroidApp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = UninstallAndroidCertificateDetailsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('UninstallAndroidCertificate') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({ description: 'Information about the action to take.' }),
    ),
    items: Schema.optionalKey(
      Schema.Array(TerminalActionScheduleDetailSchema).annotate({
        description:
          'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
      }),
    ),
    scheduledAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
      }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
      }),
    ),
    terminalsWithErrors: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description:
          'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
      }),
    ),
    totalErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of terminals for which scheduling the action failed.',
      }),
    ),
    totalScheduled: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actionDetails',
        'items',
        'scheduledAt',
        'storeId',
        'terminalsWithErrors',
        'totalErrors',
        'totalScheduled',
      ].includes(key),
    ),
  ),
)

export type ScheduleTerminalActionsResponse = Schema.Schema.Type<
  typeof ScheduleTerminalActionsResponseSchema
>

export const SepaDirectDebitUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type SepaDirectDebitUpdateInfo = Schema.Schema.Type<typeof SepaDirectDebitUpdateInfoSchema>

export const SettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    band: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
      }),
    ),
    roaming: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether roaming is enabled on the terminals.',
      }),
    ),
    timeout: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The connection time-out in seconds. Minimum value: 0.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['band', 'roaming', 'timeout'].includes(key)),
  ),
)

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const ShippingLocationSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address details of the shipping location.' }),
    ),
    contact: Schema.optionalKey(
      ContactSchema.annotate({ description: 'The contact details for the shipping location.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the shipping location.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['address', 'contact', 'id', 'name'].includes(key)),
  ),
)

export type ShippingLocation = Schema.Schema.Type<typeof ShippingLocationSchema>

export const ShippingLocationsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(ShippingLocationSchema).annotate({
        description: 'Physical locations where orders can be shipped to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type ShippingLocationsResponse = Schema.Schema.Type<typeof ShippingLocationsResponseSchema>

export const SignatureSchema = Schema.StructWithRest(
  Schema.Struct({
    askSignatureOnScreen: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
      }),
    ),
    deviceName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name that identifies the terminal.' }),
    ),
    deviceSlogan: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Slogan shown on the start screen of the device.' }),
    ),
    skipSignature: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['askSignatureOnScreen', 'deviceName', 'deviceSlogan', 'skipSignature'].includes(key),
    ),
  ),
)

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const SplitDccSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderPercentage: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountHolderPercentage'].includes(key)),
  ),
)

export type SplitDcc = Schema.Schema.Type<typeof SplitDccSchema>

export const SplitConfigurationLogicSchema = Schema.StructWithRest(
  Schema.Struct({
    acquiringFees: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    additionalCommission: Schema.optionalKey(
      AdditionalCommissionSchema.annotate({
        description:
          "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
      }),
    ),
    adyenCommission: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    adyenFees: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    adyenMarkup: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    chargeback: Schema.optionalKey(
      Schema.Literals([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]).annotate({
        description:
          'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      }),
    ),
    chargebackCostAllocation: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      }),
    ),
    commission: CommissionSchema.annotate({
      description:
        "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
    }),
    dcc: Schema.optionalKey(
      SplitDccSchema.annotate({
        description:
          'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
      }),
    ),
    interchange: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    paymentFee: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
      }),
    ),
    refund: Schema.optionalKey(
      Schema.Literals([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]).annotate({
        description:
          'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
      }),
    ),
    refundCostAllocation: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      }),
    ),
    remainder: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
    schemeFee: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    splitLogicId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      }),
    ),
    tip: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acquiringFees',
        'additionalCommission',
        'adyenCommission',
        'adyenFees',
        'adyenMarkup',
        'chargeback',
        'chargebackCostAllocation',
        'commission',
        'dcc',
        'interchange',
        'paymentFee',
        'refund',
        'refundCostAllocation',
        'remainder',
        'schemeFee',
        'splitLogicId',
        'surcharge',
        'tip',
      ].includes(key),
    ),
  ),
)

export type SplitConfigurationLogic = Schema.Schema.Type<typeof SplitConfigurationLogicSchema>

export const SplitConfigurationRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cardRegion: Schema.optionalKey(
      Schema.Literals([
        'international',
        'intraEEA',
        'intraRegional',
        'interRegional',
        'domestic',
        'ANY',
      ]).annotate({
        description:
          'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
      }),
    ),
    cardUsageType: Schema.optionalKey(
      Schema.Literals(['commercial', 'consumer', 'ANY']).annotate({
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      }),
    ),
    currency: Schema.String.annotate({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: Schema.Literals([
      'charged',
      'credit',
      'debit',
      'deferred_debit',
      'prepaid',
      'ANY',
    ]).annotate({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
    paymentMethod: Schema.String.annotate({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    ruleId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the split configuration rule.',
        readOnly: true,
      }),
    ),
    shopperInteraction: Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY']).annotate({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
    splitLogic: SplitConfigurationLogicSchema.annotate({
      description: 'Contains the split logic that is applied if the rule conditions are met.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cardRegion',
        'cardUsageType',
        'currency',
        'fundingSource',
        'paymentMethod',
        'ruleId',
        'shopperInteraction',
        'splitLogic',
      ].includes(key),
    ),
  ),
)

export type SplitConfigurationRule = Schema.Schema.Type<typeof SplitConfigurationRuleSchema>

export const SplitConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Your description for the split configuration.' }),
    rules: Schema.Array(SplitConfigurationRuleSchema).annotate({
      description: 'Array of rules that define the split configuration behavior.',
    }),
    splitConfigurationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier of the split configuration.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'rules', 'splitConfigurationId'].includes(key),
    ),
  ),
)

export type SplitConfiguration = Schema.Schema.Type<typeof SplitConfigurationSchema>

export const SplitConfigurationListSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(SplitConfigurationSchema).annotate({
        description:
          'List of split configurations applied to the stores under the merchant account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type SplitConfigurationList = Schema.Schema.Type<typeof SplitConfigurationListSchema>

export const StandaloneSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({
        description:
          'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
      }),
    ),
    enableGratuities: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
      }),
    ),
    enableStandalone: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable standalone mode.' }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currencyCode', 'enableGratuities', 'enableStandalone', 'merchantReference'].includes(key),
    ),
  ),
)

export type Standalone = Schema.Schema.Type<typeof StandaloneSchema>

export const StarUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionDescription: Schema.optionalKey(
      TransactionDescriptionInfoSchema.annotate({
        description:
          'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionDescription'].includes(key)),
  ),
)

export type StarUpdateInfo = Schema.Schema.Type<typeof StarUpdateInfoSchema>

export const SupportedCardTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    credit: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set to **true** to accept credit cards.' }),
    ),
    debit: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set to **true** to accept debit cards.' }),
    ),
    deferredDebit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** to accept cards that allow deferred debit.',
      }),
    ),
    prepaid: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set to **true** to accept prepaid cards.' }),
    ),
    unknown: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['credit', 'debit', 'deferredDebit', 'prepaid', 'unknown'].includes(key),
    ),
  ),
)

export type SupportedCardTypes = Schema.Schema.Type<typeof SupportedCardTypesSchema>

export const StoreAndForwardSchema = Schema.StructWithRest(
  Schema.Struct({
    maxAmount: Schema.optionalKey(
      Schema.Array(MinorUnitsMonetaryValueSchema).annotate({
        description:
          'The maximum amount that the terminal accepts for a single store-and-forward payment.',
      }),
    ),
    maxPayments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
      }),
    ),
    supportedCardTypes: Schema.optionalKey(
      SupportedCardTypesSchema.annotate({
        description:
          'The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['maxAmount', 'maxPayments', 'supportedCardTypes'].includes(key),
    ),
  ),
)

export type StoreAndForward = Schema.Schema.Type<typeof StoreAndForwardSchema>

export const StoreCreationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: StoreLocationSchema.annotate({ description: 'The address of the store.' }),
    businessLineIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Schema.String.annotate({ description: 'Your description of the store.' }),
    externalReferenceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: Schema.optionalKey(
      LocalizedInformationSchema.annotate({
        description: 'Localized information about the store.',
      }),
    ),
    phoneNumber: Schema.String.annotate({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: Schema.String.annotate({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: Schema.optionalKey(
      StoreSplitConfigurationSchema.annotate({
        description:
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      }),
    ),
    subMerchantData: Schema.optionalKey(
      SubMerchantDataSchema.annotate({
        description:
          'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'businessLineIds',
        'description',
        'externalReferenceId',
        'localizedInformation',
        'phoneNumber',
        'reference',
        'shopperStatement',
        'splitConfiguration',
        'subMerchantData',
      ].includes(key),
    ),
  ),
)

export type StoreCreationRequest = Schema.Schema.Type<typeof StoreCreationRequestSchema>

export const StoreCreationWithMerchantCodeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: StoreLocationSchema.annotate({ description: 'The address of the store.' }),
    businessLineIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
      }),
    ),
    description: Schema.String.annotate({ description: 'Your description of the store.' }),
    externalReferenceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    localizedInformation: Schema.optionalKey(
      LocalizedInformationSchema.annotate({
        description: 'Localized information about the store.',
      }),
    ),
    merchantId: Schema.String.annotate({
      description: 'The unique identifier of the merchant account that the store belongs to.',
    }),
    phoneNumber: Schema.String.annotate({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
      }),
    ),
    shopperStatement: Schema.String.annotate({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
    splitConfiguration: Schema.optionalKey(
      StoreSplitConfigurationSchema.annotate({
        description:
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      }),
    ),
    subMerchantData: Schema.optionalKey(
      SubMerchantDataSchema.annotate({
        description:
          'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'businessLineIds',
        'description',
        'externalReferenceId',
        'localizedInformation',
        'merchantId',
        'phoneNumber',
        'reference',
        'shopperStatement',
        'splitConfiguration',
        'subMerchantData',
      ].includes(key),
    ),
  ),
)

export type StoreCreationWithMerchantCodeRequest = Schema.Schema.Type<
  typeof StoreCreationWithMerchantCodeRequestSchema
>

export const SurchargeSchema = Schema.StructWithRest(
  Schema.Struct({
    askConfirmation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show the surcharge details on the terminal, so the shopper can confirm.',
      }),
    ),
    configurations: Schema.optionalKey(
      Schema.Array(ConfigurationSchema).annotate({
        description:
          'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
      }),
    ),
    disclosureOnPresentCard: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
        jsonSchemaDeprecated: true,
      }),
    ),
    excludeGratuityFromSurcharge: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Exclude the tip amount from the surcharge calculation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'askConfirmation',
        'configurations',
        'disclosureOnPresentCard',
        'excludeGratuityFromSurcharge',
      ].includes(key),
    ),
  ),
)

export type Surcharge = Schema.Schema.Type<typeof SurchargeSchema>

export const TapToPaySchema = Schema.StructWithRest(
  Schema.Struct({
    merchantDisplayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The text shown on the screen during the Tap to Pay transaction.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantDisplayName'].includes(key)),
  ),
)

export type TapToPay = Schema.Schema.Type<typeof TapToPaySchema>

export const TerminalInstructionsSchema = Schema.StructWithRest(
  Schema.Struct({
    adyenAppRestart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['adyenAppRestart'].includes(key)),
  ),
)

export type TerminalInstructions = Schema.Schema.Type<typeof TerminalInstructionsSchema>

export const TerminalModelsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(IdNameSchema).annotate({
        description: 'The terminal models that the API credential has access to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type TerminalModelsResponse = Schema.Schema.Type<typeof TerminalModelsResponseSchema>

export const TerminalOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    billingEntity: Schema.optionalKey(
      BillingEntitySchema.annotate({
        description: 'The details of the entity that the order is billed to.',
      }),
    ),
    customerOrderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant-defined purchase order number. This will be printed on the packing list.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the order.' }),
    ),
    items: Schema.optionalKey(
      Schema.Array(OrderItemSchema).annotate({
        description: 'The products included in the order.',
      }),
    ),
    orderDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
      }),
    ),
    shippingLocation: Schema.optionalKey(
      ShippingLocationSchema.annotate({
        description: 'The details of the location where the order is shipped to.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({ description: 'The processing status of the order.' }),
    ),
    trackingUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL, provided by the carrier company, where the shipment can be tracked.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingEntity',
        'customerOrderReference',
        'id',
        'items',
        'orderDate',
        'shippingLocation',
        'status',
        'trackingUrl',
      ].includes(key),
    ),
  ),
)

export type TerminalOrder = Schema.Schema.Type<typeof TerminalOrderSchema>

export const TerminalOrderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    billingEntityId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
      }),
    ),
    customerOrderReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant-defined purchase order reference.' }),
    ),
    items: Schema.optionalKey(
      Schema.Array(OrderItemSchema).annotate({
        description: 'The products included in the order.',
      }),
    ),
    orderType: Schema.optionalKey(Schema.String.annotate({ description: 'Type of order' })),
    shippingLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identification of the shipping location to use for the order.',
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tax number of the billing entity.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingEntityId',
        'customerOrderReference',
        'items',
        'orderType',
        'shippingLocationId',
        'taxId',
      ].includes(key),
    ),
  ),
)

export type TerminalOrderRequest = Schema.Schema.Type<typeof TerminalOrderRequestSchema>

export const TerminalOrdersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(TerminalOrderSchema).annotate({
        description: 'List of orders for payment terminal packages and parts.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type TerminalOrdersResponse = Schema.Schema.Type<typeof TerminalOrdersResponseSchema>

export const TerminalProductPriceSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    value: Schema.optionalKey(Schema.Number.annotate({ description: 'The price of the item.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

export type TerminalProductPrice = Schema.Schema.Type<typeof TerminalProductPriceSchema>

export const TerminalProductSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Information about items included and integration options.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the product.' }),
    ),
    itemsIncluded: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of parts included in the terminal package.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The descriptive name of the product.' }),
    ),
    price: Schema.optionalKey(
      TerminalProductPriceSchema.annotate({ description: 'The price of the product.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'itemsIncluded', 'name', 'price'].includes(key),
    ),
  ),
)

export type TerminalProduct = Schema.Schema.Type<typeof TerminalProductSchema>

export const TerminalProductsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(TerminalProductSchema).annotate({
        description: 'Terminal products that can be ordered.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type TerminalProductsResponse = Schema.Schema.Type<typeof TerminalProductsResponseSchema>

export const TerminalReassignmentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    companyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the company account to which the terminal is reassigned.',
      }),
    ),
    inventory: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
      }),
    ),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
      }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the store to which the terminal is reassigned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyId', 'inventory', 'merchantId', 'storeId'].includes(key),
    ),
  ),
)

export type TerminalReassignmentRequest = Schema.Schema.Type<
  typeof TerminalReassignmentRequestSchema
>

export const TimeoutsSchema = Schema.StructWithRest(
  Schema.Struct({
    fromActiveToSleep: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fromActiveToSleep'].includes(key)),
  ),
)

export type Timeouts = Schema.Schema.Type<typeof TimeoutsSchema>

export const WifiProfilesSchema = Schema.StructWithRest(
  Schema.Struct({
    profiles: Schema.optionalKey(
      Schema.Array(ProfileSchema).annotate({ description: 'List of remote Wi-Fi profiles.' }),
    ),
    settings: Schema.optionalKey(
      SettingsSchema.annotate({ description: 'General Wi-Fi settings.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['profiles', 'settings'].includes(key)),
  ),
)

export type WifiProfiles = Schema.Schema.Type<typeof WifiProfilesSchema>

export const TerminalSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    cardholderReceipt: Schema.optionalKey(
      Schema.NullOr(CardholderReceiptSchema).annotate({
        description: 'Settings to define the header of the shopper receipt.',
      }),
    ),
    connectivity: Schema.optionalKey(
      Schema.NullOr(ConnectivitySchema).annotate({
        description: 'Settings for terminal connectivity features.',
      }),
    ),
    dcc: Schema.optionalKey(
      Schema.NullOr(DccSchema).annotate({
        description: 'Settings for Dynamic Currency Conversion (DCC).',
      }),
    ),
    gratuities: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GratuitySchema)).annotate({
        description:
          'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
      }),
    ),
    hardware: Schema.optionalKey(
      Schema.NullOr(HardwareSchema).annotate({
        description: 'Settings for terminal hardware features.',
      }),
    ),
    homeScreen: Schema.optionalKey(
      Schema.NullOr(HomeScreenSettingsSchema).annotate({
        description: 'Settings for the home screen.',
      }),
    ),
    kioskMode: Schema.optionalKey(
      Schema.NullOr(KioskModeSettingsSchema).annotate({ description: 'Settings for kiosk mode.' }),
    ),
    localization: Schema.optionalKey(
      Schema.NullOr(LocalizationSchema).annotate({ description: 'Settings for localization.' }),
    ),
    moto: Schema.optionalKey(
      Schema.NullOr(MotoSchema).annotate({
        description: 'Settings for Mail Order/Telephone Order transactions.',
      }),
    ),
    nexo: Schema.optionalKey(
      Schema.NullOr(NexoSchema).annotate({
        description: 'Settings for a Terminal API integration.',
      }),
    ),
    offlineProcessing: Schema.optionalKey(
      Schema.NullOr(OfflineProcessingSchema).annotate({
        description:
          'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
      }),
    ),
    opi: Schema.optionalKey(
      Schema.NullOr(OpiSchema).annotate({
        description: 'Settings for an Oracle Payment Interface (OPI) integration.',
      }),
    ),
    passcodes: Schema.optionalKey(
      Schema.NullOr(PasscodesSchema).annotate({
        description:
          'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
      }),
    ),
    payAtTable: Schema.optionalKey(
      Schema.NullOr(PayAtTableSchema).annotate({
        description:
          'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
      }),
    ),
    payment: Schema.optionalKey(
      Schema.NullOr(PaymentSchema).annotate({ description: 'Settings for payment features.' }),
    ),
    receiptOptions: Schema.optionalKey(
      Schema.NullOr(ReceiptOptionsSchema).annotate({ description: 'Generic receipt settings.' }),
    ),
    receiptPrinting: Schema.optionalKey(
      Schema.NullOr(ReceiptPrintingSchema).annotate({
        description:
          'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
      }),
    ),
    refunds: Schema.optionalKey(
      Schema.NullOr(RefundsSchema).annotate({ description: 'Settings for refunds.' }),
    ),
    showCalculatedPercentageTippingAmount: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
      }),
    ),
    signature: Schema.optionalKey(
      Schema.NullOr(SignatureSchema).annotate({
        description: 'Settings to skip signature, sign on display, or sign on receipt.',
      }),
    ),
    skipTipConfirmationOnTerminal: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
      }),
    ),
    standalone: Schema.optionalKey(
      Schema.NullOr(StandaloneSchema).annotate({
        description:
          'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
      }),
    ),
    storeAndForward: Schema.optionalKey(
      Schema.NullOr(StoreAndForwardSchema).annotate({
        description:
          'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
      }),
    ),
    surcharge: Schema.optionalKey(
      Schema.NullOr(SurchargeSchema).annotate({
        description:
          'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
      }),
    ),
    tapToPay: Schema.optionalKey(
      Schema.NullOr(TapToPaySchema).annotate({ description: 'Settings for Tap to Pay.' }),
    ),
    terminalInstructions: Schema.optionalKey(
      Schema.NullOr(TerminalInstructionsSchema).annotate({
        description: 'Settings to define the behaviour of the payment terminal.',
      }),
    ),
    timeouts: Schema.optionalKey(
      Schema.NullOr(TimeoutsSchema).annotate({
        description:
          'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
      }),
    ),
    wifiProfiles: Schema.optionalKey(
      Schema.NullOr(WifiProfilesSchema).annotate({
        description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cardholderReceipt',
        'connectivity',
        'dcc',
        'gratuities',
        'hardware',
        'homeScreen',
        'kioskMode',
        'localization',
        'moto',
        'nexo',
        'offlineProcessing',
        'opi',
        'passcodes',
        'payAtTable',
        'payment',
        'receiptOptions',
        'receiptPrinting',
        'refunds',
        'showCalculatedPercentageTippingAmount',
        'signature',
        'skipTipConfirmationOnTerminal',
        'standalone',
        'storeAndForward',
        'surcharge',
        'tapToPay',
        'terminalInstructions',
        'timeouts',
        'wifiProfiles',
      ].includes(key),
    ),
  ),
)

export type TerminalSettings = Schema.Schema.Type<typeof TerminalSettingsSchema>

export const TestCompanyWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
      }),
    ),
    notification: Schema.optionalKey(
      CustomNotificationSchema.annotate({
        description:
          'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
      }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantIds', 'notification', 'types'].includes(key)),
  ),
)

export type TestCompanyWebhookRequest = Schema.Schema.Type<typeof TestCompanyWebhookRequestSchema>

export const TestOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier of the merchant account that the notification is about.',
      }),
    ),
    output: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
      }),
    ),
    requestSent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
      }),
    ),
    responseCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
        jsonSchemaExamples: ['200'],
      }),
    ),
    responseTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
      }),
    ),
    status: Schema.String.annotate({
      description:
        'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantId', 'output', 'requestSent', 'responseCode', 'responseTime', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type TestOutput = Schema.Schema.Type<typeof TestOutputSchema>

export const TestWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    notification: Schema.optionalKey(
      CustomNotificationSchema.annotate({
        description:
          'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
      }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['notification', 'types'].includes(key)),
  ),
)

export type TestWebhookRequest = Schema.Schema.Type<typeof TestWebhookRequestSchema>

export const TestWebhookResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(TestOutputSchema).annotate({
        description:
          'List with test results. Each test webhook we send has a list element with the result.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type TestWebhookResponse = Schema.Schema.Type<typeof TestWebhookResponseSchema>

export const UpdatableAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the city.' })),
    line1: Schema.optionalKey(Schema.String.annotate({ description: 'The street address.' })),
    line2: Schema.optionalKey(Schema.String.annotate({ description: 'Second address line.' })),
    line3: Schema.optionalKey(Schema.String.annotate({ description: 'Third address line.' })),
    postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'line1', 'line2', 'line3', 'postalCode', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type UpdatableAddress = Schema.Schema.Type<typeof UpdatableAddressSchema>

export const UpdateCompanyApiCredentialRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if the API credential is enabled.' }),
    ),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of merchant accounts that the API credential has access to.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the API credential.' }),
    ),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'allowedOrigins',
        'associatedMerchantAccounts',
        'description',
        'roles',
        'subjectDN',
      ].includes(key),
    ),
  ),
)

export type UpdateCompanyApiCredentialRequest = Schema.Schema.Type<
  typeof UpdateCompanyApiCredentialRequestSchema
>

export const UpdateCompanyUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
    ),
    associatedMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the user.' }),
    ),
    loginMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: Schema.optionalKey(Name2Schema.annotate({ description: "The user's full name." })),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountGroups',
        'active',
        'associatedMerchantAccounts',
        'email',
        'loginMethod',
        'name',
        'roles',
        'timeZoneCode',
      ].includes(key),
    ),
  ),
)

export type UpdateCompanyUserRequest = Schema.Schema.Type<typeof UpdateCompanyUserRequestSchema>

export const UpdateCompanyWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptsExpiredCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: Schema.optionalKey(
      AdditionalSettingsSchema.annotate({
        description:
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      }),
    ),
    communicationFormat: Schema.optionalKey(
      Schema.Literals(['http', 'json', 'soap']).annotate({
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        jsonSchemaExamples: ['soap'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Schema.optionalKey(
      Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        jsonSchemaExamples: ['TLSv1.2'],
      }),
    ),
    filterMerchantAccountType: Schema.optionalKey(
      Schema.Literals(['allAccounts', 'excludeAccounts', 'includeAccounts']).annotate({
        description:
          'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
      }),
    ),
    filterMerchantAccounts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
      }),
    ),
    networkType: Schema.optionalKey(
      Schema.Literals(['local', 'public']).annotate({
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
    ),
    populateSoapActionHeader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        jsonSchemaExamples: ['http://www.adyen.com'],
      }),
    ),
    username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Username to access the webhook URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acceptsExpiredCertificate',
        'acceptsSelfSignedCertificate',
        'acceptsUntrustedRootCertificate',
        'active',
        'additionalSettings',
        'communicationFormat',
        'description',
        'encryptionProtocol',
        'filterMerchantAccountType',
        'filterMerchantAccounts',
        'networkType',
        'password',
        'populateSoapActionHeader',
        'url',
        'username',
      ].includes(key),
    ),
  ),
)

export type UpdateCompanyWebhookRequest = Schema.Schema.Type<
  typeof UpdateCompanyWebhookRequestSchema
>

export const UpdateMerchantApiCredentialRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if the API credential is enabled.' }),
    ),
    allowedOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the API credential.' }),
    ),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
      }),
    ),
    subjectDN: Schema.optionalKey(
      Schema.String.annotate({ description: 'The subject DN of the certificate issued by Adyen.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['active', 'allowedOrigins', 'description', 'roles', 'subjectDN'].includes(key),
    ),
  ),
)

export type UpdateMerchantApiCredentialRequest = Schema.Schema.Type<
  typeof UpdateMerchantApiCredentialRequestSchema
>

export const UpdateMerchantUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountGroups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Sets the status of the user to active (**true**) or inactive (**false**).',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the user.' }),
    ),
    loginMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
      }),
    ),
    name: Schema.optionalKey(Name2Schema.annotate({ description: "The user's full name." })),
    roles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
      }),
    ),
    timeZoneCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountGroups', 'active', 'email', 'loginMethod', 'name', 'roles', 'timeZoneCode'].includes(
        key,
      ),
    ),
  ),
)

export type UpdateMerchantUserRequest = Schema.Schema.Type<typeof UpdateMerchantUserRequestSchema>

export const UpdateMerchantWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptsExpiredCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsSelfSignedCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    acceptsUntrustedRootCertificate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
      }),
    ),
    additionalSettings: Schema.optionalKey(
      AdditionalSettingsSchema.annotate({
        description:
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
      }),
    ),
    communicationFormat: Schema.optionalKey(
      Schema.Literals(['http', 'json', 'soap']).annotate({
        description:
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        jsonSchemaExamples: ['soap'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for this webhook configuration.' }),
    ),
    encryptionProtocol: Schema.optionalKey(
      Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
        description:
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        jsonSchemaExamples: ['TLSv1.2'],
      }),
    ),
    networkType: Schema.optionalKey(
      Schema.Literals(['local', 'public']).annotate({
        description:
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
    ),
    populateSoapActionHeader: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        jsonSchemaExamples: ['http://www.adyen.com'],
      }),
    ),
    username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Username to access the webhook URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acceptsExpiredCertificate',
        'acceptsSelfSignedCertificate',
        'acceptsUntrustedRootCertificate',
        'active',
        'additionalSettings',
        'communicationFormat',
        'description',
        'encryptionProtocol',
        'networkType',
        'password',
        'populateSoapActionHeader',
        'url',
        'username',
      ].includes(key),
    ),
  ),
)

export type UpdateMerchantWebhookRequest = Schema.Schema.Type<
  typeof UpdateMerchantWebhookRequestSchema
>

export const UpdatePaymentMethodInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accel: Schema.optionalKey(
      AccelUpdateInfoSchema.annotate({ description: 'Details to provide if `type` is **accel**.' }),
    ),
    affirm: Schema.optionalKey(
      AffirmUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **affirm**.',
      }),
    ),
    bcmc: Schema.optionalKey(
      BcmcUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **bcmc** (Bancontact).',
      }),
    ),
    boncard: Schema.optionalKey(
      BoncardUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **boncard**.',
      }),
    ),
    carnet: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **carnet**.',
      }),
    ),
    cartesBancaires: Schema.optionalKey(
      CartesBancairesUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **cartebancaire**.',
      }),
    ),
    cashapp: Schema.optionalKey(
      CashAppUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **cashapp**.',
      }),
    ),
    countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
      }),
    ),
    cup: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **cup** (China Union Pay).',
      }),
    ),
    currencies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
      }),
    ),
    customRoutingFlags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Custom routing flags for acquirer routing.',
      }),
    ),
    diners: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description:
          'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
      }),
    ),
    discover: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description:
          'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
      }),
    ),
    ebt: Schema.optionalKey(
      EbtUpdateInfoSchema.annotate({ description: 'Details to provide if `type` is **ebt**.' }),
    ),
    eft_directdebit_CA: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
      }),
    ),
    eftpos_australia: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **eftpos_australia**.',
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
      }),
    ),
    girocard: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **girocard**.',
      }),
    ),
    ideal: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **ideal**.',
      }),
    ),
    interac_card: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **interac_card**.',
      }),
    ),
    jcb: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description:
          'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
      }),
    ),
    maestro: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description:
          'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
      }),
    ),
    maestro_usa: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description:
          'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
      }),
    ),
    mc: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **mc**.',
      }),
    ),
    nyce: Schema.optionalKey(
      NyceUpdateInfoSchema.annotate({ description: 'Details to provide if `type` is **nyce**.' }),
    ),
    paybybank_plaid: Schema.optionalKey(
      PayByBankPlaidUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **paybybank_plaid**.',
      }),
    ),
    paybybank_plaid_ca: Schema.optionalKey(
      PayByBankPlaidUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
      }),
    ),
    pulse: Schema.optionalKey(
      PulseUpdateInfoSchema.annotate({ description: 'Details to provide if `type` is **pulse**.' }),
    ),
    sepadirectdebit: Schema.optionalKey(
      SepaDirectDebitUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **sepadirectdebit**.',
      }),
    ),
    star: Schema.optionalKey(
      StarUpdateInfoSchema.annotate({ description: 'Details to provide if `type` is **star**.' }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The store for this payment method' }),
    ),
    storeIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of stores for this payment method',
        jsonSchemaDeprecated: true,
      }),
    ),
    visa: Schema.optionalKey(
      GenericPmWithTdiUpdateInfoSchema.annotate({
        description: 'Details to provide if `type` is **visa**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accel',
        'affirm',
        'bcmc',
        'boncard',
        'carnet',
        'cartesBancaires',
        'cashapp',
        'countries',
        'cup',
        'currencies',
        'customRoutingFlags',
        'diners',
        'discover',
        'ebt',
        'eft_directdebit_CA',
        'eftpos_australia',
        'enabled',
        'girocard',
        'ideal',
        'interac_card',
        'jcb',
        'maestro',
        'maestro_usa',
        'mc',
        'nyce',
        'paybybank_plaid',
        'paybybank_plaid_ca',
        'pulse',
        'sepadirectdebit',
        'star',
        'storeId',
        'storeIds',
        'visa',
      ].includes(key),
    ),
  ),
)

export type UpdatePaymentMethodInfo = Schema.Schema.Type<typeof UpdatePaymentMethodInfoSchema>

export const UpdatePayoutSettingsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type UpdatePayoutSettingsRequest = Schema.Schema.Type<
  typeof UpdatePayoutSettingsRequestSchema
>

export const UpdateSplitConfigurationLogicRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acquiringFees: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    additionalCommission: Schema.optionalKey(
      AdditionalCommissionSchema.annotate({
        description:
          "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
      }),
    ),
    adyenCommission: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    adyenFees: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    adyenMarkup: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    chargeback: Schema.optionalKey(
      Schema.Literals([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]).annotate({
        description:
          'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      }),
    ),
    chargebackCostAllocation: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      }),
    ),
    commission: CommissionSchema.annotate({
      description:
        "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
    }),
    dcc: Schema.optionalKey(
      SplitDccSchema.annotate({
        description:
          'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
      }),
    ),
    interchange: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    paymentFee: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
      }),
    ),
    refund: Schema.optionalKey(
      Schema.Literals([
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
      ]).annotate({
        description:
          'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
      }),
    ),
    refundCostAllocation: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
      }),
    ),
    remainder: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
    schemeFee: Schema.optionalKey(
      Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
        description:
          'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
      }),
    ),
    splitLogicId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
        readOnly: true,
      }),
    ),
    surcharge: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
      }),
    ),
    tip: Schema.optionalKey(
      Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
        description:
          'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acquiringFees',
        'additionalCommission',
        'adyenCommission',
        'adyenFees',
        'adyenMarkup',
        'chargeback',
        'chargebackCostAllocation',
        'commission',
        'dcc',
        'interchange',
        'paymentFee',
        'refund',
        'refundCostAllocation',
        'remainder',
        'schemeFee',
        'splitLogicId',
        'surcharge',
        'tip',
      ].includes(key),
    ),
  ),
)

export type UpdateSplitConfigurationLogicRequest = Schema.Schema.Type<
  typeof UpdateSplitConfigurationLogicRequestSchema
>

export const UpdateSplitConfigurationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Your description for the split configuration.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['description'].includes(key))),
)

export type UpdateSplitConfigurationRequest = Schema.Schema.Type<
  typeof UpdateSplitConfigurationRequestSchema
>

export const UpdateSplitConfigurationRuleRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cardUsageType: Schema.optionalKey(
      Schema.Literals(['commercial', 'consumer', 'ANY']).annotate({
        description:
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
      }),
    ),
    currency: Schema.String.annotate({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
    fundingSource: Schema.String.annotate({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
    paymentMethod: Schema.String.annotate({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
    shopperInteraction: Schema.String.annotate({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cardUsageType',
        'currency',
        'fundingSource',
        'paymentMethod',
        'shopperInteraction',
      ].includes(key),
    ),
  ),
)

export type UpdateSplitConfigurationRuleRequest = Schema.Schema.Type<
  typeof UpdateSplitConfigurationRuleRequestSchema
>

export const UpdateStoreRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      UpdatableAddressSchema.annotate({
        description:
          'The address of the store. It is not possible to update the country of the store.',
      }),
    ),
    businessLineIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the store.' }),
    ),
    externalReferenceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
      }),
    ),
    splitConfiguration: Schema.optionalKey(
      StoreSplitConfigurationSchema.annotate({
        description:
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive']).annotate({
        description:
          "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
      }),
    ),
    subMerchantData: Schema.optionalKey(
      SubMerchantDataSchema.annotate({
        description:
          'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'businessLineIds',
        'description',
        'externalReferenceId',
        'phoneNumber',
        'splitConfiguration',
        'status',
        'subMerchantData',
      ].includes(key),
    ),
  ),
)

export type UpdateStoreRequest = Schema.Schema.Type<typeof UpdateStoreRequestSchema>

export const UploadAndroidAppResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the uploaded Android app.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type UploadAndroidAppResponse = Schema.Schema.Type<typeof UploadAndroidAppResponseSchema>

export const UploadAndroidCertificateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the uploaded Android certificate.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type UploadAndroidCertificateResponse = Schema.Schema.Type<
  typeof UploadAndroidCertificateResponseSchema
>

export const AssetUploadRequestSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description:
      'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
  }),
}).annotate({ description: 'Multipart form data for uploading a single terminal theme asset.' })

export type AssetUploadRequest = Schema.Schema.Type<typeof AssetUploadRequestSchema>

export const CampaignStatusTransitionSchema = Schema.Literals(['activate', 'end'])

export type CampaignStatusTransition = Schema.Schema.Type<typeof CampaignStatusTransitionSchema>

export const ClientCertificateWithChainSchema = Schema.Struct({
  caChain: Schema.Array(Schema.String).annotate({
    description:
      'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
  }),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The unique identifier of the client certificate' }),
  leaf: Schema.String.annotate({
    description: 'Signed client certificate as a Base64-encoded DER string',
  }),
  serialNumber: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Serial number of client certificate' }),
  subjectDN: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
  }),
})

export type ClientCertificateWithChain = Schema.Schema.Type<typeof ClientCertificateWithChainSchema>

export const CertificateSearchResponseSchema = Schema.Struct({
  data: Schema.Array(ClientCertificateWithChainSchema),
})

export type CertificateSearchResponse = Schema.Schema.Type<typeof CertificateSearchResponseSchema>

export const ClientCertificateRequestSchema = Schema.Struct({
  apiCredential: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
  }),
  certificateSigningRequest: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
  }),
})

export type ClientCertificateRequest = Schema.Schema.Type<typeof ClientCertificateRequestSchema>

export const ThemeModeSchema = Schema.Literals(['dark', 'light']).annotate({
  description: 'The terminal display mode. Possible values: **dark**, **light**.',
})

export type ThemeMode = Schema.Schema.Type<typeof ThemeModeSchema>

export const CreateThemeRequestSchema = Schema.Struct({
  mode: ThemeModeSchema.annotate({
    description:
      'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
  }),
}).annotate({ description: 'The request body for creating a new terminal theme.' })

export type CreateThemeRequest = Schema.Schema.Type<typeof CreateThemeRequestSchema>

export const CreateThemeResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the theme. This value is generated by Adyen.',
  }),
  mode: ThemeModeSchema.annotate({
    description: 'The terminal display mode. Possible values: **dark**, **light**.',
  }),
  name: Schema.String.annotate({ description: 'The name of the theme.' }),
}).annotate({ description: 'The response containing the created terminal theme details.' })

export type CreateThemeResponse = Schema.Schema.Type<typeof CreateThemeResponseSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const DisplayTextFieldSchema = Schema.Literals(['causeName', 'nonprofitName'])

export type DisplayTextField = Schema.Schema.Type<typeof DisplayTextFieldSchema>

export const DonationAmountSchema = Schema.Struct({
  amounts: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(3))
    .annotate({
      description:
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    }),
  currencyCode: Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  }),
})

export type DonationAmount = Schema.Schema.Type<typeof DonationAmountSchema>

export const DonationAmountUpdateSchema = Schema.Struct({
  amounts: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(3))
      .annotate({
        description:
          'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
      }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
})

export type DonationAmountUpdate = Schema.Schema.Type<typeof DonationAmountUpdateSchema>

export const DonationFlowSchema = Schema.Literals(['oneStep', 'twoStep'])

export type DonationFlow = Schema.Schema.Type<typeof DonationFlowSchema>

export const DonationTypeSchema = Schema.Literals([
  'roundup',
  'fixedAmounts',
  'fixedAmountsRoundup',
])

export type DonationType = Schema.Schema.Type<typeof DonationTypeSchema>

export const InPersonDonationSettingsResponseSchema = Schema.Struct({
  amounts: Schema.optionalKey(
    Schema.Array(DonationAmountSchema).annotate({
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    }),
  ),
  defaultCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
  displayTextField: Schema.optionalKey(
    DisplayTextFieldSchema.annotate({
      description: 'The text shown on the payment terminal, asking the shopper for a donation.',
    }),
  ),
  donationFlow: Schema.optionalKey(
    DonationFlowSchema.annotate({
      description:
        'The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately.',
    }),
  ),
  donationType: Schema.optionalKey(
    DonationTypeSchema.annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  presentCardTimeoutMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
      }),
  ),
  promptTimeoutMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
      }),
  ),
  storeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type InPersonDonationSettingsResponse = Schema.Schema.Type<
  typeof InPersonDonationSettingsResponseSchema
>

export const DonationCampaignNonprofitCauseSchema = Schema.Struct({
  bannerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to the banner showing the cause that the nonprofit organization supports.',
    }),
  ),
  causeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the cause that the nonprofit supports.',
    }),
  ),
  globalWebsiteUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to the website of the nonprofit organization.',
    }),
  ),
  goals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
    }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to the logo of the nonprofit organization.' }),
  ),
  nonprofitName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the nonprofit organization.' }),
  ),
  termsAndConditionsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to the terms and conditions of the nonprofit organization.',
    }),
  ),
})

export type DonationCampaignNonprofitCause = Schema.Schema.Type<
  typeof DonationCampaignNonprofitCauseSchema
>

export const OnlineDonationSettingsResponseSchema = Schema.Struct({
  amounts: Schema.optionalKey(
    Schema.Array(DonationAmountSchema).annotate({
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    }),
  ),
  defaultCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
  ),
  donationType: Schema.optionalKey(
    DonationTypeSchema.annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  storeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type OnlineDonationSettingsResponse = Schema.Schema.Type<
  typeof OnlineDonationSettingsResponseSchema
>

export const DonationCampaignStatusSchema = Schema.Literals(['active', 'inactive', 'ended'])

export type DonationCampaignStatus = Schema.Schema.Type<typeof DonationCampaignStatusSchema>

export const DonationCampaignSchema = Schema.Struct({
  accountHolderIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    }),
  ),
  activatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
      readOnly: true,
    }),
  ),
  endedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
      readOnly: true,
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The unique identifier of the donation campaign. This value is generated by Adyen.',
    readOnly: true,
  }),
  inPerson: Schema.optionalKey(
    InPersonDonationSettingsResponseSchema.annotate({
      description: 'The settings for in-person donations collected as part of the campaign.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the donation campaign.' }),
  nonprofitCause: DonationCampaignNonprofitCauseSchema.annotate({
    description: 'The nonprofit cause that the campaign supports.',
  }),
  online: Schema.optionalKey(
    OnlineDonationSettingsResponseSchema.annotate({
      description: 'The settings for online donations collected as part of the campaign.',
    }),
  ),
  status: DonationCampaignStatusSchema.annotate({
    description: 'The current status of the donation campaign.',
  }),
})

export type DonationCampaign = Schema.Schema.Type<typeof DonationCampaignSchema>

export const InPersonDonationSettingsSchema = Schema.Struct({
  defaultAmount: Schema.optionalKey(
    DonationAmountSchema.annotate({ description: 'The default amount for donations.' }),
  ),
  displayTextField: DisplayTextFieldSchema.annotate({
    description:
      'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  }),
  donationFlow: DonationFlowSchema.annotate({
    description:
      'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  }),
  donationType: Schema.optionalKey(
    DonationTypeSchema.annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  presentCardTimeoutMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
  ),
  promptTimeoutMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
      }),
  ),
  storeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type InPersonDonationSettings = Schema.Schema.Type<typeof InPersonDonationSettingsSchema>

export const OnlineDonationSettingsSchema = Schema.Struct({
  defaultAmount: Schema.optionalKey(
    DonationAmountSchema.annotate({ description: 'The default amount for donations.' }),
  ),
  donationType: Schema.optionalKey(
    DonationTypeSchema.annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  storeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type OnlineDonationSettings = Schema.Schema.Type<typeof OnlineDonationSettingsSchema>

export const DonationCampaignRequestSchema = Schema.Struct({
  accountHolderIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    }),
  ),
  inPerson: Schema.optionalKey(
    InPersonDonationSettingsSchema.annotate({
      description: 'The settings for in-person donations collected as part of the campaign.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the donation campaign.' }),
  nonprofitCauseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The unique identifier of the nonprofit cause that the campaign supports.',
  }),
  online: Schema.optionalKey(
    OnlineDonationSettingsSchema.annotate({
      description: 'The settings for online donations collected as part of the campaign.',
    }),
  ),
})

export type DonationCampaignRequest = Schema.Schema.Type<typeof DonationCampaignRequestSchema>

export const InPersonDonationSettingsUpdateSchema = Schema.Struct({
  defaultAmount: Schema.optionalKey(
    Schema.Union([DonationAmountUpdateSchema, Schema.Null]).annotate({
      description: 'The default amount for donations.',
    }),
  ),
  displayTextField: Schema.optionalKey(
    DisplayTextFieldSchema.annotate({
      description:
        'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
    }),
  ),
  donationFlow: Schema.optionalKey(
    DonationFlowSchema.annotate({
      description:
        'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
    }),
  ),
  donationType: Schema.optionalKey(
    Schema.Union([DonationTypeSchema, Schema.Null]).annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  presentCardTimeoutMs: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    }),
  ),
  promptTimeoutMs: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    }),
  ),
  storeIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type InPersonDonationSettingsUpdate = Schema.Schema.Type<
  typeof InPersonDonationSettingsUpdateSchema
>

export const OnlineDonationSettingsUpdateSchema = Schema.Struct({
  defaultAmount: Schema.optionalKey(
    Schema.Union([DonationAmountUpdateSchema, Schema.Null]).annotate({
      description: 'The default amount for donations.',
    }),
  ),
  donationType: Schema.optionalKey(
    Schema.Union([DonationTypeSchema, Schema.Null]).annotate({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    }),
  ),
  merchantAccounts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    }),
  ),
  storeIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    }),
  ),
})

export type OnlineDonationSettingsUpdate = Schema.Schema.Type<
  typeof OnlineDonationSettingsUpdateSchema
>

export const DonationCampaignUpdateSchema = Schema.Struct({
  accountHolderIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    }),
  ),
  inPerson: Schema.optionalKey(
    Schema.Union([InPersonDonationSettingsUpdateSchema, Schema.Null]).annotate({
      description: 'The settings for in-person donations collected as part of the campaign.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The name of the donation campaign.' }),
  ),
  online: Schema.optionalKey(
    Schema.Union([OnlineDonationSettingsUpdateSchema, Schema.Null]).annotate({
      description: 'The settings for online donations collected as part of the campaign.',
    }),
  ),
})

export type DonationCampaignUpdate = Schema.Schema.Type<typeof DonationCampaignUpdateSchema>

export const ListDonationCampaignsResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(
    PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
  ),
  campaigns: Schema.optionalKey(
    Schema.Array(DonationCampaignSchema).annotate({
      description: 'The list of donation campaigns.',
    }),
  ),
  itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of items.',
  }),
  pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of pages.',
  }),
})

export type ListDonationCampaignsResponse = Schema.Schema.Type<
  typeof ListDonationCampaignsResponseSchema
>

export const ListNonprofitsRequestSchema = Schema.Struct({
  accountHolderIds: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The unique identifiers of the account holders to be included in a donation campaign.',
    }),
})

export type ListNonprofitsRequest = Schema.Schema.Type<typeof ListNonprofitsRequestSchema>

export const NonprofitCauseSchema = Schema.Struct({
  bannerUrl: Schema.String.annotate({ description: 'The URL to the banner of the cause.' }),
  description: Schema.String.annotate({ description: 'The description of the cause.' }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the cause. This value is generated by Adyen.',
    }),
  ),
  locales: Schema.Array(Schema.String).annotate({
    description:
      'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
  }),
  name: Schema.String.annotate({ description: 'The name of the cause.' }),
})

export type NonprofitCause = Schema.Schema.Type<typeof NonprofitCauseSchema>

export const NonprofitSchema = Schema.Struct({
  causes: Schema.Array(NonprofitCauseSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The causes that the nonprofit supports.' }),
  description: Schema.String.annotate({ description: 'The description of the nonprofit.' }),
  goals: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The goals of the nonprofit.' }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
    }),
  ),
  locales: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    }),
  logoUrl: Schema.String.annotate({ description: 'The URL to the logo of the nonprofit.' }),
  name: Schema.String.annotate({ description: 'The name of the nonprofit.' }),
  regions: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
  termsAndConditionsUrl: Schema.String.annotate({
    description: 'The URL to the terms and conditions of the nonprofit.',
  }),
  website: Schema.String.annotate({ description: 'The URL to the website of the nonprofit.' }),
})

export type Nonprofit = Schema.Schema.Type<typeof NonprofitSchema>

export const ListNonprofitsResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(
    PaginationLinksSchema.annotate({ description: 'Pagination references.' }),
  ),
  itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of items.',
  }),
  nonprofits: Schema.optionalKey(
    Schema.Array(NonprofitSchema).annotate({
      description: 'The supported nonprofit organizations.',
    }),
  ),
  pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of pages.',
  }),
})

export type ListNonprofitsResponse = Schema.Schema.Type<typeof ListNonprofitsResponseSchema>

export const ThemeSummarySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the theme.' }),
  mode: ThemeModeSchema.annotate({
    description: 'The terminal display mode. Possible values: **dark**, **light**.',
  }),
  name: Schema.String.annotate({ description: 'The name of the theme.' }),
}).annotate({ description: 'The summary for a terminal theme in a list response.' })

export type ThemeSummary = Schema.Schema.Type<typeof ThemeSummarySchema>

export const ListThemesResponseSchema = Schema.Struct({
  data: Schema.Array(ThemeSummarySchema).annotate({
    description: 'The list of themes for the requested page.',
  }),
  hasNextPage: Schema.Boolean.annotate({
    description: 'Indicates whether there are more themes after the current page.',
  }),
}).annotate({
  description:
    'The response with the paginated list of terminal themes containing the metadata of the themes.',
})

export type ListThemesResponse = Schema.Schema.Type<typeof ListThemesResponseSchema>

export const ThemeAssetSchema = Schema.Struct({
  model: Schema.String.annotate({
    description:
      'The terminal model that the asset is for. Must be one of the supported terminal models.',
  }),
  type: Schema.String.annotate({
    description:
      'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
  }),
  url: Schema.String.annotate({
    description:
      'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
  }),
}).annotate({ description: 'A single asset within a terminal theme, with a CDN URL.' })

export type ThemeAsset = Schema.Schema.Type<typeof ThemeAssetSchema>

export const ThemeUpdateRequestSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['dark', 'light']).annotate({
      description: 'The terminal display mode. Possible values: **dark**, **light**.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the theme. Must be unique per account within the same company context.',
    }),
  ),
}).annotate({ description: 'The request body for updating the metadata of a terminal theme.' })

export type ThemeUpdateRequest = Schema.Schema.Type<typeof ThemeUpdateRequestSchema>

export const ThemeWithAssetDetailsSchema = Schema.Struct({
  assets: Schema.Array(ThemeAssetSchema).annotate({
    description:
      'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
  }),
  id: Schema.String.annotate({ description: 'The unique identifier of the theme.' }),
  mode: ThemeModeSchema.annotate({
    description: 'The terminal display mode. Possible values: **dark**, **light**.',
  }),
  name: Schema.String.annotate({ description: 'The name of the theme.' }),
}).annotate({
  description: 'The response containing full terminal theme details including asset CDN URLs.',
})

export type ThemeWithAssetDetails = Schema.Schema.Type<typeof ThemeWithAssetDetailsSchema>

export const UpdateThemeResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the theme.' }),
  mode: ThemeModeSchema.annotate({
    description: 'The terminal display mode. Possible values: **dark**, **light**.',
  }),
  name: Schema.String.annotate({ description: 'The name of the theme.' }),
}).annotate({ description: 'The response containing the updated terminal theme details.' })

export type UpdateThemeResponse = Schema.Schema.Type<typeof UpdateThemeResponseSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCompanyResponseSchema),
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const getCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      packageName: Schema.optionalKey(Schema.String),
      versionCode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AndroidAppsResponseSchema),
})

export const postCompaniesCompanyIdAndroidAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  response: Schema.toStandardSchemaV1(UploadAndroidAppResponseSchema),
})

export const getCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AndroidAppSchema),
})

export const patchCompaniesCompanyIdAndroidAppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReprocessAndroidAppResponseSchema),
})

export const getCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      certificateName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AndroidCertificatesResponseSchema),
})

export const postCompaniesCompanyIdAndroidCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  response: Schema.toStandardSchemaV1(UploadAndroidCertificateResponseSchema),
})

export const getCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCompanyApiCredentialsResponseSchema),
})

export const postCompaniesCompanyIdApiCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCompanyApiCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCompanyApiCredentialResponseSchema),
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CompanyApiCredentialSchema),
})

export const patchCompaniesCompanyIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCompanyApiCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(CompanyApiCredentialSchema),
})

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(AllowedOriginsResponseSchema),
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(AllowedOriginSchema),
    response: Schema.toStandardSchemaV1(AllowedOriginSchema),
  })

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        companyId: Schema.String,
        apiCredentialId: Schema.String,
        originId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(AllowedOriginSchema),
  })

export const deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        companyId: Schema.String,
        apiCredentialId: Schema.String,
        originId: Schema.String,
      }),
    ),
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GenerateApiKeyResponseSchema),
  })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema),
  })

export const getCompaniesCompanyIdBillingEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BillingEntitiesResponseSchema),
})

export const getCompaniesCompanyIdMerchantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMerchantResponseSchema),
})

export const getCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingLocationsResponseSchema),
})

export const postCompaniesCompanyIdShippingLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(ShippingLocationSchema),
  response: Schema.toStandardSchemaV1(ShippingLocationSchema),
})

export const getCompaniesCompanyIdTerminalActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExternalTerminalActionsResponseSchema),
})

export const getCompaniesCompanyIdTerminalActionsActionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, actionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ExternalTerminalActionSchema),
})

export const getCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const patchCompaniesCompanyIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  json: Schema.toStandardSchemaV1(LogoSchema),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const getCompaniesCompanyIdTerminalModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalModelsResponseSchema),
})

export const getCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerOrderReference: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrdersResponseSchema),
})

export const postCompaniesCompanyIdTerminalOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalOrderRequestSchema),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const getCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const patchCompaniesCompanyIdTerminalOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminalOrderRequestSchema),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const postCompaniesCompanyIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const getCompaniesCompanyIdTerminalProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      terminalModelId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerminalProductsResponseSchema),
})

export const getCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const patchCompaniesCompanyIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalSettingsSchema),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const getCompaniesCompanyIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCompanyUsersResponseSchema),
})

export const postCompaniesCompanyIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCompanyUserRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCompanyUserResponseSchema),
})

export const getCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, userId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CompanyUserSchema),
})

export const patchCompaniesCompanyIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, userId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCompanyUserRequestSchema),
  response: Schema.toStandardSchemaV1(CompanyUserSchema),
})

export const getCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksResponseSchema),
})

export const postCompaniesCompanyIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCompanyWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
  ),
})

export const patchCompaniesCompanyIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCompanyWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GenerateHmacKeyResponseSchema),
})

export const postCompaniesCompanyIdWebhooksWebhookIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TestCompanyWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(TestWebhookResponseSchema),
})

export const postCompaniesCompanyIdCampaignManagementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(DonationCampaignRequestSchema),
  response: Schema.toStandardSchemaV1(DonationCampaignSchema),
})

export const getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ companyId: Schema.String, accountHolderId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(Schema.String),
        pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListDonationCampaignsResponseSchema),
  })

export const deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
  ),
})

export const patchCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DonationCampaignUpdateSchema),
  response: Schema.toStandardSchemaV1(DonationCampaignSchema),
})

export const postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        companyId: Schema.String,
        donationCampaignId: Schema.String,
        status: CampaignStatusTransitionSchema,
      }),
    ),
    response: Schema.toStandardSchemaV1(DonationCampaignSchema),
  })

export const getCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The unique identifier of the company account.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificateSearchResponseSchema),
})

export const postCompaniesCompanyIdClientCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The unique identifier of the company account.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientCertificateRequestSchema),
  response: Schema.toStandardSchemaV1(ClientCertificateWithChainSchema),
})

export const postCompaniesCompanyIdNonprofitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerm: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      goal: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ListNonprofitsRequestSchema),
  response: Schema.toStandardSchemaV1(ListNonprofitsResponseSchema),
})

export const getCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListThemesResponseSchema),
})

export const postCompaniesCompanyIdTerminalThemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateThemeRequestSchema),
  response: Schema.toStandardSchemaV1(CreateThemeResponseSchema),
})

export const postCompaniesCompanyIdTerminalThemesUnapplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })),
})

export const getCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ThemeWithAssetDetailsSchema),
})

export const deleteCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
})

export const patchCompaniesCompanyIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ThemeUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateThemeResponseSchema),
})

export const postCompaniesCompanyIdTerminalThemesIdApplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
  form: Schema.toStandardSchemaV1(AssetUploadRequestSchema),
  response: Schema.toStandardSchemaV1(ThemeAssetSchema),
})

export const deleteCompaniesCompanyIdTerminalThemesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
})

export const postCompaniesCompanyIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
  form: Schema.toStandardSchemaV1(AssetUploadRequestSchema),
  response: Schema.toStandardSchemaV1(ThemeAssetSchema),
})

export const getMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MeApiCredentialSchema),
})

export const getMeAllowedOriginsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AllowedOriginsResponseSchema),
})

export const postMeAllowedOriginsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAllowedOriginRequestSchema),
  response: Schema.toStandardSchemaV1(AllowedOriginSchema),
})

export const getMeAllowedOriginsOriginIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String })),
  response: Schema.toStandardSchemaV1(AllowedOriginSchema),
})

export const deleteMeAllowedOriginsOriginIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String })),
})

export const postMeGenerateClientKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema),
})

export const getMerchantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMerchantResponseSchema),
})

export const postMerchantsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateMerchantRequestSchema),
  response: Schema.toStandardSchemaV1(CreateMerchantResponseSchema),
})

export const getMerchantsMerchantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(MerchantSchema),
})

export const postMerchantsMerchantIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(RequestActivationResponseSchema),
})

export const getMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMerchantApiCredentialsResponseSchema),
})

export const postMerchantsMerchantIdApiCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMerchantApiCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(CreateApiCredentialResponseSchema),
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApiCredentialSchema),
})

export const patchMerchantsMerchantIdApiCredentialsApiCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMerchantApiCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(ApiCredentialSchema),
})

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(AllowedOriginsResponseSchema),
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(AllowedOriginSchema),
    response: Schema.toStandardSchemaV1(AllowedOriginSchema),
  })

export const getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        apiCredentialId: Schema.String,
        originId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(AllowedOriginSchema),
  })

export const deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        apiCredentialId: Schema.String,
        originId: Schema.String,
      }),
    ),
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GenerateApiKeyResponseSchema),
  })

export const postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema),
  })

export const getMerchantsMerchantIdBillingEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BillingEntitiesResponseSchema),
})

export const getMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(Schema.String),
      businessLineId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentMethodResponseSchema),
})

export const postMerchantsMerchantIdPaymentMethodSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(PaymentMethodSetupInfoSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePaymentMethodInfoSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ApplePayInfoSchema),
  })

export const getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ApplePayResponseInfoSchema),
  })

export const getMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(PayoutSettingsResponseSchema),
})

export const postMerchantsMerchantIdPayoutSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(PayoutSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(PayoutSettingsSchema),
})

export const getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PayoutSettingsSchema),
})

export const deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
  ),
})

export const patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePayoutSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(PayoutSettingsSchema),
})

export const getMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingLocationsResponseSchema),
})

export const postMerchantsMerchantIdShippingLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(ShippingLocationSchema),
  response: Schema.toStandardSchemaV1(ShippingLocationSchema),
})

export const getMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(SplitConfigurationListSchema),
})

export const postMerchantsMerchantIdSplitConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
})

export const getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
})

export const postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SplitConfigurationRuleSchema),
  response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
})

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(UpdateSplitConfigurationRequestSchema),
    response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  },
)

export const deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        splitConfigurationId: Schema.String,
        ruleId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        splitConfigurationId: Schema.String,
        ruleId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateSplitConfigurationRuleRequestSchema),
    response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  })

export const patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        splitConfigurationId: Schema.String,
        ruleId: Schema.String,
        splitLogicId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateSplitConfigurationLogicRequestSchema),
    response: Schema.toStandardSchemaV1(SplitConfigurationSchema),
  })

export const getMerchantsMerchantIdStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      reference: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStoresResponseSchema),
})

export const postMerchantsMerchantIdStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(StoreCreationRequestSchema),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const getMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const patchMerchantsMerchantIdStoresReferenceTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  json: Schema.toStandardSchemaV1(LogoSchema),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const getMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const patchMerchantsMerchantIdStoresReferenceTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminalSettingsSchema),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const getMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, storeId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const patchMerchantsMerchantIdStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, storeId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateStoreRequestSchema),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const getMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const patchMerchantsMerchantIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  json: Schema.toStandardSchemaV1(LogoSchema),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const getMerchantsMerchantIdTerminalModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalModelsResponseSchema),
})

export const getMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerOrderReference: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrdersResponseSchema),
})

export const postMerchantsMerchantIdTerminalOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalOrderRequestSchema),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const getMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const patchMerchantsMerchantIdTerminalOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminalOrderRequestSchema),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const postMerchantsMerchantIdTerminalOrdersOrderIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TerminalOrderSchema),
})

export const getMerchantsMerchantIdTerminalProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      terminalModelId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerminalProductsResponseSchema),
})

export const getMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const patchMerchantsMerchantIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalSettingsSchema),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const getMerchantsMerchantIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMerchantUsersResponseSchema),
})

export const postMerchantsMerchantIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMerchantUserRequestSchema),
  response: Schema.toStandardSchemaV1(CreateUserResponseSchema),
})

export const getMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, userId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchMerchantsMerchantIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, userId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMerchantUserRequestSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksResponseSchema),
})

export const postMerchantsMerchantIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMerchantWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
  ),
})

export const patchMerchantsMerchantIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMerchantWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GenerateHmacKeyResponseSchema),
})

export const postMerchantsMerchantIdWebhooksWebhookIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TestWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(TestWebhookResponseSchema),
})

export const getMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListThemesResponseSchema),
})

export const postMerchantsMerchantIdTerminalThemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateThemeRequestSchema),
  response: Schema.toStandardSchemaV1(CreateThemeResponseSchema),
})

export const postMerchantsMerchantIdTerminalThemesUnapplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
})

export const getMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ThemeWithAssetDetailsSchema),
})

export const deleteMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
})

export const patchMerchantsMerchantIdTerminalThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(ThemeUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateThemeResponseSchema),
})

export const postMerchantsMerchantIdTerminalThemesIdApplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
  form: Schema.toStandardSchemaV1(AssetUploadRequestSchema),
  response: Schema.toStandardSchemaV1(ThemeAssetSchema),
})

export const deleteMerchantsMerchantIdTerminalThemesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
})

export const postMerchantsMerchantIdTerminalThemesIdAssetsReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: Schema.Literals([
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
  ),
  form: Schema.toStandardSchemaV1(AssetUploadRequestSchema),
  response: Schema.toStandardSchemaV1(ThemeAssetSchema),
})

export const getStoresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      reference: Schema.optionalKey(Schema.String),
      merchantId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStoresResponseSchema),
})

export const postStoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StoreCreationWithMerchantCodeRequestSchema),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const getStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const patchStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateStoreRequestSchema),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const getStoresStoreIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const patchStoresStoreIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  json: Schema.toStandardSchemaV1(LogoSchema),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const getStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const patchStoresStoreIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalSettingsSchema),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const postStoresStoreIdTerminalThemesUnapplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })),
})

export const postStoresStoreIdTerminalThemesIdApplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String, id: Schema.String })),
})

export const getTerminalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchQuery: Schema.optionalKey(Schema.String),
      otpQuery: Schema.optionalKey(Schema.String),
      countries: Schema.optionalKey(Schema.String),
      merchantIds: Schema.optionalKey(Schema.String),
      storeIds: Schema.optionalKey(Schema.String),
      brandModels: Schema.optionalKey(Schema.String),
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTerminalsResponseSchema),
})

export const postTerminalsScheduleActionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScheduleTerminalActionsRequestSchema),
  response: Schema.toStandardSchemaV1(ScheduleTerminalActionsResponseSchema),
})

export const postTerminalsTerminalIdReassignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalReassignmentRequestSchema),
})

export const getTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const patchTerminalsTerminalIdTerminalLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
  json: Schema.toStandardSchemaV1(LogoSchema),
  response: Schema.toStandardSchemaV1(LogoSchema),
})

export const getTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const patchTerminalsTerminalIdTerminalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
  json: Schema.toStandardSchemaV1(TerminalSettingsSchema),
  response: Schema.toStandardSchemaV1(TerminalSettingsSchema),
})

export const postTerminalsTerminalIdTerminalThemesUnapplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })),
})

export const postTerminalsTerminalIdTerminalThemesIdApplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String, id: Schema.String })),
})
