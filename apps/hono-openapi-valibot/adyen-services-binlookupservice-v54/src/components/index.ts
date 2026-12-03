import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const BinDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      issuerCountry: v.pipe(v.string(), v.description('The country where the card was issued.')),
    }),
  ),
  v.metadata({ ref: 'BinDetail' }),
)

export type BinDetail = v.InferOutput<typeof BinDetailSchema>

export const CardBinSchema = v.pipe(
  v.partial(
    v.strictObject({
      bin: v.pipe(
        v.string(),
        v.description(
          'The first 6 digit of the card number. Enable this field via merchant account settings.',
        ),
      ),
      commercial: v.pipe(
        v.boolean(),
        v.description(
          'If true, it indicates a commercial card. Enable this field via merchant account settings.',
        ),
      ),
      fundingSource: v.pipe(
        v.string(),
        v.description(
          'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
        ),
      ),
      fundsAvailability: v.pipe(
        v.string(),
        v.description(
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
        ),
      ),
      issuerBin: v.pipe(
        v.string(),
        v.description(
          'The first 8 digit of the card number. Enable this field via merchant account settings.',
        ),
      ),
      issuingBank: v.pipe(v.string(), v.description('The issuing bank of the card.')),
      issuingCountry: v.pipe(
        v.string(),
        v.description('The country where the card was issued from.'),
      ),
      issuingCurrency: v.pipe(v.string(), v.description('The currency of the card.')),
      paymentMethod: v.pipe(
        v.string(),
        v.description('The payment method associated with the card (e.g. visa, mc, or amex).'),
      ),
      payoutEligible: v.pipe(
        v.string(),
        v.description(
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
        ),
      ),
      summary: v.pipe(v.string(), v.description('The last four digits of the card number.')),
    }),
  ),
  v.metadata({ ref: 'CardBin' }),
)

export type CardBin = v.InferOutput<typeof CardBinSchema>

export const CostEstimateAssumptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      assume3DSecureAuthenticated: v.pipe(
        v.boolean(),
        v.description(
          'If true, the cardholder is expected to successfully authorise via 3D Secure.',
        ),
      ),
      assumeLevel3Data: v.pipe(
        v.boolean(),
        v.description('If true, the transaction is expected to have valid Level 3 data.'),
      ),
      installments: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('If not zero, the number of installments.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CostEstimateAssumptions' }),
)

export type CostEstimateAssumptions = v.InferOutput<typeof CostEstimateAssumptionsSchema>

export const MerchantDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      countryCode: v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description(
          "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
        ),
      ),
      enrolledIn3DSecure: v.pipe(
        v.boolean(),
        v.description(
          'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
        ),
      ),
      mcc: v.pipe(
        v.string(),
        v.description(
          'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MerchantDetails' }),
)

export type MerchantDetails = v.InferOutput<typeof MerchantDetailsSchema>

export const RecurringSchema = v.pipe(
  v.partial(
    v.strictObject({
      contract: v.pipe(
        v.picklist(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL']),
        v.description(
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        ),
      ),
      recurringDetailName: v.pipe(v.string(), v.description('A descriptive name for this detail.')),
      recurringExpiry: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
        ),
      ),
      recurringFrequency: v.pipe(
        v.string(),
        v.description('Minimum number of days between authorisations. Only for 3D Secure 2.'),
      ),
      tokenService: v.pipe(
        v.picklist(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING']),
        v.description('The name of the token service.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Recurring' }),
)

export type Recurring = v.InferOutput<typeof RecurringSchema>

export const CostEstimateRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description('The transaction amount used as a base for the cost estimation.'),
    ),
    assumptions: v.optional(
      v.pipe(
        CostEstimateAssumptionsSchema,
        v.description(
          'Assumptions made for the expected characteristics of the transaction, for which the charges are being estimated.',
        ),
      ),
    ),
    cardNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
        v.description(
          'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
        ),
      ),
    ),
    encryptedCardNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier you want to process the (transaction) request with.',
      ),
    ),
    merchantDetails: v.optional(
      v.pipe(
        MerchantDetailsSchema,
        v.description(
          "Additional data for merchants who don't use Adyen as the payment authorisation gateway.",
        ),
      ),
    ),
    recurring: v.optional(
      v.pipe(
        RecurringSchema,
        v.description(
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/online-payments/tokenization).',
        ),
      ),
    ),
    selectedRecurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
        ),
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CostEstimateRequest' }),
)

