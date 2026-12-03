import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountInfoSchema = type({
  'accountAgeIndicator?': type(
    "'notApplicable' | 'thisTransaction' | 'lessThan30Days' | 'from30To60Days' | 'moreThan60Days'",
  ).describe(
    "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
  ),
  'accountChangeDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Date when the shopper's account was last changed."),
  'accountChangeIndicator?': type(
    "'thisTransaction' | 'lessThan30Days' | 'from30To60Days' | 'moreThan60Days'",
  ).describe(
    "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
  ),
  'accountCreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Date when the shopper's account was created."),
  'accountType?': type("'notApplicable' | 'credit' | 'debit'").describe(
    'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
  ),
  'addCardAttemptsDay?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of attempts the shopper tried to add a card to their account in the last day.',
  ),
  'deliveryAddressUsageDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the selected delivery address was first used.'),
  'deliveryAddressUsageIndicator?': type(
    "'thisTransaction' | 'lessThan30Days' | 'from30To60Days' | 'moreThan60Days'",
  ).describe(
    'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
  ),
  'homePhone?': type('string').describe(
    "Shopper's home phone number (including the country code).",
  ),
  'mobilePhone?': type('string').describe(
    "Shopper's mobile phone number (including the country code).",
  ),
  'passwordChangeDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the shopper last changed their password.'),
  'passwordChangeIndicator?': type(
    "'notApplicable' | 'thisTransaction' | 'lessThan30Days' | 'from30To60Days' | 'moreThan60Days'",
  ).describe(
    'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
  ),
  'pastTransactionsDay?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
  ),
  'pastTransactionsYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of all transactions (successful and abandoned) from this shopper in the past year.',
  ),
  'paymentAccountAge?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Date this payment method was added to the shopper's account."),
  'paymentAccountIndicator?': type(
    "'notApplicable' | 'thisTransaction' | 'lessThan30Days' | 'from30To60Days' | 'moreThan60Days'",
  ).describe(
    "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
  ),
  'purchasesLast6Months?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of successful purchases in the last six months.'),
  'suspiciousActivity?': type('boolean').describe(
    'Whether suspicious activity was recorded on this account.',
  ),
  'workPhone?': type('string').describe(
    "Shopper's work phone number (including the country code).",
  ),
  '+': 'reject',
}).configure({ ref: 'AccountInfo' })

export type AccountInfo = typeof AccountInfoSchema.infer

export const AcctInfoSchema = type({
  'chAccAgeInd?': type("'01' | '02' | '03' | '04' | '05'").describe(
    'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
  ),
  'chAccChange?': type('string').describe(
    'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
  ),
  'chAccChangeInd?': type("'01' | '02' | '03' | '04'").describe(
    'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
  ),
  'chAccPwChange?': type('string').describe(
    'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
  ),
  'chAccPwChangeInd?': type("'01' | '02' | '03' | '04' | '05'").describe(
    'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
  ),
  'chAccString?': type('string').describe(
    'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
  ),
  'nbPurchaseAccount?': type('string').describe(
    'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
  ),
  'paymentAccAge?': type('string').describe(
    'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
  ),
  'paymentAccInd?': type("'01' | '02' | '03' | '04' | '05'").describe(
    'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
  ),
  'provisionAttemptsDay?': type('string').describe(
    'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
  ),
  'shipAddressUsage?': type('string').describe(
    'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
  ),
  'shipAddressUsageInd?': type("'01' | '02' | '03' | '04'").describe(
    'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
  ),
  'shipNameIndicator?': type("'01' | '02'").describe(
    'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
  ),
  'suspiciousAccActivity?': type("'01' | '02'").describe(
    'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
  ),
  'txnActivityDay?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
    ),
  'txnActivityYear?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
    ),
  '+': 'reject',
}).configure({ ref: 'AcctInfo' })

export type AcctInfo = typeof AcctInfoSchema.infer

export const AchDetailsSchema = type({
  'accountHolderType?': type("'business' | 'personal'").describe(
    'The account holder type (personal or business).',
  ),
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankAccountType?': type(
    "'balance' | 'checking' | 'deposit' | 'general' | 'other' | 'payment' | 'savings'",
  ).describe('The bank account type (checking, savings...).'),
  'bankLocationId?': type('string').describe(
    'The bank routing number of the account. The field value is `nil` in most cases.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'encryptedBankAccountNumber?': type('string').describe(
    'Encrypted bank account number. The bank account number (without separators).',
  ),
  'encryptedBankLocationId?': type('string').describe(
    'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
  ),
  'ownerName?': type('string').describe(
    "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'transferInstrumentId?': type('string').describe(
    "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
  ),
  'type?': type("'ach' | 'ach_plaid'").describe('**ach**'),
  '+': 'reject',
}).configure({ ref: 'AchDetails' })

export type AchDetails = typeof AchDetailsSchema.infer

export const AdditionalData3DSecureSchema = type({
  'allow3DS2?': type('string').describe(
    "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
  ),
  'challengeWindowSize?': type("'01' | '02' | '03' | '04' | '05'").describe(
    'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
  ),
  'executeThreeD?': type('string').describe(
    "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
  ),
  'mpiImplementationType?': type('string').describe(
    'In case of Secure+, this field must be set to **CUPSecurePlus**.',
  ),
  'scaExemption?': type('string').describe(
    'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
  ),
  'threeDSVersion?': type('string').describe(
    "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalData3DSecure' })

export type AdditionalData3DSecure = typeof AdditionalData3DSecureSchema.infer

export const AdditionalDataAirlineSchema = type({
  'airline.agency_invoice_number?': type('string').describe(
    'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
  ),
  'airline.agency_plan_name?': type('string').describe(
    'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
  ),
  'airline.airline_code?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.airline_designator_code?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.boarding_fee?': type('string').describe(
    'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
  ),
  'airline.computerized_reservation_system?': type('string').describe(
    'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
  ),
  'airline.customer_reference_number?': type('string').describe(
    'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
  ),
  'airline.document_type?': type('string').describe(
    'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
  ),
  'airline.flight_date?': type('string').describe(
    'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
  ),
  'airline.issue_date?': type('string').describe(
    'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
  ),
  'airline.leg.carrier_code?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.class_of_travel?': type('string').describe(
    'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.date_of_travel?': type('string').describe(
    '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
  ),
  'airline.leg.depart_airport?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.depart_tax?': type('string').describe(
    'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
  ),
  'airline.leg.destination_code?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.fare_base_code?': type('string').describe(
    'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.flight_number?': type('string').describe(
    'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.leg.stop_over_code?': type('string').describe(
    'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
  ),
  'airline.passenger.date_of_birth?': type('string').describe(
    "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
  ),
  'airline.passenger.first_name?': type('string').describe(
    "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
  ),
  'airline.passenger.last_name?': type('string').describe(
    "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
  ),
  'airline.passenger.phone_number?': type('string').describe(
    "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
  ),
  'airline.passenger.traveller_type?': type('string').describe(
    'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
  ),
  'airline.passenger_name': type('string').describe(
    "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
  ),
  'airline.ticket_issue_address?': type('string').describe(
    'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
  ),
  'airline.ticket_number?': type('string').describe(
    "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
  ),
  'airline.travel_agency_code?': type('string').describe(
    'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  'airline.travel_agency_name?': type('string').describe(
    'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataAirline' })

export type AdditionalDataAirline = typeof AdditionalDataAirlineSchema.infer

export const AdditionalDataCarRentalSchema = type({
  'carRental.checkOutDate?': type('string').describe(
    'The pick-up date.\n* Date format: `yyyyMMdd`',
  ),
  'carRental.customerServiceTollFreeNumber?': type('string').describe(
    'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
  ),
  'carRental.daysRented?': type('string').describe(
    'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
  ),
  'carRental.fuelCharges?': type('string').describe(
    'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
  ),
  'carRental.insuranceCharges?': type('string').describe(
    'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
  ),
  'carRental.locationCity?': type('string').describe(
    'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.locationCountry?': type('string').describe(
    'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
  ),
  'carRental.locationStateProvince?': type('string').describe(
    'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.noShowIndicator?': type('string').describe(
    "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
  ),
  'carRental.oneWayDropOffCharges?': type('string').describe(
    'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
  ),
  'carRental.rate?': type('string').describe(
    'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
  ),
  'carRental.rateIndicator?': type('string').describe(
    'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
  ),
  'carRental.rentalAgreementNumber?': type('string').describe(
    'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.rentalClassId?': type('string').describe(
    'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.renterName?': type('string').describe(
    'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.returnCity?': type('string').describe(
    'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.returnCountry?': type('string').describe(
    'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
  ),
  'carRental.returnDate?': type('string').describe(
    'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
  ),
  'carRental.returnLocationId?': type('string').describe(
    'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.returnStateProvince?': type('string').describe(
    'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
  ),
  'carRental.taxExemptIndicator?': type('string').describe(
    'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
  ),
  'travelEntertainmentAuthData.duration?': type('string').describe(
    'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
  ),
  'travelEntertainmentAuthData.market?': type('string').describe(
    "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataCarRental' })

export type AdditionalDataCarRental = typeof AdditionalDataCarRentalSchema.infer

export const AdditionalDataCommonSchema = type({
  'RequestedTestAcquirerResponseCode?': type('string').describe(
    'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
  ),
  'RequestedTestErrorResponseCode?': type('string').describe(
    "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
  ),
  'allowPartialAuth?': type('string').describe(
    'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
  ),
  'authorisationType?': type('string').describe(
    'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
  ),
  'autoRescue?': type('string').describe(
    'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
  ),
  'customRoutingFlag?': type('string').describe(
    "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
  ),
  'industryUsage?': type("'NoShow' | 'DelayedCharge'").describe(
    'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
  ),
  'manualCapture?': type('string').describe(
    'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
  ),
  'maxDaysToRescue?': type('string').describe(
    'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
  ),
  'networkTxReference?': type('string').describe(
    'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
  ),
  'overwriteBrand?': type('string').describe(
    'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
  ),
  'subMerchantCity?': type('string').describe(
    "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
  ),
  'subMerchantCountry?': type('string').describe(
    "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
  ),
  'subMerchantEmail?': type('string').describe(
    'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
  ),
  'subMerchantID?': type('string').describe(
    'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
  ),
  'subMerchantName?': type('string').describe(
    'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
  ),
  'subMerchantPhoneNumber?': type('string').describe(
    'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
  ),
  'subMerchantPostalCode?': type('string').describe(
    "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
  ),
  'subMerchantState?': type('string').describe(
    "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
  ),
  'subMerchantStreet?': type('string').describe(
    "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
  ),
  'subMerchantTaxId?': type('string').describe(
    'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
  ),
  'transactionLinkId?': type('string').describe(
    'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataCommon' })

export type AdditionalDataCommon = typeof AdditionalDataCommonSchema.infer

export const AdditionalDataLodgingSchema = type({
  'lodging.SpecialProgramCode?': type('string').describe(
    'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
  ),
  'lodging.checkInDate?': type('string').describe(
    'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
  ),
  'lodging.checkOutDate?': type('string').describe(
    'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
  ),
  'lodging.customerServiceTollFreeNumber?': type('string').describe(
    'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
  ),
  'lodging.fireSafetyActIndicator?': type('string').describe(
    "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
  ),
  'lodging.folioCashAdvances?': type('string').describe(
    'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
  ),
  'lodging.folioNumber?': type('string').describe(
    'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
  ),
  'lodging.foodBeverageCharges?': type('string').describe(
    'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
  ),
  'lodging.noShowIndicator?': type('string').describe(
    "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
  ),
  'lodging.prepaidExpenses?': type('string').describe(
    'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
  ),
  'lodging.propertyPhoneNumber?': type('string').describe(
    "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
  ),
  'lodging.room1.numberOfNights?': type('string').describe(
    'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
  ),
  'lodging.room1.rate?': type('string').describe(
    'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
  ),
  'lodging.totalRoomTax?': type('string').describe(
    'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
  ),
  'lodging.totalTax?': type('string').describe(
    'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
  ),
  'travelEntertainmentAuthData.duration?': type('string').describe(
    'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
  ),
  'travelEntertainmentAuthData.market?': type('string').describe(
    "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataLodging' })

export type AdditionalDataLodging = typeof AdditionalDataLodgingSchema.infer

export const AdditionalDataOpenInvoiceSchema = type({
  'openinvoicedata.merchantData?': type('string').describe(
    "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
  ),
  'openinvoicedata.numberOfLines?': type('string').describe(
    'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
  ),
  'openinvoicedata.recipientFirstName?': type('string').describe(
    'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
  ),
  'openinvoicedata.recipientLastName?': type('string').describe(
    'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
  ),
  'openinvoicedataLine[itemNr].currencyCode?': type('string').describe(
    'The three-character ISO currency code.',
  ),
  'openinvoicedataLine[itemNr].description?': type('string').describe(
    'A text description of the product the invoice line refers to.',
  ),
  'openinvoicedataLine[itemNr].itemAmount?': type('string').describe(
    'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
  ),
  'openinvoicedataLine[itemNr].itemId?': type('string').describe(
    'A unique id for this item. Required for RatePay if the description of each item is not unique.',
  ),
  'openinvoicedataLine[itemNr].itemVatAmount?': type('string').describe(
    'The VAT due for one item in the invoice line, represented in minor units.',
  ),
  'openinvoicedataLine[itemNr].itemVatPercentage?': type('string').describe(
    'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
  ),
  'openinvoicedataLine[itemNr].numberOfItems?': type('string').describe(
    'The number of units purchased of a specific product.',
  ),
  'openinvoicedataLine[itemNr].returnShippingCompany?': type('string').describe(
    'Name of the shipping company handling the the return shipment.',
  ),
  'openinvoicedataLine[itemNr].returnTrackingNumber?': type('string').describe(
    'The tracking number for the return of the shipment.',
  ),
  'openinvoicedataLine[itemNr].returnTrackingUri?': type('string').describe(
    'URI where the customer can track the return of their shipment.',
  ),
  'openinvoicedataLine[itemNr].shippingCompany?': type('string').describe(
    'Name of the shipping company handling the delivery.',
  ),
  'openinvoicedataLine[itemNr].shippingMethod?': type('string').describe('Shipping method.'),
  'openinvoicedataLine[itemNr].trackingNumber?': type('string').describe(
    'The tracking number for the shipment.',
  ),
  'openinvoicedataLine[itemNr].trackingUri?': type('string').describe(
    'URI where the customer can track their shipment.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataOpenInvoice' })

export type AdditionalDataOpenInvoice = typeof AdditionalDataOpenInvoiceSchema.infer

export const AdditionalDataOpiSchema = type({
  'opi.includeTransToken?': type('string').describe(
    'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataOpi' })

export type AdditionalDataOpi = typeof AdditionalDataOpiSchema.infer

export const AdditionalDataRatepaySchema = type({
  'ratepay.installmentAmount?': type('string').describe(
    'Amount the customer has to pay each month.',
  ),
  'ratepay.interestRate?': type('string').describe('Interest rate of this installment.'),
  'ratepay.lastInstallmentAmount?': type('string').describe('Amount of the last installment.'),
  'ratepay.paymentFirstday?': type('string').describe('Calendar day of the first payment.'),
  'ratepaydata.deliveryDate?': type('string').describe(
    'Date the merchant delivered the goods to the customer.',
  ),
  'ratepaydata.dueDate?': type('string').describe(
    'Date by which the customer must settle the payment.',
  ),
  'ratepaydata.invoiceDate?': type('string').describe(
    'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
  ),
  'ratepaydata.invoiceId?': type('string').describe(
    'Identification name or number for the invoice, defined by the merchant.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataRatepay' })

export type AdditionalDataRatepay = typeof AdditionalDataRatepaySchema.infer

export const AdditionalDataRetrySchema = type({
  'retry.chainAttemptNumber?': type('string').describe(
    'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
  ),
  'retry.orderAttemptNumber?': type('string').describe(
    'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
  ),
  'retry.skipRetry?': type('string').describe(
    'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataRetry' })

export type AdditionalDataRetry = typeof AdditionalDataRetrySchema.infer

export const AdditionalDataRiskSchema = type({
  'riskdata.[customFieldName]?': type('string').describe(
    'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
  ),
  'riskdata.basket.item[itemNr].amountPerItem?': type('string').describe(
    'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'riskdata.basket.item[itemNr].brand?': type('string').describe('Brand of the item.'),
  'riskdata.basket.item[itemNr].category?': type('string').describe('Category of the item.'),
  'riskdata.basket.item[itemNr].color?': type('string').describe('Color of the item.'),
  'riskdata.basket.item[itemNr].currency?': type('string').describe(
    'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  'riskdata.basket.item[itemNr].itemID?': type('string').describe('ID of the item.'),
  'riskdata.basket.item[itemNr].manufacturer?': type('string').describe(
    'Manufacturer of the item.',
  ),
  'riskdata.basket.item[itemNr].productTitle?': type('string').describe(
    'A text description of the product the invoice line refers to.',
  ),
  'riskdata.basket.item[itemNr].quantity?': type('string').describe(
    'Quantity of the item purchased.',
  ),
  'riskdata.basket.item[itemNr].receiverEmail?': type('string').describe(
    'Email associated with the given product in the basket (usually in electronic gift cards).',
  ),
  'riskdata.basket.item[itemNr].size?': type('string').describe('Size of the item.'),
  'riskdata.basket.item[itemNr].sku?': type('string').describe(
    '[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).',
  ),
  'riskdata.basket.item[itemNr].upc?': type('string').describe(
    '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
  ),
  'riskdata.promotions.promotion[itemNr].promotionCode?':
    type('string').describe('Code of the promotion.'),
  'riskdata.promotions.promotion[itemNr].promotionDiscountAmount?': type('string').describe(
    'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency?': type('string').describe(
    'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage?': type('string').describe(
    "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
  ),
  'riskdata.promotions.promotion[itemNr].promotionName?':
    type('string').describe('Name of the promotion.'),
  'riskdata.riskProfileReference?': type('string').describe(
    "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
  ),
  'riskdata.skipRisk?': type('string').describe(
    'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataRisk' })

export type AdditionalDataRisk = typeof AdditionalDataRiskSchema.infer

export const AdditionalDataRiskStandaloneSchema = type({
  'PayPal.CountryCode?': type('string').describe(
    "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
  ),
  'PayPal.EmailId?': type('string').describe("Shopper's email."),
  'PayPal.FirstName?': type('string').describe("Shopper's first name."),
  'PayPal.LastName?': type('string').describe("Shopper's last name."),
  'PayPal.PayerId?': type('string').describe(
    'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
  ),
  'PayPal.Phone?': type('string').describe("Shopper's phone number."),
  'PayPal.ProtectionEligibility?': type('string').describe(
    "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
  ),
  'PayPal.TransactionId?': type('string').describe('Unique transaction ID of the payment.'),
  'avsResultRaw?': type('string').describe(
    'Raw AVS result received from the acquirer, where available. Example: D',
  ),
  'bin?': type('string').describe(
    'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
  ),
  'cvcResultRaw?': type('string').describe(
    'Raw CVC result received from the acquirer, where available. Example: 1',
  ),
  'riskToken?': type('string').describe(
    "Unique identifier or token for the shopper's card details.",
  ),
  'threeDAuthenticated?': type('string').describe(
    'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
  ),
  'threeDOffered?': type('string').describe(
    'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
  ),
  'tokenDataType?': type('string').describe(
    'Required for PayPal payments only. The only supported value is: **paypal**.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataRiskStandalone' })

export type AdditionalDataRiskStandalone = typeof AdditionalDataRiskStandaloneSchema.infer

export const AdditionalDataSubMerchantSchema = type({
  'subMerchant.numberOfSubSellers?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
  ),
  'subMerchant.subSeller[subSellerNr].city?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
  ),
  'subMerchant.subSeller[subSellerNr].country?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
  ),
  'subMerchant.subSeller[subSellerNr].email?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
  ),
  'subMerchant.subSeller[subSellerNr].id?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
  ),
  'subMerchant.subSeller[subSellerNr].mcc?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
  ),
  'subMerchant.subSeller[subSellerNr].name?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
  ),
  'subMerchant.subSeller[subSellerNr].phoneNumber?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
  ),
  'subMerchant.subSeller[subSellerNr].postalCode?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
  ),
  'subMerchant.subSeller[subSellerNr].state?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
  ),
  'subMerchant.subSeller[subSellerNr].street?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
  ),
  'subMerchant.subSeller[subSellerNr].taxId?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataSubMerchant' })

export type AdditionalDataSubMerchant = typeof AdditionalDataSubMerchantSchema.infer

export const AdditionalDataWalletsSchema = type({
  'androidpay.token?': type('string').describe('The Android Pay token retrieved from the SDK.'),
  'masterpass.transactionId?': type('string').describe(
    'The Mastercard Masterpass Transaction ID retrieved from the SDK.',
  ),
  'payment.token?': type('string').describe('The Apple Pay token retrieved from the SDK.'),
  'paywithgoogle.token?': type('string').describe('The Google Pay token retrieved from the SDK.'),
  'samsungpay.token?': type('string').describe('The Samsung Pay token retrieved from the SDK.'),
  'visacheckout.callId?': type('string').describe(
    'The Visa Checkout Call ID retrieved from the SDK.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataWallets' })

export type AdditionalDataWallets = typeof AdditionalDataWalletsSchema.infer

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

export const AffirmDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'financingProgram?': type('string').describe(
    'The Affirm financing program to apply to this transaction.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'affirm'").describe('**affirm**'),
  '+': 'reject',
}).configure({ ref: 'AffirmDetails' })

export type AffirmDetails = typeof AffirmDetailsSchema.infer

export const AfterpayDetailsSchema = type({
  'billingAddress?': type('string').describe('The address where to send the invoice.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deliveryAddress?': type('string').describe('The address where the goods should be delivered.'),
  'personalDetails?': type('string').describe(
    'Shopper name, date of birth, phone number, and email address.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type(
    "'afterpay_default' | 'afterpaytouch' | 'afterpaytouch_US' | 'afterpay_b2b' | 'clearpay'",
  ).describe('**afterpay_default**'),
  '+': 'reject',
}).configure({ ref: 'AfterpayDetails' })

export type AfterpayDetails = typeof AfterpayDetailsSchema.infer

export const AgencySchema = type({
  'invoiceNumber?': type('string').describe(
    'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
  ),
  'planName?': type('string').describe(
    'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
  ),
  '+': 'reject',
}).configure({ ref: 'Agency' })

export type Agency = typeof AgencySchema.infer

export const LegSchema = type({
  'carrierCode?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
  ),
  'classOfTravel?': type('string').describe(
    'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
  ),
  'dateOfTravel?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
  ),
  'departureAirportCode?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
  ),
  'departureTax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
    ),
  'destinationAirportCode?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
  ),
  'fareBasisCode?': type('string').describe(
    'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
  ),
  'flightNumber?': type('string').describe(
    'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
  ),
  'stopOverCode?': type('string').describe(
    'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
  ),
  '+': 'reject',
}).configure({ ref: 'Leg' })

export type Leg = typeof LegSchema.infer

export const PassengerSchema = type({
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
  ),
  'firstName?': type('string').describe(
    "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
  ),
  'lastName?': type('string').describe(
    "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
  ),
  'phoneNumber?': type('string').describe(
    "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
  ),
  'travellerType?': type('string').describe(
    'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
  ),
  '+': 'reject',
}).configure({ ref: 'Passenger' })

export type Passenger = typeof PassengerSchema.infer

export const TicketSchema = type({
  'issueAddress?': type('string').describe(
    'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
  ),
  'issueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
  ),
  'number?': type('string').describe(
    "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
  ),
  '+': 'reject',
}).configure({ ref: 'Ticket' })

export type Ticket = typeof TicketSchema.infer

export const TravelAgencySchema = type({
  'code?': type('string').describe(
    'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
  ),
  'name?': type('string').describe(
    'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
  ),
  '+': 'reject',
}).configure({ ref: 'TravelAgency' })

export type TravelAgency = typeof TravelAgencySchema.infer

export const AirlineSchema = type({
  'agency?': AgencySchema,
  'boardingFee?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
    ),
  'code?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
  ),
  'computerizedReservationSystem?': type('string').describe(
    ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
  ),
  'customerReferenceNumber?': type('string').describe(
    'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
  ),
  'designatorCode?': type('string').describe(
    'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
  ),
  'documentType?': type('string').describe(
    'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
  ),
  'flightDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
  ),
  'legs?': type(LegSchema).array(),
  passengerName: type('string').describe(
    "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
  ),
  'passengers?': type(PassengerSchema).array(),
  'ticket?': TicketSchema,
  'travelAgency?': TravelAgencySchema,
  '+': 'reject',
}).configure({ ref: 'Airline' })

export type Airline = typeof AirlineSchema.infer

export const AlmaDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'feeType?': type("'merchantPays' | 'shopperPays'").describe('**Alma payment request fee type**'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'alma'").describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'AlmaDetails' })

export type AlmaDetails = typeof AlmaDetailsSchema.infer

export const AmazonPayDetailsSchema = type({
  'amazonPayToken?': type('string').describe(
    'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'checkoutSessionId?': type('string').describe(
    'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'amazonpay'").describe('**amazonpay**'),
  '+': 'reject',
}).configure({ ref: 'AmazonPayDetails' })

export type AmazonPayDetails = typeof AmazonPayDetailsSchema.infer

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

export const AmountsSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
  ),
  values: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
    ),
  '+': 'reject',
}).configure({ ref: 'Amounts' })

export type Amounts = typeof AmountsSchema.infer

export const AncvDetailsSchema = type({
  'beneficiaryId?': type('string').describe(
    'ANCV account identification (email or account number)',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'ancv'").describe('**ancv**'),
  '+': 'reject',
}).configure({ ref: 'AncvDetails' })

export type AncvDetails = typeof AncvDetailsSchema.infer

export const AndroidPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'androidpay'").describe('**androidpay**'),
  '+': 'reject',
}).configure({ ref: 'AndroidPayDetails' })

export type AndroidPayDetails = typeof AndroidPayDetailsSchema.infer

export const AppIdentifierInfoSchema = type({
  'androidPackageId?': type('string').describe('The Android package identifier for this app.'),
  'iosScheme?': type('string').describe('The iOS URL scheme for this app.'),
  '+': 'reject',
}).configure({ ref: 'AppIdentifierInfo' })

export type AppIdentifierInfo = typeof AppIdentifierInfoSchema.infer

export const ApplePayDetailsSchema = type({
  applePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'applepay'").describe('**applepay**'),
  '+': 'reject',
}).configure({ ref: 'ApplePayDetails' })

export type ApplePayDetails = typeof ApplePayDetailsSchema.infer

export const ApplePayDonationsSchema = type({
  applePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'applepay'").describe('**applepay**'),
  '+': 'reject',
}).configure({ ref: 'ApplePayDonations' })

export type ApplePayDonations = typeof ApplePayDonationsSchema.infer

export const ApplePaySessionRequestSchema = type({
  displayName: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    ),
  domainName: type('string').describe(
    'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
  ),
  merchantIdentifier: type('string').describe(
    'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
  ),
  '+': 'reject',
}).configure({ ref: 'ApplePaySessionRequest' })

export type ApplePaySessionRequest = typeof ApplePaySessionRequestSchema.infer

export const ApplePaySessionResponseSchema = type({
  data: type('string').describe(
    'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
  ),
  '+': 'reject',
}).configure({ ref: 'ApplePaySessionResponse' })

export type ApplePaySessionResponse = typeof ApplePaySessionResponseSchema.infer

export const CommonFieldSchema = type({
  'name?': type('string').describe('Name of the field. For example, Name of External Platform.'),
  'version?': type('string').describe(
    'Version of the field. For example, Version of External Platform.',
  ),
  '+': 'reject',
}).configure({ ref: 'CommonField' })

export type CommonField = typeof CommonFieldSchema.infer

export const ExternalPlatformSchema = type({
  'integrator?': type('string').describe('External platform integrator.'),
  'name?': type('string').describe('Name of the field. For example, Name of External Platform.'),
  'version?': type('string').describe(
    'Version of the field. For example, Version of External Platform.',
  ),
  '+': 'reject',
}).configure({ ref: 'ExternalPlatform' })

export type ExternalPlatform = typeof ExternalPlatformSchema.infer

export const MerchantDeviceSchema = type({
  'os?': type('string').describe('Operating system running on the merchant device.'),
  'osVersion?': type('string').describe('Version of the operating system on the merchant device.'),
  'reference?': type('string').describe('Merchant device reference.'),
  '+': 'reject',
}).configure({ ref: 'MerchantDevice' })

export type MerchantDevice = typeof MerchantDeviceSchema.infer

export const ShopperInteractionDeviceSchema = type({
  'locale?': type('string').describe('Locale on the shopper interaction device.'),
  'os?': type('string').describe('Operating system running on the shopper interaction device.'),
  'osVersion?': type('string').describe(
    'Version of the operating system on the shopper interaction device.',
  ),
  '+': 'reject',
}).configure({ ref: 'ShopperInteractionDevice' })

export type ShopperInteractionDevice = typeof ShopperInteractionDeviceSchema.infer

export const ApplicationInfoSchema = type({
  'adyenLibrary?': CommonFieldSchema.describe(
    'Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc.',
  ),
  'adyenPaymentSource?': CommonFieldSchema.describe(
    'Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc.',
  ),
  'externalPlatform?': ExternalPlatformSchema.describe(
    'Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc.',
  ),
  'merchantApplication?': CommonFieldSchema.describe(
    'Merchant developed software, such as cashier application, used to interact with the Adyen API.',
  ),
  'merchantDevice?': MerchantDeviceSchema.describe('Merchant device information.'),
  'shopperInteractionDevice?': ShopperInteractionDeviceSchema.describe(
    'Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests.',
  ),
  '+': 'reject',
}).configure({ ref: 'ApplicationInfo' })

export type ApplicationInfo = typeof ApplicationInfoSchema.infer

export const AuPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'aupay'").describe('**aupay**'),
  '+': 'reject',
}).configure({ ref: 'AuPayDetails' })

export type AuPayDetails = typeof AuPayDetailsSchema.infer

export const ThreeDSRequestDataSchema = type({
  'challengeWindowSize?': type("'01' | '02' | '03' | '04' | '05'").describe(
    'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
  ),
  'dataOnly?': type("'false' | 'true'").describe(
    'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
  ),
  'nativeThreeDS?': type("'preferred' | 'disabled'").describe(
    "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
  ),
  'threeDSVersion?': type("'2.1.0' | '2.2.0'").describe(
    'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDSRequestData' })

export type ThreeDSRequestData = typeof ThreeDSRequestDataSchema.infer

export const AuthenticationDataSchema = type({
  'attemptAuthentication?': type("'always' | 'never'").describe(
    "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
  ),
  'authenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
  ),
  'threeDSRequestData?': ThreeDSRequestDataSchema.describe(
    'Object with additional parameters for the 3D Secure authentication flow.',
  ),
  '+': 'reject',
}).configure({ ref: 'AuthenticationData' })

export type AuthenticationData = typeof AuthenticationDataSchema.infer

export const BacsDirectDebitDetailsSchema = type({
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankLocationId?': type('string').describe('The bank routing number of the account.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'holderName?': type('string').describe('The name of the bank account holder.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'transferInstrumentId?': type('string').describe(
    "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
  ),
  'type?': type("'directdebit_GB'").describe('**directdebit_GB**'),
  '+': 'reject',
}).configure({ ref: 'BacsDirectDebitDetails' })

export type BacsDirectDebitDetails = typeof BacsDirectDebitDetailsSchema.infer

export const BrowserInfoSchema = type({
  acceptHeader: type('string').describe("The accept header value of the shopper's browser."),
  colorDepth: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
  ),
  javaEnabled: type('boolean').describe(
    "Boolean value indicating if the shopper's browser is able to execute Java.",
  ),
  'javaScriptEnabled?': type('boolean').describe(
    "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
  ),
  language: type('string').describe(
    "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
  ),
  screenHeight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The total height of the shopper's device screen in pixels.",
  ),
  screenWidth: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The total width of the shopper's device screen in pixels.",
  ),
  timeZoneOffset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Time difference between UTC time and the shopper's browser local time, in minutes.",
  ),
  userAgent: type('string').describe("The user agent value of the shopper's browser."),
  '+': 'reject',
}).configure({ ref: 'BrowserInfo' })

export type BrowserInfo = typeof BrowserInfoSchema.infer

export const ForexQuoteSchema = type({
  'account?': type('string').describe('The account name.'),
  'accountType?': type('string').describe('The account type.'),
  'baseAmount?': AmountSchema.describe('The base amount.'),
  basePoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The base points.',
  ),
  'buy?': AmountSchema.describe('The buy rate.'),
  'interbank?': AmountSchema.describe('The interbank amount.'),
  'reference?': type('string').describe('The reference assigned to the forex quote request.'),
  'sell?': AmountSchema.describe('The sell rate.'),
  'signature?': type('string').describe('The signature to validate the integrity.'),
  'source?': type('string').describe('The source of the forex quote.'),
  'type?': type('string').describe('The type of forex.'),
  validTill: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date until which the forex quote is valid.'),
  '+': 'reject',
}).configure({ ref: 'ForexQuote' })

