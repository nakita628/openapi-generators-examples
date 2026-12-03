import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.strictObject({
    city: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('The name of the city. Maximum length: 3000 characters.'),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      ),
    ),
    houseNumberOrName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('The number or name of the house. Maximum length: 3000 characters.'),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
        ),
      ),
    ),
    street: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description(
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      ),
    ),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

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

export const BankAccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      bankAccountNumber: v.pipe(
        v.string(),
        v.description('The bank account number (without separators).'),
      ),
      bankCity: v.pipe(v.string(), v.description('The bank city.')),
      bankLocationId: v.pipe(
        v.string(),
        v.description('The location id of the bank. The field value is `nil` in most cases.'),
      ),
      bankName: v.pipe(v.string(), v.description('The name of the bank.')),
      bic: v.pipe(
        v.string(),
        v.description(
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
        ),
      ),
      iban: v.pipe(
        v.string(),
        v.description(
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
        ),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description(
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
        ),
      ),
      taxId: v.pipe(v.string(), v.description("The bank account holder's tax ID.")),
    }),
  ),
  v.metadata({ ref: 'BankAccount' }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const CardSchema = v.pipe(
  v.partial(
    v.strictObject({
      cvc: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
        ),
      ),
      expiryMonth: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description(
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
        ),
      ),
      expiryYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description('The card expiry year.\nFormat: 4 digits. For example: 2020'),
      ),
      holderName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The name of the cardholder, as printed on the card.'),
      ),
      issueNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('The issue number of the card (for some UK debit cards only).'),
      ),
      number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
        v.description(
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
        ),
      ),
      startMonth: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('The month component of the start date (for some UK debit cards only).'),
      ),
      startYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description('The year component of the start date (for some UK debit cards only).'),
      ),
    }),
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const FraudCheckResultSchema = v.pipe(
  v.strictObject({
    accountScore: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The fraud score generated by the risk check.'),
    ),
    checkId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the risk check.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the risk check.')),
  }),
  v.metadata({ ref: 'FraudCheckResult' }),
)

export type FraudCheckResult = v.InferOutput<typeof FraudCheckResultSchema>

export const FraudCheckResultWrapperSchema = v.pipe(
  v.partial(v.object({ FraudCheckResult: FraudCheckResultSchema })),
  v.metadata({ ref: 'FraudCheckResultWrapper' }),
)

export type FraudCheckResultWrapper = v.InferOutput<typeof FraudCheckResultWrapperSchema>

export const FraudResultSchema = v.pipe(
  v.strictObject({
    accountScore: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total fraud score generated by the risk checks.'),
    ),
    results: v.optional(
      v.pipe(
        v.array(FraudCheckResultWrapperSchema),
        v.description('The result of the individual risk checks.'),
      ),
    ),
  }),
  v.metadata({ ref: 'FraudResult' }),
)

export type FraudResult = v.InferOutput<typeof FraudResultSchema>

export const NameSchema = v.pipe(
  v.strictObject({
    firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
    lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
  }),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const FundSourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of name-value pairs for passing additional or industry-specific data.',
        ),
      ),
      billingAddress: v.pipe(
        AddressSchema,
        v.description('The address where to send the invoice.'),
      ),
      card: v.pipe(
        CardSchema,
        v.description(
          'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
        ),
      ),
      shopperEmail: v.pipe(v.string(), v.description('Email address of the person.')),
      shopperName: v.pipe(NameSchema, v.description('Name of the person.')),
      telephoneNumber: v.pipe(v.string(), v.description('Phone number of the person')),
    }),
  ),
  v.metadata({ ref: 'FundSource' }),
)

export type FundSource = v.InferOutput<typeof FundSourceSchema>

export const ModifyRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payout request.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    originalReference: v.pipe(
      v.string(),
      v.description('The PSP reference received in the `/submitThirdParty` response.'),
    ),
  }),
  v.metadata({ ref: 'ModifyRequest' }),
)

export type ModifyRequest = v.InferOutput<typeof ModifyRequestSchema>

