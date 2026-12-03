import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Amount' })

export type Amount = typeof AmountSchema.infer

export const BinDetailSchema = type({
  'issuerCountry?': type('string').describe('The country where the card was issued.'),
  '+': 'reject',
}).configure({ ref: 'BinDetail' })

export type BinDetail = typeof BinDetailSchema.infer

export const CardBinSchema = type({
  'bin?': type('string').describe(
    'The first 6 digit of the card number. Enable this field via merchant account settings.',
  ),
  'commercial?': type('boolean').describe(
    'If true, it indicates a commercial card. Enable this field via merchant account settings.',
  ),
  'fundingSource?': type('string').describe(
    'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
  ),
  'fundsAvailability?': type('string').describe(
    'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
  ),
  'issuerBin?': type('string').describe(
    'The first 8 digit of the card number. Enable this field via merchant account settings.',
  ),
  'issuingBank?': type('string').describe('The issuing bank of the card.'),
  'issuingCountry?': type('string').describe('The country where the card was issued from.'),
  'issuingCurrency?': type('string').describe('The currency of the card.'),
  'paymentMethod?': type('string').describe(
    'The payment method associated with the card (e.g. visa, mc, or amex).',
  ),
  'payoutEligible?': type('string').describe(
    'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
  ),
  'summary?': type('string').describe('The last four digits of the card number.'),
  '+': 'reject',
}).configure({ ref: 'CardBin' })

export type CardBin = typeof CardBinSchema.infer

export const CostEstimateAssumptionsSchema = type({
  'assume3DSecureAuthenticated?': type('boolean').describe(
    'If true, the cardholder is expected to successfully authorise via 3D Secure.',
  ),
  'assumeLevel3Data?': type('boolean').describe(
    'If true, the transaction is expected to have valid Level 3 data.',
  ),
  'installments?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If not zero, the number of installments.',
  ),
  '+': 'reject',
}).configure({ ref: 'CostEstimateAssumptions' })

export type CostEstimateAssumptions = typeof CostEstimateAssumptionsSchema.infer

export const MerchantDetailsSchema = type({
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
    ),
  'enrolledIn3DSecure?': type('boolean').describe(
    'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
  ),
  'mcc?': type('string').describe(
    'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
  ),
  '+': 'reject',
}).configure({ ref: 'MerchantDetails' })

export type MerchantDetails = typeof MerchantDetailsSchema.infer

export const RecurringSchema = type({
  'contract?': type(
    "'ONECLICK' | 'ONECLICK,RECURRING' | 'RECURRING' | 'PAYOUT' | 'EXTERNAL'",
  ).describe(
    'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
  ),
  'recurringDetailName?': type('string').describe('A descriptive name for this detail.'),
  'recurringExpiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
  ),
  'recurringFrequency?': type('string').describe(
    'Minimum number of days between authorisations. Only for 3D Secure 2.',
  ),
  'tokenService?': type(
    "'VISATOKENSERVICE' | 'MCTOKENSERVICE' | 'AMEXTOKENSERVICE' | 'TOKEN_SHARING'",
  ).describe('The name of the token service.'),
  '+': 'reject',
}).configure({ ref: 'Recurring' })

export type Recurring = typeof RecurringSchema.infer

export const CostEstimateRequestSchema = type({
  amount: AmountSchema.describe('The transaction amount used as a base for the cost estimation.'),
  'assumptions?': CostEstimateAssumptionsSchema.describe(
    'Assumptions made for the expected characteristics of the transaction, for which the charges are being estimated.',
  ),
  'cardNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
    ),
  'encryptedCardNumber?': type('string').describe(
    'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier you want to process the (transaction) request with.',
  ),
  'merchantDetails?': MerchantDetailsSchema.describe(
    "Additional data for merchants who don't use Adyen as the payment authorisation gateway.",
  ),
  'recurring?': RecurringSchema.describe(
    'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/online-payments/tokenization).',
  ),
  'selectedRecurringDetailReference?': type('string').describe(
    'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': type('string').describe(
    'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  '+': 'reject',
}).configure({ ref: 'CostEstimateRequest' })

export type CostEstimateRequest = typeof CostEstimateRequestSchema.infer

export const CostEstimateResponseSchema = type({
  'cardBin?': CardBinSchema.describe('Card BIN details.'),
  'costEstimateAmount?': AmountSchema.describe(
    'The estimated cost (scheme fee + interchange) in the settlement currency. If the settlement currency cannot be determined, the fee in EUR is returned.',
  ),
  'costEstimateReference?': type('string').describe(
    "Adyen's 16-character reference associated with the request.",
  ),
  'resultCode?': type('string').describe('The result of the cost estimation.'),
  '+': 'reject',
}).configure({ ref: 'CostEstimateResponse' })

export type CostEstimateResponse = typeof CostEstimateResponseSchema.infer

export const DSPublicKeyDetailSchema = type({
  'brand?': type('string').describe('Card brand.'),
  'directoryServerId?': type('string').describe('Directory Server (DS) identifier.'),
  'fromSDKVersion?': type('string').describe(
    'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
  ),
  'publicKey?': type('string').describe(
    'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
  ),
  'rootCertificates?': type('string').describe(
    'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
  ),
  '+': 'reject',
}).configure({ ref: 'DSPublicKeyDetail' })

export type DSPublicKeyDetail = typeof DSPublicKeyDetailSchema.infer

export const ServiceErrorSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
}).configure({ ref: 'ServiceError' })

export type ServiceError = typeof ServiceErrorSchema.infer

export const ThreeDS2CardRangeDetailSchema = type({
  'acsInfoInd?': type('string[]').describe(
    'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
  ),
  'brandCode?': type('string').describe('Card brand.'),
  'endRange?': type('string').describe('BIN end range.'),
  'startRange?': type('string').describe('BIN start range.'),
  'threeDS2Versions?': type('string[]').describe('Supported 3D Secure protocol versions'),
  'threeDSMethodURL?': type('string').describe(
    'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2CardRangeDetail' })

export type ThreeDS2CardRangeDetail = typeof ThreeDS2CardRangeDetailSchema.infer

export const ThreeDSAvailabilityRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  'brands?': type('string[]').describe('List of brands.'),
  'cardNumber?': type('string').describe('Card number or BIN.'),
  merchantAccount: type('string').describe('The merchant account identifier.'),
  'recurringDetailReference?': type('string').describe(
    'A recurring detail reference corresponding to a card.',
  ),
  'shopperReference?': type('string').describe(
    "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDSAvailabilityRequest' })

export type ThreeDSAvailabilityRequest = typeof ThreeDSAvailabilityRequestSchema.infer

export const ThreeDSAvailabilityResponseSchema = type({
  'binDetails?': BinDetailSchema.describe('Bin Group Details'),
  'dsPublicKeys?': type(DSPublicKeyDetailSchema)
    .array()
    .describe('List of Directory Server (DS) public keys.'),
  'threeDS1Supported?': type('boolean').describe('Indicator if 3D Secure 1 is supported.'),
  'threeDS2CardRangeDetails?': type(ThreeDS2CardRangeDetailSchema)
    .array()
    .describe('List of brand and card range pairs.'),
  'threeDS2supported?': type('boolean').describe('Indicator if 3D Secure 2 is supported.'),
  '+': 'reject',
}).configure({ ref: 'ThreeDSAvailabilityResponse' })

export type ThreeDSAvailabilityResponse = typeof ThreeDSAvailabilityResponseSchema.infer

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