export type ForexQuote = typeof ForexQuoteSchema.infer

export const InstallmentsSchema = type({
  'extra?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
  ),
  'plan?': type(
    "'bonus' | 'buynow_paylater' | 'interes_refund_prctg' | 'interest_bonus' | 'nointeres_refund_prctg' | 'nointerest_bonus' | 'refund_prctg' | 'regular' | 'revolving' | 'with_interest'",
  ).describe(
    'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
  ),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
  ),
  '+': 'reject',
}).configure({ ref: 'Installments' })

export type Installments = typeof InstallmentsSchema.infer

export const MerchantRiskIndicatorSchema = type({
  'addressMatch?': type('boolean').describe(
    'Whether the chosen delivery address is identical to the billing address.',
  ),
  'deliveryAddressIndicator?': type(
    "'shipToBillingAddress' | 'shipToVerifiedAddress' | 'shipToNewAddress' | 'shipToStore' | 'digitalGoods' | 'goodsNotShipped' | 'other'",
  ).describe(
    'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
  ),
  'deliveryEmail?': type('string').describe('The delivery email address (for digital goods).'),
  'deliveryEmailAddress?': type('string')
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe(
      'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
    ),
  'deliveryTimeframe?': type(
    "'electronicDelivery' | 'sameDayShipping' | 'overnightShipping' | 'twoOrMoreDaysShipping'",
  ).describe(
    'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
  ),
  'giftCardAmount?': AmountSchema.describe(
    'For prepaid or gift card purchase, the purchase amount total of prepaid or gift card(s).',
  ),
  'giftCardCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
  ),
  'giftCardCurr?': type('string').describe(
    'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
  ),
  'preOrderDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'For pre-order purchases, the expected date this product will be available to the shopper.',
  ),
  'preOrderPurchase?': type('boolean').describe(
    'Indicator for whether this transaction is for pre-ordering a product.',
  ),
  'preOrderPurchaseInd?': type('string').describe(
    'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
  ),
  'reorderItems?': type('boolean').describe(
    'Indicator for whether the shopper has already purchased the same items in the past.',
  ),
  'reorderItemsInd?': type('string').describe(
    'Indicates whether the cardholder is reordering previously purchased merchandise.',
  ),
  'shipIndicator?': type('string').describe(
    'Indicates shipping method chosen for the transaction.',
  ),
  '+': 'reject',
}).configure({ ref: 'MerchantRiskIndicator' })

export type MerchantRiskIndicator = typeof MerchantRiskIndicatorSchema.infer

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

export const SplitAmountSchema = type({
  'currency?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  '+': 'reject',
}).configure({ ref: 'SplitAmount' })

export type SplitAmount = typeof SplitAmountSchema.infer

export const SplitSchema = type({
  'account?': type('string').describe(
    'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
  ),
  'amount?': SplitAmountSchema.describe(
    'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
  ),
  'description?': type('string').describe('Your description for the split item.'),
  'reference?': type('string').describe(
    'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
  ),
  type: type(
    "'AcquiringFees' | 'AdyenCommission' | 'AdyenFees' | 'AdyenMarkup' | 'BalanceAccount' | 'Commission' | 'Default' | 'Interchange' | 'MarketPlace' | 'PaymentFee' | 'Remainder' | 'SchemeFee' | 'Surcharge' | 'Tip' | 'TopUp' | 'VAT'",
  ).describe(
    "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
  ),
  '+': 'reject',
}).configure({ ref: 'Split' })

export type Split = typeof SplitSchema.infer

export const DeviceRenderOptionsSchema = type({
  'sdkInterface?': type("'native' | 'html' | 'both'").describe(
    'Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both',
  ),
  'sdkUiType?': type("'multiSelect' | 'otherHtml' | 'outOfBand' | 'singleSelect' | 'text'")
    .array()
    .describe(
      'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
    ),
  '+': 'reject',
}).configure({ ref: 'DeviceRenderOptions' })

export type DeviceRenderOptions = typeof DeviceRenderOptionsSchema.infer

export const PhoneSchema = type({
  'cc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Country code. Length: 1–3 digits.'),
  'subscriber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Subscriber number. Length: 4-15  digits.'),
  '+': 'reject',
}).configure({ ref: 'Phone' })

export type Phone = typeof PhoneSchema.infer

export const SDKEphemPubKeySchema = type({
  'crv?': type('string').describe('The `crv` value as received from the 3D Secure 2 SDK.'),
  'kty?': type('string').describe('The `kty` value as received from the 3D Secure 2 SDK.'),
  'x?': type('string').describe('The `x` value as received from the 3D Secure 2 SDK.'),
  'y?': type('string').describe('The `y` value as received from the 3D Secure 2 SDK.'),
  '+': 'reject',
}).configure({ ref: 'SDKEphemPubKey' })

export type SDKEphemPubKey = typeof SDKEphemPubKeySchema.infer

export const ThreeDSRequestorAuthenticationInfoSchema = type({
  'threeDSReqAuthData?': type('string').describe(
    'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
  ),
  'threeDSReqAuthMethod?': type("'01' | '02' | '03' | '04' | '05' | '06'").describe(
    'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
  ),
  'threeDSReqAuthTimestamp?': type('string')
    .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
    .describe('Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM'),
  '+': 'reject',
}).configure({ ref: 'ThreeDSRequestorAuthenticationInfo' })

export type ThreeDSRequestorAuthenticationInfo =
  typeof ThreeDSRequestorAuthenticationInfoSchema.infer

export const ThreeDSRequestorPriorAuthenticationInfoSchema = type({
  'threeDSReqPriorAuthData?': type('string').describe(
    'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
  ),
  'threeDSReqPriorAuthMethod?': type("'01' | '02' | '03' | '04'").describe(
    'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
  ),
  'threeDSReqPriorAuthTimestamp?': type('string')
    .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
    .describe('Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM'),
  'threeDSReqPriorRef?': type('string')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe(
      'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
    ),
  '+': 'reject',
}).configure({ ref: 'ThreeDSRequestorPriorAuthenticationInfo' })

export type ThreeDSRequestorPriorAuthenticationInfo =
  typeof ThreeDSRequestorPriorAuthenticationInfoSchema.infer