export const ModifyResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be returned in a particular response.',
        ),
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description(
        "Adyen's 16-character string reference associated with the transaction. This value is globally unique; quote it when communicating with us about this response.",
      ),
    ),
    response: v.pipe(
      v.string(),
      v.description(
        'The response:\n* In case of success, it is either `payout-confirm-received` or `payout-decline-received`.\n* In case of an error, an informational message is returned.',
      ),
    ),
  }),
  v.metadata({ ref: 'ModifyResponse' }),
)

export type ModifyResponse = v.InferOutput<typeof ModifyResponseSchema>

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

export const PayoutRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
        ),
      ),
    ),
    card: v.optional(
      v.pipe(
        CardSchema,
        v.description(
          'A container for card data.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
        ),
      ),
    ),
    fraudOffset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
        ),
      ),
    ),
    fundSource: v.optional(
      v.pipe(FundSourceSchema, v.description('The person or entity funding the money.')),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    recurring: v.optional(
      v.pipe(
        RecurringSchema,
        v.description(
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
        ),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    selectedRecurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
        ),
      ),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
        ),
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperName: v.optional(v.pipe(NameSchema, v.description("The shopper's full name."))),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    telephoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PayoutRequest' }),
)

export type PayoutRequest = v.InferOutput<typeof PayoutRequestSchema>

