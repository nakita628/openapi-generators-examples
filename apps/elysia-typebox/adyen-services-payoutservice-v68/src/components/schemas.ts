import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: t.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: t.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: t.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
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

export const BankAccountSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: t.Optional(t.String({ description: 'The bank city.' })),
    bankLocationId: t.Optional(
      t.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: t.Optional(t.String({ description: 'The name of the bank.' })),
    bic: t.Optional(
      t.String({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: t.Optional(t.String({ description: "The bank account holder's tax ID." })),
  },
  { additionalProperties: false },
)

export const CardSchema = t.Object(
  {
    cvc: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 20,
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      }),
    ),
    expiryMonth: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The card expiry year.\nFormat: 4 digits. For example: 2020',
      }),
    ),
    holderName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'The name of the cardholder, as printed on the card.',
      }),
    ),
    issueNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description: 'The issue number of the card (for some UK debit cards only).',
      }),
    ),
    number: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      }),
    ),
    startMonth: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description: 'The month component of the start date (for some UK debit cards only).',
      }),
    ),
    startYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The year component of the start date (for some UK debit cards only).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FraudCheckResultSchema = t.Object(
  {
    accountScore: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The fraud score generated by the risk check.',
    }),
    checkId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The ID of the risk check.',
    }),
    name: t.String({ description: 'The name of the risk check.' }),
  },
  { additionalProperties: false },
)

export const FraudCheckResultWrapperSchema = t.Object({
  FraudCheckResult: t.Optional(FraudCheckResultSchema),
})

export const FraudResultSchema = t.Object(
  {
    accountScore: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total fraud score generated by the risk checks.',
    }),
    results: t.Optional(
      t.Array(FraudCheckResultWrapperSchema, {
        description: 'The result of the individual risk checks.',
      }),
    ),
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

export const FundSourceSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of name-value pairs for passing additional or industry-specific data.',
      }),
    ),
    billingAddress: t.Optional(AddressSchema),
    card: t.Optional(CardSchema),
    shopperEmail: t.Optional(t.String({ description: 'Email address of the person.' })),
    shopperName: t.Optional(NameSchema),
    telephoneNumber: t.Optional(t.String({ description: 'Phone number of the person' })),
  },
  { additionalProperties: false },
)

export const ModifyRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payout request.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    originalReference: t.String({
      description: 'The PSP reference received in the `/submitThirdParty` response.',
    }),
  },
  { additionalProperties: false },
)

export const ModifyResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character string reference associated with the transaction. This value is globally unique; quote it when communicating with us about this response.",
    }),
    response: t.String({
      description:
        'The response:\n* In case of success, it is either `payout-confirm-received` or `payout-decline-received`.\n* In case of an error, an informational message is returned.',
    }),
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