export const ThreeDS2RequestDataSchema = type({
  'acctInfo?': AcctInfoSchema.describe(
    'Additional information about the cardholder’s account provided by the 3DS Requestor.',
  ),
  'acctType?': type("'01' | '02' | '03'").describe(
    'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
  ),
  'acquirerBIN?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
  ),
  'acquirerMerchantID?': type('string').describe(
    "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
  ),
  'addrMatch?': type("'Y' | 'N'").describe(
    'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
  ),
  'authenticationOnly?': type('boolean').describe(
    'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
  ),
  'challengeIndicator?': type(
    "'noPreference' | 'requestNoChallenge' | 'requestChallenge' | 'requestChallengeAsMandate'",
  ).describe(
    'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
  ),
  deviceChannel: type('string').describe(
    'The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`',
  ),
  'deviceRenderOptions?': DeviceRenderOptionsSchema.describe(
    'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
  ),
  'homePhone?': PhoneSchema.describe(
    "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'mcc?': type('string').describe(
    'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
  ),
  'merchantName?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
  ),
  'messageVersion?': type('string').describe(
    'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
  ),
  'mobilePhone?': PhoneSchema.describe(
    "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'notificationURL?': type('string').describe(
    'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
  ),
  'payTokenInd?': type('boolean').describe(
    'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
  ),
  'paymentAuthenticationUseCase?': type('string').describe(
    'Indicates the type of payment for which an authentication is requested (message extension)',
  ),
  'purchaseInstalData?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
    ),
  'recurringExpiry?': type('string').describe(
    'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
  ),
  'recurringFrequency?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
    ),
  'sdkAppID?': type('string').describe(
    'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
  ),
  'sdkEncData?': type('string').describe(
    'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
  ),
  'sdkEphemPubKey?': SDKEphemPubKeySchema.describe(
    'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
  ),
  'sdkMaxTimeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
  ),
  'sdkReferenceNumber?': type('string').describe(
    'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
  ),
  'sdkTransID?': type('string').describe(
    'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
  ),
  'sdkVersion?': type('string').describe(
    'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
  ),
  'threeDSCompInd?': type('string').describe('Completion indicator for the device fingerprinting.'),
  'threeDSRequestorAuthenticationInd?': type('string').describe(
    'Indicates the type of Authentication request.',
  ),
  'threeDSRequestorAuthenticationInfo?': ThreeDSRequestorAuthenticationInfoSchema.describe(
    'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
  ),
  'threeDSRequestorChallengeInd?': type("'01' | '02' | '03' | '04' | '05' | '06'").describe(
    'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
  ),
  'threeDSRequestorID?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
  ),
  'threeDSRequestorName?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
  ),
  'threeDSRequestorPriorAuthenticationInfo?':
    ThreeDSRequestorPriorAuthenticationInfoSchema.describe(
      'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
    ),
  'threeDSRequestorURL?': type('string').describe(
    'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
  ),
  'transType?': type("'01' | '03' | '10' | '11' | '28'").describe(
    'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
  ),
  'transactionType?': type(
    "'goodsOrServicePurchase' | 'checkAcceptance' | 'accountFunding' | 'quasiCashTransaction' | 'prepaidActivationAndLoad'",
  ).describe('Identify the type of the transaction being authenticated.'),
  'whiteListStatus?': type('string').describe(
    'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
  ),
  'workPhone?': PhoneSchema.describe(
    "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2RequestData' })

export type ThreeDS2RequestData = typeof ThreeDS2RequestDataSchema.infer

export const BalanceCheckRequestSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'additionalAmount?': AmountSchema.describe(
    'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
  ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  amount: AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'billingAddress?': AddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> The 3D Secure 2 guidance for `browserInfo` applies to the later `/payments` request, not to this balance check. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`.\n>\n> This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment.",
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'dccQuote?': ForexQuoteSchema.describe(
    'The forex quote as returned in the response of the forex service.',
  ),
  'deliveryAddress?': AddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'deliveryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
  ),
  'deviceFingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
    ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  'installments?': InstallmentsSchema.describe(
    'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
  ),
  'localizedShopperStatement?': type({ '[string]': 'string' }).describe(
    'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
  ),
  'mcc?': type('string').describe(
    'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'merchantOrderReference?': type('string').describe(
    'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
  ),
  'merchantRiskIndicator?': MerchantRiskIndicatorSchema.describe(
    'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
  ),
  'orderReference?': type('string').describe(
    'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information.',
  ),
  'recurring?': RecurringSchema.describe(
    'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'reference?': type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'selectedBrand?': type('string').describe(
    'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
  ),
  'selectedRecurringDetailReference?': type('string').describe(
    'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
  ),
  'sessionId?': type('string').describe('A session ID used to identify a payment session.'),
  'shopperEmail?': type('string').describe(
    "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
  ),
  'shopperIP?': type('string').describe(
    "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperName?': NameSchema.describe("The shopper's full name."),
  'shopperReference?': type('string').describe(
    'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  'shopperStatement?': type('string').describe(
    "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
  ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
    ),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
    ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  'threeDS2RequestData?': ThreeDS2RequestDataSchema.describe(
    'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
  ),
  'threeDSAuthenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
  ),
  'totalsGroup?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
    ),
  'trustedShopper?': type('boolean').describe(
    'Set to true if the payment should be routed to a trusted MID.',
  ),
  '+': 'reject',
}).configure({ ref: 'BalanceCheckRequest' })

export type BalanceCheckRequest = typeof BalanceCheckRequestSchema.infer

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

export const FraudResultSchema = type({
  accountScore: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total fraud score generated by the risk checks.',
  ),
  'results?': type(FraudCheckResultSchema)
    .array()
    .describe('The result of the individual risk checks.'),
  '+': 'reject',
}).configure({ ref: 'FraudResult' })

export type FraudResult = typeof FraudResultSchema.infer

export const BalanceCheckResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  balance: AmountSchema.describe('The balance for the payment method.'),
  'fraudResult?': FraudResultSchema.describe('The fraud result properties of the payment.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
  ),
  resultCode: type("'Success' | 'NotEnoughBalance' | 'Failed'").describe(
    'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
  ),
  'transactionLimit?': AmountSchema.describe(
    'The maximum spendable balance for a single transaction. Applicable to some gift cards.',
  ),
  '+': 'reject',
}).configure({ ref: 'BalanceCheckResponse' })

export type BalanceCheckResponse = typeof BalanceCheckResponseSchema.infer

export const BillDeskDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  issuer: type('string').describe("The issuer id of the shopper's selected bank."),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  type: type("'billdesk_online' | 'billdesk_wallet'").describe('**billdesk**'),
  '+': 'reject',
}).configure({ ref: 'BillDeskDetails' })

export type BillDeskDetails = typeof BillDeskDetailsSchema.infer

export const BillingAddressSchema = type({
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The name of the city. Maximum length: 3000 characters.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  houseNumberOrName: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The number or name of the house. Maximum length: 3000 characters.'),
  postalCode: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    ),
  'stateOrProvince?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
    ),
  street: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  '+': 'reject',
}).configure({ ref: 'BillingAddress' })

export type BillingAddress = typeof BillingAddressSchema.infer

export const BlikDetailsSchema = type({
  'blikCode?': type('string').describe('BLIK code consisting of 6 digits.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'blik'").describe('**blik**'),
  '+': 'reject',
}).configure({ ref: 'BlikDetails' })

export type BlikDetails = typeof BlikDetailsSchema.infer

export const EncryptedOrderDataSchema = type({
  orderData: type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The encrypted order data.'),
  pspReference: type('string').describe('The `pspReference` that belongs to the order.'),
  '+': 'reject',
}).configure({ ref: 'EncryptedOrderData' })

export type EncryptedOrderData = typeof EncryptedOrderDataSchema.infer

export const CancelOrderRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier that orderData belongs to.',
  ),
  order: EncryptedOrderDataSchema.describe(
    'The order request object that contains a pspReference that represents the order and the matching encrypted order data.',
  ),
  '+': 'reject',
}).configure({ ref: 'CancelOrderRequest' })

export type CancelOrderRequest = typeof CancelOrderRequestSchema.infer

export const CancelOrderResponseSchema = type({
  pspReference: type('string').describe('A unique reference of the cancellation request.'),
  resultCode: type("'Received'").describe(
    'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
  ),
  '+': 'reject',
}).configure({ ref: 'CancelOrderResponse' })

export type CancelOrderResponse = typeof CancelOrderResponseSchema.infer

export const PickupInfoSchema = type({
  'city?': type('string').describe(
    'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
  ),
  'countryCode?': type('string').describe(
    'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
  ),
  'stateOrProvince?': type('string').describe(
    'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
  ),
  '+': 'reject',
}).configure({ ref: 'PickupInfo' })

export type PickupInfo = typeof PickupInfoSchema.infer

export const RentalSurchargesSchema = type({
  'fuel?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
    ),
  'insurance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
    ),
  'oneWayDropOff?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
    ),
  '+': 'reject',
}).configure({ ref: 'RentalSurcharges' })

export type RentalSurcharges = typeof RentalSurchargesSchema.infer

export const ReturnInfoSchema = type({
  'city?': type('string').describe(
    'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
  ),
  'countryCode?': type('string').describe(
    'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
  ),
  'locationId?': type('string').describe(
    'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
  ),
  'stateOrProvince?': type('string').describe(
    'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
  ),
  '+': 'reject',
}).configure({ ref: 'ReturnInfo' })

export type ReturnInfo = typeof ReturnInfoSchema.infer

export const CarRentalSchema = type({
  'customerServicePhoneNumber?': type('string').describe(
    'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
  ),
  'noShow?': type('boolean').describe(
    "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
  ),
  'pickupInfo?': PickupInfoSchema,
  'rateType?': type("'daily' | 'weekly'").describe(
    'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
  ),
  'rentalAgreementNumber?': type('string').describe(
    'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
  ),
  'rentalClassId?': type('string').describe(
    'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
  ),
  'rentalDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
  ),
  'rentalRate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
    ),
  'rentalSurcharges?': RentalSurchargesSchema,
  renterName: type('string').describe(
    'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
  ),
  'returnInfo?': ReturnInfoSchema,
  'taxExempt?': type('boolean').describe(
    'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
  ),
  '+': 'reject',
}).configure({ ref: 'CarRental' })

export type CarRental = typeof CarRentalSchema.infer

export const CardBrandDetailsSchema = type({
  'healthcare?': type('boolean').describe(
    'Indicates if the card supports FSA/HSA healthcare payments.',
  ),
  'supported?': type('boolean').describe('Indicates if you support the card brand.'),
  'type?': type('string').describe('The name of the card brand.'),
  '+': 'reject',
}).configure({ ref: 'CardBrandDetails' })

export type CardBrandDetails = typeof CardBrandDetailsSchema.infer

export const CardDetailsSchema = type({
  'billingSequenceNumber?': type('string').describe(
    'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
  ),
  'brand?': type('string').describe(
    'Secondary brand of the card. For example: **plastix**, **hmclub**.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'cupsecureplus.smscode?': 'string',
  'cvc?': type('string').describe(
    'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'encryptedCard?': type('string')
    .narrow((data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'))
    .describe(
      'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
    ),
  'encryptedCardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card number.'),
  'encryptedExpiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry month.'),
  'encryptedExpiryYear?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry year.'),
  'encryptedPassword?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe(
      'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
    ),
  'encryptedSecurityCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card verification code.'),
  'expiryMonth?': type('string').describe(
    'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'expiryYear?': type('string').describe(
    'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'fastlaneData?': type('string').describe('The encoded fastlane data blob'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'holderName?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The name of the card holder.'),
  'networkPaymentReference?': type('string').describe(
    'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
  ),
  'number?': type('string').describe(
    'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
  ),
  'srcCorrelationId?': type('string').describe(
    'An identifier used for the Click to Pay transaction.',
  ),
  'srcDigitalCardId?': type('string').describe('The SRC reference for the Click to Pay token.'),
  'srcScheme?': type('string').describe('The scheme that is being used for Click to Pay.'),
  'srcTokenReference?': type('string').describe('The reference for the Click to Pay token.'),
  'storeClickToPayProfile?': type('boolean').describe(
    "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'bcmc' | 'scheme' | 'networkToken' | 'giftcard' | 'card' | 'clicktopay'").describe(
    'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
  ),
  '+': 'reject',
}).configure({ ref: 'CardDetails' })

export type CardDetails = typeof CardDetailsSchema.infer

export const CardDetailsRequestSchema = type({
  'cardNumber?': type('string').describe(
    'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
  ),
  'countryCode?': type('string').describe(
    'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
  ),
  'encryptedCardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card number.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
    ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
    ),
  'supportedBrands?': type('string[]').describe(
    'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
  ),
  '+': 'reject',
}).configure({ ref: 'CardDetailsRequest' })

export type CardDetailsRequest = typeof CardDetailsRequestSchema.infer

export const CardDetailsResponseSchema = type({
  'brands?': type(CardBrandDetailsSchema)
    .array()
    .describe('The list of brands identified for the card.'),
  'fundingSource?': type('string').describe(
    'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
  ),
  'isCardCommercial?': type('boolean').describe(
    'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
  ),
  'issuingCountryCode?': type('string').describe(
    'The two-letter country code  of the country where the card was issued.',
  ),
  '+': 'reject',
}).configure({ ref: 'CardDetailsResponse' })

export type CardDetailsResponse = typeof CardDetailsResponseSchema.infer

export const CardDonationsSchema = type({
  'billingSequenceNumber?': type('string').describe(
    'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
  ),
  'brand?': type('string').describe(
    'Secondary brand of the card. For example: **plastix**, **hmclub**.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'cupsecureplus.smscode?': 'string',
  'cvc?': type('string').describe(
    'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'encryptedCard?': type('string')
    .narrow((data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'))
    .describe(
      'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
    ),
  'encryptedCardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card number.'),
  'encryptedExpiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry month.'),
  'encryptedExpiryYear?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry year.'),
  'encryptedPassword?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe(
      'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
    ),
  'encryptedSecurityCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card verification code.'),
  'expiryMonth?': type('string').describe(
    'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'expiryYear?': type('string').describe(
    'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'fastlaneData?': type('string').describe('The encoded fastlane data blob'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'holderName?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The name of the card holder.'),
  'networkPaymentReference?': type('string').describe(
    'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
  ),
  'number?': type('string').describe(
    'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
  ),
  'srcCorrelationId?': type('string').describe(
    'An identifier used for the Click to Pay transaction.',
  ),
  'srcDigitalCardId?': type('string').describe('The SRC reference for the Click to Pay token.'),
  'srcScheme?': type('string').describe('The scheme that is being used for Click to Pay.'),
  'srcTokenReference?': type('string').describe('The reference for the Click to Pay token.'),
  'storeClickToPayProfile?': type('boolean').describe(
    "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'bcmc' | 'scheme' | 'networkToken' | 'giftcard' | 'card' | 'clicktopay'").describe(
    'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
  ),
  '+': 'reject',
}).configure({ ref: 'CardDonations' })

export type CardDonations = typeof CardDonationsSchema.infer

export const CashAppDetailsSchema = type({
  'cashtag?': type('string').describe('Cash App issued cashtag for recurring payment'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'customerId?': type('string').describe('Cash App issued customerId for recurring payment'),
  'grantId?': type('string').describe('Cash App issued grantId for one time payment'),
  'onFileGrantId?': type('string').describe('Cash App issued onFileGrantId for recurring payment'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'requestId?': type('string').describe('Cash App request id'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type('string').describe('The payment method subtype.'),
  'type?': type("'cashapp'").describe('cashapp'),
  '+': 'reject',
}).configure({ ref: 'CashAppDetails' })

export type CashAppDetails = typeof CashAppDetailsSchema.infer

export const CellulantDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'issuer?': type('string').describe('The Cellulant issuer.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'cellulant'").describe('**Cellulant**'),
  '+': 'reject',
}).configure({ ref: 'CellulantDetails' })

export type CellulantDetails = typeof CellulantDetailsSchema.infer

export const CheckoutAwaitActionSchema = type({
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  type: type("'await'").describe('**await**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutAwaitAction' })

export type CheckoutAwaitAction = typeof CheckoutAwaitActionSchema.infer

export const CheckoutBankAccountSchema = type({
  'accountType?': type(
    "'balance' | 'checking' | 'deposit' | 'general' | 'other' | 'payment' | 'savings'",
  ).describe('The type of the bank account.'),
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
}).configure({ ref: 'CheckoutBankAccount' })

export type CheckoutBankAccount = typeof CheckoutBankAccountSchema.infer

export const CheckoutBankTransferActionSchema = type({
  'accountNumber?': type('string').describe('The account number of the bank transfer.'),
  'bankCode?': type('string').describe('The bank code of the bank transfer.'),
  'beneficiary?': type('string').describe('The name of the account holder.'),
  'bic?': type('string').describe('The BIC of the IBAN.'),
  'branchCode?': type('string').describe('The branch code of the bank transfer.'),
  'downloadUrl?': type('string').describe('The url to download payment details with.'),
  'iban?': type('string').describe('The IBAN of the bank transfer.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'reference?': type('string').describe('The transfer reference.'),
  'routingNumber?': type('string').describe('The routing number of the bank transfer.'),
  'shopperEmail?': type('string').describe(
    'The e-mail of the shopper, included if an e-mail was sent to the shopper.',
  ),
  'sortCode?': type('string').describe('The sort code of the bank transfer.'),
  'totalAmount?': AmountSchema.describe('The amount of the bank transfer.'),
  type: type("'bankTransfer'").describe('The type of the action.'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutBankTransferAction' })

export type CheckoutBankTransferAction = typeof CheckoutBankTransferActionSchema.infer

export const CheckoutDelegatedAuthenticationActionSchema = type({
  'authorisationToken?': type('string').describe('A token needed to authorise a payment.'),
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'token?': type('string').describe('A token to pass to the delegatedAuthentication component.'),
  type: type("'delegatedAuthentication'").describe('**delegatedAuthentication**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutDelegatedAuthenticationAction' })

export type CheckoutDelegatedAuthenticationAction =
  typeof CheckoutDelegatedAuthenticationActionSchema.infer

export const CheckoutForwardAccountUpdateResultSchema = type({
  'result?': type(
    "'CardChanged' | 'CardExpiryChanged' | 'CloseAccount' | 'ContactCardAccountHolder' | 'Error' | 'NoChange'",
  ).describe(
    'The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nPossible values:\n* NoChange\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n* ContactCardAccountHolder\n* Error',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardAccountUpdateResult' })

export type CheckoutForwardAccountUpdateResult =
  typeof CheckoutForwardAccountUpdateResultSchema.infer

export const CheckoutForwardNetworkTokenResultSchema = type({
  'swapped?': type('boolean').describe(
    'Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardNetworkTokenResult' })

export type CheckoutForwardNetworkTokenResult = typeof CheckoutForwardNetworkTokenResultSchema.infer

export const CheckoutNetworkTokenOptionSchema = type({
  'includeCryptogram?': type('boolean').describe(
    'Set to **true** to enable forwarding network token cryptograms.',
  ),
  'useNetworkToken?': type('boolean').describe(
    'Set to **true** to forward the network token for a card.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutNetworkTokenOption' })

export type CheckoutNetworkTokenOption = typeof CheckoutNetworkTokenOptionSchema.infer

export const CheckoutForwardRequestOptionsSchema = type({
  'accountUpdate?': type('boolean').describe(
    'Set to **true** to check if the account tied to the card has been updated.',
  ),
  'dryRun?': type('boolean').describe(
    'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
  ),
  'networkToken?': CheckoutNetworkTokenOptionSchema.describe(
    'The object that contains the details for forwarding a network token.',
  ),
  'networkTxReferencePaths?': type('string[]').describe(
    'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
  ),
  'tokenize?': type('boolean').describe(
    'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
  ),
  'transactionLinkIdPaths?': type('string[]').describe(
    'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardRequestOptions' })

export type CheckoutForwardRequestOptions = typeof CheckoutForwardRequestOptionsSchema.infer

export const CheckoutForwardRequestCardSchema = type({
  'cvc?': type('string').describe(
    'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
  ),
  'encryptedCardNumber?': type('string').describe('The encrypted card number.'),
  'encryptedExpiryMonth?': type('string').describe('The encrypted expiryMonth'),
  'encryptedExpiryYear?': type('string').describe('The encrypted card expiry year.'),
  'encryptedSecurityCode?': type('string').describe('The encrypted security code.'),
  'expiryMonth?': type('string').describe(
    'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
  ),
  'expiryYear?': type('string').describe('The card expiry year.'),
  'holderName?': type('string').describe('The name of the cardholder.'),
  'number?': type('string').describe(
    'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
  ),
  'type?': type("'scheme'").describe(
    'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardRequestCard' })

export type CheckoutForwardRequestCard = typeof CheckoutForwardRequestCardSchema.infer

export const CheckoutOutgoingForwardRequestSchema = type({
  body: type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
    ),
  'credentials?': type('string').describe(
    'Your credentials that are needed to authenticate with the third party.',
  ),
  'headers?': type({ '[string]': 'string' }).describe(
    'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
  ),
  httpMethod: type("'post' | 'put' | 'patch'").describe(
    'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
  ),
  'urlSuffix?': type('string').describe(
    'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutOutgoingForwardRequest' })

export type CheckoutOutgoingForwardRequest = typeof CheckoutOutgoingForwardRequestSchema.infer

export const CheckoutForwardRequestSchema = type({
  'amount?': AmountSchema.describe('The amount of the forwarded payment.'),
  baseUrl: type('string').describe(
    'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
  ),
  merchantAccount: type('string').describe('Your merchant account.'),
  'merchantReference?': type('string').describe('Merchant defined payment reference.'),
  'options?': CheckoutForwardRequestOptionsSchema.describe(
    'The customizations that can be applied when making a forward request.',
  ),
  'paymentMethod?': CheckoutForwardRequestCardSchema.describe('The card details.'),
  request: CheckoutOutgoingForwardRequestSchema.describe(
    'The [details of the request](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#request-to-adyen-card) that you want to forward to the third-party.',
  ),
  'shopperReference?': type('string').describe(
    'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  'storedPaymentMethodId?': type('string').describe(
    'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardRequest' })

export type CheckoutForwardRequest = typeof CheckoutForwardRequestSchema.infer

export const CheckoutForwardResponseFromUrlSchema = type({
  'body?': type('string').describe(
    'The body of the response Adyen received from the third party, in string format.',
  ),
  'headers?': type({ '[string]': 'string' }).describe(
    'The HTTP headers of the response Adyen received from the third party.',
  ),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status of the response Adyen received from the third party.',
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardResponseFromUrl' })

export type CheckoutForwardResponseFromUrl = typeof CheckoutForwardResponseFromUrlSchema.infer

export const CheckoutForwardResponseSchema = type({
  'accountUpdate?': CheckoutForwardAccountUpdateResultSchema.describe(
    'Account update details for the forwarded request, including the result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nReturning the result of the Real Time Account Updater is in [pilot phase](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#handle-the-result), and not yet widely available.',
  ),
  'merchantReference?': type('string').describe('Merchant defined payment reference.'),
  'networkToken?': CheckoutForwardNetworkTokenResultSchema.describe(
    'Network token details for the forwarded request, including whether the Primary Account Number (PAN) was successfully swapped for a network token.',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
  ),
  response: CheckoutForwardResponseFromUrlSchema.describe(
    'The details of the response Adyen received from the third party.',
  ),
  'storedPaymentMethodId?': type('string').describe('The unique identifier of the token.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutForwardResponse' })

export type CheckoutForwardResponse = typeof CheckoutForwardResponseSchema.infer

export const CheckoutNativeRedirectActionSchema = type({
  'data?': type({ '[string]': 'string' }).describe(
    'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
  ),
  'method?': type('string').describe('Specifies the HTTP method, for example GET or POST.'),
  'nativeRedirectData?': type('string').describe(
    "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
  ),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  type: type("'nativeRedirect'").describe('**nativeRedirect**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutNativeRedirectAction' })

export type CheckoutNativeRedirectAction = typeof CheckoutNativeRedirectActionSchema.infer

export const CheckoutOrderResponseSchema = type({
  'amount?': AmountSchema.describe('The initial amount of the order.'),
  'expiresAt?': type('string').describe('The expiry date for the order.'),
  'orderData?': type('string').describe('The encrypted order data.'),
  pspReference: type('string').describe('The `pspReference` that belongs to the order.'),
  'reference?': type('string').describe('The merchant reference for the order.'),
  'remainingAmount?': AmountSchema.describe('The updated remaining amount.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutOrderResponse' })

export type CheckoutOrderResponse = typeof CheckoutOrderResponseSchema.infer

export const CheckoutQrCodeActionSchema = type({
  'expiresAt?': type('string').describe('Expiry time of the QR code.'),
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'qrCodeData?': type('string').describe('The contents of the QR code as a UTF8 string.'),
  type: type("'qrCode'").describe('**qrCode**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutQrCodeAction' })

export type CheckoutQrCodeAction = typeof CheckoutQrCodeActionSchema.infer

export const CheckoutRedirectActionSchema = type({
  'data?': type({ '[string]': 'string' }).describe(
    'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
  ),
  'method?': type('string').describe('Specifies the HTTP method, for example GET or POST.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  type: type("'redirect'").describe('**redirect**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutRedirectAction' })

export type CheckoutRedirectAction = typeof CheckoutRedirectActionSchema.infer

export const CheckoutSDKActionSchema = type({
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'sdkData?': type({ '[string]': 'string' }).describe('The data to pass to the SDK.'),
  type: type("'sdk' | 'wechatpaySDK'").describe('The type of the action.'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutSDKAction' })

export type CheckoutSDKAction = typeof CheckoutSDKActionSchema.infer

export const CheckoutSessionInstallmentOptionSchema = type({
  'plans?': type(
    "'bonus' | 'buynow_paylater' | 'interes_refund_prctg' | 'interest_bonus' | 'nointeres_refund_prctg' | 'nointerest_bonus' | 'refund_prctg' | 'regular' | 'revolving' | 'with_interest'",
  )
    .array()
    .describe(
      'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
    ),
  'preselectedValue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Preselected number of installments offered for this payment method.'),
  'values?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
    ),
  '+': 'reject',
}).configure({ ref: 'CheckoutSessionInstallmentOption' })

export type CheckoutSessionInstallmentOption = typeof CheckoutSessionInstallmentOptionSchema.infer

export const CheckoutSessionThreeDS2RequestDataSchema = type({
  'homePhone?': PhoneSchema.describe(
    "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'mobilePhone?': PhoneSchema.describe(
    "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'threeDSRequestorChallengeInd?': type("'01' | '02' | '03' | '04' | '05' | '06'").describe(
    'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
  ),
  'workPhone?': PhoneSchema.describe(
    "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  '+': 'reject',
}).configure({ ref: 'CheckoutSessionThreeDS2RequestData' })

export type CheckoutSessionThreeDS2RequestData =
  typeof CheckoutSessionThreeDS2RequestDataSchema.infer

export const CheckoutThreeDS2ActionSchema = type({
  'authorisationToken?': type('string').describe('A token needed to authorise a payment.'),
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'subtype?': type('string').describe('A subtype of the token.'),
  'token?': type('string').describe(
    'A token to pass to the 3DS2 Component to get the fingerprint.',
  ),
  type: type("'threeDS2'").describe('**threeDS2**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutThreeDS2Action' })

export type CheckoutThreeDS2Action = typeof CheckoutThreeDS2ActionSchema.infer

export const CheckoutVoucherActionSchema = type({
  'alternativeReference?': type('string').describe('The voucher alternative reference code.'),
  'collectionInstitutionNumber?': type('string').describe(
    'A collection institution number (store number) for Econtext Pay-Easy ATM.',
  ),
  'downloadUrl?': type('string').describe('The URL to download the voucher.'),
  'entity?': type('string').describe('An entity number of Multibanco.'),
  'expiresAt?': type('string').describe('The date time of the voucher expiry.'),
  'initialAmount?': AmountSchema.describe('The initial amount.'),
  'instructionsUrl?': type('string').describe(
    'The URL to the detailed instructions to make payment using the voucher.',
  ),
  'issuer?': type('string').describe('The issuer of the voucher.'),
  'maskedTelephoneNumber?': type('string').describe(
    'The shopper telephone number (partially masked).',
  ),
  'merchantName?': type('string').describe('The merchant name.'),
  'merchantReference?': type('string').describe('The merchant reference.'),
  'passCreationToken?': type('string').describe(
    'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
  ),
  'paymentData?': type('string').describe('Encoded payment data.'),
  'paymentMethodType?': type('string').describe('Specifies the payment method.'),
  'reference?': type('string').describe('The voucher reference code.'),
  'shopperEmail?': type('string').describe('The shopper email.'),
  'shopperName?': type('string').describe('The shopper name.'),
  'surcharge?': AmountSchema.describe('The surcharge amount.'),
  'totalAmount?': AmountSchema.describe('The total amount (initial plus surcharge amount).'),
  type: type("'voucher'").describe('**voucher**'),
  'url?': type('string').describe('Specifies the URL to redirect to.'),
  '+': 'reject',
}).configure({ ref: 'CheckoutVoucherAction' })

export type CheckoutVoucherAction = typeof CheckoutVoucherActionSchema.infer

export const CompanySchema = type({
  'homepage?': type('string').describe("The company website's home page."),
  'name?': type('string').describe('The company name.'),
  'registrationNumber?': type('string').describe('Registration number of the company.'),
  'registryLocation?': type('string').describe('Registry location of the company.'),
  'taxId?': type('string').describe('Tax ID of the company.'),
  'type?': type('string').describe('The company type.'),
  '+': 'reject',
}).configure({ ref: 'Company' })

export type Company = typeof CompanySchema.infer

export const ConfidenceScoreSchema = type({
  'errors?': 'string[]',
  'score?': 'number',
  '+': 'reject',
}).configure({ ref: 'ConfidenceScore' })

export type ConfidenceScore = typeof ConfidenceScoreSchema.infer

export const DeliveryAddressSchema = type({
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The name of the city. Maximum length: 3000 characters.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  'firstName?': 'string',
  houseNumberOrName: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The number or name of the house. Maximum length: 3000 characters.'),
  'lastName?': 'string',
  postalCode: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    ),
  'stateOrProvince?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
    ),
  street: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  '+': 'reject',
}).configure({ ref: 'DeliveryAddress' })

export type DeliveryAddress = typeof DeliveryAddressSchema.infer

export const HealthcareSchema = type({
  'dentalValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    ),
  'otherMedicalValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    ),
  'prescriptionValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    ),
  totalHealthcareValue: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    ),
  'visionPrescriptionValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    ),
  '+': 'reject',
}).configure({ ref: 'Healthcare' })

export type Healthcare = typeof HealthcareSchema.infer

export const DestinationSchema = type({
  'countryCode?': type('string').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
  ),
  'postalCode?': type('string').describe(
    'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
  ),
  'stateOrProvince?': type('string').describe(
    'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
  ),
  '+': 'reject',
}).configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const ItemDetailLineSchema = type({
  'commodityCode?': type('string').describe(
    'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
  ),
  'description?': type('string').describe(
    'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
  ),
  'discountAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
    ),
  'productCode?': type('string').describe(
    "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
  ),
  'quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
    ),
  'totalAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
    ),
  'unitOfMeasure?': type('string').describe(
    'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
  ),
  'unitPrice?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
    ),
  '+': 'reject',
}).configure({ ref: 'ItemDetailLine' })

export type ItemDetailLine = typeof ItemDetailLineSchema.infer

export const LevelTwoThreeSchema = type({
  'customerReferenceNumber?': type('string').describe(
    'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
  ),
  'destination?': DestinationSchema.describe('The destination address information.'),
  'dutyAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
    ),
  'freightAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
    ),
  'itemDetailLines?': type(ItemDetailLineSchema).array().describe('The list of item detail lines.'),
  'orderDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
  ),
  'shipFromPostalCode?': type('string').describe(
    'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
  ),
  'totalTaxAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
    ),
  '+': 'reject',
}).configure({ ref: 'LevelTwoThree' })

export type LevelTwoThree = typeof LevelTwoThreeSchema.infer

export const FolioSchema = type({
  'cashAdvances?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
    ),
  'number?': type('string').describe(
    "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
  ),
  '+': 'reject',
}).configure({ ref: 'Folio' })

export type Folio = typeof FolioSchema.infer

export const RoomSchema = type({
  'numberOfNights?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
  ),
  'rate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
    ),
  '+': 'reject',
}).configure({ ref: 'Room' })

export type Room = typeof RoomSchema.infer

export const LodgingSchema = type({
  'checkInDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
  ),
  'checkOutDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
  ),
  'customerServicePhoneNumber?': type('string').describe(
    'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
  ),
  'fireSafetyCompliance?': type('boolean').describe(
    'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
  ),
  'folio?': FolioSchema.describe('The folio information for the booking.'),
  'foodBeverageCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
    ),
  'lodgingChargeType?': type("'advanceDeposit' | 'noShow' | 'stay'").describe(
    'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
  ),
  'noShow?': type('boolean').describe(
    "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
  ),
  'prepaidExpenses?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
    ),
  'propertyPhoneNumber?': type('string').describe(
    "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
  ),
  'renterName?': type('string').describe(
    'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
  ),
  'rooms?': type(RoomSchema).array().describe('The list of rooms booked.'),
  'totalRoomTax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
    ),
  'totalTax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
    ),
  '+': 'reject',
}).configure({ ref: 'Lodging' })

export type Lodging = typeof LodgingSchema.infer

export const TemporaryServicesSchema = type({
  'employeeName?': type('string').describe(
    'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
  ),
  'hourRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
  ),
  'hoursWorked?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
  ),
  'jobDescription?': type('string').describe(
    'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
  ),
  'serviceRequestor?': type('string').describe(
    'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
  ),
  '+': 'reject',
}).configure({ ref: 'TemporaryServices' })

export type TemporaryServices = typeof TemporaryServicesSchema.infer

export const EnhancedSchemeDataSchema = type({
  'airline?': AirlineSchema.describe(
    '[Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings.',
  ),
  'carRental?': CarRentalSchema.describe(
    '[Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings.',
  ),
  'healthcare?': HealthcareSchema.describe(
    'Healthcare auto-substantiation amounts for FSA/HSA card transactions. The amounts are used to qualify for reduced interchange rates on healthcare-eligible cards.',
  ),
  'levelTwoThree?': LevelTwoThreeSchema.describe(
    '[Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings.',
  ),
  'lodging?': LodgingSchema.describe(
    '[Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings.',
  ),
  'temporaryServices?': TemporaryServicesSchema.describe(
    '[Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings.',
  ),
  '+': 'reject',
}).configure({ ref: 'EnhancedSchemeData' })

export type EnhancedSchemeData = typeof EnhancedSchemeDataSchema.infer

export const FundOriginSchema = type({
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'shopperEmail?': type('string').describe('The email address of the person funding the money.'),
  'shopperName?': NameSchema.describe('The name of the person funding the money.'),
  'telephoneNumber?': type('string').describe('The phone number of the person funding the money.'),
  'walletIdentifier?': type('string').describe(
    'The unique identifier of the wallet where the funds are coming from.',
  ),
  '+': 'reject',
}).configure({ ref: 'FundOrigin' })

export type FundOrigin = typeof FundOriginSchema.infer

export const SubMerchantSchema = type({
  'city?': type('string').describe(
    "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
  ),
  'country?': type('string').describe(
    "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
  ),
  'mcc?': type('string').describe(
    "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
  ),
  'name?': type('string').describe(
    'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
  ),
  'taxId?': type('string').describe(
    'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
  ),
  '+': 'reject',
}).configure({ ref: 'SubMerchant' })

export type SubMerchant = typeof SubMerchantSchema.infer

export const FundRecipientSchema = type({
  'IBAN?': type('string').describe(
    'The IBAN of the bank account where the funds are being transferred to.',
  ),
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'paymentMethod?': CardDetailsSchema.describe('The payment method used by the shopper.'),
  'shopperEmail?': type('string').describe('The email address of the shopper.'),
  'shopperName?': NameSchema.describe('The name of the shopper.'),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subMerchant?': SubMerchantSchema.describe(
    "Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient.\nThe final merchant who will receive the money, also known as a [sub-merchant](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#submerchant).",
  ),
  'telephoneNumber?': type('string').describe('The telephone number of the shopper.'),
  'walletIdentifier?': type('string').describe(
    'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
  ),
  'walletOwnerTaxId?': type('string').describe(
    'The tax identifier of the person receiving the funds.',
  ),
  'walletPurpose?': type(
    "'identifiedBoleto' | 'transferDifferentWallet' | 'transferOwnWallet' | 'transferSameWallet' | 'unidentifiedBoleto'",
  ).describe('The purpose of a digital wallet transaction.'),
  '+': 'reject',
}).configure({ ref: 'FundRecipient' })

export type FundRecipient = typeof FundRecipientSchema.infer

export const LineItemSchema = type({
  'amountExcludingTax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
    ),
  'amountIncludingTax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
    ),
  'brand?': type('string').describe('Brand of the item.'),
  'color?': type('string').describe('Color of the item.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('Description of the line item.'),
  'id?': type('string').describe('ID of the line item.'),
  'imageUrl?': type('string').describe('Link to the picture of the purchased item.'),
  'itemCategory?': type('string').describe(
    'Item category, used by the payment methods PayPal and Ratepay.',
  ),
  'manufacturer?': type('string').describe('Manufacturer of the item.'),
  'marketplaceSellerId?': type('string').describe('Marketplace seller id.'),
  'productUrl?': type('string').describe('Link to the purchased item.'),
  'quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of items.'),
  'receiverEmail?': type('string').describe(
    'Email associated with the given product in the basket (usually in electronic gift cards).',
  ),
  'returnShippingCompany?': type('string').describe(
    'Shipping company handling the return of the item.',
  ),
  'returnTrackingNumber?': type('string').describe('Tracking number for the return of the item.'),
  'returnTrackingUri?': type('string').describe('Tracking URI for the return of the item.'),
  'riskCategory?': type('string').describe(
    'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
  ),
  'shippingCompany?': type('string').describe(
    'Shipping company handling the delivery of the item.',
  ),
  'shippingMethod?': type('string').describe('Shipping method used to deliver the item.'),
  'size?': type('string').describe('Size of the item.'),
  'sku?': type('string').describe('Stock keeping unit.'),
  'taxAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
    ),
  'taxPercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
    ),
  'trackingNumber?': type('string').describe('Tracking number for the delivery of the item.'),
  'trackingUri?': type('string').describe('Tracking URI for the delivery of the item.'),
  'upc?': type('string').describe('Universal Product Code.'),
  '+': 'reject',
}).configure({ ref: 'LineItem' })

export type LineItem = typeof LineItemSchema.infer

export const MandateSchema = type({
  amount: type('string').describe(
    'The billing amount (in minor units) of the recurring transactions.',
  ),
  'amountRule?': type("'max' | 'exact'").describe(
    'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
  ),
  'billingAttemptsRule?': type("'on' | 'before' | 'after'").describe(
    'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
  ),
  'billingDay?': type('string').describe(
    'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
  ),
  'count?': type('string').describe(
    'The number of transactions that can be performed within the given frequency.',
  ),
  endsAt: type('string').describe('End date of the billing plan, in YYYY-MM-DD format.'),
  frequency: type(
    "'adhoc' | 'daily' | 'weekly' | 'biWeekly' | 'monthly' | 'quarterly' | 'halfYearly' | 'yearly'",
  ).describe(
    'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
  ),
  'remarks?': type('string').describe(
    'The message shown by UPI to the shopper on the approval screen.',
  ),
  'startsAt?': type('string').describe(
    'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
  ),
  '+': 'reject',
}).configure({ ref: 'Mandate' })

export type Mandate = typeof MandateSchema.infer

export const ThreeDSecureDataSchema = type({
  'authenticationResponse?': type("'Y' | 'N' | 'U' | 'A'").describe(
    'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
  ),
  'cavv?': type('string').describe(
    'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
  ),
  'cavvAlgorithm?': type('string').describe(
    'The CAVV algorithm used. Include this only for 3D Secure 1.',
  ),
  'challengeCancel?': type("'01' | '02' | '03' | '04' | '05' | '06' | '07'").describe(
    'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
  ),
  'directoryResponse?': type("'A' | 'C' | 'D' | 'I' | 'N' | 'R' | 'U' | 'Y'").describe(
    'In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n',
  ),
  'dsTransID?': type('string').describe(
    'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
  ),
  'eci?': type('string').describe('The electronic commerce indicator.'),
  'riskScore?': type('string').describe(
    'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
  ),
  'threeDSVersion?': type('string').describe('The version of the 3D Secure protocol.'),
  'tokenAuthenticationVerificationValue?': type('string').describe(
    'Network token authentication verification value (TAVV). The network token cryptogram.',
  ),
  'transStatusReason?': type('string').describe(
    'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
  ),
  'xid?': type('string').describe(
    'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDSecureData' })

export type ThreeDSecureData = typeof ThreeDSecureDataSchema.infer

export const PlatformChargebackLogicSchema = type({
  'behavior?': type(
    "'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio' | 'deductFromLiableAccount'",
  ).describe(
    'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
  ),
  'costAllocationAccount?': type('string').describe(
    'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
  ),
  'targetAccount?': type('string').describe(
    'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
  ),
  '+': 'reject',
}).configure({ ref: 'PlatformChargebackLogic' })

export type PlatformChargebackLogic = typeof PlatformChargebackLogicSchema.infer

export const RiskDataSchema = type({
  'clientData?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
    ),
  'customFields?': type({ '[string]': 'string' }).describe(
    'Any custom fields used as part of the input to configured risk rules.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  'profileReference?': type('string').describe(
    "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
  ),
  '+': 'reject',
}).configure({ ref: 'RiskData' })

export type RiskData = typeof RiskDataSchema.infer

export const ShopperNameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
}).configure({ ref: 'ShopperName' })

export type ShopperName = typeof ShopperNameSchema.infer

export const ThirdPartyTokenRedundancyInfoSchema = type({
  'requestParameters?': type({ '[string]': 'string' }).describe(
    'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
  ),
  requestTemplateCode: type('string').describe(
    'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
  ),
  '+': 'reject',
}).configure({ ref: 'ThirdPartyTokenRedundancyInfo' })

export type ThirdPartyTokenRedundancyInfo = typeof ThirdPartyTokenRedundancyInfoSchema.infer

export const CreateCheckoutSessionRequestSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'additionalAmount?': AmountSchema.describe(
    'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
  ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  'allowedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
  ),
  amount: AmountSchema.describe('The amount of the payment.'),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'authenticationData?': AuthenticationDataSchema.describe('Configuration data for 3DS payments.'),
  'billingAddress?': BillingAddressSchema.describe('The address where to send the invoice.'),
  'blockedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'channel?': type("'iOS' | 'Android' | 'Web'").describe(
    'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
  ),
  'company?': CompanySchema.describe('Information regarding the company.'),
  'countryCode?': type('string').describe("The shopper's two-letter country code."),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'deliverAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  'deliveryAddress?': DeliveryAddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'enableOneClick?': type('boolean').describe(
    'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
  ),
  'enablePayOut?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
  ),
  'enableRecurring?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
  ),
  'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
    '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
  ),
  'fundOrigin?': FundOriginSchema.describe('The person or entity funding the money.'),
  'fundRecipient?': FundRecipientSchema.describe('the person or entity receiving the money'),
  'installmentOptions?': type({ '[string]': CheckoutSessionInstallmentOptionSchema }).describe(
    'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  'mandate?': MandateSchema.describe('The mandate details to initiate recurring transaction.'),
  'mcc?': type('string').describe(
    'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'merchantOrderReference?': type('string').describe(
    'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
  ),
  'mode?': type("'embedded' | 'hosted'").describe(
    'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'payable?': type('boolean').describe(
    'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'recurringExpiry?': type('string').describe(
    'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
  ),
  'recurringFrequency?': type('string').describe(
    'Minimum number of days between authorisations. Only for 3D Secure 2.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'redirectFromIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
  ),
  'redirectToIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
  ),
  reference: type('string').describe('The reference to uniquely identify a payment.'),
  returnUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    ),
  'riskData?': RiskDataSchema.describe('Any risk-related settings to apply to the payment.'),
  'shopperConversionId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
    ),
  'shopperEmail?': type('string').describe("The shopper's email address."),
  'shopperIP?': type('string').describe(
    "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperName?': ShopperNameSchema.describe(
    "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
  ),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'shopperStatement?': type('string').describe(
    "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
  ),
  'showInstallmentAmount?': type('boolean').describe(
    'Set to true to show the payment amount per installment.',
  ),
  'showRemovePaymentMethodButton?': type('boolean').describe(
    'Set to **true** to show a button that lets the shopper remove a stored payment method.',
  ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'splitCardFundingSources?': type('boolean').describe(
    'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
    ),
  'store?': type('string').describe(
    'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
  ),
  'storeFiltrationMode?': type("'exclusive' | 'inclusive' | 'skipFilter'").describe(
    "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
  ),
  'storePaymentMethod?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
  ),
  'storePaymentMethodMode?': type("'askForConsent' | 'disabled' | 'enabled'").describe(
    'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
  ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  'themeId?': type('string').describe(
    'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
  ),
  'thirdPartyTokenRedundancyInfo?': ThirdPartyTokenRedundancyInfoSchema.describe(
    'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
  ),
  'threeDS2RequestData?': CheckoutSessionThreeDS2RequestDataSchema.describe(
    'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
  ),
  'threeDSAuthenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
  ),
  'trustedShopper?': type('boolean').describe(
    'Set to true if the payment should be routed to a trusted MID.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateCheckoutSessionRequest' })

export type CreateCheckoutSessionRequest = typeof CreateCheckoutSessionRequestSchema.infer

export const CreateCheckoutSessionResponseSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'additionalAmount?': AmountSchema.describe(
    'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
  ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  'allowedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
  ),
  amount: AmountSchema.describe('The amount of the payment.'),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'authenticationData?': AuthenticationDataSchema.describe('Configuration data for 3DS payments.'),
  'billingAddress?': BillingAddressSchema.describe('The address where to send the invoice.'),
  'blockedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'channel?': type("'iOS' | 'Android' | 'Web'").describe(
    'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
  ),
  'company?': CompanySchema.describe('Information regarding the company.'),
  'countryCode?': type('string').describe("The shopper's two-letter country code."),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
  ),
  'deliverAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  'deliveryAddress?': DeliveryAddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'enableOneClick?': type('boolean').describe(
    'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
  ),
  'enablePayOut?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
  ),
  'enableRecurring?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
  ),
  'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
    '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
  ),
  'fundOrigin?': FundOriginSchema.describe('The person or entity funding the money.'),
  'fundRecipient?': FundRecipientSchema.describe('the person or entity receiving the money'),
  id: type('string').describe('A unique identifier of the session.'),
  'installmentOptions?': type({ '[string]': CheckoutSessionInstallmentOptionSchema }).describe(
    'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  'mandate?': MandateSchema.describe('The mandate details to initiate recurring transaction.'),
  'mcc?': type('string').describe(
    'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'merchantOrderReference?': type('string').describe(
    'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
  ),
  'mode?': type("'embedded' | 'hosted'").describe(
    'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'payable?': type('boolean').describe(
    'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'recurringExpiry?': type('string').describe(
    'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
  ),
  'recurringFrequency?': type('string').describe(
    'Minimum number of days between authorisations. Only for 3D Secure 2.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'redirectFromIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
  ),
  'redirectToIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
  ),
  reference: type('string').describe('The reference to uniquely identify a payment.'),
  returnUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    ),
  'riskData?': RiskDataSchema.describe('Any risk-related settings to apply to the payment.'),
  'sessionData?': type('string').describe(
    'The payment session data you need to pass to your front end.',
  ),
  'shopperEmail?': type('string').describe("The shopper's email address."),
  'shopperIP?': type('string').describe(
    "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperName?': ShopperNameSchema.describe(
    "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
  ),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'shopperStatement?': type('string').describe(
    "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
  ),
  'showInstallmentAmount?': type('boolean').describe(
    'Set to true to show the payment amount per installment.',
  ),
  'showRemovePaymentMethodButton?': type('boolean').describe(
    'Set to **true** to show a button that lets the shopper remove a stored payment method.',
  ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'splitCardFundingSources?': type('boolean').describe(
    'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
    ),
  'store?': type('string').describe(
    'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
  ),
  'storeFiltrationMode?': type("'exclusive' | 'inclusive' | 'skipFilter'").describe(
    "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
  ),
  'storePaymentMethod?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
  ),
  'storePaymentMethodMode?': type("'askForConsent' | 'disabled' | 'enabled'").describe(
    'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
  ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  'themeId?': type('string').describe(
    'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
  ),
  'thirdPartyTokenRedundancyInfo?': ThirdPartyTokenRedundancyInfoSchema.describe(
    'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
  ),
  'threeDS2RequestData?': CheckoutSessionThreeDS2RequestDataSchema.describe(
    'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
  ),
  'threeDSAuthenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
  ),
  'trustedShopper?': type('boolean').describe(
    'Set to true if the payment should be routed to a trusted MID.',
  ),
  'url?': type('string').describe(
    'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateCheckoutSessionResponse' })

export type CreateCheckoutSessionResponse = typeof CreateCheckoutSessionResponseSchema.infer

export const CreateOrderRequestSchema = type({
  amount: AmountSchema.describe('The total amount of the order.'),
  'expiresAt?': type('string').describe(
    'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the order.',
  ),
  reference: type('string').describe('A custom reference identifying the order.'),
  '+': 'reject',
}).configure({ ref: 'CreateOrderRequest' })

export type CreateOrderRequest = typeof CreateOrderRequestSchema.infer

export const CreateOrderResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  amount: AmountSchema.describe('The initial amount of the order.'),
  expiresAt: type('string').describe('The date that the order will expire.'),
  'fraudResult?': FraudResultSchema.describe('The fraud result properties of the payment.'),
  orderData: type('string').describe(
    'The encrypted data that will be used by merchant for adding payments to the order.',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'reference?': type('string').describe(
    'The reference provided by merchant for creating the order.',
  ),
  'refusalReason?': type('string').describe(
    "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
  ),
  remainingAmount: AmountSchema.describe('The remaining amount in the order.'),
  resultCode: type("'Success'").describe(
    'The result of the order creation request.\n The value is always **Success**.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateOrderResponse' })

export type CreateOrderResponse = typeof CreateOrderResponseSchema.infer

export const DBaraiDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'dbarai'").describe('**dbarai**'),
  '+': 'reject',
}).configure({ ref: 'DBaraiDetails' })

export type DBaraiDetails = typeof DBaraiDetailsSchema.infer

export const DeliveryMethodSchema = type({
  'amount?': AmountSchema.describe('The cost of this delivery method.'),
  'description?': type('string').describe(
    'The name of the delivery method as shown to the shopper.',
  ),
  'reference?': type('string').describe('The reference of the delivery method.'),
  'selected?': type('boolean').describe(
    'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
  ),
  'type?': type("'Shipping'").describe('The type of the delivery method.'),
  '+': 'reject',
}).configure({ ref: 'DeliveryMethod' })

export type DeliveryMethod = typeof DeliveryMethodSchema.infer

export const DetailsRequestAuthenticationDataSchema = type({
  'authenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
  ),
  '+': 'reject',
}).configure({ ref: 'DetailsRequestAuthenticationData' })

export type DetailsRequestAuthenticationData = typeof DetailsRequestAuthenticationDataSchema.infer

export const DirectDebitAuDetailsSchema = type({
  'bankAccountNumber?': type('string').describe(
    "The shopper's banking account number used to complete payment.",
  ),
  'bankBranchCode?': type('string').describe(
    "The shopper's BSB (their bank's branch code) number used to complete payment.",
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  holderName: type('string').describe('The name of the bank account holder.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'directdebit_AU'").describe('**directdebit_AU**'),
  '+': 'reject',
}).configure({ ref: 'DirectDebitAuDetails' })

export type DirectDebitAuDetails = typeof DirectDebitAuDetailsSchema.infer

export const DokuDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  firstName: type('string').describe("The shopper's first name."),
  lastName: type('string').describe("The shopper's last name."),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  shopperEmail: type('string').describe("The shopper's email."),
  type: type(
    "'doku_mandiri_va' | 'doku_cimb_va' | 'doku_danamon_va' | 'doku_bni_va' | 'doku_permata_lite_atm' | 'doku_bri_va' | 'doku_bca_va' | 'doku_alfamart' | 'doku_indomaret' | 'doku_wallet' | 'doku_ovo'",
  ).describe('**doku**'),
  '+': 'reject',
}).configure({ ref: 'DokuDetails' })

export type DokuDetails = typeof DokuDetailsSchema.infer

export const DonationSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
  ),
  'donationType?': type('string').describe(
    'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
  ),
  'maxRoundupAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
    ),
  type: type('string').describe(
    'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
  ),
  'values?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
    ),
  '+': 'reject',
}).configure({ ref: 'Donation' })

export type Donation = typeof DonationSchema.infer

export const DonationCampaignSchema = type({
  'amounts?': AmountsSchema.describe(
    'The object that contains the fixed donation amounts that the shopper can select from.',
  ),
  'bannerUrl?': type('string').describe('The URL for the banner of the nonprofit or campaign.'),
  'campaignName?': type('string').describe('The name of the donation campaign..'),
  'causeName?': type('string').describe('The cause of the nonprofit.'),
  'donation?': DonationSchema.describe('The object that contains the details of the donation.'),
  'id?': type('string').describe('The unique campaign ID of the donation campaign.'),
  'logoUrl?': type('string').describe('The URL for the logo of the nonprofit.'),
  'nonprofitDescription?': type('string').describe('The description of the nonprofit.'),
  'nonprofitName?': type('string').describe(
    'The name of the nonprofit organization that receives the donation.',
  ),
  'nonprofitUrl?': type('string').describe('The website URL of the nonprofit.'),
  'termsAndConditionsUrl?': type('string').describe(
    'The URL of the terms and conditions page of the nonprofit and the campaign.',
  ),
  '+': 'reject',
}).configure({ ref: 'DonationCampaign' })

export type DonationCampaign = typeof DonationCampaignSchema.infer

export const DonationCampaignsRequestSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The label that is assigned to the donation campaign.'),
  'locale?': type('string').describe('Locale on the shopper interaction device.'),
  merchantAccount: type('string').describe('Your merchant account identifier.'),
  'store?': type('string').describe(
    'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
  ),
  '+': 'reject',
}).configure({ ref: 'DonationCampaignsRequest' })

export type DonationCampaignsRequest = typeof DonationCampaignsRequestSchema.infer

export const DonationCampaignsResponseSchema = type({
  'donationCampaigns?': type(DonationCampaignSchema)
    .array()
    .describe('List of active donation campaigns for your merchant account.'),
  '+': 'reject',
}).configure({ ref: 'DonationCampaignsResponse' })

export type DonationCampaignsResponse = typeof DonationCampaignsResponseSchema.infer

export const GooglePayDonationsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'googlePayCardNetwork?': type('string').describe('The selected payment card network. '),
  googlePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'googlepay'").describe('**googlepay**, **paywithgoogle**'),
  '+': 'reject',
}).configure({ ref: 'GooglePayDonations' })

export type GooglePayDonations = typeof GooglePayDonationsSchema.infer

export const IdealDonationsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'issuer?': type('string').describe(
    "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'ideal'").describe('**ideal**'),
  '+': 'reject',
}).configure({ ref: 'IdealDonations' })

export type IdealDonations = typeof IdealDonationsSchema.infer

export const PayWithGoogleDonationsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  googlePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'paywithgoogle'").describe('**paywithgoogle**'),
  '+': 'reject',
}).configure({ ref: 'PayWithGoogleDonations' })

export type PayWithGoogleDonations = typeof PayWithGoogleDonationsSchema.infer

export const SepaDirectDebitDonationsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'sepadirectdebit'").describe('**sepadirectdebit**'),
  '+': 'reject',
}).configure({ ref: 'SepaDirectDebitDonations' })

export type SepaDirectDebitDonations = typeof SepaDirectDebitDonationsSchema.infer

export const ThreeDS2RequestFieldsSchema = type({
  'acctInfo?': AcctInfoSchema.describe(
    'Additional information about the cardholder’s account provided by the 3DS Requestor.',
  ),
  'acctType?': type("'01' | '02' | '03'").describe(
    'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
  ),
  'acquirerBIN?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
  ),
  'acquirerMerchantID?': type('string').describe(
    "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
  ),
  'addrMatch?': type("'Y' | 'N'").describe(
    'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
  ),
  'authenticationOnly?': type('boolean').describe(
    'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
  ),
  'challengeIndicator?': type(
    "'noPreference' | 'requestNoChallenge' | 'requestChallenge' | 'requestChallengeAsMandate'",
  ).describe(
    'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
  ),
  'deviceRenderOptions?': DeviceRenderOptionsSchema.describe(
    'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
  ),
  'homePhone?': PhoneSchema.describe(
    "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'mcc?': type('string').describe(
    'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
  ),
  'merchantName?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
  ),
  'messageVersion?': type('string').describe(
    'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
  ),
  'mobilePhone?': PhoneSchema.describe(
    "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  'notificationURL?': type('string').describe(
    'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
  ),
  'payTokenInd?': type('boolean').describe(
    'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
  ),
  'paymentAuthenticationUseCase?': type('string').describe(
    'Indicates the type of payment for which an authentication is requested (message extension)',
  ),
  'purchaseInstalData?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
    ),
  'recurringExpiry?': type('string').describe(
    'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
  ),
  'recurringFrequency?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
    ),
  'sdkAppID?': type('string').describe(
    'The `sdkAppID` value as received from the 3D Secure 2 SDK.',
  ),
  'sdkEphemPubKey?': SDKEphemPubKeySchema.describe(
    'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.',
  ),
  'sdkMaxTimeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
  ),
  'sdkReferenceNumber?': type('string').describe(
    'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.',
  ),
  'sdkTransID?': type('string').describe(
    'The `sdkTransID` value as received from the 3D Secure 2 SDK.',
  ),
  'threeDSCompInd?': type('string').describe('Completion indicator for the device fingerprinting.'),
  'threeDSRequestorAuthenticationInd?': type('string').describe(
    'Indicates the type of Authentication request.',
  ),
  'threeDSRequestorAuthenticationInfo?': ThreeDSRequestorAuthenticationInfoSchema.describe(
    'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
  ),
  'threeDSRequestorChallengeInd?': type("'01' | '02' | '03' | '04' | '05' | '06'").describe(
    'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
  ),
  'threeDSRequestorID?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
  ),
  'threeDSRequestorName?': type('string').describe(
    'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
  ),
  'threeDSRequestorPriorAuthenticationInfo?':
    ThreeDSRequestorPriorAuthenticationInfoSchema.describe(
      'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
    ),
  'threeDSRequestorURL?': type('string').describe(
    'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
  ),
  'transType?': type("'01' | '03' | '10' | '11' | '28'").describe(
    'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
  ),
  'transactionType?': type(
    "'goodsOrServicePurchase' | 'checkAcceptance' | 'accountFunding' | 'quasiCashTransaction' | 'prepaidActivationAndLoad'",
  ).describe('Identify the type of the transaction being authenticated.'),
  'whiteListStatus?': type('string').describe(
    'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
  ),
  'workPhone?': PhoneSchema.describe(
    "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2RequestFields' })

export type ThreeDS2RequestFields = typeof ThreeDS2RequestFieldsSchema.infer

export const DonationPaymentRequestSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  amount: AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'authenticationData?': AuthenticationDataSchema.describe('Data for 3DS authentication.'),
  'billingAddress?': BillingAddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
  ),
  'channel?': type("'iOS' | 'Android' | 'Web'").describe(
    'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
  ),
  'checkoutAttemptId?': type('string').describe(
    'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
  ),
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
    ),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'deliveryAddress?': DeliveryAddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'deviceFingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
    ),
  'donationAccount?': type('string').describe(
    'Donation account to which the transaction is credited.',
  ),
  'donationCampaignId?': type('string').describe(
    'The donation campaign ID received in the `/donationCampaigns` call.',
  ),
  'donationOriginalPspReference?': type('string').describe(
    'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
  ),
  'donationToken?': type('string').describe('Donation token received in the `/payments` call.'),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'merchantRiskIndicator?': MerchantRiskIndicatorSchema.describe(
    'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'origin?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
    ),
  'paymentMethod?': type(
    type(
      type(
        type(
          type(type(ApplePayDonationsSchema).and({ type: "'applepay'" })).or(
            type(CardDonationsSchema).and({ type: "'scheme' | 'networkToken' | 'card'" }),
          ),
        ).or(type(GooglePayDonationsSchema).and({ type: "'googlepay'" })),
      ).or(type(IdealDonationsSchema).and({ type: "'ideal'" })),
    ).or(type(PayWithGoogleDonationsSchema).and({ type: "'paywithgoogle'" })),
  )
    .or(type(SepaDirectDebitDonationsSchema).and({ type: "'sepadirectdebit'" }))
    .describe(
      'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
    ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'redirectFromIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
  ),
  'redirectToIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
  ),
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  returnUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    ),
  'sessionValidity?': type('string').describe(
    'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
  ),
  'shopperEmail?': type('string').describe(
    "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
  ),
  'shopperIP?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
    ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperName?': ShopperNameSchema.describe("The shopper's full name."),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
    ),
  'socialSecurityNumber?': type('string').describe("The shopper's social security number."),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
    ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  'threeDS2RequestData?': ThreeDS2RequestFieldsSchema.describe(
    'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
  ),
  '+': 'reject',
}).configure({ ref: 'DonationPaymentRequest' })

export type DonationPaymentRequest = typeof DonationPaymentRequestSchema.infer

export const OpiResponseSchema = type({
  'issuerId?': type('string').describe('The OPI issuer id.'),
  'transToken?': type('string').describe('The OPI transaction token.'),
  '+': 'reject',
}).configure({ ref: 'OpiResponse' })

export type OpiResponse = typeof OpiResponseSchema.infer

export const ResponsePaymentMethodSchema = type({
  'brand?': type('string').describe(
    'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
  ),
  'type?': type('string').describe('The `paymentMethod.type` value used in the request.'),
  '+': 'reject',
}).configure({ ref: 'ResponsePaymentMethod' })

export type ResponsePaymentMethod = typeof ResponsePaymentMethodSchema.infer

export const PaymentValidationsNameResultRawResponseSchema = type({
  'firstName?': type('string').describe(
    'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
  ),
  'fullName?': type('string').describe(
    'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
  ),
  'lastName?': type('string').describe(
    'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
  ),
  'middleName?': type('string').describe(
    'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
  ),
  'status?': type('string').describe(
    'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentValidationsNameResultRawResponse' })

export type PaymentValidationsNameResultRawResponse =
  typeof PaymentValidationsNameResultRawResponseSchema.infer

export const PaymentValidationsNameResultResponseSchema = type({
  'firstName?': type('string').describe(
    'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
  ),
  'fullName?': type('string').describe(
    'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
  ),
  'lastName?': type('string').describe(
    'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
  ),
  'middleName?': type('string').describe(
    'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentValidationsNameResultResponse' })

export type PaymentValidationsNameResultResponse =
  typeof PaymentValidationsNameResultResponseSchema.infer

export const PaymentValidationsNameResponseSchema = type({
  'rawResponse?': PaymentValidationsNameResultRawResponseSchema.describe(
    'Contains the raw response(s) returned by the scheme for the name validation.',
  ),
  'result?': PaymentValidationsNameResultResponseSchema.describe(
    'Contains the scheme-agnostic match values returned by Adyen.',
  ),
  'status?': type("'notPerformed' | 'notSupported' | 'performed'").describe(
    'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentValidationsNameResponse' })

export type PaymentValidationsNameResponse = typeof PaymentValidationsNameResponseSchema.infer

export const PaymentValidationsResponseSchema = type({
  'name?': PaymentValidationsNameResponseSchema.describe(
    'Object that contains the status and outcomes of the [name validation](https://docs.adyen.com/payment-methods/cards/name-validation).',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentValidationsResponse' })

export type PaymentValidationsResponse = typeof PaymentValidationsResponseSchema.infer

export const ThreeDS2ResponseDataSchema = type({
  'acsChallengeMandated?': 'string',
  'acsOperatorID?': 'string',
  'acsReferenceNumber?': 'string',
  'acsSignedContent?': 'string',
  'acsTransID?': 'string',
  'acsURL?': 'string',
  'authenticationType?': 'string',
  'cardHolderInfo?': 'string',
  'cavvAlgorithm?': 'string',
  'challengeIndicator?': 'string',
  'dsReferenceNumber?': 'string',
  'dsTransID?': 'string',
  'exemptionIndicator?': 'string',
  'messageVersion?': 'string',
  'riskScore?': 'string',
  'sdkEphemPubKey?': 'string',
  'threeDSServerTransID?': 'string',
  'transStatus?': 'string',
  'transStatusReason?': 'string',
  '+': 'reject',
}).configure({ ref: 'ThreeDS2ResponseData' })

export type ThreeDS2ResponseData = typeof ThreeDS2ResponseDataSchema.infer

export const ThreeDS2ResultSchema = type({
  'authenticationValue?': type('string').describe(
    'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
  ),
  'cavvAlgorithm?': type('string').describe(
    'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
  ),
  'challengeCancel?': type("'01' | '02' | '03' | '04' | '05' | '06' | '07'").describe(
    'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
  ),
  'dsTransID?': type('string').describe(
    'The `dsTransID` value as defined in the 3D Secure 2 specification.',
  ),
  'eci?': type('string').describe('The `eci` value as defined in the 3D Secure 2 specification.'),
  'exemptionIndicator?': type(
    "'lowValue' | 'secureCorporate' | 'trustedBeneficiary' | 'transactionRiskAnalysis'",
  ).describe(
    'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
  ),
  'messageVersion?': type('string').describe(
    'The `messageVersion` value as defined in the 3D Secure 2 specification.',
  ),
  'riskScore?': type('string').describe(
    'Risk score calculated by Cartes Bancaires Directory Server (DS).',
  ),
  'threeDSRequestorChallengeInd?': type("'01' | '02' | '03' | '04' | '05' | '06'").describe(
    'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
  ),
  'threeDSServerTransID?': type('string').describe(
    'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
  ),
  'timestamp?': type('string').describe('The `timestamp` value of the 3D Secure 2 authentication.'),
  'transStatus?': type('string').describe(
    'The `transStatus` value as defined in the 3D Secure 2 specification.',
  ),
  'transStatusReason?': type('string').describe(
    'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
  ),
  'whiteListStatus?': type('string').describe(
    'The `whiteListStatus` value as defined in the 3D Secure 2 specification.',
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2Result' })

export type ThreeDS2Result = typeof ThreeDS2ResultSchema.infer

export const PaymentResponseSchema = type({
  'action?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(CheckoutAwaitActionSchema).and({ type: "'await'" })).or(
                  type(CheckoutBankTransferActionSchema).and({ type: "'bankTransfer'" }),
                ),
              ).or(
                type(CheckoutDelegatedAuthenticationActionSchema).and({
                  type: "'delegatedAuthentication'",
                }),
              ),
            ).or(type(CheckoutNativeRedirectActionSchema).and({ type: "'nativeRedirect'" })),
          ).or(type(CheckoutQrCodeActionSchema).and({ type: "'qrCode'" })),
        ).or(type(CheckoutRedirectActionSchema).and({ type: "'redirect'" })),
      ).or(type(CheckoutSDKActionSchema).and({ type: "'sdk' | 'wechatpaySDK'" })),
    ).or(type(CheckoutThreeDS2ActionSchema).and({ type: "'threeDS2'" })),
  )
    .or(type(CheckoutVoucherActionSchema).and({ type: "'voucher'" }))
    .describe('Action to be taken for completing the payment.'),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'amount?': AmountSchema.describe('Authorised amount in the transaction.'),
  'donationToken?': type('string').describe(
    'Donation Token containing payment details for Adyen Giving.',
  ),
  'fraudResult?': FraudResultSchema.describe('The fraud result properties of the payment.'),
  'merchantReference?': type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'opi?': OpiResponseSchema.describe(
    'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
  ),
  'order?': CheckoutOrderResponseSchema.describe(
    'Contains updated information regarding the order in case order information was provided in the request.',
  ),
  'paymentMethod?': ResponsePaymentMethodSchema.describe(
    'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
  ),
  'paymentValidations?': PaymentValidationsResponseSchema.describe(
    'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
  ),
  'refusalReason?': type('string').describe(
    "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
  ),
  'refusalReasonCode?': type('string').describe(
    'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
  ),
  'resultCode?': type(
    "'AuthenticationFinished' | 'AuthenticationNotRequired' | 'Authorised' | 'Cancelled' | 'ChallengeShopper' | 'Error' | 'IdentifyShopper' | 'PartiallyAuthorised' | 'Pending' | 'PresentToShopper' | 'Received' | 'RedirectShopper' | 'Refused' | 'Success'",
  ).describe(
    "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
  ),
  'threeDS2ResponseData?': ThreeDS2ResponseDataSchema.describe(
    'Response of the 3D Secure 2 authentication.',
  ),
  'threeDS2Result?': ThreeDS2ResultSchema.describe('Result of the 3D Secure 2 authentication.'),
  'threeDSPaymentData?': type('string').describe(
    'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentResponse' })

export type PaymentResponse = typeof PaymentResponseSchema.infer

export const DonationPaymentResponseSchema = type({
  'amount?': AmountSchema.describe('Authorised amount in the transaction.'),
  'donationAccount?': type('string').describe(
    'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
  ),
  'id?': type('string').describe('Your unique resource identifier.'),
  'merchantAccount?': type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'payment?': PaymentResponseSchema.describe('Action to be taken for completing the payment.'),
  'reference?': type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
  ),
  'status?': type("'completed' | 'pending' | 'refused'").describe(
    'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
  ),
  '+': 'reject',
}).configure({ ref: 'DonationPaymentResponse' })

export type DonationPaymentResponse = typeof DonationPaymentResponseSchema.infer

export const DragonpayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  issuer: type('string').describe(
    "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperEmail?': type('string').describe('The shopper’s email address.'),
  type: type(
    "'dragonpay_ebanking' | 'dragonpay_otc_banking' | 'dragonpay_otc_non_banking' | 'dragonpay_otc_philippines'",
  ).describe('**dragonpay**'),
  '+': 'reject',
}).configure({ ref: 'DragonpayDetails' })

export type DragonpayDetails = typeof DragonpayDetailsSchema.infer

export const EBankingFinlandDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'issuer?': type('string').describe(
    "The Ebanking Finland issuer value of the shopper's selected bank.",
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  type: type("'ebanking_FI'").describe('**ebanking_FI**'),
  '+': 'reject',
}).configure({ ref: 'EBankingFinlandDetails' })

export type EBankingFinlandDetails = typeof EBankingFinlandDetailsSchema.infer

export const EcontextVoucherDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  firstName: type('string').describe("The shopper's first name."),
  lastName: type('string').describe("The shopper's last name."),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  shopperEmail: type('string').describe("The shopper's email."),
  telephoneNumber: type('string').describe(
    "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
  ),
  type: type(
    "'econtext_seven_eleven' | 'econtext_online' | 'econtext' | 'econtext_stores' | 'econtext_atm'",
  ).describe('**econtextvoucher**'),
  '+': 'reject',
}).configure({ ref: 'EcontextVoucherDetails' })

export type EcontextVoucherDetails = typeof EcontextVoucherDetailsSchema.infer

export const EftDetailsSchema = type({
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankCode?': type('string').describe('The financial institution code.'),
  'bankLocationId?': type('string').describe('The bank routing number of the account.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'ownerName?': type('string').describe(
    "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'eft_directdebit_CA'").describe('**eft**'),
  '+': 'reject',
}).configure({ ref: 'EftDetails' })

export type EftDetails = typeof EftDetailsSchema.infer

export const ExternalTokenDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'expiryMonth?': type('string').describe(
    'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'expiryYear?': type('string').describe(
    'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'holderName?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The name of the card holder.'),
  'number?': type('string').describe(
    'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'storeClickToPayProfile?': type('boolean').describe(
    "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
  ),
  storedPaymentMethodId: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Identifier used to fetch the token from the external service'),
  subtype: type("'hilton'").describe(
    'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
  ),
  type: type("'externalToken'").describe('The type of token. Allowed value: **externalToken**.'),
  '+': 'reject',
}).configure({ ref: 'ExternalTokenDetails' })

export type ExternalTokenDetails = typeof ExternalTokenDetailsSchema.infer

export const FastlaneDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  fastlaneData: type('string').describe('The encoded fastlane data blob'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'fastlane'").describe('**fastlane**'),
  '+': 'reject',
}).configure({ ref: 'FastlaneDetails' })

export type FastlaneDetails = typeof FastlaneDetailsSchema.infer

export const GenericIssuerPaymentMethodDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  issuer: type('string').describe("The issuer id of the shopper's selected bank."),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type(
    "'onlineBanking_PL' | 'eps' | 'onlineBanking_SK' | 'onlineBanking_CZ' | 'onlinebanking_IN'",
  ).describe('**genericissuer**'),
  '+': 'reject',
}).configure({ ref: 'GenericIssuerPaymentMethodDetails' })

export type GenericIssuerPaymentMethodDetails = typeof GenericIssuerPaymentMethodDetailsSchema.infer

export const GooglePayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'googlePayCardNetwork?': type('string').describe('The selected payment card network. '),
  googlePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'googlepay'").describe('**googlepay**, **paywithgoogle**'),
  '+': 'reject',
}).configure({ ref: 'GooglePayDetails' })

export type GooglePayDetails = typeof GooglePayDetailsSchema.infer

export const IdealDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'issuer?': type('string').describe(
    "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'ideal'").describe('**ideal**'),
  '+': 'reject',
}).configure({ ref: 'IdealDetails' })

export type IdealDetails = typeof IdealDetailsSchema.infer

export const ItemSchema = type({
  'id?': type('string').describe('The value to provide in the result.'),
  'name?': type('string').describe('The display name.'),
  '+': 'reject',
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const SubInputDetailSchema = type({
  'configuration?': type({ '[string]': 'string' }).describe(
    'Configuration parameters for the required input.',
  ),
  'items?': type(ItemSchema).array().describe('In case of a select, the items to choose from.'),
  'key?': type('string').describe('The value to provide in the result.'),
  'optional?': type('boolean').describe('True if this input is optional to provide.'),
  'type?': type('string').describe('The type of the required input.'),
  'value?': type('string').describe('The value can be pre-filled, if available.'),
  '+': 'reject',
}).configure({ ref: 'SubInputDetail' })

export type SubInputDetail = typeof SubInputDetailSchema.infer

export const InputDetailSchema = type({
  'configuration?': type({ '[string]': 'string' }).describe(
    'Configuration parameters for the required input.',
  ),
  'details?': type(SubInputDetailSchema)
    .array()
    .describe('Input details can also be provided recursively.'),
  'inputDetails?': type(SubInputDetailSchema)
    .array()
    .describe('Input details can also be provided recursively (deprecated).'),
  'itemSearchUrl?': type('string').describe(
    'In case of a select, the URL from which to query the items.',
  ),
  'items?': type(ItemSchema).array().describe('In case of a select, the items to choose from.'),
  'key?': type('string').describe('The value to provide in the result.'),
  'optional?': type('boolean').describe('True if this input value is optional.'),
  'type?': type('string').describe('The type of the required input.'),
  'value?': type('string').describe('The value can be pre-filled, if available.'),
  '+': 'reject',
}).configure({ ref: 'InputDetail' })

export type InputDetail = typeof InputDetailSchema.infer

export const InstallmentOptionSchema = type({
  'maxValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of installments offered for this payment method.',
  ),
  'plans?': type(
    "'bonus' | 'buynow_paylater' | 'interes_refund_prctg' | 'interest_bonus' | 'nointeres_refund_prctg' | 'nointerest_bonus' | 'refund_prctg' | 'regular' | 'revolving' | 'with_interest'",
  )
    .array()
    .describe(
      'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
    ),
  'preselectedValue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Preselected number of installments offered for this payment method.'),
  'values?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
    ),
  '+': 'reject',
}).configure({ ref: 'InstallmentOption' })

export type InstallmentOption = typeof InstallmentOptionSchema.infer

export const KlarnaDetailsSchema = type({
  'billingAddress?': type('string').describe('The address where to send the invoice.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deliveryAddress?': type('string').describe('The address where the goods should be delivered.'),
  'merchantData?': type('string')
    .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
    .describe(
      'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization.',
    ),
  'personalDetails?': type('string').describe(
    'Shopper name, date of birth, phone number, and email address.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type('string').describe('The type of flow to initiate.'),
  type: type(
    "'klarna' | 'klarnapayments' | 'klarnapayments_account' | 'klarnapayments_b2b' | 'klarna_paynow' | 'klarna_account' | 'klarna_b2b'",
  ).describe('**klarna**'),
  '+': 'reject',
}).configure({ ref: 'KlarnaDetails' })

export type KlarnaDetails = typeof KlarnaDetailsSchema.infer

export const KlarnaNetworkDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'klarnaNetworkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
    .describe(
      'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
    ),
  'klarnaNetworkPaymentAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
    ),
  'klarnaNetworkSessionToken?': type('string')
    .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
    .describe('The token obtained from the Klarna SDK during an Express Checkout flow.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type("'redirect' | 'sdk'").describe(
    'The type of flow to initiate. Defaults to redirect when omitted.',
  ),
  type: type("'klarna_network'").describe('**klarna_network**'),
  '+': 'reject',
}).configure({ ref: 'KlarnaNetworkDetails' })

export type KlarnaNetworkDetails = typeof KlarnaNetworkDetailsSchema.infer

export const TokenMandateSchema = type({
  'accountIdType?': type('string').describe(
    'The type of account identifier for the masked account number.',
  ),
  amount: type('string').describe(
    'The billing amount (in minor units) of the recurring transactions.',
  ),
  'amountRule?': type("'max' | 'exact'").describe(
    'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
  ),
  'billingAttemptsRule?': type("'on' | 'before' | 'after'").describe(
    'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
  ),
  'billingDay?': type('string').describe(
    'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
  ),
  'count?': type('string').describe(
    'The number of transactions that can be performed within the given frequency.',
  ),
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  endsAt: type('string').describe('End date of the billing plan, in YYYY-MM-DD format.'),
  frequency: type(
    "'adhoc' | 'daily' | 'weekly' | 'biWeekly' | 'monthly' | 'quarterly' | 'halfYearly' | 'yearly'",
  ).describe(
    'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
  ),
  mandateId: type('string').describe('The unique identifier of the mandate.'),
  'maskedAccountId?': type('string').describe(
    'The masked account number associated with the mandate.',
  ),
  'minAmount?': type('string').describe(
    'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
  ),
  'previousMandateId?': type('string').describe(
    'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
  ),
  providerId: type('string').describe('The provider-specific identifier for this mandate.'),
  'purposeCode?': type('string').describe(
    'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
  ),
  'recurringAmount?': type('string').describe(
    'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
  ),
  'recurringStatement?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
    ),
  'remarks?': type('string').describe('Additional remarks or notes about the mandate.'),
  'retryPolicy?': type("'true' | 'false'").describe(
    'When set to true, you can retry for failed recurring payments. The default value is true.',
  ),
  'startsAt?': type('string').describe(
    'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
  ),
  status: type('string').describe(
    'The status of the mandate. Examples : active, revoked, completed, expired',
  ),
  txVariant: type('string').describe('The transaction variant used for this mandate.'),
  '+': 'reject',
}).configure({ ref: 'TokenMandate' })

export type TokenMandate = typeof TokenMandateSchema.infer

export const StoredPaymentMethodResourceSchema = type({
  'alias?': type('string').describe(
    'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
  ),
  'aliasType?': type('string').describe(
    'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address associated with the stored payment method.',
  ),
  'brand?': type('string').describe('The brand of the card.'),
  'cardBin?': type('string').describe('The bank identification number (BIN) of the card.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the recurring details were created.'),
  'expiryMonth?': type('string').describe('The month the card expires.'),
  'expiryYear?': type('string').describe(
    'The last two digits of the year the card expires. For example, **22** for the year 2022.',
  ),
  'externalResponseCode?': type('string').describe(
    'The response code returned by an external system (for example after a provisioning operation).',
  ),
  'externalTokenReference?': type('string').describe(
    'The token reference of a linked token in an external system (for example a network token reference).',
  ),
  'firstPspReference?': type('string').describe(
    'The PSP reference of the first payment that created this recurring detail.',
  ),
  'holderName?': type('string').describe('The unique payment method code.'),
  'iban?': type('string').describe('The IBAN of the bank account.'),
  'id?': type('string').describe('A unique identifier of this stored payment method.'),
  'issuerName?': type('string').describe('The name of the issuer of token or card.'),
  'lastFour?': type('string').describe('The last four digits of the PAN.'),
  'mandate?': TokenMandateSchema.describe('Mandate details for the stored payment method.'),
  'name?': type('string').describe('The display name of the stored payment method.'),
  'networkTxReference?': type('string').describe(
    'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
  ),
  'opi?': OpiResponseSchema.describe(
    'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
  ),
  'ownerName?': type('string').describe('The name of the bank account holder.'),
  'shopperEmail?': type('string').describe('The shopper’s email address.'),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'supportedRecurringProcessingModels?': type('string[]').describe(
    "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
  ),
  'type?': type('string').describe('The type of payment method.'),
  '+': 'reject',
}).configure({ ref: 'StoredPaymentMethodResource' })

export type StoredPaymentMethodResource = typeof StoredPaymentMethodResourceSchema.infer

export const ListStoredPaymentMethodsResponseSchema = type({
  'merchantAccount?': type('string').describe('Your merchant account.'),
  'shopperReference?': type('string').describe(
    'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
  ),
  'storedPaymentMethods?': type(StoredPaymentMethodResourceSchema)
    .array()
    .describe('List of all stored payment methods.'),
  '+': 'reject',
}).configure({ ref: 'ListStoredPaymentMethodsResponse' })

export type ListStoredPaymentMethodsResponse = typeof ListStoredPaymentMethodsResponseSchema.infer

export const MasterpassDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  masterpassTransactionId: type('string').describe('The Masterpass transaction ID.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'masterpass'").describe('**masterpass**'),
  '+': 'reject',
}).configure({ ref: 'MasterpassDetails' })

export type MasterpassDetails = typeof MasterpassDetailsSchema.infer

export const MbwayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  shopperEmail: type('string').describe(''),
  telephoneNumber: type('string').describe(''),
  'type?': type("'mbway'").describe('**mbway**'),
  '+': 'reject',
}).configure({ ref: 'MbwayDetails' })

export type MbwayDetails = typeof MbwayDetailsSchema.infer

export const MobilePayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'mobilepay'").describe('**mobilepay**'),
  '+': 'reject',
}).configure({ ref: 'MobilePayDetails' })

export type MobilePayDetails = typeof MobilePayDetailsSchema.infer

export const MolPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  issuer: type('string').describe(
    "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  type: type("'molpay_ebanking_fpx_MY' | 'molpay_ebanking_TH'").describe('**molpay**'),
  '+': 'reject',
}).configure({ ref: 'MolPayDetails' })

export type MolPayDetails = typeof MolPayDetailsSchema.infer

export const OpenInvoiceDetailsSchema = type({
  'billingAddress?': type('string').describe('The address where to send the invoice.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deliveryAddress?': type('string').describe('The address where the goods should be delivered.'),
  'personalDetails?': type('string').describe(
    'Shopper name, date of birth, phone number, and email address.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'openinvoice' | 'afterpay_directdebit' | 'atome_pos'").describe('**openinvoice**'),
  '+': 'reject',
}).configure({ ref: 'OpenInvoiceDetails' })

export type OpenInvoiceDetails = typeof OpenInvoiceDetailsSchema.infer

export const OpiRequestSchema = type({
  'includeIssuerId?': type('boolean').describe(
    'When set to true, includes the OPI issuer ID in the response.',
  ),
  'includeTransToken?': type('boolean').describe(
    'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
  ),
  '+': 'reject',
}).configure({ ref: 'OpiRequest' })

export type OpiRequest = typeof OpiRequestSchema.infer

export const PayByBankAISDirectDebitDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'paybybank_AIS_DD'").describe('**paybybank_AIS_DD**'),
  '+': 'reject',
}).configure({ ref: 'PayByBankAISDirectDebitDetails' })

export type PayByBankAISDirectDebitDetails = typeof PayByBankAISDirectDebitDetailsSchema.infer

export const PayByBankCADirectDebitDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'paybybank_ca'").describe('The type of payment method'),
  '+': 'reject',
}).configure({ ref: 'PayByBankCADirectDebitDetails' })

export type PayByBankCADirectDebitDetails = typeof PayByBankCADirectDebitDetailsSchema.infer

export const PayByBankDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'issuer?': type('string').describe("The PayByBank issuer value of the shopper's selected bank."),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  type: type("'paybybank'").describe('**paybybank**'),
  '+': 'reject',
}).configure({ ref: 'PayByBankDetails' })

export type PayByBankDetails = typeof PayByBankDetailsSchema.infer

export const PayPalDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'orderID?': type('string').describe('The unique ID associated with the order.'),
  'payeePreferred?': type('string').describe('IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED'),
  'payerID?': type('string').describe('The unique ID associated with the payer.'),
  'payerSelected?': type('string').describe('PAYPAL or PAYPAL_CREDIT'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type("'express' | 'redirect' | 'sdk'").describe('The type of flow to initiate.'),
  type: type("'paypal'").describe('**paypal**'),
  '+': 'reject',
}).configure({ ref: 'PayPalDetails' })

export type PayPalDetails = typeof PayPalDetailsSchema.infer

export const PayPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'paypay'").describe('**paypay**'),
  '+': 'reject',
}).configure({ ref: 'PayPayDetails' })

export type PayPayDetails = typeof PayPayDetailsSchema.infer

export const PayToDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperAccountIdentifier?': type('string').describe(
    "The shopper's banking details or payId reference, used to complete payment.",
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'payto'").describe('**payto**'),
  '+': 'reject',
}).configure({ ref: 'PayToDetails' })

export type PayToDetails = typeof PayToDetailsSchema.infer

export const PayUUpiDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'payu_IN_upi'").describe('**payu_IN_upi**'),
  'virtualPaymentAddress?': type('string').describe('The virtual payment address for UPI.'),
  '+': 'reject',
}).configure({ ref: 'PayUUpiDetails' })

export type PayUUpiDetails = typeof PayUUpiDetailsSchema.infer

export const PayWithGoogleDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  googlePayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'threeDS2SdkVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
  'type?': type("'paywithgoogle'").describe('**paywithgoogle**'),
  '+': 'reject',
}).configure({ ref: 'PayWithGoogleDetails' })

export type PayWithGoogleDetails = typeof PayWithGoogleDetailsSchema.infer

export const PaymentSchema = type({
  'amount?': AmountSchema.describe('Authorised amount in the transaction.'),
  'paymentMethod?': ResponsePaymentMethodSchema.describe(
    'Only returned for `resultCode`: **Authorised**. \nDetails about the payment method used in the transaction.',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
  ),
  'resultCode?': type("'Authorised' | 'Received' | 'Pending'").describe(
    'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
  ),
  '+': 'reject',
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const PaymentAmountUpdateRequestSchema = type({
  'adjustAuthType?': type(
    "'cardholderInitiatedTransaction' | 'merchantInitiatedTransaction'",
  ).describe(
    'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
  ),
  'adjustAuthorisationData?': type('string').describe(
    'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
  ),
  amount: AmountSchema.describe(
    'The updated amount. The `currency` must match the currency used in authorisation.',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'industryUsage?': type("'delayedCharge' | 'installment' | 'noShow'").describe(
    'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
  ),
  'reference?': type('string').describe(
    'Your reference for the amount update request. Maximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
    ),
  '+': 'reject',
}).configure({ ref: 'PaymentAmountUpdateRequest' })

export type PaymentAmountUpdateRequest = typeof PaymentAmountUpdateRequestSchema.infer

export const PaymentAmountUpdateResponseSchema = type({
  'adjustAuthorisationData?': type('string').describe(
    'The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used.',
  ),
  amount: AmountSchema.describe('The updated amount.'),
  'industryUsage?': type("'delayedCharge' | 'installment' | 'noShow'").describe(
    'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentPspReference: type('string').describe(
    'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the amount update request.",
  ),
  reference: type('string').describe(
    'Your reference for the amount update request. Maximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
    ),
  status: type("'authorised' | 'received' | 'refused'").describe(
    'The status of your request. \n\nIf you included `adjustAuthorisationData` in your request, possible values are the following: \n\n* **authorised** \n\n* **refused** \n\nOtherwise, the value is **received**.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentAmountUpdateResponse' })

export type PaymentAmountUpdateResponse = typeof PaymentAmountUpdateResponseSchema.infer

export const PaymentCancelRequestSchema = type({
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'reference?': type('string').describe(
    'Your reference for the cancel request. Maximum length: 80 characters.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentCancelRequest' })

export type PaymentCancelRequest = typeof PaymentCancelRequestSchema.infer

export const PaymentCancelResponseSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentPspReference: type('string').describe(
    'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the cancel request.",
  ),
  'reference?': type('string').describe('Your reference for the cancel request.'),
  status: type("'received'").describe(
    'The status of your request. This will always have the value **received**.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentCancelResponse' })

export type PaymentCancelResponse = typeof PaymentCancelResponseSchema.infer

export const SubMerchantInfoSchema = type({
  'address?': BillingAddressSchema.describe(
    "Required for transactions performed by registered payment facilitators. The sub-merchant's address.\n",
  ),
  'amount?': AmountSchema.describe(
    "Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops.",
  ),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
    .describe(
      "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
    ),
  'id?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
  ),
  'mcc?': type('string').describe(
    "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
  ),
  'name?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
  ),
  'phoneNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
    ),
  'registeredSince?': 'string',
  'taxId?': type('string').describe(
    'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
    .describe(
      "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
    ),
  '+': 'reject',
}).configure({ ref: 'SubMerchantInfo' })

export type SubMerchantInfo = typeof SubMerchantInfoSchema.infer

export const PaymentCaptureRequestSchema = type({
  amount: AmountSchema.describe(
    'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
    'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the capture request. Maximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
    ),
  'subMerchants?': type(SubMerchantInfoSchema).array().describe('A List of sub-merchants.'),
  '+': 'reject',
}).configure({ ref: 'PaymentCaptureRequest' })

export type PaymentCaptureRequest = typeof PaymentCaptureRequestSchema.infer

export const PaymentCaptureResponseSchema = type({
  amount: AmountSchema.describe('The captured amount.'),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentPspReference: type('string').describe(
    'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the capture request.",
  ),
  'reference?': type('string').describe('Your reference for the capture request.'),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
    ),
  status: type("'received'").describe(
    'The status of your request. This will always have the value **received**.',
  ),
  'subMerchants?': type(SubMerchantInfoSchema).array().describe('List of sub-merchants.'),
  '+': 'reject',
}).configure({ ref: 'PaymentCaptureResponse' })

export type PaymentCaptureResponse = typeof PaymentCaptureResponseSchema.infer

export const PaymentCompletionDetailsSchema = type({
  'MD?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('A payment session identifier returned by the card issuer.'),
  'PaReq?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('(3D) Payment Authentication Request data for the card issuer.'),
  'PaRes?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('(3D) Payment Authentication Response data by the card issuer.'),
  'authorization_token?': 'string',
  'billingToken?': type('string').describe('PayPal-generated token for recurring payments.'),
  'cupsecureplus.smscode?': type('string').describe(
    'The SMS verification code collected from the shopper.',
  ),
  'facilitatorAccessToken?': type('string').describe('PayPal-generated third party access token.'),
  'oneTimePasscode?': type('string').describe(
    'A random number sent to the mobile phone number of the shopper to verify the payment.',
  ),
  'orderID?': type('string').describe('PayPal-assigned ID for the order.'),
  'payerID?': type('string').describe('PayPal-assigned ID for the payer (shopper).'),
  'payload?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('Payload appended to the `returnURL` as a result of the redirect.'),
  'paymentID?': type('string').describe('PayPal-generated ID for the payment.'),
  'paymentStatus?': type('string').describe(
    'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
  ),
  'redirectResult?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('The result of the redirect as appended to the `returnURL`.'),
  'resultCode?': type('string').describe('Value you received from the WeChat Pay SDK.'),
  'returnUrlQueryString?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('The query string as appended to the `returnURL` when using direct issuer links .'),
  'threeDSResult?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe(
      'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
    ),
  'threeds2.challengeResult?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe(
      'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
    ),
  'threeds2.fingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
    .describe(
      'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
    ),
  'vaultToken?': type('string').describe('PayPalv2-generated token for recurring payments.'),
  '+': 'reject',
}).configure({ ref: 'PaymentCompletionDetails' })

export type PaymentCompletionDetails = typeof PaymentCompletionDetailsSchema.infer

export const PaymentDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type
    .enumerated(
      'alipay',
      'multibanco',
      'bankTransfer',
      'bankTransfer_IBAN',
      'paynow',
      'affirm_pos',
      'iris',
      'wero',
      'trustly',
      'trustlyvector',
      'oney',
      'facilypay',
      'facilypay_3x',
      'facilypay_4x',
      'facilypay_6x',
      'facilypay_10x',
      'facilypay_12x',
      'unionpay',
      'kcp_banktransfer',
      'kcp_payco',
      'kcp_creditcard',
      'wechatpaySDK',
      'wechatpayQR',
      'wechatpayWeb',
      'molpay_boost',
      'wallet_IN',
      'payu_IN_cashcard',
      'payu_IN_nb',
      'paytm',
      'molpay_ebanking_VN',
      'molpay_ebanking_MY',
      'molpay_ebanking_direct_MY',
      'swish',
      'bizum',
      'walley',
      'walley_b2b',
      'paypo',
      'satispay',
      'scalapay',
      'scalapay_3x',
      'scalapay_4x',
      'molpay_fpx',
      'payme',
      'payme_pos',
      'konbini',
      'directEbanking',
      'boletobancario',
      'cashticket',
      'ikano',
      'karenmillen',
      'oasis',
      'warehouse',
      'primeiropay_boleto',
      'mada',
      'benefit',
      'knet',
      'omannet',
      'kcp_naverpay',
      'fawry',
      'atome',
      'naps',
      'nordea',
      'boletobancario_bradesco',
      'boletobancario_itau',
      'boletobancario_santander',
      'boletobancario_bancodobrasil',
      'boletobancario_hsbc',
      'molpay_maybank2u',
      'molpay_cimb',
      'molpay_rhb',
      'molpay_amb',
      'molpay_hlb',
      'molpay_affin_epg',
      'molpay_bankislam',
      'molpay_publicbank',
      'fpx_agrobank',
      'touchngo',
      'maybank2u_mae',
      'duitnow',
      'promptpay',
      'twint_pos',
      'alipay_hk',
      'alipay_hk_web',
      'alipay_hk_wap',
      'alipay_wap',
      'balanceplatform',
    )
    .describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'PaymentDetails' })

export type PaymentDetails = typeof PaymentDetailsSchema.infer

export const PaymentDetailsRequestSchema = type({
  'authenticationData?': DetailsRequestAuthenticationDataSchema.describe(
    'Data for 3DS authentication.',
  ),
  details: PaymentCompletionDetailsSchema.describe(
    'Use this collection to submit the details that were returned as a result of the `/payments` call.',
  ),
  'paymentData?': type('string')
    .narrow((data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'))
    .describe(
      'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
    ),
  'threeDSAuthenticationOnly?': type('boolean').describe(
    'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentDetailsRequest' })

export type PaymentDetailsRequest = typeof PaymentDetailsRequestSchema.infer

export const PaymentDetailsResponseSchema = type({
  'action?': type(CheckoutThreeDS2ActionSchema)
    .and({ type: "'threeDS2'" })
    .describe(
      'Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases.',
    ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'amount?': AmountSchema.describe('Authorised amount in the transaction.'),
  'donationToken?': type('string').describe(
    'Donation Token containing payment details for Adyen Giving.',
  ),
  'fraudResult?': FraudResultSchema.describe('The fraud result properties of the payment.'),
  'merchantReference?': type('string').describe('The reference used during the /payments request.'),
  'opi?': OpiResponseSchema.describe(
    'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
  ),
  'order?': CheckoutOrderResponseSchema.describe(
    'Contains updated information regarding the order in case order information was provided in the request.',
  ),
  'paymentMethod?': ResponsePaymentMethodSchema.describe(
    'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
  ),
  'paymentValidations?': PaymentValidationsResponseSchema.describe(
    'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
  ),
  'refusalReasonCode?': type('string').describe(
    'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
  ),
  'resultCode?': type(
    "'AuthenticationFinished' | 'AuthenticationNotRequired' | 'Authorised' | 'Cancelled' | 'ChallengeShopper' | 'Error' | 'IdentifyShopper' | 'PartiallyAuthorised' | 'Pending' | 'PresentToShopper' | 'Received' | 'RedirectShopper' | 'Refused' | 'Success'",
  ).describe(
    "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
  ),
  'shopperLocale?': type('string').describe('The shopperLocale.'),
  'threeDS2ResponseData?': ThreeDS2ResponseDataSchema.describe(
    'Response of the 3D Secure 2 authentication.',
  ),
  'threeDS2Result?': ThreeDS2ResultSchema.describe('Result of the 3D Secure 2 authentication.'),
  'threeDSPaymentData?': type('string').describe(
    'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentDetailsResponse' })

export type PaymentDetailsResponse = typeof PaymentDetailsResponseSchema.infer

export const PaymentLinkRequestSchema = type({
  'allowedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
  ),
  amount: AmountSchema.describe('The payment amount and currency.'),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'blockedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe("The shopper's two-letter country code."),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'deliverAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  'deliveryAddress?': AddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'description?': type('string').describe(
    'A short description visible on the payment page.\nMaximum length: 280 characters.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
  ),
  'fundOrigin?': FundOriginSchema.describe('The person or entity funding the money.'),
  'fundRecipient?': FundRecipientSchema.describe('the person or entity receiving the money'),
  'installmentOptions?': type({ '[string]': InstallmentOptionSchema }).describe(
    'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  'manualCapture?': type('boolean').describe(
    'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
  ),
  'mcc?': type('string')
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account identifier for which the payment link is created.',
  ),
  'merchantOrderReference?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  reference: type('string').describe(
    'A reference that is used to uniquely identify the payment in future communications about the payment status.',
  ),
  'requiredShopperFields?': type(
    "'billingAddress' | 'deliveryAddress' | 'shopperEmail' | 'shopperName' | 'telephoneNumber'",
  )
    .array()
    .describe(
      "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
    ),
  'returnUrl?': type('string')
    .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
    .describe(
      'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
    ),
  'reusable?': type('boolean').describe(
    'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
  ),
  'riskData?': RiskDataSchema.describe('Any risk-related settings to apply to the payment.'),
  'shopperEmail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The shopper's email address."),
  'shopperLocale?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
    ),
  'shopperName?': NameSchema.describe(
    "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
  ),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'shopperStatement?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'showRemovePaymentMethodButton?': type('boolean').describe(
    'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
  ),
  'socialSecurityNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe("The shopper's social security number."),
  'splitCardFundingSources?': type('boolean').describe(
    'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
    ),
  'store?': type('string').describe('The physical store, for which this payment is processed.'),
  'storePaymentMethodMode?': type("'askForConsent' | 'disabled' | 'enabled'").describe(
    'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
  ),
  'telephoneNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
    ),
  'themeId?': type('string').describe(
    'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
  ),
  'threeDS2RequestData?': CheckoutSessionThreeDS2RequestDataSchema.describe(
    'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentLinkRequest' })

export type PaymentLinkRequest = typeof PaymentLinkRequestSchema.infer

export const PaymentLinkResponseSchema = type({
  'allowedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
  ),
  amount: AmountSchema.describe('The payment amount and currency.'),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'blockedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe("The shopper's two-letter country code."),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'deliverAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  'deliveryAddress?': AddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'description?': type('string').describe(
    'A short description visible on the payment page.\nMaximum length: 280 characters.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
  ),
  'fundOrigin?': FundOriginSchema.describe('The person or entity funding the money.'),
  'fundRecipient?': FundRecipientSchema.describe('the person or entity receiving the money'),
  id: type('string').describe('A unique identifier of the payment link.'),
  'installmentOptions?': type({ '[string]': InstallmentOptionSchema }).describe(
    'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  'manualCapture?': type('boolean').describe(
    'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
  ),
  'mcc?': type('string')
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account identifier for which the payment link is created.',
  ),
  'merchantOrderReference?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  reference: type('string').describe(
    'A reference that is used to uniquely identify the payment in future communications about the payment status.',
  ),
  'requiredShopperFields?': type(
    "'billingAddress' | 'deliveryAddress' | 'shopperEmail' | 'shopperName' | 'telephoneNumber'",
  )
    .array()
    .describe(
      "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
    ),
  'returnUrl?': type('string')
    .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
    .describe(
      'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
    ),
  'reusable?': type('boolean').describe(
    'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
  ),
  'riskData?': RiskDataSchema.describe('Any risk-related settings to apply to the payment.'),
  'shopperEmail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The shopper's email address."),
  'shopperLocale?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
    ),
  'shopperName?': NameSchema.describe(
    "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
  ),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
    ),
  'shopperStatement?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'showRemovePaymentMethodButton?': type('boolean').describe(
    'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
  ),
  'socialSecurityNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe("The shopper's social security number."),
  'splitCardFundingSources?': type('boolean').describe(
    'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
    ),
  status: type("'active' | 'completed' | 'expired' | 'paid' | 'paymentPending'").describe(
    'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
  ),
  'store?': type('string').describe('The physical store, for which this payment is processed.'),
  'storePaymentMethodMode?': type("'askForConsent' | 'disabled' | 'enabled'").describe(
    'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
  ),
  'telephoneNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
    ),
  'themeId?': type('string').describe(
    'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
  ),
  'threeDS2RequestData?': CheckoutSessionThreeDS2RequestDataSchema.describe(
    'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
  ),
  url: type('string').describe('The URL at which the shopper can complete the payment.'),
  '+': 'reject',
}).configure({ ref: 'PaymentLinkResponse' })

export type PaymentLinkResponse = typeof PaymentLinkResponseSchema.infer

export const PaymentMethodUPIAppsSchema = type({
  'appIdentifierInfo?': AppIdentifierInfoSchema.describe(
    'The app identifier information containing iOS scheme and Android package ID.',
  ),
  id: type('string').describe(
    'The unique identifier of this app, to submit in requests to /payments.',
  ),
  name: type('string').describe('A localized name of the app.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodUPIApps' })

export type PaymentMethodUPIApps = typeof PaymentMethodUPIAppsSchema.infer

export const PaymentMethodGroupSchema = type({
  'name?': type('string').describe('The name of the group.'),
  'paymentMethodData?': type('string').describe(
    'Echo data to be used if the payment method is displayed as part of this group.',
  ),
  'type?': type('string').describe('The unique code of the group.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodGroup' })

export type PaymentMethodGroup = typeof PaymentMethodGroupSchema.infer

export const PaymentMethodIssuerSchema = type({
  'disabled?': type('boolean').describe(
    'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
  ),
  id: type('string').describe(
    'The unique identifier of this issuer, to submit in requests to /payments.',
  ),
  name: type('string').describe('A localized name of the issuer.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodIssuer' })

export type PaymentMethodIssuer = typeof PaymentMethodIssuerSchema.infer

export const PaymentMethodSchema = type({
  'apps?': type(PaymentMethodUPIAppsSchema)
    .array()
    .describe('A list of apps for this payment method.'),
  'brand?': type('string').describe(
    'Brand for the selected gift card. For example: plastix, hmclub.',
  ),
  'brands?': type('string[]').describe('List of possible brands. For example: visa, mc.'),
  'configuration?': type({ '[string]': 'string' }).describe(
    'The configuration of the payment method.',
  ),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source of the payment method.',
  ),
  'group?': PaymentMethodGroupSchema.describe('The group where this payment method belongs to.'),
  'inputDetails?': type(InputDetailSchema)
    .array()
    .describe('All input details to be provided to complete the payment with this payment method.'),
  'issuers?': type(PaymentMethodIssuerSchema)
    .array()
    .describe('A list of issuers for this payment method.'),
  'name?': type('string').describe('The displayable name of this payment method.'),
  'promoted?': type('boolean').describe(
    'Indicates whether this payment method should be promoted or not.',
  ),
  'type?': type('string').describe('The unique payment method code.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethod' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentMethodToStoreSchema = type({
  'brand?': type('string').describe(
    'Secondary brand of the card. For example: **plastix**, **hmclub**.',
  ),
  'cvc?': type('string').describe(
    'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'encryptedCard?': type('string')
    .narrow((data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'))
    .describe('The encrypted card.'),
  'encryptedCardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card number.'),
  'encryptedExpiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry month.'),
  'encryptedExpiryYear?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card expiry year.'),
  'encryptedSecurityCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'))
    .describe('The encrypted card verification code.'),
  'expiryMonth?': type('string').describe(
    'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'expiryYear?': type('string').describe(
    'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'holderName?': type('string').describe('The name of the card holder.'),
  'number?': type('string').describe(
    'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
  ),
  'type?': type('string').describe('Set to **scheme**.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodToStore' })

export type PaymentMethodToStore = typeof PaymentMethodToStoreSchema.infer

export const PaymentMethodsRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  'allowedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
  ),
  'amount?': AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'blockedPaymentMethods?': type('string[]').describe(
    'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> If you proceed with a 3D Secure 2 payment, the following requirements apply to `browserInfo` in the `/payments` request. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`. If the `/payments` request of a browser-based payment has missing or incomplete `browserInfo`, the transaction is treated as ineligible for 3D Secure 2 and can be authorized without liability shift. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
  ),
  'channel?': type("'iOS' | 'Android' | 'Web'").describe(
    'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
  ),
  'countryCode?': type('string').describe(
    'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'order?': EncryptedOrderDataSchema.describe(
    'The order information required for partial payments.',
  ),
  'shopperConversionId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
    ),
  'shopperEmail?': type('string').describe(
    "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
  ),
  'shopperIP?': type('string').describe(
    "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperReference?': type('string').describe(
    'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  'splitCardFundingSources?': type('boolean').describe(
    'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
  ),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
    ),
  'storeFiltrationMode?': type("'exclusive' | 'inclusive' | 'skipFilter'").describe(
    'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
  ),
  'telephoneNumber?': type('string').describe(
    "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodsRequest' })

export type PaymentMethodsRequest = typeof PaymentMethodsRequestSchema.infer

export const StoredPaymentMethodSchema = type({
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankLocationId?': type('string').describe(
    'The location id of the bank. The field value is `nil` in most cases.',
  ),
  'brand?': type('string').describe('The brand of the card.'),
  'cashtag?': type('string').describe('The shopper’s Cash App Pay Cashtag.'),
  'expiryMonth?': type('string').describe('The two-digit month when the card expires'),
  'expiryYear?': type('string').describe(
    'The last two digits of the year the card expires. For example, **22** for the year 2022.',
  ),
  'externalToken?': type('string').describe(
    "The token issued by an external tokenization service representing the shopper's payment method",
  ),
  'holderName?': type('string').describe('The name of the payment method holder.'),
  'iban?': type('string').describe('The IBAN of the bank account.'),
  'id?': type('string').describe('A unique identifier of this stored payment method.'),
  'label?': type('string').describe('The shopper’s issuer account label'),
  'lastFour?': type('string').describe('The last four digits of the PAN.'),
  'name?': type('string').describe('The display name of the stored payment method.'),
  'networkTxReference?': type('string').describe(
    'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
  ),
  'ownerName?': type('string').describe('The name of the bank account holder.'),
  'shopperEmail?': type('string').describe('The shopper’s email address.'),
  'supportedRecurringProcessingModels?': type('string[]').describe(
    'The supported recurring processing models for this stored payment method.',
  ),
  'supportedShopperInteractions?': type('string[]').describe(
    'The supported shopper interactions for this stored payment method.',
  ),
  'type?': type('string').describe('The type of payment method.'),
  '+': 'reject',
}).configure({ ref: 'StoredPaymentMethod' })