export const ResponseAdditionalData3DSecureSchema = v.pipe(
  v.partial(
    v.strictObject({
      cardHolderInfo: v.pipe(
        v.string(),
        v.description(
          'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
        ),
      ),
      cavv: v.pipe(
        v.string(),
        v.description(
          'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
        ),
      ),
      cavvAlgorithm: v.pipe(v.string(), v.description('The CAVV algorithm used.')),
      scaExemptionRequested: v.pipe(
        v.string(),
        v.description(
          'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
        ),
      ),
      'threeds2.cardEnrolled': v.pipe(
        v.boolean(),
        v.description('Indicates whether a card is enrolled for 3D Secure 2.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalData3DSecure' }),
)

export type ResponseAdditionalData3DSecure = v.InferOutput<
  typeof ResponseAdditionalData3DSecureSchema
>

export const ResponseAdditionalDataBillingAddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      'billingAddress.city': v.pipe(
        v.string(),
        v.description('The billing address city passed in the payment request.'),
      ),
      'billingAddress.country': v.pipe(
        v.string(),
        v.description('The billing address country passed in the payment request.\n\nExample: NL'),
      ),
      'billingAddress.houseNumberOrName': v.pipe(
        v.string(),
        v.description('The billing address house number or name passed in the payment request.'),
      ),
      'billingAddress.postalCode': v.pipe(
        v.string(),
        v.description(
          'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
        ),
      ),
      'billingAddress.stateOrProvince': v.pipe(
        v.string(),
        v.description(
          'The billing address state or province passed in the payment request.\n\nExample: NH',
        ),
      ),
      'billingAddress.street': v.pipe(
        v.string(),
        v.description('The billing address street passed in the payment request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataBillingAddress' }),
)

export type ResponseAdditionalDataBillingAddress = v.InferOutput<
  typeof ResponseAdditionalDataBillingAddressSchema
>

export const ResponseAdditionalDataCardSchema = v.pipe(
  v.partial(
    v.strictObject({
      cardAltID: v.pipe(
        v.string(),
        v.description(
          'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
        ),
      ),
      cardBin: v.pipe(
        v.string(),
        v.description(
          'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
        ),
      ),
      cardHolderName: v.pipe(
        v.string(),
        v.description('The cardholder name passed in the payment request.'),
      ),
      cardIssuingBank: v.pipe(
        v.string(),
        v.description(
          'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
        ),
      ),
      cardIssuingCountry: v.pipe(
        v.string(),
        v.description('The country where the card was issued.\n\nExample: US'),
      ),
      cardIssuingCurrency: v.pipe(
        v.string(),
        v.description(
          'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
        ),
      ),
      cardPaymentMethod: v.pipe(
        v.string(),
        v.description('The card payment method used for the transaction.\n\nExample: amex'),
      ),
      cardProductId: v.pipe(
        v.string(),
        v.description(
          'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
        ),
      ),
      cardSummary: v.pipe(
        v.string(),
        v.description(
          'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
        ),
      ),
      issuerBin: v.pipe(
        v.string(),
        v.description(
          'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataCard' }),
)

export type ResponseAdditionalDataCard = v.InferOutput<typeof ResponseAdditionalDataCardSchema>

export const ResponseAdditionalDataCommonSchema = v.pipe(
  v.partial(
    v.strictObject({
      acquirerAccountCode: v.pipe(
        v.string(),
        v.description(
          'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
        ),
      ),
      acquirerCode: v.pipe(
        v.string(),
        v.description(
          'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
        ),
      ),
      acquirerReference: v.pipe(
        v.string(),
        v.description(
          'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
        ),
      ),
      alias: v.pipe(
        v.string(),
        v.description('The Adyen alias of the card.\n\nExample: H167852639363479'),
      ),
      aliasType: v.pipe(
        v.string(),
        v.description('The type of the card alias.\n\nExample: Default'),
      ),
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
        ),
      ),
      authorisationMid: v.pipe(v.string(), v.description('Merchant ID known by the acquirer.')),
      authorisedAmountCurrency: v.pipe(
        v.string(),
        v.description(
          'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
      authorisedAmountValue: v.pipe(
        v.string(),
        v.description(
          'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
      avsResult: v.pipe(
        v.string(),
        v.description(
          'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
        ),
      ),
      avsResultRaw: v.pipe(
        v.string(),
        v.description('Raw AVS result received from the acquirer, where available.\n\nExample: D'),
      ),
      bic: v.pipe(
        v.string(),
        v.description(
          'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
        ),
      ),
      coBrandedWith: v.pipe(v.string(), v.description('Includes the co-branded card information.')),
      cvcResult: v.pipe(
        v.string(),
        v.description('The result of CVC verification.'),
        v.metadata({ examples: ['1 Matches'] }),
      ),
      cvcResultRaw: v.pipe(
        v.string(),
        v.description('The raw result of CVC verification.'),
        v.metadata({ examples: ['M'] }),
      ),
      dsTransID: v.pipe(
        v.string(),
        v.description(
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
        ),
      ),
      eci: v.pipe(
        v.string(),
        v.description(
          'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
        ),
      ),
      expiryDate: v.pipe(
        v.string(),
        v.description(
          'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
        ),
      ),
      extraCostsCurrency: v.pipe(
        v.string(),
        v.description(
          'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
        ),
      ),
      extraCostsValue: v.pipe(
        v.string(),
        v.description(
          'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
        ),
      ),
      'fraudCheck-[itemNr]-[FraudCheckname]': v.pipe(
        v.string(),
        v.description(
          'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
        ),
      ),
      fraudManualReview: v.pipe(
        v.string(),
        v.description('Indicates if the payment is sent to manual review.'),
      ),
      fraudResultType: v.pipe(
        v.picklist(['AMBER', 'GREEN', 'RED']),
        v.description(
          'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
        ),
      ),
      fraudRiskLevel: v.pipe(
        v.picklist(['veryLow', 'low', 'medium', 'high', 'veryHigh']),
        v.description(
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        ),
      ),
      fundingSource: v.pipe(
        v.string(),
        v.description(
          "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
        ),
      ),
      fundsAvailability: v.pipe(
        v.string(),
        v.description(
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
        ),
      ),
      inferredRefusalReason: v.pipe(
        v.string(),
        v.description(
          'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
        ),
      ),
      isCardCommercial: v.pipe(
        v.string(),
        v.description('Indicates if the card is used for business purposes only.'),
      ),
      issuerCountry: v.pipe(
        v.string(),
        v.description(
          'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
        ),
      ),
      liabilityShift: v.pipe(
        v.string(),
        v.description(
          'A Boolean value indicating whether a liability shift was offered for this payment.',
        ),
      ),
      mcBankNetReferenceNumber: v.pipe(
        v.string(),
        v.description(
          'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
        ),
      ),
      merchantAdviceCode: v.pipe(
        v.string(),
        v.description(
          'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
        ),
      ),
      merchantReference: v.pipe(
        v.string(),
        v.description('The reference provided for the transaction.'),
      ),
      networkProcessingMode: v.pipe(
        v.string(),
        v.description(
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
        ),
      ),
      networkTxReference: v.pipe(
        v.string(),
        v.description(
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
        ),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description(
          'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
        ),
      ),
      paymentAccountReference: v.pipe(
        v.string(),
        v.description(
          'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
        ),
      ),
      paymentMethod: v.pipe(
        v.string(),
        v.description('The payment method used in the transaction.'),
      ),
      paymentMethodVariant: v.pipe(
        v.string(),
        v.description(
          'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
        ),
      ),
      payoutEligible: v.pipe(
        v.string(),
        v.description(
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
        ),
      ),
      realtimeAccountUpdaterStatus: v.pipe(
        v.string(),
        v.description(
          'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
        ),
      ),
      receiptFreeText: v.pipe(
        v.string(),
        v.description('Message to be displayed on the terminal.'),
      ),
      'recurring.contractTypes': v.pipe(
        v.string(),
        v.description('The recurring contract types applicable to the transaction.'),
      ),
      'recurring.firstPspReference': v.pipe(
        v.string(),
        v.description(
          "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
        ),
      ),
      'recurring.recurringDetailReference': v.pipe(
        v.string(),
        v.description('The reference that uniquely identifies the recurring transaction.'),
        v.metadata({ deprecated: true }),
      ),
      'recurring.shopperReference': v.pipe(
        v.string(),
        v.description('The provided reference of the shopper for a recurring transaction.'),
        v.metadata({ deprecated: true }),
      ),
      recurringProcessingModel: v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description('The processing model used for the recurring transaction.'),
      ),
      referred: v.pipe(
        v.string(),
        v.description(
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
        ),
      ),
      refusalReasonRaw: v.pipe(
        v.string(),
        v.description(
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
        ),
      ),
      requestAmount: v.pipe(v.string(), v.description('The amount of the payment request.')),
      requestCurrencyCode: v.pipe(
        v.string(),
        v.description('The currency of the payment request.'),
      ),
      shopperInteraction: v.pipe(
        v.string(),
        v.description('The shopper interaction type of the payment request.\n\nExample: Ecommerce'),
      ),
      shopperReference: v.pipe(
        v.string(),
        v.description(
          'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
        ),
      ),
      terminalId: v.pipe(
        v.string(),
        v.description('The terminal ID used in a point-of-sale payment.\n\nExample: 06022622'),
      ),
      threeDAuthenticated: v.pipe(
        v.string(),
        v.description(
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
        ),
      ),
      threeDAuthenticatedResponse: v.pipe(
        v.string(),
        v.description('The raw 3DS authentication result from the card issuer.\n\nExample: N'),
      ),
      threeDOffered: v.pipe(
        v.string(),
        v.description(
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
        ),
      ),
      threeDOfferedResponse: v.pipe(
        v.string(),
        v.description(
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
        ),
      ),
      threeDSVersion: v.pipe(v.string(), v.description('The 3D Secure 2 version.')),
      'tokenization.shopperReference': v.pipe(
        v.string(),
        v.description(
          'The reference for the shopper that you sent when tokenizing the payment details.',
        ),
      ),
      'tokenization.store.operationType': v.pipe(
        v.picklist(['created', 'updated', 'alreadyExisting']),
        v.description(
          'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
        ),
      ),
      'tokenization.storedPaymentMethodId': v.pipe(
        v.string(),
        v.description('The reference that uniquely identifies tokenized payment details.'),
      ),
      transactionLinkId: v.pipe(
        v.string(),
        v.description(
          'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
        ),
      ),
      visaTransactionId: v.pipe(
        v.string(),
        v.description(
          'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
        ),
      ),
      xid: v.pipe(
        v.string(),
        v.description(
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataCommon' }),
)

export type ResponseAdditionalDataCommon = v.InferOutput<typeof ResponseAdditionalDataCommonSchema>

export const ResponseAdditionalDataDomesticErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      domesticRefusalReasonRaw: v.pipe(
        v.string(),
        v.description(
          'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
        ),
      ),
      domesticShopperAdvice: v.pipe(
        v.string(),
        v.description(
          'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataDomesticError' }),
)

export type ResponseAdditionalDataDomesticError = v.InferOutput<
  typeof ResponseAdditionalDataDomesticErrorSchema
>

export const ResponseAdditionalDataInstallmentsSchema = v.pipe(
  v.partial(
    v.strictObject({
      'installmentPaymentData.installmentType': v.pipe(
        v.string(),
        v.description(
          'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
        ),
      ),
      'installmentPaymentData.option[itemNr].annualPercentageRate': v.pipe(
        v.string(),
        v.description('Annual interest rate.'),
      ),
      'installmentPaymentData.option[itemNr].firstInstallmentAmount': v.pipe(
        v.string(),
        v.description('First Installment Amount in minor units.'),
      ),
      'installmentPaymentData.option[itemNr].installmentFee': v.pipe(
        v.string(),
        v.description('Installment fee amount in minor units.'),
      ),
      'installmentPaymentData.option[itemNr].interestRate': v.pipe(
        v.string(),
        v.description('Interest rate for the installment period.'),
      ),
      'installmentPaymentData.option[itemNr].maximumNumberOfInstallments': v.pipe(
        v.string(),
        v.description('Maximum number of installments possible for this payment.'),
      ),
      'installmentPaymentData.option[itemNr].minimumNumberOfInstallments': v.pipe(
        v.string(),
        v.description('Minimum number of installments possible for this payment.'),
      ),
      'installmentPaymentData.option[itemNr].numberOfInstallments': v.pipe(
        v.string(),
        v.description('Total number of installments possible for this payment.'),
      ),
      'installmentPaymentData.option[itemNr].subsequentInstallmentAmount': v.pipe(
        v.string(),
        v.description('Subsequent Installment Amount in minor units.'),
      ),
      'installmentPaymentData.option[itemNr].totalAmountDue': v.pipe(
        v.string(),
        v.description('Total amount in minor units.'),
      ),
      'installmentPaymentData.paymentOptions': v.pipe(
        v.string(),
        v.description(
          'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
        ),
      ),
      'installments.value': v.pipe(
        v.string(),
        v.description(
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataInstallments' }),
)

export type ResponseAdditionalDataInstallments = v.InferOutput<
  typeof ResponseAdditionalDataInstallmentsSchema
>

export const ResponseAdditionalDataNetworkTokensSchema = v.pipe(
  v.partial(
    v.strictObject({
      'networkToken.available': v.pipe(
        v.string(),
        v.description('Indicates whether a network token is available for the specified card.'),
      ),
      'networkToken.bin': v.pipe(
        v.string(),
        v.description(
          'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
        ),
      ),
      'networkToken.tokenSummary': v.pipe(
        v.string(),
        v.description('The last four digits of a network token.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataNetworkTokens' }),
)

export type ResponseAdditionalDataNetworkTokens = v.InferOutput<
  typeof ResponseAdditionalDataNetworkTokensSchema
>

export const ResponseAdditionalDataOpiSchema = v.pipe(
  v.partial(
    v.strictObject({
      'opi.transToken': v.pipe(
        v.string(),
        v.description(
          'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataOpi' }),
)

export type ResponseAdditionalDataOpi = v.InferOutput<typeof ResponseAdditionalDataOpiSchema>

export const ResponseAdditionalDataSepaSchema = v.pipe(
  v.partial(
    v.strictObject({
      'sepadirectdebit.dateOfSignature': v.pipe(
        v.string(),
        v.description('The transaction signature date.\n\nFormat: yyyy-MM-dd'),
      ),
      'sepadirectdebit.mandateId': v.pipe(
        v.string(),
        v.description('Its value corresponds to the pspReference value of the transaction.'),
      ),
      'sepadirectdebit.sepadirectdebit.dueDate': v.pipe(
        v.string(),
        v.description("The date that the the shopper's bank account is charged."),
      ),
      'sepadirectdebit.sequenceType': v.pipe(
        v.string(),
        v.description(
          'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataSepa' }),
)

export type ResponseAdditionalDataSepa = v.InferOutput<typeof ResponseAdditionalDataSepaSchema>

export const ResponseAdditionalDataSwishSchema = v.pipe(
  v.partial(
    v.strictObject({
      'swish.payerAlias': v.pipe(v.string(), v.description("A Swish shopper's telephone number.")),
    }),
  ),
  v.metadata({ ref: 'ResponseAdditionalDataSwish' }),
)

export type ResponseAdditionalDataSwish = v.InferOutput<typeof ResponseAdditionalDataSwishSchema>

export const PayoutResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
      authCode: v.pipe(
        v.string(),
        v.description(
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
        ),
      ),
      dccAmount: v.pipe(
        AmountSchema,
        v.description(
          'Includes the currency of the conversion and the value of the transaction.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
        ),
      ),
      dccSignature: v.pipe(
        v.string(),
        v.description(
          'Cryptographic signature used to verify `dccQuote`.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
        ),
      ),
      fraudResult: v.pipe(
        FraudResultSchema,
        v.description('The fraud result properties of the payment.'),
      ),
      issuerUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to direct the shopper to.\n> In case of SecurePlus, do not redirect a shopper to this URL.',
        ),
      ),
      md: v.pipe(v.pipe(v.string(), v.maxCodePoints(20000)), v.description('The payment session.')),
      paRequest: v.pipe(
        v.string(),
        v.description(
          'The 3D request data for the issuer.\n\nIf the value is **CUPSecurePlus-CollectSMSVerificationCode**, collect an SMS code from the shopper and pass it in the `/authorise3D` request. For more information, see [3D Secure](https://docs.adyen.com/classic-integration/3d-secure).',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
        ),
      ),
      resultCode: v.pipe(
        v.picklist([
          'AuthenticationFinished',
          'AuthenticationNotRequired',
          'Authorised',
          'Cancelled',
          'ChallengeShopper',
          'Error',
          'IdentifyShopper',
          'PartiallyAuthorised',
          'Pending',
          'PresentToShopper',
          'Received',
          'RedirectShopper',
          'Refused',
          'Success',
        ]),
        v.description(
          "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PayoutResponse' }),
)

export type PayoutResponse = v.InferOutput<typeof PayoutResponseSchema>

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

export const StoreDetailAndSubmitRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular request.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('A container object for the payable amount information of the transaction.'),
    ),
    bank: v.optional(
      v.pipe(
        BankAccountSchema,
        v.description(
          'A container for bank account data.\n> This field is mandatory if `card` is not provided.',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'The billing address.\n\n> The `billingAddress` object is required for cross-border payouts to and from Canada. Include all of the fields within this object.',
        ),
      ),
    ),
    card: v.optional(
      v.pipe(
        CardSchema,
        v.description(
          'A container for card data.\n> This field is mandatory if `bank` is not provided.',
        ),
      ),
    ),
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
      ),
    ),
    entityType: v.pipe(
      v.picklist(['NaturalPerson', 'Company']),
      v.description('The type of the entity the payout is processed for.'),
    ),
    fraudOffset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    nationality: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2)),
      v.description(
        "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
      ),
    ),
    recurring: v.pipe(
      RecurringSchema,
      v.description(
        'A container for the type of recurring contract to be retrieved.\n\nThe recurring.contract must be set to `PAYOUT`',
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'The merchant reference for this payment. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
      ),
    ),
    selectedBrand: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
        ),
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description("The shopper's email address.")),
    shopperName: v.optional(
      v.pipe(
        NameSchema,
        v.description(
          "The shopper's name.\n\nWhen the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.",
        ),
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description("The shopper's reference for the payment transaction."),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    telephoneNumber: v.optional(v.pipe(v.string(), v.description("The shopper's phone number."))),
  }),
  v.metadata({ ref: 'StoreDetailAndSubmitRequest' }),
)

export type StoreDetailAndSubmitRequest = v.InferOutput<typeof StoreDetailAndSubmitRequestSchema>

export const StoreDetailAndSubmitResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be returned in a particular response.',
        ),
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('A new reference to uniquely identify this request.'),
    ),
    refusalReason: v.optional(
      v.pipe(
        v.string(),
        v.description('In case of refusal, an informational message for the reason.'),
      ),
    ),
    resultCode: v.pipe(
      v.string(),
      v.description(
        'The response:\n\n* In case of success is payout-submit-received.\n* In case of an error, an informational message is returned.',
      ),
    ),
  }),
  v.metadata({ ref: 'StoreDetailAndSubmitResponse' }),
)

export type StoreDetailAndSubmitResponse = v.InferOutput<typeof StoreDetailAndSubmitResponseSchema>

export const StoreDetailRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular request.',
        ),
      ),
    ),
    bank: v.optional(
      v.pipe(
        BankAccountSchema,
        v.description(
          'A container for bank account data.\n> This field is mandatory if `card` is not provided.',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'The billing address.\n\n> The `billingAddress` object is required for cross-border payouts to and from Canada. Include all of the fields within this object.',
        ),
      ),
    ),
    card: v.optional(
      v.pipe(
        CardSchema,
        v.description(
          'A container for card data.\n> This field is mandatory if `bank` is not provided.',
        ),
      ),
    ),
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
      ),
    ),
    entityType: v.pipe(
      v.picklist(['NaturalPerson', 'Company']),
      v.description('The type of the entity the payout is processed for.'),
    ),
    fraudOffset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    nationality: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2)),
      v.description(
        "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
      ),
    ),
    recurring: v.pipe(
      RecurringSchema,
      v.description(
        'A container for the type of recurring contract to be retrieved.\n\nThe recurring.contract must be set to `PAYOUT`',
      ),
    ),
    selectedBrand: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
        ),
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description("The shopper's email address.")),
    shopperName: v.optional(
      v.pipe(
        NameSchema,
        v.description(
          "The shopper's name.\n\nWhen the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.",
        ),
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description("The shopper's reference for the payment transaction."),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    telephoneNumber: v.optional(v.pipe(v.string(), v.description("The shopper's phone number."))),
  }),
  v.metadata({ ref: 'StoreDetailRequest' }),
)

