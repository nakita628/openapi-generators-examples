import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddressSchema = type({
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The name of the city. Maximum length: 3000 characters.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  houseNumberOrName: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The number or name of the house. Maximum length: 3000 characters.'),
  postalCode: type('string').describe(
    'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
  ),
  street: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  '+': 'reject',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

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

export const BankAccountSchema = type({
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankCity?': type('string').describe('The bank city.'),
  'bankLocationId?': type('string').describe(
    'The location id of the bank. The field value is `nil` in most cases.',
  ),
  'bankName?': type('string').describe('The name of the bank.'),
  'bic?': type('string').describe(
    'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
  ),
  'countryCode?': type('string').describe(
    "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
  ),
  'iban?': type('string').describe(
    'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
  ),
  'ownerName?': type('string').describe(
    "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
  ),
  'taxId?': type('string').describe("The bank account holder's tax ID."),
  '+': 'reject',
}).configure({ ref: 'BankAccount' })

export type BankAccount = typeof BankAccountSchema.infer

export const CardSchema = type({
  'cvc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
    ),
  'expiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
    ),
  'expiryYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The card expiry year.\nFormat: 4 digits. For example: 2020'),
  'holderName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the cardholder, as printed on the card.'),
  'issueNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('The issue number of the card (for some UK debit cards only).'),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
    ),
  'startMonth?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('The month component of the start date (for some UK debit cards only).'),
  'startYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The year component of the start date (for some UK debit cards only).'),
  '+': 'reject',
}).configure({ ref: 'Card' })

export type Card = typeof CardSchema.infer

export const FraudCheckResultSchema = type({
  accountScore: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The fraud score generated by the risk check.',
  ),
  checkId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the risk check.',
  ),
  name: type('string').describe('The name of the risk check.'),
  '+': 'reject',
}).configure({ ref: 'FraudCheckResult' })

export type FraudCheckResult = typeof FraudCheckResultSchema.infer

export const FraudCheckResultWrapperSchema = type({
  'FraudCheckResult?': FraudCheckResultSchema,
}).configure({ ref: 'FraudCheckResultWrapper' })

export type FraudCheckResultWrapper = typeof FraudCheckResultWrapperSchema.infer

export const FraudResultSchema = type({
  accountScore: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total fraud score generated by the risk checks.',
  ),
  'results?': type(FraudCheckResultWrapperSchema)
    .array()
    .describe('The result of the individual risk checks.'),
  '+': 'reject',
}).configure({ ref: 'FraudResult' })

export type FraudResult = typeof FraudResultSchema.infer

export const NameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
}).configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const FundSourceSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'A map of name-value pairs for passing additional or industry-specific data.',
  ),
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'card?': CardSchema.describe(
    'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
  ),
  'shopperEmail?': type('string').describe('Email address of the person.'),
  'shopperName?': NameSchema.describe('Name of the person.'),
  'telephoneNumber?': type('string').describe('Phone number of the person'),
  '+': 'reject',
}).configure({ ref: 'FundSource' })

export type FundSource = typeof FundSourceSchema.infer

export const ModifyRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payout request.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  originalReference: type('string').describe(
    'The PSP reference received in the `/submitThirdParty` response.',
  ),
  '+': 'reject',
}).configure({ ref: 'ModifyRequest' })

export type ModifyRequest = typeof ModifyRequestSchema.infer

export const ModifyResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular response.',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character string reference associated with the transaction. This value is globally unique; quote it when communicating with us about this response.",
  ),
  response: type('string').describe(
    'The response:\n* In case of success, it is either `payout-confirm-received` or `payout-decline-received`.\n* In case of an error, an informational message is returned.',
  ),
  '+': 'reject',
}).configure({ ref: 'ModifyResponse' })

export type ModifyResponse = typeof ModifyResponseSchema.infer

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

