import { t } from 'elysia'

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

export const BinDetailSchema = t.Object(
  {
    issuerCountry: t.Optional(t.String({ description: 'The country where the card was issued.' })),
  },
  { additionalProperties: false },
)

export const CardBinSchema = t.Object(
  {
    bin: t.Optional(
      t.String({
        description:
          'The first 6 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    commercial: t.Optional(
      t.Boolean({
        description:
          'If true, it indicates a commercial card. Enable this field via merchant account settings.',
      }),
    ),
    fundingSource: t.Optional(
      t.String({
        description:
          'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
      }),
    ),
    fundsAvailability: t.Optional(
      t.String({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    issuerBin: t.Optional(
      t.String({
        description:
          'The first 8 digit of the card number. Enable this field via merchant account settings.',
      }),
    ),
    issuingBank: t.Optional(t.String({ description: 'The issuing bank of the card.' })),
    issuingCountry: t.Optional(
      t.String({ description: 'The country where the card was issued from.' }),
    ),
    issuingCurrency: t.Optional(t.String({ description: 'The currency of the card.' })),
    paymentMethod: t.Optional(
      t.String({
        description: 'The payment method associated with the card (e.g. visa, mc, or amex).',
      }),
    ),
    payoutEligible: t.Optional(
      t.String({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      }),
    ),
    summary: t.Optional(t.String({ description: 'The last four digits of the card number.' })),
  },
  { additionalProperties: false },
)

export const CostEstimateAssumptionsSchema = t.Object(
  {
    assume3DSecureAuthenticated: t.Optional(
      t.Boolean({
        description: 'If true, the cardholder is expected to successfully authorise via 3D Secure.',
      }),
    ),
    assumeLevel3Data: t.Optional(
      t.Boolean({
        description: 'If true, the transaction is expected to have valid Level 3 data.',
      }),
    ),
    installments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If not zero, the number of installments.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MerchantDetailsSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
      }),
    ),
    enrolledIn3DSecure: t.Optional(
      t.Boolean({
        description:
          'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
      }),
    ),
    mcc: t.Optional(
      t.String({
        description:
          'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RecurringSchema = t.Object(
  {
    contract: t.Optional(
      t.UnionEnum(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL'], {
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        default: undefined,
      }),
    ),
    recurringDetailName: t.Optional(
      t.String({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: t.Optional(
      t.Date({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: t.Optional(
      t.UnionEnum(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING'], {
        description: 'The name of the token service.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CostEstimateRequestSchema = t.Object(
  {
    amount: AmountSchema,
    assumptions: t.Optional(CostEstimateAssumptionsSchema),
    cardNumber: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    encryptedCardNumber: t.Optional(
      t.String({
        description:
          'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    merchantDetails: t.Optional(MerchantDetailsSchema),
    recurring: t.Optional(RecurringSchema),
    selectedRecurringDetailReference: t.Optional(
      t.String({
        description:
          'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CostEstimateResponseSchema = t.Object(
  {
    cardBin: t.Optional(CardBinSchema),
    costEstimateAmount: t.Optional(AmountSchema),
    costEstimateReference: t.Optional(
      t.String({ description: "Adyen's 16-character reference associated with the request." }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result of the cost estimation.' })),
  },
  { additionalProperties: false },
)

export const DSPublicKeyDetailSchema = t.Object(
  {
    brand: t.Optional(t.String({ description: 'Card brand.' })),
    directoryServerId: t.Optional(t.String({ description: 'Directory Server (DS) identifier.' })),
    fromSDKVersion: t.Optional(
      t.String({
        description:
          'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
      }),
    ),
    publicKey: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
      }),
    ),
    rootCertificates: t.Optional(
      t.String({
        description:
          'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDS2CardRangeDetailSchema = t.Object(
  {
    acsInfoInd: t.Optional(
      t.Array(t.String(), {
        description:
          'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
      }),
    ),
    brandCode: t.Optional(t.String({ description: 'Card brand.' })),
    endRange: t.Optional(t.String({ description: 'BIN end range.' })),
    startRange: t.Optional(t.String({ description: 'BIN start range.' })),
    threeDS2Versions: t.Optional(
      t.Array(t.String(), { description: 'Supported 3D Secure protocol versions' }),
    ),
    threeDSMethodURL: t.Optional(
      t.String({
        description:
          'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSAvailabilityRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    brands: t.Optional(t.Array(t.String(), { description: 'List of brands.' })),
    cardNumber: t.Optional(t.String({ description: 'Card number or BIN.' })),
    merchantAccount: t.String({ description: 'The merchant account identifier.' }),
    recurringDetailReference: t.Optional(
      t.String({ description: 'A recurring detail reference corresponding to a card.' }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSAvailabilityResponseSchema = t.Object(
  {
    binDetails: t.Optional(BinDetailSchema),
    dsPublicKeys: t.Optional(
      t.Array(DSPublicKeyDetailSchema, {
        description: 'List of Directory Server (DS) public keys.',
      }),
    ),
    threeDS1Supported: t.Optional(
      t.Boolean({ description: 'Indicator if 3D Secure 1 is supported.' }),
    ),
    threeDS2CardRangeDetails: t.Optional(
      t.Array(ThreeDS2CardRangeDetailSchema, {
        description: 'List of brand and card range pairs.',
      }),
    ),
    threeDS2supported: t.Optional(
      t.Boolean({ description: 'Indicator if 3D Secure 2 is supported.' }),
    ),
  },
  { additionalProperties: false },
)