export type StoreDetailRequest = v.InferOutput<typeof StoreDetailRequestSchema>

export const StoreDetailResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be returned in a particular response.',
        ),
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('A new reference to uniquely identify this request.'),
    ),
    recurringDetailReference: v.pipe(
      v.string(),
      v.description('The token which you can use later on for submitting the payout.'),
    ),
    resultCode: v.pipe(
      v.string(),
      v.description(
        'The result code of the transaction. `Success` indicates that the details were stored successfully.',
      ),
    ),
  }),
  v.metadata({ ref: 'StoreDetailResponse' }),
)

export type StoreDetailResponse = v.InferOutput<typeof StoreDetailResponseSchema>

export const SubmitRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular request.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('A container object for the payable amount information of the transaction.'),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date of birth.\nFormat: ISO-8601; example: YYYY-MM-DD\n\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n\n> This field is mandatory for natural persons. \n> This field is required to update the existing `dateOfBirth` that is associated with this recurring contract.',
        ),
      ),
    ),
    entityType: v.optional(
      v.pipe(
        v.picklist(['NaturalPerson', 'Company']),
        v.description(
          'The type of the entity the payout is processed for.\n\nAllowed values:\n* NaturalPerson\n* Company\n> This field is required to update the existing `entityType` that is associated with this recurring contract.',
        ),
      ),
    ),
    fraudOffset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier you want to process the transaction request with.',
      ),
    ),
    nationality: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').\n\n> This field is required to update the existing nationality that is associated with this recurring contract.",
        ),
      ),
    ),
    recurring: v.pipe(
      RecurringSchema,
      v.description(
        'A container for the type of recurring contract to be retrieved.\n\nThe `recurring.contract` must be set to "PAYOUT".',
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'The merchant reference for this payout. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
      ),
    ),
    selectedRecurringDetailReference: v.pipe(
      v.string(),
      v.description(
        'This is the `recurringDetailReference` you want to use for this payout.\n\nYou can use the value LATEST to select the most recently used recurring detail.',
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description("The shopper's email address.")),
    shopperName: v.optional(
      v.pipe(
        NameSchema,
        v.description(
          "The shopper's name.\n\nIn case the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.\n\n> This field is required to update the existing `shopperName` associated with a recurring contract.",
        ),
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description("The shopper's reference for the payout transaction."),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
  }),
  v.metadata({ ref: 'SubmitRequest' }),
)