export type CostEstimateRequest = v.InferOutput<typeof CostEstimateRequestSchema>

export const CostEstimateResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      cardBin: v.pipe(CardBinSchema, v.description('Card BIN details.')),
      costEstimateAmount: v.pipe(
        AmountSchema,
        v.description(
          'The estimated cost (scheme fee + interchange) in the settlement currency. If the settlement currency cannot be determined, the fee in EUR is returned.',
        ),
      ),
      costEstimateReference: v.pipe(
        v.string(),
        v.description("Adyen's 16-character reference associated with the request."),
      ),
      resultCode: v.pipe(v.string(), v.description('The result of the cost estimation.')),
    }),
  ),
  v.metadata({ ref: 'CostEstimateResponse' }),
)

export type CostEstimateResponse = v.InferOutput<typeof CostEstimateResponseSchema>

export const DSPublicKeyDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      brand: v.pipe(v.string(), v.description('Card brand.')),
      directoryServerId: v.pipe(v.string(), v.description('Directory Server (DS) identifier.')),
      fromSDKVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
        ),
      ),
      publicKey: v.pipe(
        v.string(),
        v.description(
          'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
        ),
      ),
      rootCertificates: v.pipe(
        v.string(),
        v.description(
          'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DSPublicKeyDetail' }),
)

export type DSPublicKeyDetail = v.InferOutput<typeof DSPublicKeyDetailSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const ThreeDS2CardRangeDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      acsInfoInd: v.pipe(
        v.array(v.string()),
        v.description(
          'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
        ),
      ),
      brandCode: v.pipe(v.string(), v.description('Card brand.')),
      endRange: v.pipe(v.string(), v.description('BIN end range.')),
      startRange: v.pipe(v.string(), v.description('BIN start range.')),
      threeDS2Versions: v.pipe(
        v.array(v.string()),
        v.description('Supported 3D Secure protocol versions'),
      ),
      threeDSMethodURL: v.pipe(
        v.string(),
        v.description(
          'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDS2CardRangeDetail' }),
)

export type ThreeDS2CardRangeDetail = v.InferOutput<typeof ThreeDS2CardRangeDetailSchema>

export const ThreeDSAvailabilityRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    brands: v.optional(v.pipe(v.array(v.string()), v.description('List of brands.'))),
    cardNumber: v.optional(v.pipe(v.string(), v.description('Card number or BIN.'))),
    merchantAccount: v.pipe(v.string(), v.description('The merchant account identifier.')),
    recurringDetailReference: v.optional(
      v.pipe(v.string(), v.description('A recurring detail reference corresponding to a card.')),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ThreeDSAvailabilityRequest' }),
)

export type ThreeDSAvailabilityRequest = v.InferOutput<typeof ThreeDSAvailabilityRequestSchema>

export const ThreeDSAvailabilityResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      binDetails: v.pipe(BinDetailSchema, v.description('Bin Group Details')),
      dsPublicKeys: v.pipe(
        v.array(DSPublicKeyDetailSchema),
        v.description('List of Directory Server (DS) public keys.'),
      ),
      threeDS1Supported: v.pipe(
        v.boolean(),
        v.description('Indicator if 3D Secure 1 is supported.'),
      ),
      threeDS2CardRangeDetails: v.pipe(
        v.array(ThreeDS2CardRangeDetailSchema),
        v.description('List of brand and card range pairs.'),
      ),
      threeDS2supported: v.pipe(
        v.boolean(),
        v.description('Indicator if 3D Secure 2 is supported.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSAvailabilityResponse' }),
)

export type ThreeDSAvailabilityResponse = v.InferOutput<typeof ThreeDSAvailabilityResponseSchema>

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
