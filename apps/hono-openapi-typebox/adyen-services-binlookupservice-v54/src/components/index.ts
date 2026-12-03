import { Type, type Static } from 'typebox'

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

export const BinDetailSchema = Type.Object(
  {
    issuerCountry: Type.Optional(
      Type.String({ description: 'The country where the card was issued.' }),
    ),
  },
  { ref: 'BinDetail', additionalProperties: false },
)

export type BinDetail = Static<typeof BinDetailSchema>

export const CardBinSchema = Type.Object(
  {
    bin: Type.Optional(
      Type.String({
        description:
          'The first 6 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    commercial: Type.Optional(
      Type.Boolean({
        description:
          'If true, it indicates a commercial card. Enable this field via merchant account settings.',
      }),
    ),
    fundingSource: Type.Optional(
      Type.String({
        description:
          'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
      }),
    ),
    fundsAvailability: Type.Optional(
      Type.String({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    issuerBin: Type.Optional(
      Type.String({
        description:
          'The first 8 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    issuingBank: Type.Optional(Type.String({ description: 'The issuing bank of the card.' })),
    issuingCountry: Type.Optional(
      Type.String({ description: 'The country where the card was issued from.' }),
    ),
    issuingCurrency: Type.Optional(Type.String({ description: 'The currency of the card.' })),
    paymentMethod: Type.Optional(
      Type.String({
        description: 'The payment method associated with the card (e.g. visa, mc, or amex).',
      }),
    ),
    payoutEligible: Type.Optional(
      Type.String({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'The last four digits of the card number.' }),
    ),
  },
  { ref: 'CardBin', additionalProperties: false },
)

export type CardBin = Static<typeof CardBinSchema>

export const CostEstimateAssumptionsSchema = Type.Object(
  {
    assume3DSecureAuthenticated: Type.Optional(
      Type.Boolean({
        description: 'If true, the cardholder is expected to successfully authorise via 3D Secure.',
      }),
    ),
    assumeLevel3Data: Type.Optional(
      Type.Boolean({
        description: 'If true, the transaction is expected to have valid Level 3 data.',
      }),
    ),
    installments: Type.Optional(
      Type.Integer({ description: 'If not zero, the number of installments.' }),
    ),
  },
  { ref: 'CostEstimateAssumptions', additionalProperties: false },
)

export type CostEstimateAssumptions = Static<typeof CostEstimateAssumptionsSchema>

export const MerchantDetailsSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
      }),
    ),
    enrolledIn3DSecure: Type.Optional(
      Type.Boolean({
        description:
          'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
      }),
    ),
  },
  { ref: 'MerchantDetails', additionalProperties: false },
)

export type MerchantDetails = Static<typeof MerchantDetailsSchema>

export const RecurringSchema = Type.Object(
  {
    contract: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONECLICK'),
          Type.Literal('ONECLICK,RECURRING'),
          Type.Literal('RECURRING'),
          Type.Literal('PAYOUT'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description:
            'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        },
      ),
    ),
    recurringDetailName: Type.Optional(
      Type.String({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISATOKENSERVICE'),
          Type.Literal('MCTOKENSERVICE'),
          Type.Literal('AMEXTOKENSERVICE'),
          Type.Literal('TOKEN_SHARING'),
        ],
        { description: 'The name of the token service.' },
      ),
    ),
  },
  { ref: 'Recurring', additionalProperties: false },
)

export type Recurring = Static<typeof RecurringSchema>

export const CostEstimateRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    assumptions: Type.Optional(CostEstimateAssumptionsSchema),
    cardNumber: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    encryptedCardNumber: Type.Optional(
      Type.String({
        description:
          'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    merchantDetails: Type.Optional(MerchantDetailsSchema),
    recurring: Type.Optional(RecurringSchema),
    selectedRecurringDetailReference: Type.Optional(
      Type.String({
        description:
          'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
  },
  { ref: 'CostEstimateRequest', additionalProperties: false },
)

export type CostEstimateRequest = Static<typeof CostEstimateRequestSchema>

export const CostEstimateResponseSchema = Type.Object(
  {
    cardBin: Type.Optional(CardBinSchema),
    costEstimateAmount: Type.Optional(AmountSchema),
    costEstimateReference: Type.Optional(
      Type.String({ description: "Adyen's 16-character reference associated with the request." }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result of the cost estimation.' })),
  },
  { ref: 'CostEstimateResponse', additionalProperties: false },
)

export type CostEstimateResponse = Static<typeof CostEstimateResponseSchema>

export const DSPublicKeyDetailSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Card brand.' })),
    directoryServerId: Type.Optional(
      Type.String({ description: 'Directory Server (DS) identifier.' }),
    ),
    fromSDKVersion: Type.Optional(
      Type.String({
        description:
          'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
      }),
    ),
    publicKey: Type.Optional(
      Type.String({
        description:
          'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
      }),
    ),
    rootCertificates: Type.Optional(
      Type.String({
        description:
          'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
      }),
    ),
  },
  { ref: 'DSPublicKeyDetail', additionalProperties: false },
)

export type DSPublicKeyDetail = Static<typeof DSPublicKeyDetailSchema>

export const ServiceErrorSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const ThreeDS2CardRangeDetailSchema = Type.Object(
  {
    acsInfoInd: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
      }),
    ),
    brandCode: Type.Optional(Type.String({ description: 'Card brand.' })),
    endRange: Type.Optional(Type.String({ description: 'BIN end range.' })),
    startRange: Type.Optional(Type.String({ description: 'BIN start range.' })),
    threeDS2Versions: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported 3D Secure protocol versions' }),
    ),
    threeDSMethodURL: Type.Optional(
      Type.String({
        description:
          'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
      }),
    ),
  },
  { ref: 'ThreeDS2CardRangeDetail', additionalProperties: false },
)

export type ThreeDS2CardRangeDetail = Static<typeof ThreeDS2CardRangeDetailSchema>

export const ThreeDSAvailabilityRequestSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    brands: Type.Optional(Type.Array(Type.String(), { description: 'List of brands.' })),
    cardNumber: Type.Optional(Type.String({ description: 'Card number or BIN.' })),
    merchantAccount: Type.String({ description: 'The merchant account identifier.' }),
    recurringDetailReference: Type.Optional(
      Type.String({ description: 'A recurring detail reference corresponding to a card.' }),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      }),
    ),
  },
  { ref: 'ThreeDSAvailabilityRequest', additionalProperties: false },
)

export type ThreeDSAvailabilityRequest = Static<typeof ThreeDSAvailabilityRequestSchema>

export const ThreeDSAvailabilityResponseSchema = Type.Object(
  {
    binDetails: Type.Optional(BinDetailSchema),
    dsPublicKeys: Type.Optional(
      Type.Array(DSPublicKeyDetailSchema, {
        description: 'List of Directory Server (DS) public keys.',
      }),
    ),
    threeDS1Supported: Type.Optional(
      Type.Boolean({ description: 'Indicator if 3D Secure 1 is supported.' }),
    ),
    threeDS2CardRangeDetails: Type.Optional(
      Type.Array(ThreeDS2CardRangeDetailSchema, {
        description: 'List of brand and card range pairs.',
      }),
    ),
    threeDS2supported: Type.Optional(
      Type.Boolean({ description: 'Indicator if 3D Secure 2 is supported.' }),
    ),
  },
  { ref: 'ThreeDSAvailabilityResponse', additionalProperties: false },
)

export type ThreeDSAvailabilityResponse = Static<typeof ThreeDSAvailabilityResponseSchema>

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