export type StoredPaymentMethod = typeof StoredPaymentMethodSchema.infer

export const PaymentMethodsResponseSchema = type({
  'paymentMethods?': type(PaymentMethodSchema)
    .array()
    .describe('Detailed list of payment methods required to generate payment forms.'),
  'storedPaymentMethods?': type(StoredPaymentMethodSchema)
    .array()
    .describe('List of all stored payment methods.'),
  '+': 'reject',
}).configure({ ref: 'PaymentMethodsResponse' })

export type PaymentMethodsResponse = typeof PaymentMethodsResponseSchema.infer

export const PaymentRefundRequestSchema = type({
  amount: AmountSchema.describe(
    'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'capturePspReference?': type('string').describe(
    'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
  ),
  'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
    'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'merchantRefundReason?': type(
    "'FRAUD' | 'CUSTOMER REQUEST' | 'RETURN' | 'DUPLICATE' | 'OTHER' | null",
  ).describe(
    'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
  ),
  'reference?': type('string').describe(
    'Your reference for the refund request. Maximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
    ),
  'store?': type('string').describe(
    'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentRefundRequest' })

export type PaymentRefundRequest = typeof PaymentRefundRequestSchema.infer

export const PaymentRefundResponseSchema = type({
  amount: AmountSchema.describe('The refund amount.'),
  'capturePspReference?': type('string').describe(
    'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
    ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'merchantRefundReason?': type(
    "'FRAUD' | 'CUSTOMER REQUEST' | 'RETURN' | 'DUPLICATE' | 'OTHER' | null",
  ).describe('Your reason for the refund request.'),
  paymentPspReference: type('string').describe(
    'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the refund request.",
  ),
  'reference?': type('string').describe('Your reference for the refund request.'),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
    ),
  status: type("'received'").describe(
    'The status of your request. This will always have the value **received**.',
  ),
  'store?': type('string').describe(
    'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentRefundResponse' })

export type PaymentRefundResponse = typeof PaymentRefundResponseSchema.infer

export const PixRecurringSchema = type({
  'billingDate?': type('string').describe(
    "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
  ),
  'businessDayOnly?': type('boolean').describe(
    'Flag used to define whether liquidation can happen only on business days',
  ),
  'endsAt?': type('string').describe(
    'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
  ),
  'frequency?': type("'weekly' | 'monthly' | 'quarterly' | 'half-yearly' | 'yearly'").describe(
    'The frequency at which the shopper will be charged.',
  ),
  'minAmount?': AmountSchema.describe(
    'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
  ),
  'originalPspReference?': type('string').describe(
    'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
  ),
  'recurringAmount?': AmountSchema.describe(
    'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
  ),
  'recurringStatement?': type('string').describe(
    "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
  ),
  'retryPolicy?': type('boolean').describe(
    'When set to true, you can retry for failed recurring payments. The default value is true.',
  ),
  'startsAt?': type('string').describe(
    'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
  ),
  '+': 'reject',
}).configure({ ref: 'PixRecurring' })

export type PixRecurring = typeof PixRecurringSchema.infer

export const PixDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'pixRecurring?': PixRecurringSchema,
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'pix'").describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'PixDetails' })

export type PixDetails = typeof PixDetailsSchema.infer

export const ScreenDimensionsSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ScreenDimensions' })

export type ScreenDimensions = typeof ScreenDimensionsSchema.infer

export const PixPayByBankRiskSignalsSchema = type({
  'confidenceScore?': ConfidenceScoreSchema,
  'elapsedTimeSinceBoot?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isRootedDevice?': 'boolean',
  'language?': 'string',
  'osVersion?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'screenBrightness?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'screenDimensions?': ScreenDimensionsSchema,
  'userTimeZoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PixPayByBankRiskSignals' })

export type PixPayByBankRiskSignals = typeof PixPayByBankRiskSignalsSchema.infer

export const PixPayByBankDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deviceId?': type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
  'issuer?': 'string',
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'riskSignals?': PixPayByBankRiskSignalsSchema,
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'paybybank_pix'").describe('**paybybank_pix**'),
  '+': 'reject',
}).configure({ ref: 'PixPayByBankDetails' })

