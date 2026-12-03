import * as z from 'zod'

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const BinDetailSchema = z
  .strictObject({
    issuerCountry: z
      .string()
      .meta({ description: 'The country where the card was issued.' })
      .exactOptional(),
  })
  .meta({ ref: 'BinDetail' })

export type BinDetail = z.infer<typeof BinDetailSchema>

export const CardBinSchema = z
  .strictObject({
    bin: z
      .string()
      .meta({
        description:
          'The first 6 digit of the card number. Enable this field via merchant account settings.',
      })
      .exactOptional(),
    commercial: z
      .boolean()
      .meta({
        description:
          'If true, it indicates a commercial card. Enable this field via merchant account settings.',
      })
      .exactOptional(),
    fundingSource: z
      .string()
      .meta({
        description:
          'The card funding source. Valid values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* DEFERRED_DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n* PREPAID_NONRELOADABLE\n> Enable this field via merchant account settings.',
      })
      .exactOptional(),
    fundsAvailability: z
      .string()
      .meta({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      })
      .exactOptional(),
    issuerBin: z
      .string()
      .meta({
        description:
          'The first 8 digit of the card number. Enable this field via merchant account settings.',
      })
      .exactOptional(),
    issuingBank: z.string().meta({ description: 'The issuing bank of the card.' }).exactOptional(),
    issuingCountry: z
      .string()
      .meta({ description: 'The country where the card was issued from.' })
      .exactOptional(),
    issuingCurrency: z.string().meta({ description: 'The currency of the card.' }).exactOptional(),
    paymentMethod: z
      .string()
      .meta({
        description: 'The payment method associated with the card (e.g. visa, mc, or amex).',
      })
      .exactOptional(),
    payoutEligible: z
      .string()
      .meta({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)\n> Returned when you verify a card BIN or estimate costs, and only if `payoutEligible` is different from "N" or "U".',
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
  })
  .meta({ ref: 'CardBin' })

export type CardBin = z.infer<typeof CardBinSchema>

export const CostEstimateAssumptionsSchema = z
  .strictObject({
    assume3DSecureAuthenticated: z
      .boolean()
      .meta({
        description: 'If true, the cardholder is expected to successfully authorise via 3D Secure.',
      })
      .exactOptional(),
    assumeLevel3Data: z
      .boolean()
      .meta({ description: 'If true, the transaction is expected to have valid Level 3 data.' })
      .exactOptional(),
    installments: z
      .int32()
      .meta({ description: 'If not zero, the number of installments.' })
      .exactOptional(),
  })
  .meta({ ref: 'CostEstimateAssumptions' })

export type CostEstimateAssumptions = z.infer<typeof CostEstimateAssumptionsSchema>

export const MerchantDetailsSchema = z
  .strictObject({
    countryCode: z
      .string()
      .length(2)
      .meta({
        description:
          "2-letter ISO 3166 country code of the card acceptor location.\n> This parameter is required for the merchants who don't use Adyen as the payment authorisation gateway.",
      })
      .exactOptional(),
    enrolledIn3DSecure: z
      .boolean()
      .meta({
        description:
          'If true, indicates that the merchant is enrolled in 3D Secure for the card network.',
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'The merchant category code (MCC) is a four-digit number which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.\n\nThe list of MCCs can be found [here](https://en.wikipedia.org/wiki/Merchant_category_code).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MerchantDetails' })

export type MerchantDetails = z.infer<typeof MerchantDetailsSchema>

export const RecurringSchema = z
  .strictObject({
    contract: z
      .enum(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL'])
      .meta({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      })
      .exactOptional(),
    recurringDetailName: z
      .string()
      .meta({ description: 'A descriptive name for this detail.' })
      .exactOptional(),
    recurringExpiry: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    tokenService: z
      .enum(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING'])
      .meta({ description: 'The name of the token service.' })
      .exactOptional(),
  })
  .meta({ ref: 'Recurring' })

export type Recurring = z.infer<typeof RecurringSchema>

export const CostEstimateRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The transaction amount used as a base for the cost estimation.',
    }),
    assumptions: CostEstimateAssumptionsSchema.meta({
      description:
        'Assumptions made for the expected characteristics of the transaction, for which the charges are being estimated.',
    }).exactOptional(),
    cardNumber: z
      .string()
      .min(4)
      .max(19)
      .meta({
        description:
          'The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .meta({
        description:
          'Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier you want to process the (transaction) request with.',
      }),
    merchantDetails: MerchantDetailsSchema.meta({
      description:
        "Additional data for merchants who don't use Adyen as the payment authorisation gateway.",
    }).exactOptional(),
    recurring: RecurringSchema.meta({
      description:
        'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/online-payments/tokenization).',
    }).exactOptional(),
    selectedRecurringDetailReference: z
      .string()
      .meta({
        description:
          'The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.',
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CostEstimateRequest' })

export type CostEstimateRequest = z.infer<typeof CostEstimateRequestSchema>

export const CostEstimateResponseSchema = z
  .strictObject({
    cardBin: CardBinSchema.meta({ description: 'Card BIN details.' }).exactOptional(),
    costEstimateAmount: AmountSchema.meta({
      description:
        'The estimated cost (scheme fee + interchange) in the settlement currency. If the settlement currency cannot be determined, the fee in EUR is returned.',
    }).exactOptional(),
    costEstimateReference: z
      .string()
      .meta({ description: "Adyen's 16-character reference associated with the request." })
      .exactOptional(),
    resultCode: z
      .string()
      .meta({ description: 'The result of the cost estimation.' })
      .exactOptional(),
  })
  .meta({ ref: 'CostEstimateResponse' })

export type CostEstimateResponse = z.infer<typeof CostEstimateResponseSchema>

export const DSPublicKeyDetailSchema = z
  .strictObject({
    brand: z.string().meta({ description: 'Card brand.' }).exactOptional(),
    directoryServerId: z
      .string()
      .meta({ description: 'Directory Server (DS) identifier.' })
      .exactOptional(),
    fromSDKVersion: z
      .string()
      .meta({
        description:
          'The version of the mobile 3D Secure 2 SDK. For the possible values, refer to the versions in [Adyen 3DS2 Android](https://github.com/Adyen/adyen-3ds2-android/releases) and [Adyen 3DS2 iOS](https://github.com/Adyen/adyen-3ds2-ios/releases).',
      })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({
        description:
          'Public key. The 3D Secure 2 SDK encrypts the device information by using the DS public key.',
      })
      .exactOptional(),
    rootCertificates: z
      .string()
      .meta({
        description:
          'Directory Server root certificates. The 3D Secure 2 SDK verifies the ACS signed content using the rootCertificates.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DSPublicKeyDetail' })

export type DSPublicKeyDetail = z.infer<typeof DSPublicKeyDetailSchema>

export const ServiceErrorSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const ThreeDS2CardRangeDetailSchema = z
  .strictObject({
    acsInfoInd: z
      .array(z.string())
      .meta({
        description:
          'Provides additional information to the 3DS Server.\nPossible values:\n- 01 (Authentication is available at ACS)\n- 02 (Attempts supported by ACS or DS)\n- 03 (Decoupled authentication supported)\n- 04 (Whitelisting supported)',
      })
      .exactOptional(),
    brandCode: z.string().meta({ description: 'Card brand.' }).exactOptional(),
    endRange: z.string().meta({ description: 'BIN end range.' }).exactOptional(),
    startRange: z.string().meta({ description: 'BIN start range.' }).exactOptional(),
    threeDS2Versions: z
      .array(z.string())
      .meta({ description: 'Supported 3D Secure protocol versions' })
      .exactOptional(),
    threeDSMethodURL: z
      .string()
      .meta({
        description:
          'In a 3D Secure 2 browser-based flow, this is the URL where you should send the device fingerprint to.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDS2CardRangeDetail' })

export type ThreeDS2CardRangeDetail = z.infer<typeof ThreeDS2CardRangeDetailSchema>

export const ThreeDSAvailabilityRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    brands: z.array(z.string()).meta({ description: 'List of brands.' }).exactOptional(),
    cardNumber: z.string().meta({ description: 'Card number or BIN.' }).exactOptional(),
    merchantAccount: z.string().meta({ description: 'The merchant account identifier.' }),
    recurringDetailReference: z
      .string()
      .meta({ description: 'A recurring detail reference corresponding to a card.' })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSAvailabilityRequest' })

export type ThreeDSAvailabilityRequest = z.infer<typeof ThreeDSAvailabilityRequestSchema>

export const ThreeDSAvailabilityResponseSchema = z
  .strictObject({
    binDetails: BinDetailSchema.meta({ description: 'Bin Group Details' }).exactOptional(),
    dsPublicKeys: z
      .array(DSPublicKeyDetailSchema)
      .meta({ description: 'List of Directory Server (DS) public keys.' })
      .exactOptional(),
    threeDS1Supported: z
      .boolean()
      .meta({ description: 'Indicator if 3D Secure 1 is supported.' })
      .exactOptional(),
    threeDS2CardRangeDetails: z
      .array(ThreeDS2CardRangeDetailSchema)
      .meta({ description: 'List of brand and card range pairs.' })
      .exactOptional(),
    threeDS2supported: z
      .boolean()
      .meta({ description: 'Indicator if 3D Secure 2 is supported.' })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSAvailabilityResponse' })

export type ThreeDSAvailabilityResponse = z.infer<typeof ThreeDSAvailabilityResponseSchema>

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
