import { Schema, SchemaTransformation } from 'effect'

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BinDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    issuerCountry: Schema.optionalKey(
      Schema.String.annotate({ description: 'The country where the card was issued.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issuerCountry'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BinDetail' })

export type BinDetail = Schema.Schema.Type<typeof BinDetailSchema>

export const CardBinSchema = Schema.StructWithRest(
  Schema.Struct({
    bin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first 6 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    commercial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, it indicates a commercial card. Enable this field via merchant account settings.',
      }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
      }),
    ),
    fundsAvailability: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    issuerBin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first 8 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    issuingBank: Schema.optionalKey(
      Schema.String.annotate({ description: 'The issuing bank of the card.' }),
    ),
    issuingCountry: Schema.optionalKey(
      Schema.String.annotate({ description: 'The country where the card was issued from.' }),
    ),
    issuingCurrency: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency of the card.' }),
    ),
    paymentMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The payment method associated with the card (e.g. visa, mc, or amex).',
      }),
    ),
    payoutEligible: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last four digits of the card number.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bin',
          'commercial',
          'fundingSource',
          'fundsAvailability',
          'issuerBin',
          'issuingBank',
          'issuingCountry',
          'issuingCurrency',
          'paymentMethod',
          'payoutEligible',
          'summary',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CardBin' })

export type CardBin = Schema.Schema.Type<typeof CardBinSchema>

export const CostEstimateAssumptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    assume3DSecureAuthenticated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, the cardholder is expected to successfully authorise via 3D Secure.',
      }),
    ),
    assumeLevel3Data: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, the transaction is expected to have valid Level 3 data.',
      }),
    ),
    installments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'If not zero, the number of installments.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['assume3DSecureAuthenticated', 'assumeLevel3Data', 'installments'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CostEstimateAssumptions' })

export type CostEstimateAssumptions = Schema.Schema.Type<typeof CostEstimateAssumptionsSchema>

export const MerchantDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    countryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
      }),
    ),
    enrolledIn3DSecure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['countryCode', 'enrolledIn3DSecure', 'mcc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MerchantDetails' })

export type MerchantDetails = Schema.Schema.Type<typeof MerchantDetailsSchema>

export const RecurringSchema = Schema.StructWithRest(
  Schema.Struct({
    contract: Schema.optionalKey(
      Schema.Literals([
        'ONECLICK',
        'ONECLICK,RECURRING',
        'RECURRING',
        'PAYOUT',
        'EXTERNAL',
      ]).annotate({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      }),
    ),
    recurringDetailName: Schema.optionalKey(
      Schema.String.annotate({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Schema.optionalKey(
      Schema.Literals([
        'VISATOKENSERVICE',
        'MCTOKENSERVICE',
        'AMEXTOKENSERVICE',
        'TOKEN_SHARING',
      ]).annotate({ description: 'The name of the token service.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'contract',
          'recurringDetailName',
          'recurringExpiry',
          'recurringFrequency',
          'tokenService',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Recurring' })

export type Recurring = Schema.Schema.Type<typeof RecurringSchema>

export const CostEstimateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description: 'The transaction amount used as a base for the cost estimation.',
    }),
    assumptions: Schema.optionalKey(
      CostEstimateAssumptionsSchema.annotate({
        description:
          'Assumptions made for the expected characteristics of the transaction, for which the charges are being estimated.',
      }),
    ),
    cardNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 19, {
          expected: 'a string of at most 19 characters',
        }),
      ).annotate({
        description:
          'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    merchantDetails: Schema.optionalKey(
      MerchantDetailsSchema.annotate({
        description:
          "Additional data for merchants who don't use Adyen as the payment authorisation gateway.",
      }),
    ),
    recurring: Schema.optionalKey(
      RecurringSchema.annotate({
        description:
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/online-payments/tokenization).',
      }),
    ),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'assumptions',
          'cardNumber',
          'encryptedCardNumber',
          'merchantAccount',
          'merchantDetails',
          'recurring',
          'selectedRecurringDetailReference',
          'shopperInteraction',
          'shopperReference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CostEstimateRequest' })

export type CostEstimateRequest = Schema.Schema.Type<typeof CostEstimateRequestSchema>

export const CostEstimateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    cardBin: Schema.optionalKey(CardBinSchema.annotate({ description: 'Card BIN details.' })),
    costEstimateAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The estimated cost (scheme fee + interchange) in the settlement currency. If the settlement currency cannot be determined, the fee in EUR is returned.',
      }),
    ),
    costEstimateReference: Schema.optionalKey(
      Schema.String.annotate({
        description: "Adyen's 16-character reference associated with the request.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The result of the cost estimation.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cardBin', 'costEstimateAmount', 'costEstimateReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CostEstimateResponse' })

export type CostEstimateResponse = Schema.Schema.Type<typeof CostEstimateResponseSchema>

export const DSPublicKeyDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(Schema.String.annotate({ description: 'Card brand.' })),
    directoryServerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Directory Server (DS) identifier.' }),
    ),
    fromSDKVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
      }),
    ),
    publicKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
      }),
    ),
    rootCertificates: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['brand', 'directoryServerId', 'fromSDKVersion', 'publicKey', 'rootCertificates'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'DSPublicKeyDetail' })