export type PixPayByBankDetails = typeof PixPayByBankDetailsSchema.infer

export const PseDetailsSchema = type({
  bank: type('string').describe("The shopper's bank."),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  clientType: type('string').describe('The client type.'),
  identification: type('string').describe('The identification code.'),
  identificationType: type('string').describe('The identification type.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'pse_payulatam'").describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'PseDetails' })

export type PseDetails = typeof PseDetailsSchema.infer

export const RakutenPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'rakutenpay'").describe('**rakutenpay**'),
  '+': 'reject',
}).configure({ ref: 'RakutenPayDetails' })

export type RakutenPayDetails = typeof RakutenPayDetailsSchema.infer

export const RatepayDetailsSchema = type({
  'billingAddress?': type('string').describe('The address where to send the invoice.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deliveryAddress?': type('string').describe('The address where the goods should be delivered.'),
  'personalDetails?': type('string').describe(
    'Shopper name, date of birth, phone number, and email address.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'ratepay' | 'ratepay_directdebit'").describe('**ratepay**'),
  '+': 'reject',
}).configure({ ref: 'RatepayDetails' })

export type RatepayDetails = typeof RatepayDetailsSchema.infer

export const RivertyDetailsSchema = type({
  'billingAddress?': type('string').describe('The address where to send the invoice.'),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'deliveryAddress?': type('string').describe('The address where the goods should be delivered.'),
  'deviceFingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
    ),
  'iban?': type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe('The iban number of the customer '),
  'merchantData?': type('string')
    .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
    .describe(
      'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization.',
    ),
  'personalDetails?': type('string').describe(
    'Shopper name, date of birth, phone number, and email address.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type('string').describe('The payment method subtype.'),
  type: type(
    "'riverty' | 'riverty_account' | 'riverty_installments' | 'sepadirectdebit_riverty'",
  ).describe('**riverty**'),
  '+': 'reject',
}).configure({ ref: 'RivertyDetails' })

export type RivertyDetails = typeof RivertyDetailsSchema.infer

export const SamsungPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  samsungPayToken: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('The payload you received from the Samsung Pay SDK response.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'samsungpay'").describe('**samsungpay**'),
  '+': 'reject',
}).configure({ ref: 'SamsungPayDetails' })

export type SamsungPayDetails = typeof SamsungPayDetailsSchema.infer

export const SepaDirectDebitDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'dueDate?': type('string').describe("The date that the the shopper's bank account is charged."),
  'iban?': type('string').describe('The International Bank Account Number (IBAN).'),
  'ownerName?': type('string').describe('The name of the bank account holder.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'transferInstrumentId?': type('string').describe(
    "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
  ),
  'type?': type("'sepadirectdebit' | 'sepadirectdebit_amazonpay'").describe('**sepadirectdebit**'),
  '+': 'reject',
}).configure({ ref: 'SepaDirectDebitDetails' })

export type SepaDirectDebitDetails = typeof SepaDirectDebitDetailsSchema.infer

export const StoredPaymentMethodDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type
    .enumerated(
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
      'bcmc_mobile',
      'bcmc_mobile_QR',
      'bcmc_mobile_app',
      'momo_wallet',
      'momo_wallet_app',
      'revolutpay',
      'paymaya_wallet',
      'grabpay_SG',
      'grabpay_MY',
      'grabpay_TH',
      'grabpay_ID',
      'grabpay_VN',
      'grabpay_PH',
      'oxxo',
      'gcash',
      'dana',
      'kakaopay',
      'truemoney',
      'paysafecard',
      'gopay_wallet',
    )
    .describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'StoredPaymentMethodDetails' })

export type StoredPaymentMethodDetails = typeof StoredPaymentMethodDetailsSchema.infer

export const TwintDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'subtype?': type('string').describe('The type of flow to initiate.'),
  'type?': type("'twint'").describe('The payment method type.'),
  '+': 'reject',
}).configure({ ref: 'TwintDetails' })

export type TwintDetails = typeof TwintDetailsSchema.infer

export const UpiCollectDetailsSchema = type({
  'billingSequenceNumber?': type('string').describe(
    'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'upi_collect'").describe('**upi_collect**'),
  'virtualPaymentAddress?': type('string').describe('The virtual payment address for UPI.'),
  '+': 'reject',
}).configure({ ref: 'UpiCollectDetails' })

export type UpiCollectDetails = typeof UpiCollectDetailsSchema.infer

export const UpiIntentDetailsSchema = type({
  'appId?': type('string').describe(
    'TPAP (Third Party Application) Id that is being used to make the UPI payment',
  ),
  'billingSequenceNumber?': type('string').describe(
    'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'upi_intent'").describe('**upi_intent**'),
  '+': 'reject',
}).configure({ ref: 'UpiIntentDetails' })

export type UpiIntentDetails = typeof UpiIntentDetailsSchema.infer

export const UpiQrDetailsSchema = type({
  'billingSequenceNumber?': type('string').describe(
    'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
  ),
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'shopperNotificationReference?': type('string').describe(
    'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
  ),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  type: type("'upi_qr'").describe('**upi_qr**'),
  '+': 'reject',
}).configure({ ref: 'UpiQrDetails' })

export type UpiQrDetails = typeof UpiQrDetailsSchema.infer

export const VippsDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  telephoneNumber: type('string').describe(''),
  'type?': type("'vipps'").describe('**vipps**'),
  '+': 'reject',
}).configure({ ref: 'VippsDetails' })