export const PayoutRequestSchema = t.Object(
  {
    amount: AmountSchema,
    billingAddress: t.Optional(AddressSchema),
    card: t.Optional(CardSchema),
    fraudOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    fundSource: t.Optional(FundSourceSchema),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    recurring: t.Optional(RecurringSchema),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    selectedRecurringDetailReference: t.Optional(
      t.String({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    shopperEmail: t.Optional(
      t.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.Optional(
      t.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    dccAmount: t.Optional(AmountSchema),
    dccSignature: t.Optional(
      t.String({
        description:
          'Cryptographic signature used to verify `dccQuote`.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
      }),
    ),
    fraudResult: t.Optional(FraudResultSchema),
    issuerUrl: t.Optional(
      t.String({
        description:
          'The URL to direct the shopper to.\n> In case of SecurePlus, do not redirect a shopper to this URL.',
      }),
    ),
    md: t.Optional(t.String({ maxLength: 20000, description: 'The payment session.' })),
    paRequest: t.Optional(
      t.String({
        description:
          'The 3D request data for the issuer.\n\nIf the value is **CUPSecurePlus-CollectSMSVerificationCode**, collect an SMS code from the shopper and pass it in the `/authorise3D` request. For more information, see [3D Secure](https://docs.adyen.com/classic-integration/3d-secure).',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalData3DSecureSchema = t.Object(
  {
    cardHolderInfo: t.Optional(
      t.String({
        description:
          'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
      }),
    ),
    cavv: t.Optional(
      t.String({
        description:
          'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
      }),
    ),
    cavvAlgorithm: t.Optional(t.String({ description: 'The CAVV algorithm used.' })),
    scaExemptionRequested: t.Optional(
      t.String({
        description:
          'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    'threeds2.cardEnrolled': t.Optional(
      t.Boolean({ description: 'Indicates whether a card is enrolled for 3D Secure 2.' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataBillingAddressSchema = t.Object(
  {
    'billingAddress.city': t.Optional(
      t.String({ description: 'The billing address city passed in the payment request.' }),
    ),
    'billingAddress.country': t.Optional(
      t.String({
        description: 'The billing address country passed in the payment request.\n\nExample: NL',
      }),
    ),
    'billingAddress.houseNumberOrName': t.Optional(
      t.String({
        description: 'The billing address house number or name passed in the payment request.',
      }),
    ),
    'billingAddress.postalCode': t.Optional(
      t.String({
        description:
          'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
      }),
    ),
    'billingAddress.stateOrProvince': t.Optional(
      t.String({
        description:
          'The billing address state or province passed in the payment request.\n\nExample: NH',
      }),
    ),
    'billingAddress.street': t.Optional(
      t.String({ description: 'The billing address street passed in the payment request.' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataCardSchema = t.Object(
  {
    cardAltID: t.Optional(
      t.String({
        description:
          'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
      }),
    ),
    cardBin: t.Optional(
      t.String({
        description:
          'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
      }),
    ),
    cardHolderName: t.Optional(
      t.String({ description: 'The cardholder name passed in the payment request.' }),
    ),
    cardIssuingBank: t.Optional(
      t.String({
        description:
          'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
      }),
    ),
    cardIssuingCountry: t.Optional(
      t.String({ description: 'The country where the card was issued.\n\nExample: US' }),
    ),
    cardIssuingCurrency: t.Optional(
      t.String({
        description:
          'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
      }),
    ),
    cardPaymentMethod: t.Optional(
      t.String({
        description: 'The card payment method used for the transaction.\n\nExample: amex',
      }),
    ),
    cardProductId: t.Optional(
      t.String({
        description:
          'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
      }),
    ),
    cardSummary: t.Optional(
      t.String({
        description:
          'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
      }),
    ),
    issuerBin: t.Optional(
      t.String({
        description:
          'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataCommonSchema = t.Object(
  {
    acquirerAccountCode: t.Optional(
      t.String({
        description:
          'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
      }),
    ),
    acquirerCode: t.Optional(
      t.String({
        description:
          'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
      }),
    ),
    acquirerReference: t.Optional(
      t.String({
        description:
          'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
      }),
    ),
    alias: t.Optional(
      t.String({ description: 'The Adyen alias of the card.\n\nExample: H167852639363479' }),
    ),
    aliasType: t.Optional(
      t.String({ description: 'The type of the card alias.\n\nExample: Default' }),
    ),
    authCode: t.Optional(
      t.String({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
      }),
    ),
    authorisationMid: t.Optional(t.String({ description: 'Merchant ID known by the acquirer.' })),
    authorisedAmountCurrency: t.Optional(
      t.String({
        description:
          'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    authorisedAmountValue: t.Optional(
      t.String({
        description:
          'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    avsResult: t.Optional(
      t.String({
        description:
          'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
      }),
    ),
    avsResultRaw: t.Optional(
      t.String({
        description: 'Raw AVS result received from the acquirer, where available.\n\nExample: D',
      }),
    ),
    bic: t.Optional(
      t.String({
        description:
          'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
      }),
    ),
    coBrandedWith: t.Optional(
      t.String({ description: 'Includes the co-branded card information.' }),
    ),
    cvcResult: t.Optional(
      t.String({ example: '1 Matches', description: 'The result of CVC verification.' }),
    ),
    cvcResultRaw: t.Optional(
      t.String({ example: 'M', description: 'The raw result of CVC verification.' }),
    ),
    dsTransID: t.Optional(
      t.String({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
      }),
    ),
    eci: t.Optional(
      t.String({
        description:
          'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
      }),
    ),
    expiryDate: t.Optional(
      t.String({
        description:
          'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
      }),
    ),
    extraCostsCurrency: t.Optional(
      t.String({
        description:
          'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
      }),
    ),
    extraCostsValue: t.Optional(
      t.String({
        description:
          'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
      }),
    ),
    'fraudCheck-[itemNr]-[FraudCheckname]': t.Optional(
      t.String({
        description:
          'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
      }),
    ),
    fraudManualReview: t.Optional(
      t.String({ description: 'Indicates if the payment is sent to manual review.' }),
    ),
    fraudResultType: t.Optional(
      t.UnionEnum(['AMBER', 'GREEN', 'RED'], {
        description:
          'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
        default: undefined,
      }),
    ),
    fraudRiskLevel: t.Optional(
      t.UnionEnum(['veryLow', 'low', 'medium', 'high', 'veryHigh'], {
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        default: undefined,
      }),
    ),
    fundingSource: t.Optional(
      t.String({
        description:
          "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
      }),
    ),
    fundsAvailability: t.Optional(
      t.String({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
      }),
    ),
    inferredRefusalReason: t.Optional(
      t.String({
        description:
          'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
      }),
    ),
    isCardCommercial: t.Optional(
      t.String({ description: 'Indicates if the card is used for business purposes only.' }),
    ),
    issuerCountry: t.Optional(
      t.String({
        description:
          'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
      }),
    ),
    liabilityShift: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether a liability shift was offered for this payment.',
      }),
    ),
    mcBankNetReferenceNumber: t.Optional(
      t.String({
        description:
          'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    merchantAdviceCode: t.Optional(
      t.String({
        description:
          'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
      }),
    ),
    merchantReference: t.Optional(
      t.String({ description: 'The reference provided for the transaction.' }),
    ),
    networkProcessingMode: t.Optional(
      t.String({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
      }),
    ),
    paymentAccountReference: t.Optional(
      t.String({
        description:
          'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({ description: 'The payment method used in the transaction.' }),
    ),
    paymentMethodVariant: t.Optional(
      t.String({
        description:
          'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
      }),
    ),
    payoutEligible: t.Optional(
      t.String({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
      }),
    ),
    realtimeAccountUpdaterStatus: t.Optional(
      t.String({
        description:
          'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
      }),
    ),
    receiptFreeText: t.Optional(
      t.String({ description: 'Message to be displayed on the terminal.' }),
    ),
    'recurring.contractTypes': t.Optional(
      t.String({ description: 'The recurring contract types applicable to the transaction.' }),
    ),
    'recurring.firstPspReference': t.Optional(
      t.String({
        description:
          "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
      }),
    ),
    'recurring.recurringDetailReference': t.Optional(
      t.String({
        description: 'The reference that uniquely identifies the recurring transaction.',
        deprecated: true,
      }),
    ),
    'recurring.shopperReference': t.Optional(
      t.String({
        description: 'The provided reference of the shopper for a recurring transaction.',
        deprecated: true,
      }),
    ),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description: 'The processing model used for the recurring transaction.',
        default: undefined,
      }),
    ),
    referred: t.Optional(
      t.String({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: t.Optional(
      t.String({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    requestAmount: t.Optional(t.String({ description: 'The amount of the payment request.' })),
    requestCurrencyCode: t.Optional(
      t.String({ description: 'The currency of the payment request.' }),
    ),
    shopperInteraction: t.Optional(
      t.String({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
      }),
    ),
    terminalId: t.Optional(
      t.String({
        description: 'The terminal ID used in a point-of-sale payment.\n\nExample: 06022622',
      }),
    ),
    threeDAuthenticated: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: t.Optional(
      t.String({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: t.Optional(
      t.String({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: t.Optional(t.String({ description: 'The 3D Secure 2 version.' })),
    'tokenization.shopperReference': t.Optional(
      t.String({
        description:
          'The reference for the shopper that you sent when tokenizing the payment details.',
      }),
    ),
    'tokenization.store.operationType': t.Optional(
      t.UnionEnum(['created', 'updated', 'alreadyExisting'], {
        description:
          'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
        default: undefined,
      }),
    ),
    'tokenization.storedPaymentMethodId': t.Optional(
      t.String({
        description: 'The reference that uniquely identifies tokenized payment details.',
      }),
    ),
    transactionLinkId: t.Optional(
      t.String({
        description:
          'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
      }),
    ),
    visaTransactionId: t.Optional(
      t.String({
        description:
          'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    xid: t.Optional(
      t.String({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataDomesticErrorSchema = t.Object(
  {
    domesticRefusalReasonRaw: t.Optional(
      t.String({
        description:
          'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
      }),
    ),
    domesticShopperAdvice: t.Optional(
      t.String({
        description:
          'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataInstallmentsSchema = t.Object(
  {
    'installmentPaymentData.installmentType': t.Optional(
      t.String({
        description:
          'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
      }),
    ),
    'installmentPaymentData.option[itemNr].annualPercentageRate': t.Optional(
      t.String({ description: 'Annual interest rate.' }),
    ),
    'installmentPaymentData.option[itemNr].firstInstallmentAmount': t.Optional(
      t.String({ description: 'First Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].installmentFee': t.Optional(
      t.String({ description: 'Installment fee amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].interestRate': t.Optional(
      t.String({ description: 'Interest rate for the installment period.' }),
    ),
    'installmentPaymentData.option[itemNr].maximumNumberOfInstallments': t.Optional(
      t.String({ description: 'Maximum number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].minimumNumberOfInstallments': t.Optional(
      t.String({ description: 'Minimum number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].numberOfInstallments': t.Optional(
      t.String({ description: 'Total number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].subsequentInstallmentAmount': t.Optional(
      t.String({ description: 'Subsequent Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].totalAmountDue': t.Optional(
      t.String({ description: 'Total amount in minor units.' }),
    ),
    'installmentPaymentData.paymentOptions': t.Optional(
      t.String({
        description:
          'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
      }),
    ),
    'installments.value': t.Optional(
      t.String({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataNetworkTokensSchema = t.Object(
  {
    'networkToken.available': t.Optional(
      t.String({
        description: 'Indicates whether a network token is available for the specified card.',
      }),
    ),
    'networkToken.bin': t.Optional(
      t.String({
        description:
          'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
      }),
    ),
    'networkToken.tokenSummary': t.Optional(
      t.String({ description: 'The last four digits of a network token.' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataOpiSchema = t.Object(
  {
    'opi.transToken': t.Optional(
      t.String({
        description:
          'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataSepaSchema = t.Object(
  {
    'sepadirectdebit.dateOfSignature': t.Optional(
      t.String({ description: 'The transaction signature date.\n\nFormat: yyyy-MM-dd' }),
    ),
    'sepadirectdebit.mandateId': t.Optional(
      t.String({
        description: 'Its value corresponds to the pspReference value of the transaction.',
      }),
    ),
    'sepadirectdebit.sepadirectdebit.dueDate': t.Optional(
      t.String({ description: "The date that the the shopper's bank account is charged." }),
    ),
    'sepadirectdebit.sequenceType': t.Optional(
      t.String({
        description:
          'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAdditionalDataSwishSchema = t.Object(
  {
    'swish.payerAlias': t.Optional(
      t.String({ description: "A Swish shopper's telephone number." }),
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

export const StoreDetailAndSubmitRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    amount: AmountSchema,
    bank: t.Optional(BankAccountSchema),
    billingAddress: t.Optional(AddressSchema),
    card: t.Optional(CardSchema),
    dateOfBirth: t.Date({
      description:
        'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
    }),
    entityType: t.UnionEnum(['NaturalPerson', 'Company'], {
      description: 'The type of the entity the payout is processed for.',
      default: undefined,
    }),
    fraudOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    nationality: t.String({
      maxLength: 2,
      description:
        "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
    }),
    recurring: RecurringSchema,
    reference: t.String({
      description:
        'The merchant reference for this payment. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
    }),
    selectedBrand: t.Optional(
      t.String({
        description:
          'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
      }),
    ),
    shopperEmail: t.String({ description: "The shopper's email address." }),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.String({
      description: "The shopper's reference for the payment transaction.",
    }),
    shopperStatement: t.Optional(
      t.String({
        description:
          'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    telephoneNumber: t.Optional(t.String({ description: "The shopper's phone number." })),
  },
  { additionalProperties: false },
)

export const StoreDetailAndSubmitResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.',
      }),
    ),
    pspReference: t.String({ description: 'A new reference to uniquely identify this request.' }),
    refusalReason: t.Optional(
      t.String({ description: 'In case of refusal, an informational message for the reason.' }),
    ),
    resultCode: t.String({
      description:
        'The response:\n\n* In case of success is payout-submit-received.\n* In case of an error, an informational message is returned.',
    }),
  },
  { additionalProperties: false },
)

export const StoreDetailRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    bank: t.Optional(BankAccountSchema),
    billingAddress: t.Optional(AddressSchema),
    card: t.Optional(CardSchema),
    dateOfBirth: t.Date({
      description:
        'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
    }),
    entityType: t.UnionEnum(['NaturalPerson', 'Company'], {
      description: 'The type of the entity the payout is processed for.',
      default: undefined,
    }),
    fraudOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    nationality: t.String({
      maxLength: 2,
      description:
        "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
    }),
    recurring: RecurringSchema,
    selectedBrand: t.Optional(
      t.String({
        description:
          'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
      }),
    ),
    shopperEmail: t.String({ description: "The shopper's email address." }),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.String({
      description: "The shopper's reference for the payment transaction.",
    }),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    telephoneNumber: t.Optional(t.String({ description: "The shopper's phone number." })),
  },
  { additionalProperties: false },
)

export const StoreDetailResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.',
      }),
    ),
    pspReference: t.String({ description: 'A new reference to uniquely identify this request.' }),
    recurringDetailReference: t.String({
      description: 'The token which you can use later on for submitting the payout.',
    }),
    resultCode: t.String({
      description:
        'The result code of the transaction. `Success` indicates that the details were stored successfully.',
    }),
  },
  { additionalProperties: false },
)

export const SubmitRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    amount: AmountSchema,
    dateOfBirth: t.Optional(
      t.Date({
        description:
          'The date of birth.\nFormat: ISO-8601; example: YYYY-MM-DD\n\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n\n> This field is mandatory for natural persons. \n> This field is required to update the existing `dateOfBirth` that is associated with this recurring contract.',
      }),
    ),
    entityType: t.Optional(
      t.UnionEnum(['NaturalPerson', 'Company'], {
        description:
          'The type of the entity the payout is processed for.\n\nAllowed values:\n* NaturalPerson\n* Company\n> This field is required to update the existing `entityType` that is associated with this recurring contract.',
        default: undefined,
      }),
    ),
    fraudOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier you want to process the transaction request with.',
    }),
    nationality: t.Optional(
      t.String({
        description:
          "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').\n\n> This field is required to update the existing nationality that is associated with this recurring contract.",
      }),
    ),
    recurring: RecurringSchema,
    reference: t.String({
      description:
        'The merchant reference for this payout. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
    }),
    selectedRecurringDetailReference: t.String({
      description:
        'This is the `recurringDetailReference` you want to use for this payout.\n\nYou can use the value LATEST to select the most recently used recurring detail.',
    }),
    shopperEmail: t.String({ description: "The shopper's email address." }),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.String({
      description: "The shopper's reference for the payout transaction.",
    }),
    shopperStatement: t.Optional(
      t.String({
        description:
          'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
  },
  { additionalProperties: false },
)

export const SubmitResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.',
      }),
    ),
    pspReference: t.String({ description: 'A new reference to uniquely identify this request.' }),
    refusalReason: t.Optional(
      t.String({ description: 'In case of refusal, an informational message for the reason.' }),
    ),
    resultCode: t.String({
      description:
        'The response:\n* In case of success, it is `payout-submit-received`.\n* In case of an error, an informational message is returned.',
    }),
  },
  { additionalProperties: false },
)