export type DSPublicKeyDetail = Schema.Schema.Type<typeof DSPublicKeyDetailSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalData', 'errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const ThreeDS2CardRangeDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    acsInfoInd: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
      }),
    ),
    brandCode: Schema.optionalKey(Schema.String.annotate({ description: 'Card brand.' })),
    endRange: Schema.optionalKey(Schema.String.annotate({ description: 'BIN end range.' })),
    startRange: Schema.optionalKey(Schema.String.annotate({ description: 'BIN start range.' })),
    threeDS2Versions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Supported 3D Secure protocol versions',
      }),
    ),
    threeDSMethodURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acsInfoInd',
          'brandCode',
          'endRange',
          'startRange',
          'threeDS2Versions',
          'threeDSMethodURL',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDS2CardRangeDetail' })

export type ThreeDS2CardRangeDetail = Schema.Schema.Type<typeof ThreeDS2CardRangeDetailSchema>

export const ThreeDSAvailabilityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    brands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of brands.' }),
    ),
    cardNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Card number or BIN.' })),
    merchantAccount: Schema.String.annotate({ description: 'The merchant account identifier.' }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A recurring detail reference corresponding to a card.',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'brands',
          'cardNumber',
          'merchantAccount',
          'recurringDetailReference',
          'shopperReference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDSAvailabilityRequest' })

export type ThreeDSAvailabilityRequest = Schema.Schema.Type<typeof ThreeDSAvailabilityRequestSchema>

export const ThreeDSAvailabilityResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    binDetails: Schema.optionalKey(BinDetailSchema.annotate({ description: 'Bin Group Details' })),
    dsPublicKeys: Schema.optionalKey(
      Schema.Array(DSPublicKeyDetailSchema).annotate({
        description: 'List of Directory Server (DS) public keys.',
      }),
    ),
    threeDS1Supported: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicator if 3D Secure 1 is supported.' }),
    ),
    threeDS2CardRangeDetails: Schema.optionalKey(
      Schema.Array(ThreeDS2CardRangeDetailSchema).annotate({
        description: 'List of brand and card range pairs.',
      }),
    ),
    threeDS2supported: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicator if 3D Secure 2 is supported.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'binDetails',
          'dsPublicKeys',
          'threeDS1Supported',
          'threeDS2CardRangeDetails',
          'threeDS2supported',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDSAvailabilityResponse' })

export type ThreeDSAvailabilityResponse = Schema.Schema.Type<
  typeof ThreeDSAvailabilityResponseSchema