export type VippsDetails = typeof VippsDetailsSchema.infer

export const VisaCheckoutDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'visacheckout'").describe('**visacheckout**'),
  visaCheckoutCallId: type('string').describe(
    'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
  ),
  '+': 'reject',
}).configure({ ref: 'VisaCheckoutDetails' })

export type VisaCheckoutDetails = typeof VisaCheckoutDetailsSchema.infer

export const WeChatPayDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'type?': type("'wechatpay' | 'wechatpay_pos'").describe('**wechatpay**'),
  '+': 'reject',
}).configure({ ref: 'WeChatPayDetails' })

export type WeChatPayDetails = typeof WeChatPayDetailsSchema.infer

export const WeChatPayMiniProgramDetailsSchema = type({
  'appId?': 'string',
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'openid?': 'string',
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'wechatpayMiniProgram'").describe('**wechatpayMiniProgram**'),
  '+': 'reject',
}).configure({ ref: 'WeChatPayMiniProgramDetails' })

export type WeChatPayMiniProgramDetails = typeof WeChatPayMiniProgramDetailsSchema.infer

export const ZipDetailsSchema = type({
  'checkoutAttemptId?': type('string').describe('The checkout attempt identifier.'),
  'clickAndCollect?': type('string').describe(
    'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  'sdkData?': type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe('Base64-encoded JSON object containing SDK related parameters required by the SDK'),
  'storedPaymentMethodId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'This is the `recurringDetailReference` returned in the response when you created the token.',
    ),
  'type?': type("'zip' | 'zip_pos'").describe('**zip**'),
  '+': 'reject',
}).configure({ ref: 'ZipDetails' })

export type ZipDetails = typeof ZipDetailsSchema.infer

export const PaymentValidationsNameRequestSchema = type({
  status: type('string').describe(
    'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentValidationsNameRequest' })

export type PaymentValidationsNameRequest = typeof PaymentValidationsNameRequestSchema.infer

export const PaymentValidationsSchema = type({
  'name?': PaymentValidationsNameRequestSchema,
  '+': 'reject',
}).configure({ ref: 'PaymentValidations' })

export type PaymentValidations = typeof PaymentValidationsSchema.infer

export const TokenizedShopperTaxIdentificationSchema = type({
  verifiedShopperTaxIdentificationToken: type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it.',
    ),
  '+': 'reject',
}).configure({ ref: 'TokenizedShopperTaxIdentification' })

export type TokenizedShopperTaxIdentification = typeof TokenizedShopperTaxIdentificationSchema.infer

export const ShopperTaxInfoSchema = type({
  taxCountryCode: type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
    ),
  taxIdentificationNumber: type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The shopper’s tax identification number.'),
  '+': 'reject',
}).configure({ ref: 'ShopperTaxInfo' })

export type ShopperTaxInfo = typeof ShopperTaxInfoSchema.infer

export const SurchargeSchema = type({
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
    ),
  '+': 'reject',
}).configure({ ref: 'Surcharge' })

export type Surcharge = typeof SurchargeSchema.infer

export const TokenizedTaxCalculationSchema = type({
  taxCalculationToken: type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it.',
    ),
  '+': 'reject',
}).configure({ ref: 'TokenizedTaxCalculation' })

export type TokenizedTaxCalculation = typeof TokenizedTaxCalculationSchema.infer

export const PaymentRequestSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'additionalAmount?': AmountSchema.describe(
    'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
  ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  amount: AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'authenticationData?': AuthenticationDataSchema.describe('Data for 3DS authentication.'),
  'bankAccount?': CheckoutBankAccountSchema.describe(
    'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
  ),
  'billingAddress?': BillingAddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
  ),
  'channel?': type("'iOS' | 'Android' | 'Web'").describe(
    'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
  ),
  'checkoutAttemptId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
    ),
  'company?': CompanySchema.describe('Information regarding the company.'),
  'countryCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
    ),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
  ),
  'dccQuote?': ForexQuoteSchema.describe(
    'The forex quote as returned in the response of the forex service.',
  ),
  'deliverAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
  ),
  'deliveryAddress?': DeliveryAddressSchema.describe(
    'The address where the purchased goods should be delivered.',
  ),
  'deliveryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
  ),
  'deviceFingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
    ),
  'enableOneClick?': type('boolean').describe(
    'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
  ),
  'enablePayOut?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
  ),
  'enableRecurring?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
  ),
  'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
    '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
  ),
  'entityType?': type("'NaturalPerson' | 'CompanyName'").describe(
    'The type of the entity the payment is processed for.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  'fundOrigin?': FundOriginSchema.describe('The person or entity funding the money.'),
  'fundRecipient?': FundRecipientSchema.describe('the person or entity receiving the money'),
  'industryUsage?': type("'delayedCharge' | 'installment' | 'noShow'").describe(
    'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
  ),
  'installments?': InstallmentsSchema.describe(
    'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
  ),
  'lineItems?': type(LineItemSchema)
    .array()
    .describe(
      'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
    ),
  'localizedShopperStatement?': type({ '[string]': 'string' }).describe(
    'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
  ),
  'mandate?': MandateSchema.describe('The mandate details to initiate recurring transaction.'),
  'mcc?': type('string').describe(
    'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'merchantOrderReference?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
    ),
  'merchantRiskIndicator?': MerchantRiskIndicatorSchema.describe(
    'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'opi?': OpiRequestSchema.describe(
    'Configuration for Oracle Payment Interface (OPI) integrations.',
  ),
  'order?': EncryptedOrderDataSchema.describe(
    'The order information required for partial payments.',
  ),
  'orderReference?': type('string').describe(
    'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
  ),
  'origin?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
    ),
  paymentMethod: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            AchDetailsSchema,
                                                                                                                          ).and(
                                                                                                                            {
                                                                                                                              type: "'ach' | 'ach_plaid'",
                                                                                                                            },
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          type(
                                                                                                                            AffirmDetailsSchema,
                                                                                                                          ).and(
                                                                                                                            {
                                                                                                                              type: "'affirm'",
                                                                                                                            },
                                                                                                                          ),
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          AfterpayDetailsSchema,
                                                                                                                        ).and(
                                                                                                                          {
                                                                                                                            type: "'afterpay_default' | 'afterpaytouch' | 'afterpaytouch_US' | 'afterpaytouch_pos' | 'clearpay' | 'afterpay_b2b'",
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        AlmaDetailsSchema,
                                                                                                                      ).and(
                                                                                                                        {
                                                                                                                          type: "'alma'",
                                                                                                                        },
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      AmazonPayDetailsSchema,
                                                                                                                    ).and(
                                                                                                                      {
                                                                                                                        type: "'amazonpay'",
                                                                                                                      },
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    AncvDetailsSchema,
                                                                                                                  ).and(
                                                                                                                    {
                                                                                                                      type: "'ancv'",
                                                                                                                    },
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  AndroidPayDetailsSchema,
                                                                                                                ).and(
                                                                                                                  {
                                                                                                                    type: "'androidpay'",
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                ApplePayDetailsSchema,
                                                                                                              ).and(
                                                                                                                {
                                                                                                                  type: "'applepay'",
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              AuPayDetailsSchema,
                                                                                                            ).and(
                                                                                                              {
                                                                                                                type: "'aupay'",
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            BacsDirectDebitDetailsSchema,
                                                                                                          ).and(
                                                                                                            {
                                                                                                              type: "'directdebit_GB'",
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          BillDeskDetailsSchema,
                                                                                                        ).and(
                                                                                                          {
                                                                                                            type: "'billdesk_online' | 'billdesk_wallet'",
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        BlikDetailsSchema,
                                                                                                      ).and(
                                                                                                        {
                                                                                                          type: "'blik'",
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      CardDetailsSchema,
                                                                                                    ).and(
                                                                                                      {
                                                                                                        type: "'bcmc' | 'scheme' | 'networkToken' | 'altId' | 'giftcard' | 'alliancedata' | 'card'",
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    CashAppDetailsSchema,
                                                                                                  ).and(
                                                                                                    {
                                                                                                      type: "'cashapp'",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  CellulantDetailsSchema,
                                                                                                ).and(
                                                                                                  {
                                                                                                    type: "'cellulant'",
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type(
                                                                                                DBaraiDetailsSchema,
                                                                                              ).and(
                                                                                                {
                                                                                                  type: "'dbarai'",
                                                                                                },
                                                                                              ),
                                                                                            ),
                                                                                          ).or(
                                                                                            type(
                                                                                              DirectDebitAuDetailsSchema,
                                                                                            ).and({
                                                                                              type: "'directdebit_AU'",
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type(
                                                                                            DokuDetailsSchema,
                                                                                          ).and({
                                                                                            type: "'doku' | 'doku_wallet' | 'doku_ovo' | 'doku_permata_lite_atm' | 'doku_permata_atm' | 'doku_alfamart' | 'doku_indomaret' | 'doku_sinarmas_va' | 'doku_bca_va' | 'doku_mandiri_va' | 'doku_cimb_va' | 'doku_danamon_va' | 'doku_bri_va' | 'doku_bni_va' | 'doku_bni' | 'doku_paymentmethods' | 'doku_atm_mandiri_va' | 'doku_briepay' | 'doku_mandiri_multipayment_lite' | 'doku_card' | 'doku_atm_mandiri_va_lite' | 'doku_bca_klikpay' | 'doku_mandiri_multipayment' | 'doku_mandiri_clickpay'",
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type(
                                                                                          DragonpayDetailsSchema,
                                                                                        ).and({
                                                                                          type: "'dragonpay_ebanking' | 'dragonpay_otc_banking' | 'dragonpay_otc_non_banking' | 'dragonpay_otc_philippines'",
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type(
                                                                                        EBankingFinlandDetailsSchema,
                                                                                      ).and({
                                                                                        type: "'ebanking_FI'",
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type(
                                                                                      EcontextVoucherDetailsSchema,
                                                                                    ).and({
                                                                                      type: "'econtext_seven_eleven' | 'econtext_online' | 'econtext' | 'econtext_stores' | 'econtext_atm'",
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type(
                                                                                    EftDetailsSchema,
                                                                                  ).and({
                                                                                    type: "'eft_directdebit_CA'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type(
                                                                                  ExternalTokenDetailsSchema,
                                                                                ).and({
                                                                                  type: "'externalToken'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type(
                                                                                FastlaneDetailsSchema,
                                                                              ).and({
                                                                                type: "'fastlane'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type(
                                                                              GenericIssuerPaymentMethodDetailsSchema,
                                                                            ).and({
                                                                              type: "'onlineBanking_PL' | 'eps' | 'onlineBanking_SK' | 'onlineBanking_CZ' | 'onlinebanking_IN'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type(
                                                                            GooglePayDetailsSchema,
                                                                          ).and({
                                                                            type: "'googlepay'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type(
                                                                          IdealDetailsSchema,
                                                                        ).and({ type: "'ideal'" }),
                                                                      ),
                                                                    ).or(
                                                                      type(KlarnaDetailsSchema).and(
                                                                        {
                                                                          type: "'klarna' | 'klarnapayments' | 'klarnapayments_account' | 'klarnapayments_b2b' | 'klarna_paynow' | 'klarna_account' | 'klarna_b2b'",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ).or(
                                                                    type(
                                                                      KlarnaNetworkDetailsSchema,
                                                                    ).and({
                                                                      type: "'klarna_network'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type(MasterpassDetailsSchema).and(
                                                                    { type: "'masterpass'" },
                                                                  ),
                                                                ),
                                                              ).or(
                                                                type(MbwayDetailsSchema).and({
                                                                  type: "'mbway'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type(MobilePayDetailsSchema).and({
                                                                type: "'mobilepay'",
                                                              }),
                                                            ),
                                                          ).or(
                                                            type(MolPayDetailsSchema).and({
                                                              type: "'molpay_ebanking_fpx_MY' | 'molpay_ebanking_TH' | 'molpay_krungsribank' | 'molpay_krungthaibank' | 'molpay_siamcommercialbank' | 'molpay_bangkokbank' | 'molpay_kbank'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type(OpenInvoiceDetailsSchema).and({
                                                            type: "'openinvoice' | 'afterpay_directdebit' | 'atome_pos'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type(
                                                          PayByBankAISDirectDebitDetailsSchema,
                                                        ).and({ type: "'paybybank_AIS_DD'" }),
                                                      ),
                                                    ).or(
                                                      type(PayByBankCADirectDebitDetailsSchema).and(
                                                        { type: "'paybybank_ca'" },
                                                      ),
                                                    ),
                                                  ).or(
                                                    type(PayByBankDetailsSchema).and({
                                                      type: "'paybybank'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(PayPalDetailsSchema).and({
                                                    type: "'paypal'",
                                                  }),
                                                ),
                                              ).or(
                                                type(PayPayDetailsSchema).and({ type: "'paypay'" }),
                                              ),
                                            ).or(type(PayToDetailsSchema).and({ type: "'payto'" })),
                                          ).or(
                                            type(PayUUpiDetailsSchema).and({
                                              type: "'payu_IN_upi'",
                                            }),
                                          ),
                                        ).or(
                                          type(PayWithGoogleDetailsSchema).and({
                                            type: "'paywithgoogle'",
                                          }),
                                        ),
                                      ).or(
                                        type(PaymentDetailsSchema).and({
                                          type: "'alipay' | 'multibanco' | 'bankTransfer' | 'bankTransfer_IBAN' | 'paynow' | 'affirm_pos' | 'iris' | 'wero' | 'trustly' | 'trustlyvector' | 'oney' | 'facilypay' | 'facilypay_3x' | 'facilypay_4x' | 'facilypay_6x' | 'facilypay_10x' | 'facilypay_12x' | 'unionpay' | 'kcp_banktransfer' | 'kcp_payco' | 'kcp_creditcard' | 'wechatpaySDK' | 'wechatpayQR' | 'wechatpayWeb' | 'molpay_boost' | 'wallet_IN' | 'payu_IN_cashcard' | 'payu_IN_nb' | 'paytm' | 'molpay_ebanking_VN' | 'molpay_ebanking_MY' | 'molpay_ebanking_direct_MY' | 'swish' | 'bizum' | 'walley' | 'walley_b2b' | 'paypo' | 'satispay' | 'scalapay' | 'scalapay_3x' | 'scalapay_4x' | 'molpay_fpx' | 'payme' | 'payme_pos' | 'konbini' | 'directEbanking' | 'boletobancario' | 'cashticket' | 'ikano' | 'karenmillen' | 'oasis' | 'warehouse' | 'primeiropay_boleto' | 'mada' | 'benefit' | 'knet' | 'omannet' | 'kcp_naverpay' | 'fawry' | 'atome' | 'naps' | 'nordea' | 'boletobancario_bradesco' | 'boletobancario_itau' | 'boletobancario_santander' | 'boletobancario_bancodobrasil' | 'boletobancario_hsbc' | 'molpay_maybank2u' | 'molpay_cimb' | 'molpay_rhb' | 'molpay_amb' | 'molpay_hlb' | 'molpay_affin_epg' | 'molpay_bankislam' | 'molpay_publicbank' | 'fpx_agrobank' | 'touchngo' | 'maybank2u_mae' | 'duitnow' | 'promptpay' | 'twint_pos' | 'alipay_hk' | 'alipay_hk_web' | 'alipay_hk_wap' | 'alipay_wap' | 'balanceplatform'",
                                        }),
                                      ),
                                    ).or(type(PixDetailsSchema).and({ type: "'pix'" })),
                                  ).or(
                                    type(PixPayByBankDetailsSchema).and({
                                      type: "'paybybank_pix'",
                                    }),
                                  ),
                                ).or(type(PseDetailsSchema).and({ type: "'pse_payulatam'" })),
                              ).or(type(RakutenPayDetailsSchema).and({ type: "'rakutenpay'" })),
                            ).or(
                              type(RatepayDetailsSchema).and({
                                type: "'ratepay' | 'ratepay_directdebit'",
                              }),
                            ),
                          ).or(
                            type(RivertyDetailsSchema).and({
                              type: "'riverty_account' | 'riverty' | 'riverty_installments' | 'sepadirectdebit_riverty'",
                            }),
                          ),
                        ).or(type(SamsungPayDetailsSchema).and({ type: "'samsungpay'" })),
                      ).or(
                        type(SepaDirectDebitDetailsSchema).and({
                          type: "'sepadirectdebit' | 'sepadirectdebit_amazonpay'",
                        }),
                      ),
                    ).or(
                      type(StoredPaymentMethodDetailsSchema).and({
                        type: "'alipay_plus' | 'alipay_plus_alipay_cn' | 'alipay_plus_alipay_hk' | 'alipay_plus_dana' | 'alipay_plus_gcash' | 'alipay_plus_kakaopay' | 'alipay_plus_kplus' | 'alipay_plus_naverpay' | 'alipay_plus_rabbitlinepay' | 'alipay_plus_tosspay' | 'alipay_plus_touchngo' | 'alipay_plus_truemoney' | 'bcmc_mobile' | 'bcmc_mobile_QR' | 'bcmc_mobile_app' | 'momo_wallet' | 'momo_wallet_app' | 'revolutpay' | 'paymaya_wallet' | 'grabpay_SG' | 'grabpay_MY' | 'grabpay_TH' | 'grabpay_ID' | 'grabpay_VN' | 'grabpay_PH' | 'oxxo' | 'gcash' | 'dana' | 'kakaopay' | 'truemoney' | 'paysafecard' | 'gopay_wallet'",
                      }),
                    ),
                  ).or(type(TwintDetailsSchema).and({ type: "'twint'" })),
                ).or(type(UpiCollectDetailsSchema).and({ type: "'upi_collect'" })),
              ).or(type(UpiIntentDetailsSchema).and({ type: "'upi_intent'" })),
            ).or(type(UpiQrDetailsSchema).and({ type: "'upi_qr'" })),
          ).or(type(VippsDetailsSchema).and({ type: "'vipps'" })),
        ).or(type(VisaCheckoutDetailsSchema).and({ type: "'visacheckout'" })),
      ).or(type(WeChatPayDetailsSchema).and({ type: "'wechatpay' | 'wechatpay_pos'" })),
    ).or(type(WeChatPayMiniProgramDetailsSchema).and({ type: "'wechatpayMiniProgram'" })),
  )
    .or(type(ZipDetailsSchema).and({ type: "'zip' | 'zip_pos'" }))
    .describe('The type and required details of a payment method to use.'),
  'paymentValidations?': PaymentValidationsSchema.describe(
    'The object that you can use to enable payment validations for a transaction.',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'recurringExpiry?': type('string').describe(
    'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
  ),
  'recurringFrequency?': type('string').describe(
    'Minimum number of days between authorisations. Only for 3D Secure 2.',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'redirectFromIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
  ),
  'redirectToIssuerMethod?': type('string').describe(
    'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
  ),
  reference: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
    ),
  returnUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    ),
  'riskData?': RiskDataSchema.describe(
    'Contains risk data, such as client-side data, used to identify risk for a transaction.',
  ),
  'sessionValidity?': type('string').describe(
    'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
  ),
  'shopperConversionId?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
    ),
  'shopperEmail?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
    ),
  'shopperIP?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
    ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperLocale?': type('string').describe(
    'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
  ),
  'shopperName?': ShopperNameSchema.describe("The shopper's full name."),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
    ),
  'shopperStatement?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'shopperTaxIdentification?': TokenizedShopperTaxIdentificationSchema.describe(
    "The shopper's tax identification, verified by Adyen. Contains the token returned by `/verifyShopperTaxIdentification`.",
  ),
  'shopperTaxInfo?': ShopperTaxInfoSchema.describe('The tax info of the shopper'),
  'socialSecurityNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The shopper's social security number."),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
    ),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
    ),
  'storePaymentMethod?': type('boolean').describe(
    'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
  ),
  'subMerchants?': type(SubMerchantInfoSchema)
    .array()
    .describe(
      'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
    ),
  'surcharge?': SurchargeSchema.describe(
    'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
  ),
  'taxCalculation?': TokenizedTaxCalculationSchema.describe(
    'The tax calculated by Adyen for this payment. Contains the token returned by `/calculateTax`.',
  ),
  'telephoneNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
    ),
  'thirdPartyTokenRedundancyInfo?': ThirdPartyTokenRedundancyInfoSchema.describe(
    'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
  ),
  'threeDS2RequestData?': ThreeDS2RequestFieldsSchema.describe(
    'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
  ),
  'threeDSAuthenticationOnly?': type('boolean').describe(
    'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
  ),
  'trustedShopper?': type('boolean').describe(
    'Set to true if the payment should be routed to a trusted MID.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentRequest' })

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const PaymentReversalRequestSchema = type({
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'reference?': type('string').describe(
    'Your reference for the reversal request. Maximum length: 80 characters.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentReversalRequest' })

export type PaymentReversalRequest = typeof PaymentReversalRequestSchema.infer

export const PaymentReversalResponseSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentPspReference: type('string').describe(
    'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the reversal request.",
  ),
  'reference?': type('string').describe('Your reference for the reversal request.'),
  status: type("'received'").describe(
    'The status of your request. This will always have the value **received**.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaymentReversalResponse' })

export type PaymentReversalResponse = typeof PaymentReversalResponseSchema.infer

export const TaxTotalSchema = type({ 'amount?': AmountSchema, '+': 'reject' }).configure({
  ref: 'TaxTotal',
})

export type TaxTotal = typeof TaxTotalSchema.infer

export const PaypalUpdateOrderRequestSchema = type({
  'amount?': AmountSchema.describe(
    'The updated final payment amount. This amount is the item total plus the shipping costs of the selected `deliveryMethod`.',
  ),
  'deliveryAddress?': DeliveryAddressSchema.describe('The delivery address for this order.'),
  'deliveryMethods?': type(DeliveryMethodSchema)
    .array()
    .describe('The list of new delivery methods and the cost of each.'),
  'discountAmount?': AmountSchema.describe('The discount amount for this order.'),
  'paymentData?': type('string').describe(
    'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
  ),
  'pspReference?': type('string').describe(
    'The original `pspReference` from the `/payments` response.',
  ),
  'sessionId?': type('string').describe('The original `sessionId` from the `/sessions` response.'),
  'shippingAmount?': AmountSchema.describe('The shipping amount for this order.'),
  'taxTotal?': TaxTotalSchema.describe('Total tax amount from the order. '),
  '+': 'reject',
}).configure({ ref: 'PaypalUpdateOrderRequest' })

export type PaypalUpdateOrderRequest = typeof PaypalUpdateOrderRequestSchema.infer

export const PaypalUpdateOrderResponseSchema = type({
  paymentData: type('string').describe('The updated paymentData.'),
  status: type("'error' | 'success'").describe(
    'The status of the request. This indicates whether the order was successfully updated with PayPal.',
  ),
  '+': 'reject',
}).configure({ ref: 'PaypalUpdateOrderResponse' })

export type PaypalUpdateOrderResponse = typeof PaypalUpdateOrderResponseSchema.infer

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

export const SessionResultResponseSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
  ),
  'id?': type('string').describe('A unique identifier of the session.'),
  'payments?': type(PaymentSchema)
    .array()
    .describe('A list of all authorised payments done for this session.'),
  'reference?': type('string').describe(
    'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
  ),
  'status?': type(
    "'active' | 'canceled' | 'completed' | 'expired' | 'paymentPending' | 'refused'",
  ).describe(
    "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
  ),
  '+': 'reject',
}).configure({ ref: 'SessionResultResponse' })

export type SessionResultResponse = typeof SessionResultResponseSchema.infer

export const StandalonePaymentCancelRequestSchema = type({
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentReference: type('string').describe(
    'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
  ),
  'reference?': type('string').describe(
    'Your reference for the cancel request. Maximum length: 80 characters.',
  ),
  '+': 'reject',
}).configure({ ref: 'StandalonePaymentCancelRequest' })

export type StandalonePaymentCancelRequest = typeof StandalonePaymentCancelRequestSchema.infer

export const StandalonePaymentCancelResponseSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  paymentReference: type('string').describe(
    'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character reference associated with the cancel request.",
  ),
  'reference?': type('string').describe('Your reference for the cancel request.'),
  status: type("'received'").describe(
    'The status of your request. This will always have the value **received**.',
  ),
  '+': 'reject',
}).configure({ ref: 'StandalonePaymentCancelResponse' })

export type StandalonePaymentCancelResponse = typeof StandalonePaymentCancelResponseSchema.infer

export const StoredPaymentMethodRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'opi?': OpiRequestSchema.describe(
    'Configuration for Oracle Payment Interface (OPI) integrations.',
  ),
  paymentMethod: PaymentMethodToStoreSchema.describe(
    'Contains the information required to store a payment method.',
  ),
  recurringProcessingModel: type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  'shopperEmail?': type('string').describe(
    "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
  ),
  'shopperIP?': type('string').describe('The IP address of a shopper.'),
  shopperReference: type('string').describe(
    'A unique identifier for the shopper (for example, user ID or account ID).',
  ),
  '+': 'reject',
}).configure({ ref: 'StoredPaymentMethodRequest' })

export type StoredPaymentMethodRequest = typeof StoredPaymentMethodRequestSchema.infer

export const UpdatePaymentLinkRequestSchema = type({
  status: type("'expired'").describe('Status of the payment link. Possible values:\n* **expired**'),
  '+': 'reject',
}).configure({ ref: 'UpdatePaymentLinkRequest' })

export type UpdatePaymentLinkRequest = typeof UpdatePaymentLinkRequestSchema.infer

export const UtilityRequestSchema = type({
  originDomains: type('string[]').describe(
    'The list of origin domains, for which origin keys are requested.',
  ),
  '+': 'reject',
}).configure({ ref: 'UtilityRequest' })

export type UtilityRequest = typeof UtilityRequestSchema.infer

export const UtilityResponseSchema = type({
  'originKeys?': type({ '[string]': 'string' }).describe(
    'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
  ),
  '+': 'reject',
}).configure({ ref: 'UtilityResponse' })

export type UtilityResponse = typeof UtilityResponseSchema.infer

export const CalculationTypeSchema = type("'lrsTcs'").configure({ ref: 'CalculationType' })

export type CalculationType = typeof CalculationTypeSchema.infer

export const RemittancePurposeSchema = type(
  "'tourProgramme' | 'travelNonTour' | 'education' | 'digital'",
).configure({ ref: 'RemittancePurpose' })

export type RemittancePurpose = typeof RemittancePurposeSchema.infer

export const SublimitStatusSchema = type("'exceeded' | 'notExceeded'").configure({
  ref: 'SublimitStatus',
})

export type SublimitStatus = typeof SublimitStatusSchema.infer

export const LrsContextSchema = type({
  remittancePurpose: RemittancePurposeSchema.describe(
    'The purpose of the remittance under the Liberalised Remittance Scheme. Possible values:\n\n* **tourProgramme**: a tour program.\n* **travelNonTour**: travel that is not a tour program.\n* **education**: education.\n* **digital**: digital services.\n',
  ),
  sublimitStatus: SublimitStatusSchema.describe(
    'The status of the INR 1 million Liberalised Remittance Scheme sublimit. Possible values:\n\n* **exceeded**: the sublimit is exceeded.\n* **notExceeded**: the sublimit is not exceeded.\n',
  ),
}).configure({ ref: 'LrsContext' })

export type LrsContext = typeof LrsContextSchema.infer

export const TaxCalculationContextSchema = type({
  calculationType: CalculationTypeSchema.describe(
    'The type of tax calculation. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
  ),
  lrs: LrsContextSchema.describe(
    "The shopper's declarations for the Indian Liberalised Remittance Scheme (LRS).",
  ),
  taxCountryCode: type('string')
    .and(/^[a-zA-Z]{2}$/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.',
    ),
}).configure({ ref: 'TaxCalculationContext' })

export type TaxCalculationContext = typeof TaxCalculationContextSchema.infer

export const TaxableAmountSchema = type({
  currency: type('string')
    .and(/^[A-Z]{3}$/)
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
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 10000000000n || ctx.mustBe('at most 10000000000'))
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units)',
    ),
}).configure({ ref: 'TaxableAmount' })

export type TaxableAmount = typeof TaxableAmountSchema.infer

export const CalculateTaxRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  taxCalculationContext: TaxCalculationContextSchema.describe(
    'The context used to calculate the tax.',
  ),
  taxableAmount: TaxableAmountSchema.describe(
    'The amount on which Adyen calculates the tax. The value must be greater than zero.',
  ),
}).configure({ ref: 'CalculateTaxRequest' })

export type CalculateTaxRequest = typeof CalculateTaxRequestSchema.infer

export const TaxAmountSchema = type({
  currency: type('string')
    .and(/^[A-Z]{3}$/)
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
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 10000000000n || ctx.mustBe('at most 10000000000'))
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
}).configure({ ref: 'TaxAmount' })

export type TaxAmount = typeof TaxAmountSchema.infer

export const TaxCalculationComponentSchema = type({
  'taxAmount?': TaxAmountSchema.describe('The calculated tax amount of this component.'),
  'type?': CalculationTypeSchema.describe(
    'The type of tax calculated. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
  ),
}).configure({ ref: 'TaxCalculationComponent' })

export type TaxCalculationComponent = typeof TaxCalculationComponentSchema.infer

export const TaxCalculationSchema = type({
  'merchantAccount?': type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  'taxCalculationContext?': TaxCalculationContextSchema.describe(
    'The tax country, calculation type, and LRS declarations from the request.',
  ),
  'taxCalculations?': type(TaxCalculationComponentSchema)
    .array()
    .describe('The individual tax components calculated by Adyen.'),
  'taxableAmount?': TaxAmountSchema.describe('The taxable amount from the request, before tax.'),
  'totalAmount?': TaxAmountSchema.describe(
    'The sum of `taxableAmount` and `totalTaxAmount`. Use this amount as `amount` in `/payments`.',
  ),
  'totalTaxAmount?': TaxAmountSchema.describe(
    'The sum of the individual tax amounts in `taxCalculations`.',
  ),
}).configure({ ref: 'TaxCalculation' })

export type TaxCalculation = typeof TaxCalculationSchema.infer

export const CalculateTaxResponseSchema = type({
  'taxCalculation?': TaxCalculationSchema.describe('The tax calculation results.'),
  'taxCalculationReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The unique reference for the tax calculation.'),
  'taxCalculationToken?': type('string').describe(
    'The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`.',
  ),
}).configure({ ref: 'CalculateTaxResponse' })

export type CalculateTaxResponse = typeof CalculateTaxResponseSchema.infer

export const CheckoutErrorResponseEntitySchema = type({
  errorCode: 'string',
  errorType: 'string',
  message: 'string',
  'pspReference?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'CheckoutErrorResponseEntity' })

export type CheckoutErrorResponseEntity = typeof CheckoutErrorResponseEntitySchema.infer

export const SessionAmountUpdateSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
}).configure({ ref: 'SessionAmountUpdate' })