export const PayoutRequestSchema = type({
  amount: AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'billingAddress?': AddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'card?': CardSchema.describe(
    'A container for card data.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  'fundSource?': FundSourceSchema.describe('The person or entity funding the money.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'recurring?': RecurringSchema.describe(
    'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
  ),
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'selectedRecurringDetailReference?': type('string').describe(
    'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
  ),
  'shopperEmail?': type('string').describe(
    "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperName?': NameSchema.describe("The shopper's full name."),
  'shopperReference?': type('string').describe(
    'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  '+': 'reject',
}).configure({ ref: 'PayoutRequest' })

export type PayoutRequest = typeof PayoutRequestSchema.infer

export const ResponseAdditionalData3DSecureSchema = type({
  'cardHolderInfo?': type('string').describe(
    'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
  ),
  'cavv?': type('string').describe(
    'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
  ),
  'cavvAlgorithm?': type('string').describe('The CAVV algorithm used.'),
  'scaExemptionRequested?': type('string').describe(
    'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
  ),
  'threeds2.cardEnrolled?': type('boolean').describe(
    'Indicates whether a card is enrolled for 3D Secure 2.',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalData3DSecure' })

export type ResponseAdditionalData3DSecure = typeof ResponseAdditionalData3DSecureSchema.infer

export const ResponseAdditionalDataBillingAddressSchema = type({
  'billingAddress.city?': type('string').describe(
    'The billing address city passed in the payment request.',
  ),
  'billingAddress.country?': type('string').describe(
    'The billing address country passed in the payment request.\n\nExample: NL',
  ),
  'billingAddress.houseNumberOrName?': type('string').describe(
    'The billing address house number or name passed in the payment request.',
  ),
  'billingAddress.postalCode?': type('string').describe(
    'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
  ),
  'billingAddress.stateOrProvince?': type('string').describe(
    'The billing address state or province passed in the payment request.\n\nExample: NH',
  ),
  'billingAddress.street?': type('string').describe(
    'The billing address street passed in the payment request.',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataBillingAddress' })

export type ResponseAdditionalDataBillingAddress =
  typeof ResponseAdditionalDataBillingAddressSchema.infer

export const ResponseAdditionalDataCardSchema = type({
  'cardAltID?': type('string').describe(
    'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
  ),
  'cardBin?': type('string').describe(
    'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
  ),
  'cardHolderName?': type('string').describe('The cardholder name passed in the payment request.'),
  'cardIssuingBank?': type('string').describe(
    'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
  ),
  'cardIssuingCountry?': type('string').describe(
    'The country where the card was issued.\n\nExample: US',
  ),
  'cardIssuingCurrency?': type('string').describe(
    'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
  ),
  'cardPaymentMethod?': type('string').describe(
    'The card payment method used for the transaction.\n\nExample: amex',
  ),
  'cardProductId?': type('string').describe(
    'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
  ),
  'cardSummary?': type('string').describe(
    'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
  ),
  'issuerBin?': type('string').describe(
    'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataCard' })

export type ResponseAdditionalDataCard = typeof ResponseAdditionalDataCardSchema.infer

export const ResponseAdditionalDataCommonSchema = type({
  'acquirerAccountCode?': type('string').describe(
    'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
  ),
  'acquirerCode?': type('string').describe(
    'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
  ),
  'acquirerReference?': type('string').describe(
    'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
  ),
  'alias?': type('string').describe('The Adyen alias of the card.\n\nExample: H167852639363479'),
  'aliasType?': type('string').describe('The type of the card alias.\n\nExample: Default'),
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
  ),
  'authorisationMid?': type('string').describe('Merchant ID known by the acquirer.'),
  'authorisedAmountCurrency?': type('string').describe(
    'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'authorisedAmountValue?': type('string').describe(
    'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'avsResult?': type('string').describe(
    'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
  ),
  'avsResultRaw?': type('string').describe(
    'Raw AVS result received from the acquirer, where available.\n\nExample: D',
  ),
  'bic?': type('string').describe(
    'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
  ),
  'coBrandedWith?': type('string').describe('Includes the co-branded card information.'),
  'cvcResult?': type('string').describe('The result of CVC verification.'),
  'cvcResultRaw?': type('string').describe('The raw result of CVC verification.'),
  'dsTransID?': type('string').describe(
    'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
  ),
  'eci?': type('string').describe(
    'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
  ),
  'expiryDate?': type('string').describe(
    'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
  ),
  'extraCostsCurrency?': type('string').describe(
    'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
  ),
  'extraCostsValue?': type('string').describe(
    'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
  ),
  'fraudCheck-[itemNr]-[FraudCheckname]?': type('string').describe(
    'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
  ),
  'fraudManualReview?': type('string').describe(
    'Indicates if the payment is sent to manual review.',
  ),
  'fraudResultType?': type("'AMBER' | 'GREEN' | 'RED'").describe(
    'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
  ),
  'fraudRiskLevel?': type("'veryLow' | 'low' | 'medium' | 'high' | 'veryHigh'").describe(
    'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
  ),
  'fundingSource?': type('string').describe(
    "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
  ),
  'fundsAvailability?': type('string').describe(
    'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
  ),
  'inferredRefusalReason?': type('string').describe(
    'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
  ),
  'isCardCommercial?': type('string').describe(
    'Indicates if the card is used for business purposes only.',
  ),
  'issuerCountry?': type('string').describe(
    'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
  ),
  'liabilityShift?': type('string').describe(
    'A Boolean value indicating whether a liability shift was offered for this payment.',
  ),
  'mcBankNetReferenceNumber?': type('string').describe(
    'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
  ),
  'merchantAdviceCode?': type('string').describe(
    'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
  ),
  'merchantReference?': type('string').describe('The reference provided for the transaction.'),
  'networkProcessingMode?': type('string').describe(
    'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
  ),
  'networkTxReference?': type('string').describe(
    'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
  ),
  'ownerName?': type('string').describe(
    'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
  ),
  'paymentAccountReference?': type('string').describe(
    'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
  ),
  'paymentMethod?': type('string').describe('The payment method used in the transaction.'),
  'paymentMethodVariant?': type('string').describe(
    'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
  ),
  'payoutEligible?': type('string').describe(
    'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
  ),
  'realtimeAccountUpdaterStatus?': type('string').describe(
    'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
  ),
  'receiptFreeText?': type('string').describe('Message to be displayed on the terminal.'),
  'recurring.contractTypes?': type('string').describe(
    'The recurring contract types applicable to the transaction.',
  ),
  'recurring.firstPspReference?': type('string').describe(
    "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
  ),
  'recurring.recurringDetailReference?': type('string').describe(
    'The reference that uniquely identifies the recurring transaction.',
  ),
  'recurring.shopperReference?': type('string').describe(
    'The provided reference of the shopper for a recurring transaction.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe('The processing model used for the recurring transaction.'),
  'referred?': type('string').describe(
    'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
  ),
  'refusalReasonRaw?': type('string').describe(
    'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
  ),
  'requestAmount?': type('string').describe('The amount of the payment request.'),
  'requestCurrencyCode?': type('string').describe('The currency of the payment request.'),
  'shopperInteraction?': type('string').describe(
    'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
  ),
  'shopperReference?': type('string').describe(
    'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
  ),
  'terminalId?': type('string').describe(
    'The terminal ID used in a point-of-sale payment.\n\nExample: 06022622',
  ),
  'threeDAuthenticated?': type('string').describe(
    'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
  ),
  'threeDAuthenticatedResponse?': type('string').describe(
    'The raw 3DS authentication result from the card issuer.\n\nExample: N',
  ),
  'threeDOffered?': type('string').describe(
    'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
  ),
  'threeDOfferedResponse?': type('string').describe(
    'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
  ),
  'threeDSVersion?': type('string').describe('The 3D Secure 2 version.'),
  'tokenization.shopperReference?': type('string').describe(
    'The reference for the shopper that you sent when tokenizing the payment details.',
  ),
  'tokenization.store.operationType?': type("'created' | 'updated' | 'alreadyExisting'").describe(
    'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
  ),
  'tokenization.storedPaymentMethodId?': type('string').describe(
    'The reference that uniquely identifies tokenized payment details.',
  ),
  'transactionLinkId?': type('string').describe(
    'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
  ),
  'visaTransactionId?': type('string').describe(
    'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
  ),
  'xid?': type('string').describe(
    "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataCommon' })

export type ResponseAdditionalDataCommon = typeof ResponseAdditionalDataCommonSchema.infer

export const ResponseAdditionalDataDomesticErrorSchema = type({
  'domesticRefusalReasonRaw?': type('string').describe(
    'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
  ),
  'domesticShopperAdvice?': type('string').describe(
    'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataDomesticError' })

export type ResponseAdditionalDataDomesticError =
  typeof ResponseAdditionalDataDomesticErrorSchema.infer

export const ResponseAdditionalDataInstallmentsSchema = type({
  'installmentPaymentData.installmentType?': type('string').describe(
    'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
  ),
  'installmentPaymentData.option[itemNr].annualPercentageRate?':
    type('string').describe('Annual interest rate.'),
  'installmentPaymentData.option[itemNr].firstInstallmentAmount?': type('string').describe(
    'First Installment Amount in minor units.',
  ),
  'installmentPaymentData.option[itemNr].installmentFee?': type('string').describe(
    'Installment fee amount in minor units.',
  ),
  'installmentPaymentData.option[itemNr].interestRate?': type('string').describe(
    'Interest rate for the installment period.',
  ),
  'installmentPaymentData.option[itemNr].maximumNumberOfInstallments?': type('string').describe(
    'Maximum number of installments possible for this payment.',
  ),
  'installmentPaymentData.option[itemNr].minimumNumberOfInstallments?': type('string').describe(
    'Minimum number of installments possible for this payment.',
  ),
  'installmentPaymentData.option[itemNr].numberOfInstallments?': type('string').describe(
    'Total number of installments possible for this payment.',
  ),
  'installmentPaymentData.option[itemNr].subsequentInstallmentAmount?': type('string').describe(
    'Subsequent Installment Amount in minor units.',
  ),
  'installmentPaymentData.option[itemNr].totalAmountDue?': type('string').describe(
    'Total amount in minor units.',
  ),
  'installmentPaymentData.paymentOptions?': type('string').describe(
    'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
  ),
  'installments.value?': type('string').describe(
    'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataInstallments' })

export type ResponseAdditionalDataInstallments =
  typeof ResponseAdditionalDataInstallmentsSchema.infer

export const ResponseAdditionalDataNetworkTokensSchema = type({
  'networkToken.available?': type('string').describe(
    'Indicates whether a network token is available for the specified card.',
  ),
  'networkToken.bin?': type('string').describe(
    'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
  ),
  'networkToken.tokenSummary?': type('string').describe('The last four digits of a network token.'),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataNetworkTokens' })

export type ResponseAdditionalDataNetworkTokens =
  typeof ResponseAdditionalDataNetworkTokensSchema.infer

export const ResponseAdditionalDataOpiSchema = type({
  'opi.transToken?': type('string').describe(
    'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataOpi' })

export type ResponseAdditionalDataOpi = typeof ResponseAdditionalDataOpiSchema.infer

export const ResponseAdditionalDataSepaSchema = type({
  'sepadirectdebit.dateOfSignature?': type('string').describe(
    'The transaction signature date.\n\nFormat: yyyy-MM-dd',
  ),
  'sepadirectdebit.mandateId?': type('string').describe(
    'Its value corresponds to the pspReference value of the transaction.',
  ),
  'sepadirectdebit.sepadirectdebit.dueDate?': type('string').describe(
    "The date that the the shopper's bank account is charged.",
  ),
  'sepadirectdebit.sequenceType?': type('string').describe(
    'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
  ),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataSepa' })

export type ResponseAdditionalDataSepa = typeof ResponseAdditionalDataSepaSchema.infer

export const ResponseAdditionalDataSwishSchema = type({
  'swish.payerAlias?': type('string').describe("A Swish shopper's telephone number."),
  '+': 'reject',
}).configure({ ref: 'ResponseAdditionalDataSwish' })

export type ResponseAdditionalDataSwish = typeof ResponseAdditionalDataSwishSchema.infer

export const PayoutResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
  ),
  'dccAmount?': AmountSchema.describe(
    'Includes the currency of the conversion and the value of the transaction.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
  ),
  'dccSignature?': type('string').describe(
    'Cryptographic signature used to verify `dccQuote`.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
  ),
  'fraudResult?': FraudResultSchema.describe('The fraud result properties of the payment.'),
  'issuerUrl?': type('string').describe(
    'The URL to direct the shopper to.\n> In case of SecurePlus, do not redirect a shopper to this URL.',
  ),
  'md?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('The payment session.'),
  'paRequest?': type('string').describe(
    'The 3D request data for the issuer.\n\nIf the value is **CUPSecurePlus-CollectSMSVerificationCode**, collect an SMS code from the shopper and pass it in the `/authorise3D` request. For more information, see [3D Secure](https://docs.adyen.com/classic-integration/3d-secure).',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
  ),
  'resultCode?': type(
    "'AuthenticationFinished' | 'AuthenticationNotRequired' | 'Authorised' | 'Cancelled' | 'ChallengeShopper' | 'Error' | 'IdentifyShopper' | 'PartiallyAuthorised' | 'Pending' | 'PresentToShopper' | 'Received' | 'RedirectShopper' | 'Refused' | 'Success'",
  ).describe(
    "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
  ),
  '+': 'reject',
}).configure({ ref: 'PayoutResponse' })

export type PayoutResponse = typeof PayoutResponseSchema.infer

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

export const StoreDetailAndSubmitRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular request.',
  ),
  amount: AmountSchema.describe(
    'A container object for the payable amount information of the transaction.',
  ),
  'bank?': BankAccountSchema.describe(
    'A container for bank account data.\n> This field is mandatory if `card` is not provided.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address.\n\n> The `billingAddress` object is required for cross-border payouts to and from Canada. Include all of the fields within this object.',
  ),
  'card?': CardSchema.describe(
    'A container for card data.\n> This field is mandatory if `bank` is not provided.',
  ),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
  ),
  entityType: type("'NaturalPerson' | 'Company'").describe(
    'The type of the entity the payout is processed for.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  nationality: type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
    ),
  recurring: RecurringSchema.describe(
    'A container for the type of recurring contract to be retrieved.\n\nThe recurring.contract must be set to `PAYOUT`',
  ),
  reference: type('string').describe(
    'The merchant reference for this payment. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
  ),
  'selectedBrand?': type('string').describe(
    'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
  ),
  shopperEmail: type('string').describe("The shopper's email address."),
  'shopperName?': NameSchema.describe(
    "The shopper's name.\n\nWhen the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.",
  ),
  shopperReference: type('string').describe("The shopper's reference for the payment transaction."),
  'shopperStatement?': type('string').describe(
    'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
  ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'telephoneNumber?': type('string').describe("The shopper's phone number."),
  '+': 'reject',
}).configure({ ref: 'StoreDetailAndSubmitRequest' })

export type StoreDetailAndSubmitRequest = typeof StoreDetailAndSubmitRequestSchema.infer

export const StoreDetailAndSubmitResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular response.',
  ),
  pspReference: type('string').describe('A new reference to uniquely identify this request.'),
  'refusalReason?': type('string').describe(
    'In case of refusal, an informational message for the reason.',
  ),
  resultCode: type('string').describe(
    'The response:\n\n* In case of success is payout-submit-received.\n* In case of an error, an informational message is returned.',
  ),
  '+': 'reject',
}).configure({ ref: 'StoreDetailAndSubmitResponse' })

export type StoreDetailAndSubmitResponse = typeof StoreDetailAndSubmitResponseSchema.infer

export const StoreDetailRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular request.',
  ),
  'bank?': BankAccountSchema.describe(
    'A container for bank account data.\n> This field is mandatory if `card` is not provided.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address.\n\n> The `billingAddress` object is required for cross-border payouts to and from Canada. Include all of the fields within this object.',
  ),
  'card?': CardSchema.describe(
    'A container for card data.\n> This field is mandatory if `bank` is not provided.',
  ),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of birth.\nFormat: [ISO-8601](https://www.w3.org/TR/NOTE-datetime); example: YYYY-MM-DD\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n> This field is mandatory for natural persons.',
  ),
  entityType: type("'NaturalPerson' | 'Company'").describe(
    'The type of the entity the payout is processed for.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  nationality: type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').",
    ),
  recurring: RecurringSchema.describe(
    'A container for the type of recurring contract to be retrieved.\n\nThe recurring.contract must be set to `PAYOUT`',
  ),
  'selectedBrand?': type('string').describe(
    'The name of the brand to make a payout to.\n\nFor Paysafecard it must be set to `paysafecard`.',
  ),
  shopperEmail: type('string').describe("The shopper's email address."),
  'shopperName?': NameSchema.describe(
    "The shopper's name.\n\nWhen the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.",
  ),
  shopperReference: type('string').describe("The shopper's reference for the payment transaction."),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'telephoneNumber?': type('string').describe("The shopper's phone number."),
  '+': 'reject',
}).configure({ ref: 'StoreDetailRequest' })

export type StoreDetailRequest = typeof StoreDetailRequestSchema.infer

export const StoreDetailResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular response.',
  ),
  pspReference: type('string').describe('A new reference to uniquely identify this request.'),
  recurringDetailReference: type('string').describe(
    'The token which you can use later on for submitting the payout.',
  ),
  resultCode: type('string').describe(
    'The result code of the transaction. `Success` indicates that the details were stored successfully.',
  ),
  '+': 'reject',
}).configure({ ref: 'StoreDetailResponse' })

export type StoreDetailResponse = typeof StoreDetailResponseSchema.infer

export const SubmitRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular request.',
  ),
  amount: AmountSchema.describe(
    'A container object for the payable amount information of the transaction.',
  ),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of birth.\nFormat: ISO-8601; example: YYYY-MM-DD\n\nFor Paysafecard it must be the same as used when registering the Paysafecard account.\n\n> This field is mandatory for natural persons. \n> This field is required to update the existing `dateOfBirth` that is associated with this recurring contract.',
  ),
  'entityType?': type("'NaturalPerson' | 'Company'").describe(
    'The type of the entity the payout is processed for.\n\nAllowed values:\n* NaturalPerson\n* Company\n> This field is required to update the existing `entityType` that is associated with this recurring contract.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier you want to process the transaction request with.',
  ),
  'nationality?': type('string').describe(
    "The shopper's nationality.\n\nA valid value is an ISO 2-character country code (e.g. 'NL').\n\n> This field is required to update the existing nationality that is associated with this recurring contract.",
  ),
  recurring: RecurringSchema.describe(
    'A container for the type of recurring contract to be retrieved.\n\nThe `recurring.contract` must be set to "PAYOUT".',
  ),
  reference: type('string').describe(
    'The merchant reference for this payout. This reference will be used in all communication to the merchant about the status of the payout. Although it is a good idea to make sure it is unique, this is not a requirement.',
  ),
  selectedRecurringDetailReference: type('string').describe(
    'This is the `recurringDetailReference` you want to use for this payout.\n\nYou can use the value LATEST to select the most recently used recurring detail.',
  ),
  shopperEmail: type('string').describe("The shopper's email address."),
  'shopperName?': NameSchema.describe(
    "The shopper's name.\n\nIn case the `entityType` is `Company`, the `shopperName.lastName` must contain the company name.\n\n> This field is required to update the existing `shopperName` associated with a recurring contract.",
  ),
  shopperReference: type('string').describe("The shopper's reference for the payout transaction."),
  'shopperStatement?': type('string').describe(
    'The description of this payout. This description is shown on the bank statement of the shopper (if this is supported by the chosen payment method).',
  ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  '+': 'reject',
}).configure({ ref: 'SubmitRequest' })

export type SubmitRequest = typeof SubmitRequestSchema.infer

export const SubmitResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular response.',
  ),
  pspReference: type('string').describe('A new reference to uniquely identify this request.'),
  'refusalReason?': type('string').describe(
    'In case of refusal, an informational message for the reason.',
  ),
  resultCode: type('string').describe(
    'The response:\n* In case of success, it is `payout-submit-received`.\n* In case of an error, an informational message is returned.',
  ),
  '+': 'reject',
}).configure({ ref: 'SubmitResponse' })

export type SubmitResponse = typeof SubmitResponseSchema.infer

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