export type SubmitRequest = v.InferOutput<typeof SubmitRequestSchema>

export const SubmitResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be returned in a particular response.',
        ),
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('A new reference to uniquely identify this request.'),
    ),
    refusalReason: v.optional(
      v.pipe(
        v.string(),
        v.description('In case of refusal, an informational message for the reason.'),
      ),
    ),
    resultCode: v.pipe(
      v.string(),
      v.description(
        'The response:\n* In case of success, it is `payout-submit-received`.\n* In case of an error, an informational message is returned.',
      ),
    ),
  }),
  v.metadata({ ref: 'SubmitResponse' }),
)

export type SubmitResponse = v.InferOutput<typeof SubmitResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const Generic400Example = {
  summary: 'Response code 400. Bad Request.',
  value: { status: 400, errorCode: '702', message: 'Unexpected input: I', errorType: 'validation' },
}
export const PostConfirmThirdPartyConfirmThirdPartyExample = {
  summary: 'Confirm a payout',
  description: 'Confirm a previously submitted payout',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9913140798220028' },
}
export const PostConfirmThirdPartyConfirmThirdParty200Example = {
  summary: "Example response for request 'confirmThirdParty'",
  value: { pspReference: '991617894325358C', response: '[payout-confirm-received]' },
}
export const PostDeclineThirdPartyDeclineThirdPartyExample = {
  summary: 'Cancel a payout',
  description: 'Cancel a previously submitted payout',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9913140798220028' },
}
export const PostDeclineThirdPartyDeclineThirdParty200Example = {
  summary: "Example response for request 'declineThirdParty'",
  value: { pspReference: '991617894325360J', response: '[payout-decline-received]' },
}
export const PostPayoutPayoutB2cExample = {
  summary: 'Instant card payout (B2C)',
  description: 'Pay out to your sellers, customers, freelancers, etc',
  value: {
    amount: { value: 2500, currency: 'USD' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    billingAddress: {
      houseNumberOrName: '121',
      street: 'Brannan Street',
      city: 'Beverly Hills',
      postalCode: '90210',
      stateOrProvince: 'CA',
      country: 'US',
    },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'P9999999999999999',
    shopperName: { firstName: 'John', lastName: 'Smith' },
  },
}
export const PostPayoutPayoutP2pExample = {
  summary: 'Instant card payout (P2P)',
  description: 'Facilitate the transfer of money between two individuals',
  value: {
    amount: { value: 2500, currency: 'USD' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    billingAddress: {
      houseNumberOrName: '121',
      street: 'Brannan Street',
      city: 'Beverly Hills',
      postalCode: '90210',
      stateOrProvince: 'CA',
      country: 'US',
    },
    fundSource: {
      additionalData: { fundingSource: 'DEBIT' },
      billingAddress: {
        houseNumberOrName: '121',
        street: 'Brannan Street',
        city: 'Beverly Hills',
        postalCode: '90210',
        stateOrProvince: 'CA',
        country: 'US',
      },
      card: {
        expiryMonth: '03',
        expiryYear: '2030',
        holderName: 'Payer Name',
        number: '4400000000000008',
      },
      shopperName: { firstName: 'Payer', lastName: 'Name' },
    },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'P9999999999999999',
    shopperName: { firstName: 'John', lastName: 'Smith' },
  },
}
export const PostStoreDetailStoreDetail200Example = {
  summary: "Example response for request 'storeDetail'",
  value: {
    pspReference: '991617894326362D',
    recurringDetailReference: '9916178936754752',
    resultCode: 'Success',
  },
}