export type SessionAmountUpdate = typeof SessionAmountUpdateSchema.infer

export const CheckoutSessionPatchSessionRequestSchema = type({
  amount: SessionAmountUpdateSchema.describe('The amount to update for the payment session.'),
  'payable?': type('boolean').describe(
    'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
  ),
  sessionData: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
    ),
}).configure({ ref: 'CheckoutSessionPatchSessionRequest' })

export type CheckoutSessionPatchSessionRequest =
  typeof CheckoutSessionPatchSessionRequestSchema.infer

export const CheckoutSessionPatchSessionResponseSchema = type({
  'sessionData?': 'string',
}).configure({ ref: 'CheckoutSessionPatchSessionResponse' })

export type CheckoutSessionPatchSessionResponse =
  typeof CheckoutSessionPatchSessionResponseSchema.infer

export const ShopperIdPaymentMethodSchema = type({
  type: type('string')
    .and(/payTo|upi_collect/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'ShopperIdPaymentMethod' })

export type ShopperIdPaymentMethod = typeof ShopperIdPaymentMethodSchema.infer

export const PayToPaymentMethodSchema = type(ShopperIdPaymentMethodSchema)
  .and(
    type({
      'shopperReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .configure({ ref: 'PayToPaymentMethod' })

export type PayToPaymentMethod = typeof PayToPaymentMethodSchema.infer

export const ResultSchema = type("'VALID' | 'INVALID' | 'UNKNOWN' | 'NOT_REQUIRED'").configure({
  ref: 'Result',
})

export type Result = typeof ResultSchema.infer

export const TaxIdentificationTypeSchema = type("'PAN'").configure({ ref: 'TaxIdentificationType' })

export type TaxIdentificationType = typeof TaxIdentificationTypeSchema.infer

export const ShopperTaxIdentificationSchema = type({
  taxCountryCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
    ),
  taxIdentificationNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The tax identification number submitted for verification.'),
  taxIdentificationType: TaxIdentificationTypeSchema.describe(
    'The type of tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
  ),
}).configure({ ref: 'ShopperTaxIdentification' })

export type ShopperTaxIdentification = typeof ShopperTaxIdentificationSchema.infer

export const UPIPaymentMethodSchema = type(ShopperIdPaymentMethodSchema)
  .and(
    type({
      'virtualPaymentAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .configure({ ref: 'UPIPaymentMethod' })

export type UPIPaymentMethod = typeof UPIPaymentMethodSchema.infer

export const ValidateShopperIdRequestSchema = type({
  merchantAccount: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The merchant account identifier, with which you want to process the transaction.'),
  paymentMethod: ShopperIdPaymentMethodSchema.describe('paymentMethod'),
  'shopperEmail?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
  'shopperIP?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
  'shopperReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
}).configure({ ref: 'ValidateShopperIdRequest' })

export type ValidateShopperIdRequest = typeof ValidateShopperIdRequestSchema.infer

export const ValidateShopperIdResponseSchema = type({
  'reason?': type('string').describe('Reason for the result.'),
  'result?': ResultSchema.describe('Result of the validation. Ex: valid, invalid, unknown'),
}).configure({ ref: 'ValidateShopperIdResponse' })

export type ValidateShopperIdResponse = typeof ValidateShopperIdResponseSchema.infer

export const VerifiedShopperTaxIdentificationSchema = type({
  'maskedName?': type('string').describe(
    'The masked name of the tax identification holder. The full name is not returned.',
  ),
  'taxCountryCode?': type('string')
    .and(/^[a-zA-Z]{2}$/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
    ),
  'taxIdentificationType?': TaxIdentificationTypeSchema.describe(
    'The type of verified tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
  ),
}).configure({ ref: 'VerifiedShopperTaxIdentification' })

export type VerifiedShopperTaxIdentification = typeof VerifiedShopperTaxIdentificationSchema.infer

export const VerifyShopperTaxIdentificationRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  shopperReference: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`.\n\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
    ),
  shopperTaxIdentification: ShopperTaxIdentificationSchema.describe(
    "The shopper's tax identification to verify.",
  ),
}).configure({ ref: 'VerifyShopperTaxIdentificationRequest' })

export type VerifyShopperTaxIdentificationRequest =
  typeof VerifyShopperTaxIdentificationRequestSchema.infer

export const VerifyShopperTaxIdentificationResponseSchema = type({
  'reason?': type('string').describe(
    'The human-readable reason for an **INVALID** or **UNKNOWN** verification result.',
  ),
  'reasonCode?': type('string').describe(
    'The code for an unsuccessful verification, if available.',
  ),
  'result?': ResultSchema.describe(
    "The result of verifying the shopper's tax identification. Possible results for this endpoint:\n\n* **VALID**: verification succeeded. The response includes a token and masked tax identification.\n* **INVALID**: the tax identification is invalid or unsupported. The response includes a `reason` and no token.\n* **UNKNOWN**: verification did not return the required details. The response includes a `reason` and no token.\n",
  ),
  'taxVerificationReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The unique reference for the verification. Returned only when `result` is **VALID**.',
    ),
  'verifiedShopperTaxIdentification?': VerifiedShopperTaxIdentificationSchema.describe(
    'The masked representation of the verified tax identification. Returned only when `result` is **VALID**.',
  ),
  'verifiedShopperTaxIdentificationToken?': type('string').describe(
    'The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification.',
  ),
}).configure({ ref: 'VerifyShopperTaxIdentificationResponse' })

export type VerifyShopperTaxIdentificationResponse =
  typeof VerifyShopperTaxIdentificationResponseSchema.infer

export const IdempotencyKeyParamsSchema = resolver(type('string'))

export const IdempotencyKeyHeaderSchema = resolver(type('string'))

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const Generic400Example = {
  summary: 'Response code 400. Bad request.',
  value: {
    status: 400,
    errorCode: '702',
    message: 'Unexpected input: ", expected: }',
    errorType: 'validation',
  },
}
export const Generic401Example = {
  summary: 'Response code 401. Unauthorized.',
  value: {
    status: 401,
    errorCode: '000',
    message: 'HTTP Status Response - Unauthorized',
    errorType: 'security',
  },
}
export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '901',
    message: 'Invalid Merchant Account',
    errorType: 'security',
    pspReference: '881611827877203B',
  },
}
export const Generic422Example = {
  summary: 'Response code 422. Unprocessable entity.',
  value: {
    status: 422,
    errorCode: '14_030',
    message: 'Return URL is missing.',
    errorType: 'validation',
    pspReference: '8816118280275544',
  },
}
export const Generic500Example = {
  summary: 'Response code 500. Internal server error.',
  value: {
    status: 500,
    errorCode: '905',
    message: 'Payment details are not supported',
    errorType: 'configuration',
    pspReference: '8516091485743033',
  },
}
export const GetPaymentLinksLinkIdBasic200Example = {
  summary: 'Payment link details',
  value: {
    amount: { currency: 'EUR', value: 8700 },
    countryCode: 'NL',
    expiresAt: '2021-04-08T14:06:39Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'shopper-reference-ekvL83',
    shopperLocale: 'hu-HU',
    shopperReference: 'shopper-reference-LZfdWZ',
    status: 'active',
    url: 'https://test.adyen.link/PL61C53A8B97E6915A',
    id: 'PL61C53A8B97E6915A',
  },
}
export const GetSessionsSessionIdSuccess200Example = {
  summary: 'Response code: 200 - Success',
  description: 'The status of the session with the specified ID.',
  value: { id: 'CS12345678', status: 'completed' },
}
export const GetStoredPaymentMethodsSuccess200Example = {
  summary: 'List of stored payment methods for specified shopper',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storedPaymentMethods: [
      {
        brand: 'visa',
        expiryMonth: '10',
        expiryYear: '30',
        holderName: 'John Smith',
        id: '7219687191761347',
        issuerName: 'ISSUER_NAME',
        lastFour: '1111',
        name: 'VISA',
        shopperEmail: 'john.smith@example.com',
        shopperReference: 'YOUR_SHOPPER_REFERENCE',
        supportedRecurringProcessingModels: ['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'],
        type: 'scheme',
      },
    ],
  },
}
export const PatchPaymentLinksLinkIdBasicExample = {
  summary: 'Update the status of a payment link',
  value: { status: 'expired' },
}
export const PatchPaymentLinksLinkIdBasic200Example = {
  summary: 'Payment link status updated',
  value: {
    amount: { currency: 'EUR', value: 8700 },
    countryCode: 'NL',
    expiresAt: '2021-04-08T14:06:39Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'shopper-reference-ekvL83',
    shopperLocale: 'hu-HU',
    shopperReference: 'shopper-reference-LZfdWZ',
    status: 'expired',
    url: 'https://test.adyen.link/PL61C53A8B97E6915A',
    id: 'PL61C53A8B97E6915A',
  },
}
export const PostApplePaySessionsBasicExample = {
  summary: 'Get payment session for Apple Pay',
  value: {
    displayName: 'YOUR_MERCHANT_NAME',
    domainName: 'YOUR_DOMAIN_NAME',
    merchantIdentifier: 'YOUR_MERCHANT_ID',
  },
}
export const PostApplePaySessionsBasic200Example = {
  summary: 'Payment session data for Apple Pay',
  value: { data: 'eyJ2Z...' },
}
export const PostCancelsCancelWithOwnReferenceExample = {
  summary: 'Cancel a payment using your own reference',
  description: 'Example cancel request with your own reference',
  value: {
    paymentReference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_PAYMENT',
    reference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_CANCELLATION',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostCancelsCancelWithOwnReference201Example = {
  summary: 'Payment cancellation requested',
  description: 'Example response when a payment cancellation was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentReference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_PAYMENT',
    reference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_CANCELLATION',
    pspReference: '993617894906488A',
    status: 'received',
  },
}
export const PostCardDetailsBasicExample = {
  summary: 'Get a list of brands on a card with the unencrypted card number',
  description:
    'Example request for getting a list of brands on a card using the first 6 digits of the card number.',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', cardNumber: '411111' },
}
export const PostCardDetailsBasic200Example = {
  summary: 'List of brands on the card',
  description: 'Example response when the card is co-branded.',
  value: {
    brands: [
      { type: 'visa', supported: true },
      { type: 'cartebancaire', supported: true },
    ],
    fundingSource: 'CREDIT',
    isCardCommercial: false,
    issuingCountryCode: 'FR',
  },
}
export const PostCardDetailsSupportedBrandsExample = {
  summary: 'Get a list of brands on a card specifying your supported card brands',
  description:
    'Example request for getting a list of brands on a card using the first 6 digits of the card number and including the card brands you support.',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    cardNumber: '411111',
    supportedBrands: ['visa', 'mc', 'amex'],
  },
}
export const PostCardDetailsSupportedBrands200Example = {
  summary: 'List of brands on the card when you specify your supported card brands',
  description: 'Example response when the card is co-branded, and you only support Visa.',
  value: {
    brands: [
      { type: 'visa', supported: true },
      { type: 'cartebancaire', supported: false },
    ],
    fundingSource: 'CREDIT',
    isCardCommercial: false,
    issuingCountryCode: 'FR',
  },
}
export const PostDonationCampaignsDonationCampaignsExample = {
  summary: 'Get a list of active donation campaigns',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', currency: 'EUR' },
}
export const PostDonationCampaignsDonationCampaigns200Example = {
  summary: 'List of active donation campaigns',
  value: {
    donationCampaigns: [
      {
        id: 'DONATION_CAMPAIGN_ID',
        campaignName: 'DONATION_CAMPAIGN_NAME',
        donation: {
          currency: 'EUR',
          type: 'fixedAmounts',
          donationType: 'fixedAmounts',
          values: [100, 200, 300],
        },
        nonprofitName: 'NONPROFIT_NAME',
        causeName: 'NONPROFIT_CAUSE',
        nonprofitDescription: 'NONPROFIT_DESCRIPTION.',
        nonprofitUrl: 'NONPROFIT_WEBSITE_URL',
        logoUrl: 'NONPROFIT_LOGO_URL',
        bannerUrl: 'NONPROFIT_BANNER_URL',
        termsAndConditionsUrl: 'NONPROFIT_TERMS_AND_CONDITIONS_URL',
      },
      {
        id: 'DONATION_CAMPAIGN_ID',
        campaignName: 'DONATION_CAMPAIGN_NAME',
        donation: {
          currency: 'EUR',
          type: 'roundup',
          donationType: 'roundup',
          maxRoundupAmount: 100,
        },
        nonprofitName: 'NONPROFIT_NAME',
        causeName: 'NONPROFIT_CAUSE',
        nonprofitDescription: 'NONPROFIT_DESCRIPTION.',
        nonprofitUrl: 'NONPROFIT_WEBSITE_URL',
        logoUrl: 'NONPROFIT_LOGO_URL',
        bannerUrl: 'NONPROFIT_BANNER_URL',
        termsAndConditionsUrl: 'NONPROFIT_TERMS_AND_CONDITIONS_URL',
      },
    ],
  },
}
export const PostDonationsDonationsCampaignsExample = {
  summary: 'Make a donation to a campaign',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_DONATION_REFERENCE',
    paymentMethod: { type: 'scheme' },
    donationToken: 'YOUR_DONATION_TOKEN',
    donationOriginalPspReference: '991559660454807J',
    donationCampaignId: 'DONATION_CAMPAIGN_ID',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostDonationsDonationsCampaigns200Example = {
  summary: 'Successful donation to a campaign',
  value: {
    id: 'UNIQUE_RESOURCE_ID',
    status: 'completed',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_DONATION_REFERENCE',
    payment: {
      pspReference: '8535762347980628',
      resultCode: 'Authorised',
      amount: { currency: 'EUR', value: 1000 },
      merchantReference: 'YOUR_DONATION_REFERENCE',
    },
  },
}
export const PostForwardForwardCardExample = {
  summary: 'Forward stored payment details',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
    baseUrl: 'http://thirdparty.example.com',
    request: {
      httpMethod: 'post',
      urlSuffix: '/payments',
      credentials: 'YOUR_CREDENTIALS_FOR_THE_THIRD_PARTY',
      headers: { Authorization: 'Basic {{credentials}}' },
      body: '{"amount":{"value":100,"currency":"USD"},"paymentMethod":{"creditCard":{"holderName":"{{holderName}}","number":"{{number}}","expiryMonth":"{{expiryMonth}}","expiryYear":"{{expiryYear}}"}}}',
    },
  },
}
export const PostForwardForwardCard200Example = {
  summary: 'Outcome of the forward request',
  value: {
    storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
    pspReference: 'XB7XNCQ8HXSKGK82',
    response: {
      status: 200,
      headers: { 'thirdparty-version': '2023-10-16' },
      body: '{"success": "ok","data": {"tokenizeCreditCard": {"paymentMethod": {"id": "PAYMENT_METHOD_ID"}}}}',
    },
  },
}
export const PostOrdersBasicExample = {
  summary: 'Create an order',
  value: {
    reference: 'YOUR_ORDER_REFERENCE',
    amount: { value: 2500, currency: 'EUR' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostOrdersBasic200Example = {
  summary: 'Order created',
  value: {
    pspReference: '8616178914061985',
    resultCode: 'Success',
    expiresAt: '2021-04-09T14:16:46Z',
    orderData:
      'Ab02b4c0!BQABAgCxXvknCldOcRElkxY8Za7iyym4Wv8aDzyNwmj/3nh4G6YtwnUIJHaK62NlN4oIsACdkn1FEjBwKlheG40jvXcYGBk4KFV5WvOhTVCpv/KXnkrI7xQv/u2lE7U4wA+HPB6K4Zj2L8xO/ogZi+zGZqFs5m16jmkH7ku6FzXygXLNuUCuOlmlXSZhdkHHTNVQSq1MELDK9OL74y532ETRPTCNxx8WlEiZB+LDqYrPvH9GgigtD5kw8Do45jfFfG72kWBEgfYqp4mbUmBB9ebXFYZKfF0qvW1x7A2Y9+/MFlTIdXfKW484bJeDBCTTrmKGXIj+U4r5imr5fXTyNLcrxyUqwrb9jg+5B4qg1XB6Cgj5UPlSI4O62I7v0s5TTj69dzLwUQRxSQbwLrZVGYavXzeVKI54BVLRV3d/+BbPvTqnTo34UhfZbPlOx9F2eyaS0ZXdOKnHw89uGUgxUpLsMqnbRysi/pxpZaulel+0mExb68wVxb/7Teob5eRG4gp7cfZVZs6tLXOYWL+W0TqIlsa3hWsfM0LeaovzkoDtW/pK5JABXwMtLig9tsxoEh9ONYtIzkXC21LZ8ebiuSIMaPizjF8yca+QxrCZalQsu6uKnBz/mm8nnsflaGU2QS5zcoxk1RudL1Bl36LM9UZGPpFEYWiYA4sUsnNLw7peJjWCGhDepnwMv4TlgsEtoDtz1T54AEp7ImtleSI6IkFGMEFBQTEwM0NBNTM3RUFFRDg3QzI0REQ1MzkwOUI4MEE3OEE5MjNFMzgyM0Q2OERBQ0M5NEI5RkY4MzA1REMifRslOdmfgUHTXl66WPD9xoW2whIeRx/jR++2MqNE16x6zQy+KtDN8/h60crZwmqkjVTQYqQlsYSYDHSIyb4wnnay16/5il1yS7vN3UCLaTXjYBIAyyx6Wr9j4P3CI/etB+PpviHoESC4mV6ZN4whMDQyziQ8s230GtboXbh42qND7rk9phySBogowQlXrtF+l2n2F46nyif0owEgik5fGARfvjZtY2w23s30KMLNwU4gWSvX4H6RMVS8TfZH2fKfNrwB3tZUXwYkELs5ntaHysswq5Mn5aq2BKAMHu/Rh/wureMSI73Qi0avjrzWCwzt3JH4wnzErMnOZwSdgA==',
    reference: 'shopper-reference-ekvL83',
    remainingAmount: { currency: 'EUR', value: 2500 },
    amount: { currency: 'EUR', value: 300 },
  },
}
export const PostOrdersCancelBasicExample = {
  summary: 'Cancel an order',
  value: {
    order: { pspReference: '8815517812932012', orderData: '823fh892f8f18f4...148f13f9f3f' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostOrdersCancelBasic200Example = {
  summary: 'Order cancelled',
  value: { pspReference: '8816178914079738', resultCode: 'Received' },
}
export const PostOriginKeysBasicExample = {
  summary: 'Get origin keys',
  value: {
    originDomains: [
      'https://www.your-domain1.com',
      'https://www.your-domain2.com',
      'https://www.your-domain3.com',
    ],
  },
}
export const PostOriginKeysBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    originKeys: {
      'https://www.your-domain1.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4xLmNvbQ.pvbYlrXz0ICP4kwMJXDGDLVMqALhwXr1MSRjT-fkhvw',
      'https://www.your-domain3.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4zLmNvbQ.FrTpVz7_RzAywKasM0kXCRoMfoMkKIKaxjFymRGORIc',
      'https://www.your-domain2.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4yLmNvbQ.LdN9kvJ35fYFFiBSJA4idMnwwxJ5_yXpeNS__Ap5wkg',
    },
  },
}
export const PostPaymentLinksBasicExample = {
  summary: 'Create a payment link',
  value: {
    reference: 'YOUR_ORDER_NUMBER',
    amount: { value: 1250, currency: 'BRL' },
    countryCode: 'BR',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    shopperEmail: 'test@email.com',
    shopperLocale: 'pt-BR',
    billingAddress: {
      street: 'Roque Petroni Jr',
      postalCode: '59000060',
      city: 'São Paulo',
      houseNumberOrName: '999',
      country: 'BR',
      stateOrProvince: 'SP',
    },
    deliveryAddress: {
      street: 'Roque Petroni Jr',
      postalCode: '59000060',
      city: 'São Paulo',
      houseNumberOrName: '999',
      country: 'BR',
      stateOrProvince: 'SP',
    },
  },
}
export const PostPaymentLinksBasic201Example = {
  summary: 'Payment link created',
  value: {
    amount: { currency: 'BRL', value: 1250 },
    billingAddress: {
      city: 'São Paulo',
      country: 'BR',
      houseNumberOrName: '999',
      postalCode: '59000060',
      stateOrProvince: 'SP',
      street: 'Roque Petroni Jr',
    },
    countryCode: 'BR',
    deliveryAddress: {
      city: 'São Paulo',
      country: 'BR',
      houseNumberOrName: '999',
      postalCode: '59000060',
      stateOrProvince: 'SP',
      street: 'Roque Petroni Jr',
    },
    expiresAt: '2022-10-28T09:16:22Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_NUMBER',
    reusable: false,
    shopperEmail: 'test@email.com',
    shopperLocale: 'pt-BR',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    id: 'PLE83C39B0A0DE0C1E',
    status: 'active',
    url: 'https://test.adyen.link/PLE83C39B0A0DE0C1E',
  },
}
export const PostPaymentMethodsBalanceBasicExample = {
  summary: 'Get gift card balance specifying amount of 10 EUR',
  value: {
    paymentMethod: { type: 'givex', number: '4126491073027401', cvc: '737' },
    amount: { currency: 'EUR', value: 1000 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentMethodsBalanceBasic200Example = {
  summary: 'Gift card balance greater than amount specified in request',
  value: {
    pspReference: 'KHQC5N7G84BLNK43',
    resultCode: 'Success',
    balance: { currency: 'EUR', value: 5000 },
  },
}
export const PostPaymentMethodsBalanceNotEnoughExample = {
  summary: 'Get gift card balance specifying amount of 100 EUR',
  value: {
    paymentMethod: { type: 'givex', number: '4126491073027401', cvc: '737' },
    amount: { currency: 'EUR', value: 10000 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentMethodsBalanceNotEnough200Example = {
  summary: 'Gift card balance lower than amount specified in request',
  value: {
    pspReference: 'FKSPNCQ8HXSKGK82',
    resultCode: 'NotEnoughBalance',
    balance: { currency: 'EUR', value: 5000 },
  },
}
export const PostPaymentMethodsBasicExample = {
  summary: 'Get available payment methods',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostPaymentMethodsBasic200Example = {
  summary: 'List of available payment methods',
  value: {
    paymentMethods: [
      { name: 'ACH Direct Debit', type: 'ach' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'Afterpay', type: 'afterpaytouch' },
      { name: 'Cards', type: 'scheme' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay HK', type: 'alipay_hk' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Credit Card via AsiaPay', type: 'asiapay' },
      { name: 'China UnionPay', type: 'asiapay_unionpay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'Baloto', type: 'baloto' },
      { name: 'BancNet', type: 'bancnet' },
      { name: 'Bank Transfer (BG)', type: 'bankTransfer_BG' },
      { name: 'Bank Transfer (CH)', type: 'bankTransfer_CH' },
      { name: 'Bank Transfer (DE)', type: 'bankTransfer_DE' },
      { name: 'Bank Transfer (FI)', type: 'bankTransfer_FI' },
      { name: 'Bank Transfer (GB)', type: 'bankTransfer_GB' },
      { name: 'Bank Transfer (HU)', type: 'bankTransfer_HU' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bank Transfer (IE)', type: 'bankTransfer_IE' },
      { name: 'Electronic Bank Transfer (MX)', type: 'bankTransfer_MX_linked' },
      { name: 'Bank Transfer (MX)', type: 'bankTransfer_MX_offline' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Bank Transfer (PL)', type: 'bankTransfer_PL' },
      { name: 'Bank Transfer (SE)', type: 'bankTransfer_SE' },
      { name: 'Bank Transfer (US)', type: 'bankTransfer_US' },
      { name: 'Payconiq by Bancontact', type: 'bcmc_mobile' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: '99Bill', type: 'bill99' },
      { name: 'Online Banking India', type: 'billdesk_online' },
      { name: 'UPI', type: 'billdesk_upi' },
      { name: 'Wallets India', type: 'billdesk_wallet' },
      { name: 'Blik', type: 'blik' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Boleto', type: 'boleto' },
      { name: 'Boleto Bancario', type: 'boletobancario_santander' },
      { name: 'Bradesco', type: 'bradesco' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'CashU', type: 'cashu' },
      { name: 'CCAvenue', type: 'ccavenue' },
      { name: 'Mula Checkout', type: 'cellulant' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'Clearpay', type: 'clearpay' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Paiement en 3 fois par Cartes Bancaires', type: 'cofinoga_3xcb' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'DANA', type: 'dana' },
      { name: 'DineroMail', type: 'dineromail' },
      { name: 'Online bank transfer.', type: 'directEbanking' },
      { name: 'Direct Debit Brazil - Banco do Brazil', type: 'directdebit_BR_bancodobrasil' },
      { name: 'Direct Debit Brazil - Bradesco', type: 'directdebit_BR_bradesco' },
      { name: 'Direct Debit Brazil - Caixa Economica Federal', type: 'directdebit_BR_caixa' },
      { name: 'Direct Debit Brazil - HSBC', type: 'directdebit_BR_hsbc' },
      { name: 'Direct Debit Brazil - Itau', type: 'directdebit_BR_itau' },
      { name: 'Direct Debit Brazil - Santander', type: 'directdebit_BR_santander' },
      { name: 'BACS Direct Debit', type: 'directdebit_GB' },
      { name: 'Alfamart', type: 'doku_alfamart' },
      { name: 'BCA Bank Transfer', type: 'doku_bca_va' },
      { name: 'BNI VA', type: 'doku_bni_va' },
      { name: 'BRI VA', type: 'doku_bri_va' },
      { name: 'CIMB VA', type: 'doku_cimb_va' },
      { name: 'Danamon VA', type: 'doku_danamon_va' },
      { name: 'Indomaret', type: 'doku_indomaret' },
      { name: 'Mandiri VA', type: 'doku_mandiri_va' },
      { name: 'OVO', type: 'doku_ovo' },
      { name: 'Bank Transfer', type: 'doku_permata_lite_atm' },
      { name: 'DOKU wallet', type: 'doku_wallet' },
      { name: 'Dragonpay Prepaid Credits', type: 'dragonpay_credits' },
      { name: 'Online Banking', type: 'dragonpay_ebanking' },
      { name: 'GCash', type: 'dragonpay_gcash' },
      { name: 'Over The Counter Banks', type: 'dragonpay_otc_banking' },
      { name: 'OTC non-Bank via Dragonpay', type: 'dragonpay_otc_non_banking' },
      { name: 'Convenience Stores', type: 'dragonpay_otc_philippines' },
      { name: '7/11', type: 'dragonpay_seveneleven' },
      { name: 'eagleeye_voucher', type: 'eagleeye_voucher' },
      { name: 'Finnish E-Banking', type: 'ebanking_FI' },
      { name: 'Pay-easy ATM', type: 'econtext_atm' },
      { name: 'Online Banking', type: 'econtext_online' },
      { name: '7-Eleven', type: 'econtext_seven_eleven' },
      { name: 'Convenience Stores', type: 'econtext_stores' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Lastschrift (ELV)', type: 'elv' },
      { name: 'Bank Payment', type: 'entercash' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'EPS', type: 'eps' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: '3x Oney', type: 'facilypay_3x' },
      { name: '4x Oney', type: 'facilypay_4x' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'Fawry', type: 'fawry' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'GCash', type: 'gcash' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Globe GCash', type: 'globegcash' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'GoPay Wallet', type: 'gopay_wallet' },
      { name: 'OVO', type: 'grabpay_ID' },
      { name: 'GrabPay', type: 'grabpay_PH' },
      { name: 'GrabPay', type: 'grabpay_SG' },
      { name: 'Hallmark Card', type: 'hallmarkcard' },
      { name: 'HDFC', type: 'hdfc' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'iDEAL', type: 'ideal' },
      { name: 'igive', type: 'igive' },
      { name: 'Korean Account Transfer (IniPay)', type: 'inicisIniPay_accounttransfer' },
      { name: 'Korean Credit Cards (IniPay)', type: 'inicisIniPay_creditcard' },
      { name: 'Korean Mobile Phone (IniPay)', type: 'inicisIniPay_mobilephone' },
      { name: 'Korean Virtual Account (IniPay)', type: 'inicisIniPay_virtualaccount' },
      { name: 'Korean Account Transfer (Mobile)', type: 'inicisMobile_accounttransfer' },
      { name: 'Korean Credit Cards (Mobile)', type: 'inicisMobile_creditcard' },
      { name: 'Korean Mobile Phone (Mobile)', type: 'inicisMobile_mobilephone' },
      { name: 'Korean Virtual Account (Mobile)', type: 'inicisMobile_virtualaccount' },
      { name: 'Korean Credit Cards', type: 'inicis_creditcard' },
      { name: 'Interac® Online', type: 'interac' },
      { name: 'Instant EFT', type: 'ipay' },
      { name: 'iPay88', type: 'ipay88' },
      { name: 'isracard', type: 'isracard' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'KakaoPay', type: 'kakaopay' },
      { name: 'Karen Millen Card', type: 'karenmillen' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Bank Transfer', type: 'kcp_banktransfer' },
      { name: 'Korea–issued cards', type: 'kcp_creditcard' },
      { name: 'PayCo', type: 'kcp_payco' },
      { name: 'Naver Pay', type: 'kcp_naverpay' },
      { name: 'Virtual Account via KCP', type: 'kcp_va' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'Pay over time with Klarna.', type: 'klarna_account' },
      { name: 'Buy Now, Pay Later with Billie', type: 'klarna_b2b' },
      { name: 'Pay now with Klarna.', type: 'klarna_paynow' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'China Credit Card', type: 'lianlianpay_creditcard' },
      { name: 'China Debit Card', type: 'lianlianpay_debitcard' },
      { name: 'China Online Banking - Credit Card', type: 'lianlianpay_ebanking_credit' },
      { name: 'China Online Banking - Debit Card', type: 'lianlianpay_ebanking_debit' },
      { name: 'China Online Banking - Enterprise', type: 'lianlianpay_ebanking_enterprise' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Love2Shop GiftCard', type: 'love2shop' },
      { name: 'mada', type: 'mada' },
      { name: 'Mappin & Webb Card', type: 'mappinwebbcard' },
      { name: 'MB WAY', type: 'mbway' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'Mercado Pago', type: 'mercadopago' },
      { name: 'MobilePay', type: 'mobilepay' },
      { name: 'AliPay via Razer Merchant Services', type: 'molpay_alipay' },
      { name: '7-Eleven', type: 'molpay_cash' },
      { name: 'CIMB Virtual Account', type: 'molpay_cimb_va' },
      { name: 'Malaysia E-Banking via Razer Merchant Services', type: 'molpay_ebanking_MY' },
      { name: 'Vietnam E-Banking', type: 'molpay_ebanking_VN' },
      { name: 'Malaysia E-Banking', type: 'molpay_ebanking_fpx_MY' },
      { name: 'eNETS Debit', type: 'molpay_enetsd' },
      { name: 'epay', type: 'molpay_epay' },
      { name: 'Esapay', type: 'molpay_esapay' },
      { name: 'MyClear FPX', type: 'molpay_fpx' },
      { name: 'Maybank2u', type: 'molpay_maybank2u' },
      { name: 'Nganluong', type: 'molpay_nganluong' },
      { name: 'Convenience Stores Thailand', type: 'molpay_paysbuy' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'RHB Now', type: 'molpay_rhb' },
      { name: 'SAM by SingPost', type: 'molpay_singpost' },
      { name: 'MOLWallet', type: 'molpay_wallet' },
      { name: 'MoMo ATM', type: 'momo_atm' },
      { name: 'Momo Wallet', type: 'momo_wallet' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'Multibanco', type: 'multibanco' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'BankAxess', type: 'netaxept_bankaxess' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'One Two Three', type: 'onetwothree' },
      { name: 'Online Banking PL', type: 'onlineBanking_PL' },
      { name: 'Online banking', type: 'openbanking_UK' },
      { name: 'Oxxo', type: 'oxxo' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'PayBright', type: 'paybright' },
      { name: 'Maya Wallet', type: 'paymaya_wallet' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Payshop', type: 'payshop' },
      { name: 'PayD AMT via Paythru', type: 'paythru_amt' },
      { name: 'EFT via Paythru', type: 'paythru_eft' },
      { name: 'PayTM', type: 'paytm' },
      { name: 'PayU UPI', type: 'payu_IN_upi' },
      { name: 'EFT Pro via PayU', type: 'payu_ZA_eftpro' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'pix', type: 'pix' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'POLi', type: 'poli' },
      { name: 'PPS', type: 'pps' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'PSE', type: 'pse' },
      { name: 'Qiwi Wallet', type: 'qiwiwallet' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'SafetyPay', type: 'safetypay' },
      { name: 'SafetyPay Cash', type: 'safetypay_cash' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'SEB Direktbetalning', type: 'sebdirectpayment' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: '7-Eleven', type: 'seveneleven' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'Swish', type: 'swish' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'TenPay', type: 'tenpay' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'TrueMoney', type: 'truemoney' },
      { name: 'Trustly', type: 'trustly' },
      { name: 'Online Banking by Trustpay', type: 'trustpay' },
      { name: 'TWINT', type: 'twint' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'UPI Collect', type: 'upi_collect' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Vipps', type: 'vipps' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WeChat Pay', type: 'wechatpayMiniProgram' },
      { name: 'WeChat Pay', type: 'wechatpayQR' },
      { name: 'WeChat Pay', type: 'wechatpayWeb' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'WOS Card', type: 'woscard' },
      { name: 'Alfa-Click', type: 'yandex_alfaclick' },
      { name: 'Pay using bank card', type: 'yandex_bank_card' },
      { name: 'Cash terminals', type: 'yandex_cash' },
      { name: 'Pay using installments', type: 'yandex_installments' },
      { name: 'YooMoney', type: 'yandex_money' },
      { name: 'Promsvyazbank', type: 'yandex_promsvyazbank' },
      { name: 'SberPay', type: 'yandex_sberbank' },
      { name: 'WebMoney', type: 'yandex_webmoney' },
      { name: 'Your Gift', type: 'yourgift' },
      { name: 'Zip', type: 'zip' },
    ],
  },
}
export const PostPaymentMethodsFilteredExample = {
  summary: 'Get payment methods based on the country and amount',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    countryCode: 'NL',
    shopperLocale: 'nl-NL',
    amount: { currency: 'EUR', value: 1000 },
  },
}
export const PostPaymentMethodsFiltered200Example = {
  summary: 'List of available payment methods, based on the specified country and amount',
  value: {
    paymentMethods: [
      { name: 'iDEAL', type: 'ideal' },
      { name: 'Hitelkártya', type: 'scheme' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay B2B', type: 'afterpay_b2b' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'Your Gift', type: 'yourgift' },
    ],
  },
}
export const PostPaymentMethodsIncludeStoredExample = {
  summary: 'Get payment methods including stored card details',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    countryCode: 'NL',
    amount: { currency: 'EUR', value: 1000 },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
  },
}
export const PostPaymentMethodsIncludeStored200Example = {
  summary: 'Example response that includes stored payment methods',
  value: {
    paymentMethods: [
      { name: 'iDEAL', type: 'ideal' },
      { name: 'Cards', type: 'scheme' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay B2B', type: 'afterpay_b2b' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'Your Gift', type: 'yourgift' },
    ],
    storedPaymentMethods: [
      {
        brand: 'visa',
        expiryMonth: '10',
        expiryYear: '30',
        holderName: 'John Smith',
        id: '7219687191761347',
        lastFour: '1111',
        name: 'VISA',
        shopperEmail: 'john.smith@example.com',
        supportedRecurringProcessingModels: ['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'],
        type: 'scheme',
      },
    ],
  },
}
export const PostPaymentsApplepayExample = {
  summary: 'Make an Apple Pay payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'applepay', applePayToken: 'VNRWtuNlNEWkRCSm1xWndjMDFFbktkQU...' },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsCard3dSecure2WebExample = {
  summary: 'Make a card payment with 3D Secure 2 native authentication',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_ORDER_NUMBER',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4035501428146300',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
      holderName: 'John Smith',
    },
    authenticationData: { threeDSRequestData: { nativeThreeDS: 'preferred' } },
    billingAddress: {
      country: 'US',
      city: 'New York',
      street: 'Redwood Block',
      houseNumberOrName: '37C',
      stateOrProvince: 'NY',
      postalCode: '10039',
    },
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'nl-NL',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: true,
    },
    channel: 'Web',
    origin: 'https://your-company.example.com',
    returnUrl: 'https://your-company.example.com/checkout/',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsCard3dSecure2Web200Example = {
  summary:
    'Successful payment with 3D Secure 2 native authentication, using encrypted card details',
  value: {
    resultCode: 'IdentifyShopper',
    action: {
      paymentData: 'Ab02b4c0!BQABAgCuZFJrQOjSsl\\/zt+...',
      paymentMethodType: 'scheme',
      authorisationToken: 'Ab02b4c0!BQABAgAvrX03p...',
      subtype: 'fingerprint',
      token: 'eyJ0aHJlZURTTWV0aG9kTm90aWZpY...',
      type: 'threeDS2',
    },
  },
}
export const PostPaymentsCard3dSecureRedirectExample = {
  summary: 'Make a card payment with 3D Secure redirect authentication',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      number: '4212345678901237',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      cvc: '737',
    },
    browserInfo: {
      userAgent: 'Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.9) Gecko/2008052912 Firefox/3.0',
      acceptHeader: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      javaEnabled: true,
      colorDepth: 10,
      screenHeight: 2000,
      screenWidth: 3000,
      timeZoneOffset: 5,
      language: 'en',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsCard3dSecureRedirect200Example = {
  summary: 'Successful payment with 3D Secure redirect authentication',
  value: {
    additionalData: {
      cardSummary: '5454',
      'threeds2.threeDS2ResponseData.messageVersion': '2.1.0',
      'threeds2.threeDS2Token': 'R5CZ2NWPJTGV9D82...',
      'threeds2.threeDSServerTransID': '8835538461311270...',
      cardBin: '545454',
      'threeds2.cardEnrolled': 'true',
      paymentMethod: 'mc',
      cardPaymentMethod: 'mc',
      fundingSource: 'CREDIT',
      merchantReference: 'Your order number',
      issuerBin: '54545454',
      'threeds2.threeDSMethodURL':
        'https://pal-test.adyen.com/threeds2simulator/acs/startMethod.shtml',
      cardIssuingCountry: 'PL',
    },
    pspReference: 'JLCMPCQ8HXSKGK82',
    resultCode: 'RedirectShopper',
    action: {
      paymentMethodType: 'scheme',
      url: 'https://checkoutshopper-test.adyen.com/checkoutshopper/threeDS/redirect...',
      method: 'GET',
      type: 'redirect',
    },
  },
}
export const PostPaymentsCardDirectExample = {
  summary: 'Make a card payment with unencrypted card details',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      cvc: '737',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsCardDirect200Example = {
  summary: 'Successful card payment with unencrypted card details',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '044925',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VEP3H',
    },
    pspReference: '993617895204576J',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
}
export const PostPaymentsCardSecuredfieldsExample = {
  summary: 'Make a card payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsCardSecuredfields200Example = {
  summary: 'Successful card payment',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '065696',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VIE9N',
    },
    pspReference: '993617895215577D',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
}
export const PostPaymentsDetails00RedirectExample = {
  summary: 'Submit the redirect result',
  description: 'Example request when submitting a redirect result',
  value: { details: { redirectResult: 'X6XtfGC3!Y...' } },
}
export const PostPaymentsDetails00Redirect200Example = {
  summary: 'Payment authorised',
  description: 'Example response when submitting the redirect result',
  value: { resultCode: 'Authorised', pspReference: 'V4HZ4RBFJGXXGN82' },
}
export const PostPaymentsDetails3dSecure2NativeExample = {
  summary: 'Submit 3D Secure 2 authentication result',
  value: { details: { threeDSResult: 'eyJ0cmFuc1N0YXR1cyI6IlkifQ==' } },
}
export const PostPaymentsEnableOneClickSFExample = {
  summary: 'Tokenize card details for one-click payments',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storePaymentMethod: true,
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'CardOnFile',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsEnableOneClickSF200Example = {
  summary: 'Card details tokenized for one-click payments',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '082338',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VC172',
      'tokenization.shopperReference': 'YOUR_SHOPPER_REFERENCE',
      'tokenization.storedPaymentMethodId': 'M5N7TQ4TG5PFWR50',
      'tokenization.store.operationType': 'created',
    },
    pspReference: '993617895195570C',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
}
export const PostPaymentsGooglepayExample = {
  summary: 'Make a Google Pay payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'paywithgoogle',
      googlePayToken: '==Payload as retrieved from Google Pay response==',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YourMerchantAccount',
  },
}
export const PostPaymentsIdealExample = {
  summary: 'Make an iDEAL payment',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'ideal' },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsIdeal200Example = {
  summary: 'Successful iDEAL payment',
  value: {
    resultCode: 'RedirectShopper',
    action: {
      paymentMethodType: 'ideal',
      url: 'https://test.adyen.com/hpp/checkout.shtml?u=redirectIdeal&p=eJxtUl1zmzAQ-DXwZgaB*XrQg0Nwg2s3DTVtJy8ZRbqAYlsikmCMf30FddNMpzOak2bvZm-3Ts*KCJZLBpgzIEeX9kqBoOMMFXXlcq17UCXDCAXIPYGiLRFmRanshcF70GZ3xd6TpTDQKGK4FJ4ZO8D5XZF-vq-3T5*KL0VV5v*tHEBpe*Pob5cKXmBSA1gbxUXzIWF6JW6JITjLUIySNItQliVxsH6v*cYbnNSHZsMfcydYr8SrE9yY7HRjavMAlyyIjhuK*tzszj9ew-uHrN854a3bkfEE1uBp9od833cV6Lra4taYzglXlsueo6Tk2EptLJL6qW8h2gI9yN7oVnYdKItoUAOnoO3z62-aUlB5sk4qYFwBNTYzoD9015odmFYyJ1z-M2yr7uO4nSBW8xisNpua1NlG0SQwmiTaMMpeLWzDjojRs-cMep7natDTrL*TI2fcjDjwA7Twlws-3aPYOkKZDVH26F69THtShE57woUlmpSBqw9czP*k65*9IfCuq0jiJElQGi69Szn8DPebmKXDWATt6vxEWduea7*sLy-Lt*1bcbctGhgZk78A5S7dyQ',
      method: 'GET',
      type: 'redirect',
    },
  },
}
export const PostPaymentsKlarnaExample = {
  summary: 'Make a Klarna payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    paymentMethod: { type: 'klarna' },
    amount: { currency: 'SEK', value: 1000 },
    shopperLocale: 'en_US',
    countryCode: 'SE',
    telephoneNumber: '+46 840 839 298',
    shopperEmail: 'youremail@email.com',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_UNIQUE_SHOPPER_ID_IOfW3k9G2PvXFu2j',
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    returnUrl: 'https://www.your-company.example.com/...',
    lineItems: [
      {
        quantity: 1,
        amountExcludingTax: 331,
        taxPercentage: 2100,
        description: 'Shoes',
        id: 'Item #1',
        taxAmount: 69,
        amountIncludingTax: 400,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
      {
        quantity: 2,
        amountExcludingTax: 248,
        taxPercentage: 2100,
        description: 'Socks',
        id: 'Item #2',
        taxAmount: 52,
        amountIncludingTax: 300,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
    ],
  },
}
export const PostPaymentsOnDemandTopUpFromTransferInstrumentExample = {
  summary: 'Top up your balance account on-demand from your transfer instrument',
  value: {
    paymentMethod: {
      type: 'sepadirectdebit',
      transferInstrumentId: 'SE00000000000000000000001',
      iban: 'IBAN_OF_TRANSFER_INSTRUMENT',
      ownerName: 'John Smith',
    },
    amount: { value: 10000, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 10000 },
        type: 'TopUp',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the top-up.',
        description: 'Your description for the top-up.',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the transaction fees.',
        description: 'Your description for the transaction fees.',
      },
    ],
  },
}
export const PostPaymentsOnDemandTopUpFromTransferInstrument200Example = {
  summary: 'Successful top-up to your balance account from your transfer instrument',
  value: {
    additionalData: {
      'sepadirectdebit.dateOfSignature': '2024-05-02',
      'sepadirectdebit.mandateId': 'FJM726V375BV9D82',
      'sepadirectdebit.sequenceType': 'Recurring',
    },
    pspReference: 'QFQTPCQ8HXSKGK82',
    resultCode: 'Authorised',
  },
}
export const PostPaymentsOnDemandTopUpVisaExample = {
  summary: 'Top up your balance account on-demand using a Visa credit card',
  value: {
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    amount: { value: 10000, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 10000 },
        type: 'TopUp',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the top-up.',
        description: 'Your description for the top-up.',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the transaction fees.',
        description: 'Your description for the transaction fees.',
      },
    ],
  },
}
export const PostPaymentsOnDemandTopUpVisa200Example = {
  summary: 'Successful top-up to your balance account using a Visa credit card',
  value: {
    additionalData: {
      cardBin: '411111',
      cardHolderName: 'John Smith',
      cardIssuingCountry: 'NL',
      cardIssuingCurrency: 'EUR',
      cardPaymentMethod: 'visa',
      cardProductId: 'A',
      cardSummary: '1111',
      issuerBin: '41111111',
    },
    pspReference: 'WNV97K8PPLC52VT5',
    resultCode: 'Authorised',
  },
}
export const PostPaymentsOneclickSecuredfieldsExample = {
  summary: 'Make a one-click payment with a token and CVV',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      storedPaymentMethodId: '8416038790273850',
      encryptedSecurityCode: 'adyenjs_0_1_18$MT6ppy0FAMVMLH...',
    },
    shopperReference: 'YOUR_UNIQUE_SHOPPER_ID_6738oneoff',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperInteraction: 'ContAuth',
    recurringProcessingModel: 'CardOnFile',
  },
}
export const PostPaymentsPaymentPspReferenceAmountUpdatesAmountUpdateExample = {
  summary: 'Update the amount of an authorized payment',
  description: 'Example request to update the amount of a payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 2500 },
    reference: 'YOUR_UNIQUE_REFERENCE',
  },
}
export const PostPaymentsPaymentPspReferenceAmountUpdatesAmountUpdate201Example = {
  summary: 'Amount update requested',
  description: 'Example response when an amount update was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { currency: 'EUR', value: 2500 },
  },
}
export const PostPaymentsPaymentPspReferenceCancelsCancelWithPspReferenceExample = {
  summary: 'Cancel payment using a PSP reference',
  description: 'Example cancel request with a PSP reference',
  value: { reference: 'YOUR_UNIQUE_REFERENCE', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostPaymentsPaymentPspReferenceCancelsCancelWithPspReference201Example = {
  summary: 'Refund requested',
  description: 'Example response when a refund was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
  },
}
export const PostPaymentsPaymentPspReferenceCapturesCaptureExample = {
  summary: 'Capture an authorized payment',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'EUR' },
  },
}
export const PostPaymentsPaymentPspReferenceCapturesCapture201Example = {
  summary: 'Capture requested',
  description: 'Example response when a capture was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'EUR' },
  },
}
export const PostPaymentsPaymentPspReferenceCapturesSplitBalanceplatformExample = {
  summary: 'Capture and split an authorized payment between balance accounts',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'USD' },
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      targetAccount: 'BA00000000000000000000001',
      costAllocationAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 1500 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 500 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
}
export const PostPaymentsPaymentPspReferenceCapturesSplitBalanceplatform201Example = {
  summary: 'Capture requested and split between balance accounts',
  description: 'Example response when a capture was requested and split between balance accounts',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'USD' },
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      costAllocationAccount: 'BA00000000000000000000001',
      targetAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 1500 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 500 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
}
export const PostPaymentsPaymentPspReferenceCapturesSplitClassicExample = {
  summary: 'Capture and split an authorized payment in the Classic Platforms integration',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'USD' },
    splits: [
      {
        account: '8816080397613514',
        amount: { value: 1500 },
        reference: 'Your reference for the sale amount.',
        type: 'MarketPlace',
      },
      {
        amount: { value: 500 },
        reference: 'Your reference for the commission.',
        type: 'Commission',
      },
    ],
  },
}
export const PostPaymentsPaymentPspReferenceCapturesSplitClassic201Example = {
  summary: 'Capture requested and split in the Classic Platforms integration',
  description: 'Example response when a capture was requested in the Classic Platforms integration',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'USD' },
    splits: [
      {
        account: '8816080397613514',
        amount: { value: 1500 },
        reference: 'Your reference for the sale amount.',
        type: 'MarketPlace',
      },
      {
        amount: { value: 500 },
        reference: 'Your reference for the commission.',
        type: 'Commission',
      },
    ],
  },
}
export const PostPaymentsPaymentPspReferenceRefundsRefundExample = {
  summary: 'Refund a payment',
  description: 'Example refund request',
  value: {
    amount: { currency: 'EUR', value: 2500 },
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsPaymentPspReferenceRefundsRefund201Example = {
  summary: 'Refund requested',
  description: 'Example response when a refund was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { currency: 'EUR', value: 2500 },
  },
}
export const PostPaymentsPaymentPspReferenceReversalsReversalExample = {
  summary: 'Reverse (cancel or refund) a payment',
  description: 'Example request to reverse a payment',
  value: { reference: 'YOUR_UNIQUE_REFERENCE', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostPaymentsPaymentPspReferenceReversalsReversal201Example = {
  summary: 'Payment reversal requested',
  description: 'Example response when a payment reversal was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
  },
}
export const PostPaymentsSplitBalanceplatformExample = {
  summary: 'Split a payment between balance accounts',
  value: {
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    amount: { value: 40000, currency: 'USD' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      targetAccount: 'BA00000000000000000000001',
      costAllocationAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 39600 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 400 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
}
export const PostPaymentsSplitBalanceplatform200Example = {
  summary: 'Payment split between balance accounts',
  value: {
    additionalData: {
      refusalReasonRaw: 'AUTHORISED',
      eci: 'N/A',
      acquirerAccountCode: 'YOUR_ACQUIRER_ACCOUNT',
      xid: 'N/A',
      threeDAuthenticated: 'false',
      paymentMethodVariant: 'visa',
      issuerBin: '41111111',
      payoutEligible: 'Y',
      fraudManualReview: 'false',
      threeDOffered: 'false',
      threeDOfferedResponse: 'N/A',
      authorisationMid: '50',
      fundsAvailability: 'I',
      authorisedAmountCurrency: 'USD',
      threeDAuthenticatedResponse: 'N/A',
      avsResultRaw: '5',
      'retry.attempt1.rawResponse': 'AUTHORISED',
      paymentMethod: 'visa',
      avsResult: '5 No AVS data provided',
      cardSummary: '1111',
      'retry.attempt1.avsResultRaw': '5',
      networkTxReference: '777718270854480',
      expiryDate: '3/2030',
      cavvAlgorithm: 'N/A',
      cardBin: '411111',
      alias: '8915844059375211',
      cvcResultRaw: 'M',
      merchantReference: 'YOUR_ORDER_NUMBER',
      acquirerReference: 'YOUR_ACQUIRER_REFERENCE',
      cardIssuingCountry: 'NL',
      liabilityShift: 'false',
      fraudResultType: 'GREEN',
      authCode: '035450',
      cardHolderName: 'John Smith',
      isCardCommercial: 'unknown',
      PaymentAccountReference: '6006491286999921374...',
      'retry.attempt1.acquirerAccount': 'YOUR_ACQUIRER_ACCOUNT',
      cardIssuingBank: 'ISSUING_BANK_CUSTOMER',
      'retry.attempt1.acquirer': 'YOUR_ACQUIRER_CODE',
      authorisedAmountValue: '40000',
      issuerCountry: 'NL',
      cvcResult: '1 Matches',
      'retry.attempt1.responseCode': 'Approved',
      aliasType: 'Default',
      'retry.attempt1.shopperInteraction': 'Ecommerce',
      cardPaymentMethod: 'visa',
      acquirerCode: 'YOUR_ACQUIRER_CODE',
    },
    pspReference: 'PPKFQ89R6QRXGN82',
    resultCode: 'Authorised',
    amount: { currency: 'USD', value: 40000 },
    donationToken: '81234567890123456...',
    merchantReference: 'YOUR_ORDER_NUMBER',
  },
}
export const PostPaymentsSplitClassicExample = {
  summary: 'Split a payment in a Classic Platforms integration',
  value: {
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    amount: { value: 6200, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 6000 },
        type: 'MarketPlace',
        account: '151272963',
        reference: '6124145',
        description: 'Porcelain Doll: Eliza (20cm)',
      },
      { amount: { value: 200 }, type: 'Commission', reference: '6124146' },
    ],
  },
}
export const PostPaymentsSubscriptionFirstTransactionExample = {
  summary: 'Tokenize card details for a subscription',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storePaymentMethod: true,
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'Subscription',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostPaymentsSubscriptionFirstTransaction200Example = {
  summary: 'Card details tokenized for a subscription',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '098871',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VD896',
      'tokenization.shopperReference': 'YOUR_SHOPPER_REFERENCE',
      'tokenization.storedPaymentMethodId': 'M5N7TQ4TG5PFWR50',
      'tokenization.store.operationType': 'created',
    },
    pspReference: '993617895199574A',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
}
export const PostPaymentsSubscriptionPaymentExample = {
  summary: 'Make a subscription payment with a token',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'scheme', storedPaymentMethodId: 'M5N7TQ4TG5PFWR50' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperInteraction: 'ContAuth',
    recurringProcessingModel: 'Subscription',
  },
}
export const PostPaypalUpdateOrderAdvancedWithDeliveryExample = {
  summary: 'Update a PayPal order with delivery methods in an Advanced flow integration',
  value: {
    pspReference: 'DZ4DPSHB4WD2WN82',
    paymentData: 'po7XZ...',
    amount: { currency: 'EUR', value: 12000 },
    deliveryMethods: [
      {
        reference: '1',
        description: 'Express Shipping',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 1000 },
        selected: true,
      },
      {
        reference: '2',
        description: 'Standard Ground',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 500 },
        selected: false,
      },
    ],
  },
}
export const PostPaypalUpdateOrderAdvancedWithDelivery200Example = {
  summary: 'Order updated with delivery methods in an Advanced flow integration',
  value: { paymentData: 'po7XZ...', status: 'success' },
}
export const PostPaypalUpdateOrderAdvancedWithoutDeliveryExample = {
  summary: 'Update a PayPal order in an Advanced flow integration',
  value: {
    pspReference: 'HWL5D5BDLSGLNK82',
    paymentData: 'kly45P...',
    amount: { currency: 'EUR', value: 1200 },
  },
}
export const PostPaypalUpdateOrderAdvancedWithoutDelivery200Example = {
  summary: 'Order updated with delivery methods in an Advanced flow integration',
  value: { paymentData: 'kly45P...', status: 'success' },
}
export const PostPaypalUpdateOrderSessionsWithDeliveryExample = {
  summary: 'Update a PayPal order with delivery methods in a Sessions flow integration',
  value: {
    sessionId: 'CS12345679',
    paymentData: 'ey4YZ...',
    amount: { currency: 'EUR', value: 12000 },
    deliveryMethods: [
      {
        reference: '1',
        description: 'Express Shipping',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 1000 },
        selected: true,
      },
      {
        reference: '2',
        description: 'Standard Ground',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 500 },
        selected: false,
      },
    ],
  },
}
export const PostPaypalUpdateOrderSessionsWithDelivery200Example = {
  summary: 'Order updated with delivery methods in a Sessions flow integration',
  value: { paymentData: 'ey4YZ...', status: 'success' },
}
export const PostPaypalUpdateOrderSessionsWithoutDeliveryExample = {
  summary: 'Update a PayPal order in a Sessions flow integration',
  value: {
    sessionId: 'CS12345679',
    paymentData: 'em9YZ...',
    amount: { currency: 'EUR', value: 8700 },
  },
}
export const PostPaypalUpdateOrderSessionsWithoutDelivery200Example = {
  summary: 'Order updated in a Sessions flow integration',
  value: { paymentData: 'em9YZ...', status: 'success' },
}
export const PostSessions00SuccessExample = {
  summary: 'Create a payment session',
  description: 'Example request for creating a payment session',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 100, currency: 'EUR' },
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    reference: 'YOUR_PAYMENT_REFERENCE',
    countryCode: 'NL',
  },
}
export const PostSessions00Success201Example = {
  summary: 'Payment session created Success.',
  description: 'Example response for creating a payment session',
  value: {
    amount: { currency: 'EUR', value: 100 },
    countryCode: 'NL',
    expiresAt: '2022-01-11T13:53:18+01:00',
    id: 'CS451F2AB1ED897A94',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_PAYMENT_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
}
export const PostSessions01KlarnaExample = {
  summary: 'Create a payment session including Klarna fields',
  description:
    'Example request for creating a payment session when Klarna is one of the available payment methods',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    amount: { currency: 'SEK', value: 1000 },
    shopperLocale: 'en_US',
    countryCode: 'SE',
    telephoneNumber: '+46 840 839 298',
    shopperEmail: 'youremail@email.com',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    dateOfBirth: '1996-09-04',
    socialSecurityNumber: '0108',
    returnUrl: 'https://example.org',
    lineItems: [
      {
        quantity: 1,
        amountExcludingTax: 331,
        taxPercentage: 2100,
        description: 'Shoes',
        id: 'Item #1',
        taxAmount: 69,
        amountIncludingTax: 400,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
      {
        quantity: 2,
        amountExcludingTax: 248,
        taxPercentage: 2100,
        description: 'Socks',
        id: 'Item #2',
        taxAmount: 52,
        amountIncludingTax: 300,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
    ],
  },
}
export const PostSessions01Klarna201Example = {
  summary: 'Payment session created for a Klarna payment  Success.',
  description: 'Example ',
  value: {
    amount: { currency: 'SEK', value: 1000 },
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    countryCode: 'SE',
    dateOfBirth: '1996-09-04T02:00:00+02:00',
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    expiresAt: '2022-01-11T13:57:52+01:00',
    id: 'CSC52E9932D39ADAF3',
    lineItems: [
      {
        amountExcludingTax: 331,
        amountIncludingTax: 400,
        description: 'Shoes',
        id: 'Item #1',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
        productUrl: 'URL_TO_PURCHASED_ITEM',
        quantity: 1,
        taxAmount: 69,
        taxPercentage: 2100,
      },
      {
        amountExcludingTax: 248,
        amountIncludingTax: 300,
        description: 'Socks',
        id: 'Item #2',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
        productUrl: 'URL_TO_PURCHASED_ITEM',
        quantity: 2,
        taxAmount: 52,
        taxPercentage: 2100,
      },
    ],
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    returnUrl: 'https://example.org',
    shopperEmail: 'youremail@email.com',
    shopperLocale: 'en_US',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    socialSecurityNumber: '0108',
    telephoneNumber: '+46 840 839 298',
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
}
export const PostSessionsEnableOneClickExample = {
  summary: 'Tokenize card details for one-click payments without asking shopper',
  description:
    'Example request for tokenizing card details for one-click payments without asking shopper',
  value: {
    merchantAccount: 'TestMerchantCheckout',
    amount: { value: 100, currency: 'EUR' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    reference: 'YOUR_PAYMENT_REFERENCE',
    countryCode: 'NL',
    storePaymentMethodMode: 'enabled',
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'CardOnFile',
  },
}
export const PostSessionsEnableOneClick201Example = {
  summary: "Shopper's payment details tokenized",
  description: "Example response for tokenizing the shopper's payment details",
  value: {
    amount: { currency: 'EUR', value: 100 },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    countryCode: 'NL',
    expiresAt: '2022-01-11T13:56:05+01:00',
    id: 'FJM726V375BV9D82',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    recurringProcessingModel: 'CardOnFile',
    reference: 'YOUR_PAYMENT_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    shopperInteraction: 'Ecommerce',
    storePaymentMethod: true,
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
}
export const PostSessionsSplitExample = {
  summary: 'Split a payment between balance accounts',
  value: {
    amount: { value: 40000, currency: 'USD' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 39200 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 400 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        amount: { value: 400 },
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
        type: 'PaymentFee',
      },
    ],
  },
}
export const PostSessionsSplit201Example = {
  summary: 'Payment split between balance accounts',
  value: {
    amount: { currency: 'USD', value: 40000 },
    expiresAt: '2023-06-26T11:01:55+02:00',
    id: 'CSFCBC80570618EF2C',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_NUMBER',
    returnUrl: 'https://your-company.example.com/...',
    shopperLocale: 'en-US',
    splits: [
      {
        account: 'BA00000000000000000000001',
        amount: { value: 39200 },
        description: 'Your description for the sale amount',
        reference: 'Your reference for the sale amount',
        type: 'BalanceAccount',
      },
      {
        amount: { value: 400 },
        description: 'Your description for the commission',
        reference: 'Your reference for the commission',
        type: 'Commission',
      },
      {
        amount: { value: 400 },
        account: 'BA00000000000000000000001',
        description: 'Your description for the fees',
        reference: 'Your reference for the fees',
        type: 'PaymentFee',
      },
    ],
    mode: 'embedded',
    sessionData: 'Ab02b4c0!BQABAgCjTErwAztqXSFTiZtxZMjRLYkoGbPkmvCvDX1',
  },
}
export const PostStoredPaymentMethodsEncryptedCardDetailsExample = {
  summary: 'Store encrypted card details for subscription payments',
  description: 'Example request for storing encrypted card details for subscription payments',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
      holderName: 'John Smith',
    },
    recurringProcessingModel: 'Subscription',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
  },
}
export const PostStoredPaymentMethodsEncryptedCardDetails201Example = {
  summary: 'Card details stored',
  description: 'Example for a successful response to store encrypted card details',
  value: {
    expiryMonth: '03',
    expiryYear: '2030',
    holderName: 'John Smith',
    id: 'KHQC5N7G84BLNK43',
    lastFour: '1111',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    type: 'scheme',
  },
}
export const PostStoredPaymentMethodsUnencryptedCardDetailsExample = {
  summary: 'Store unencrypted card details for subscription payments',
  description: 'Example request for storing encrypted card details for subscription payments',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    recurringProcessingModel: 'Subscription',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
  },
}
export const PostStoredPaymentMethodsUnencryptedCardDetails201Example = {
  summary: 'Card details stored',
  description: 'Example for a successful response to store unencrypted card details',
  value: {
    expiryMonth: '03',
    expiryYear: '2030',
    holderName: 'John Smith',
    id: 'KHQC5N7G84BLNK43',
    lastFour: '1111',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    type: 'scheme',
  },
}