>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const Generic400Example = {
  summary: 'Response code 400. Bad Request.',
  value: { status: 400, errorCode: '702', message: 'Unexpected input: I', errorType: 'validation' },
}
export const PostGet3dsAvailabilityGet3dsAvailabilityExample = {
  summary: 'Get 3D Secure availability',
  description: 'Example request to check 3D Secure availability',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', cardNumber: '4111111111111111' },
}
export const PostGet3dsAvailabilityGet3dsAvailability200Example = {
  summary: "Example response for request 'get3dsAvailability'",
  value: { threeDS1Supported: true, threeDS2CardRangeDetails: [], threeDS2supported: false },
}
export const PostGetCostEstimateGetCostEstimateExample = {
  summary: 'Estimate the transaction cost',
  description: 'Example request to get the estimated cost of a transaction',
  value: {
    amount: { value: 1234, currency: 'EUR' },
    assumptions: { assumeLevel3Data: true, assume3DSecureAuthenticated: true },
    cardNumber: '5101180000000007',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantDetails: { countryCode: 'NL', mcc: '7411', enrolledIn3DSecure: true },
    shopperInteraction: 'Ecommerce',
  },
}
export const PostGetCostEstimateGetCostEstimate200Example = {
  summary: "Example response for request 'getCostEstimate'",
  value: { costEstimateAmount: { currency: 'EUR', value: 12 }, resultCode: 'Success' },
}
export const PostGetCostEstimateGetCostEstimateEncryptedCardExample = {
  summary: 'Estimate the transaction cost using an encrypted card number',
  description: 'Example request to get the estimated cost of a transaction',
  value: {
    amount: { value: 1234, currency: 'EUR' },
    assumptions: { assumeLevel3Data: true, assume3DSecureAuthenticated: true },
    encryptedCardNumber: 'test_5101180000000007',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantDetails: { countryCode: 'NL', mcc: '7411', enrolledIn3DSecure: true },
    shopperInteraction: 'Ecommerce',
  },
}
export const PostGetCostEstimateGetCostEstimateEncryptedCard200Example = {
  summary: "Example response for request 'getCostEstimateEncryptedCard'",
  value: { costEstimateAmount: { currency: 'EUR', value: 12 }, resultCode: 'Success' },
}
export const PostGetCostEstimateGetCostEstimateMinimalExample = {
  summary: 'Estimate the transaction cost (minimal)',
  description: 'Example request to get the estimated cost of a transaction with minimum details',
  value: {
    amount: { value: 1234, currency: 'EUR' },
    cardNumber: '5101180000000007',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostGetCostEstimateGetCostEstimateMinimal200Example = {
  summary: "Example response for request 'getCostEstimateMinimal'",
  value: { costEstimateAmount: { currency: 'EUR', value: 12 }, resultCode: 'Success' },
}
export const PostGetCostEstimateGetCostEstimateMinimal3DSExample = {
  summary: 'Estimate the transaction cost (minimal with 3DSecure)',
  description:
    'Example request to get the estimated cost of a 3D Secure transaction with minimum details',
  value: {
    amount: { value: 1234, currency: 'EUR' },
    assumptions: { assumeLevel3Data: true, assume3DSecureAuthenticated: true },
    cardNumber: '5101180000000007',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostGetCostEstimateGetCostEstimateMinimal3DS200Example = {
  summary: "Example response for request 'getCostEstimateMinimal3DS'",
  value: { costEstimateAmount: { currency: 'EUR', value: 12 }, resultCode: 'Success' },
}
export const PostGetCostEstimateGetCostEstimateRecurringContractExample = {
  summary: 'Estimate the transaction cost (recurring contract)',
  description: 'Example request to get the estimated cost of a recurring transaction',
  value: {
    amount: { value: 1234, currency: 'EUR' },
    assumptions: { assumeLevel3Data: true, assume3DSecureAuthenticated: true },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantDetails: { countryCode: 'NL', mcc: '7411', enrolledIn3DSecure: true },
    selectedRecurringDetailReference: '1234567890123456',
    shopperInteraction: 'Ecommerce',
    shopperReference: '123456',
  },
}
