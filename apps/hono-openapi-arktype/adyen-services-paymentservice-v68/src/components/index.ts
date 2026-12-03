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

export const AdditionalDataLevel23Schema = type({
  'enhancedSchemeData.customerReference?': type('string').describe(
    'The reference number to identify the customer and their order. \n* Encoding: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.destinationCountryCode?': type('string').describe(
    'The three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Fixed length: 3 characters',
  ),
  'enhancedSchemeData.destinationPostalCode?': type('string').describe(
    'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
  ),
  'enhancedSchemeData.destinationStateProvinceCode?': type('string').describe(
    'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.',
  ),
  'enhancedSchemeData.dutyAmount?': type('string').describe(
    'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
  ),
  'enhancedSchemeData.freightAmount?': type('string').describe(
    'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].commodityCode?': type('string').describe(
    'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].description?': type('string').describe(
    'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not be blank.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].discountAmount?': type('string').describe(
    'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].productCode?': type('string').describe(
    "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.",
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].quantity?': type('string').describe(
    'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not start with a space or be all spaces.',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].totalAmount?': type('string').describe(
    'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes). See [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* For example, 2000 means USD 20.00.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].unitOfMeasure?': type('string').describe(
    'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.itemDetailLine[itemNr].unitPrice?': type('string').describe(
    'The unit price in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not be all zeros.',
  ),
  'enhancedSchemeData.orderDate?': type('string').describe(
    'The order date.\n* Format: `ddMMyy`\n* Encoding: ASCII\n* Max length: 6 characters',
  ),
  'enhancedSchemeData.shipFromPostalCode?': type('string').describe(
    'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
  ),
  'enhancedSchemeData.totalTaxAmount?': type('string').describe(
    'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes). \n* For example, 2000 means USD 20.00.\n* Encoding: Numeric \n* Max length: 12 characters \n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataLevel23' })

export type AdditionalDataLevel23 = typeof AdditionalDataLevel23Schema.infer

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

export const AdditionalDataModificationsSchema = type({
  'installmentPaymentData.selectedInstallmentOption?': type('string').describe(
    'This is the installment option selected by the shopper. It is required only if specified by the user.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataModifications' })

export type AdditionalDataModifications = typeof AdditionalDataModificationsSchema.infer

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

export const AdditionalDataTemporaryServicesSchema = type({
  'enhancedSchemeData.customerReference?': type('string').describe(
    'The customer code, if supplied by a customer.\n* Encoding: ASCII\n* maxLength: 25',
  ),
  'enhancedSchemeData.employeeName?': type('string').describe(
    'The name or ID of the person working in a temporary capacity.\n* maxLength: 40.  \n* Must not be all spaces. \n*Must not be all zeros.',
  ),
  'enhancedSchemeData.jobDescription?': type('string').describe(
    'The job description of the person working in a temporary capacity.\n* maxLength: 40 \n* Must not be all spaces. \n*Must not be all zeros.',
  ),
  'enhancedSchemeData.regularHoursRate?': type('string').describe(
    'The amount paid for regular hours worked, [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
  ),
  'enhancedSchemeData.regularHoursWorked?': type('string').describe(
    'The hours worked.\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
  ),
  'enhancedSchemeData.requestName?': type('string').describe(
    'The name of the person requesting temporary services.\n* maxLength: 40\n* Must not be all zeros\n* Must not be all spaces',
  ),
  'enhancedSchemeData.tempStartDate?': type('string').describe(
    'The billing period start date.\n* Format: ddMMyy\n* maxLength: 6',
  ),
  'enhancedSchemeData.tempWeekEnding?': type('string').describe(
    'The billing period end date.\n* Format: ddMMyy\n* maxLength: 6',
  ),
  'enhancedSchemeData.totalTaxAmount?': type('string').describe(
    'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). For example, 2000 means USD 20.00\n* maxLength: 12',
  ),
  '+': 'reject',
}).configure({ ref: 'AdditionalDataTemporaryServices' })

export type AdditionalDataTemporaryServices = typeof AdditionalDataTemporaryServicesSchema.infer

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
    "'deductAccordingToSplitRatio' | 'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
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

export const AdjustAuthorisationRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  modificationAmount: AmountSchema.describe(
    'The currency and value of the new total amount in minor units. For example, to increase the amount, the value is the sum of the pre-authorized amount and the additional amount.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  originalReference: type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdjustAuthorisationRequest' })

export type AdjustAuthorisationRequest = typeof AdjustAuthorisationRequestSchema.infer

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

export const AuthenticationResultRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which the authentication was processed.',
  ),
  pspReference: type('string').describe('The pspReference identifier for the transaction.'),
  '+': 'reject',
}).configure({ ref: 'AuthenticationResultRequest' })

export type AuthenticationResultRequest = typeof AuthenticationResultRequestSchema.infer

export const ThreeDS1ResultSchema = type({
  'cavv?': type('string').describe('The cardholder authentication value (base64 encoded).'),
  'cavvAlgorithm?': type('string').describe('The CAVV algorithm used.'),
  'eci?': type('string').describe('3D Secure Electronic Commerce Indicator (ECI).'),
  'threeDAuthenticatedResponse?': type('string').describe(
    'The authentication response from the ACS.',
  ),
  'threeDOfferedResponse?': type('string').describe('Whether 3D Secure was offered or not.'),
  'xid?': type('string').describe(
    'A unique transaction identifier generated by the MPI on behalf of the merchant to identify the 3D Secure transaction, in `Base64` encoding.',
  ),
  '+': 'reject',
}).configure({ ref: 'ThreeDS1Result' })

export type ThreeDS1Result = typeof ThreeDS1ResultSchema.infer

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

export const AuthenticationResultResponseSchema = type({
  'threeDS1Result?': ThreeDS1ResultSchema.describe('The result of the 3D Secure authentication.'),
  'threeDS2Result?': ThreeDS2ResultSchema.describe('The result of the 3D Secure 2 authentication.'),
  '+': 'reject',
}).configure({ ref: 'AuthenticationResultResponse' })

export type AuthenticationResultResponse = typeof AuthenticationResultResponseSchema.infer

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

export const CancelOrRefundRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  originalReference: type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'CancelOrRefundRequest' })

export type CancelOrRefundRequest = typeof CancelOrRefundRequestSchema.infer

export const CancelRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  originalReference: type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'CancelRequest' })

export type CancelRequest = typeof CancelRequestSchema.infer

export const CaptureRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  modificationAmount: AmountSchema.describe(
    'The amount that needs to be captured. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  originalReference: type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'CaptureRequest' })

export type CaptureRequest = typeof CaptureRequestSchema.infer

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

export const DonationRequestSchema = type({
  donationAccount: type('string').describe('The Adyen account name of the charity.'),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  modificationAmount: AmountSchema.describe(
    'The amount to be donated.The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'originalReference?': type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  '+': 'reject',
}).configure({ ref: 'DonationRequest' })

export type DonationRequest = typeof DonationRequestSchema.infer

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

export const FundDestinationSchema = type({
  'IBAN?': type('string').describe('Bank Account Number of the recipient'),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'a map of name/value pairs for passing in additional/industry-specific data',
  ),
  'billingAddress?': AddressSchema.describe('The address where to send the invoice.'),
  'card?': CardSchema.describe(
    'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
  ),
  'selectedRecurringDetailReference?': type('string').describe(
    'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
  ),
  'shopperEmail?': type('string').describe('the email address of the person'),
  'shopperName?': NameSchema.describe('the name of the person'),
  'shopperReference?': type('string').describe(
    'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
  ),
  'subMerchant?': SubMerchantSchema.describe(
    'Required for Back-to-Back/ purchase driven load in Wallet transactions.\nContains the final merchant who will be receiving the money, also known as subMerchant, information.',
  ),
  'telephoneNumber?': type('string').describe('the telephone number of the person'),
  'walletPurpose?': type('string').describe('The purpose of a digital wallet transaction.'),
  '+': 'reject',
}).configure({ ref: 'FundDestination' })

export type FundDestination = typeof FundDestinationSchema.infer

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
    'The frequency with which a shopper should be charged.\n\nPossible values: **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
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

export const ModificationResultSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular modification response.',
  ),
  pspReference: type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  response: type(
    "'[capture-received]' | '[cancel-received]' | '[refund-received]' | '[cancelOrRefund-received]' | '[adjustAuthorisation-received]' | '[donation-received]' | '[technical-cancel-received]' | '[voidPendingRefund-received]' | 'Authorised' | 'Refused' | 'Error'",
  ).describe('Indicates if the modification request has been received for processing.'),
  '+': 'reject',
}).configure({ ref: 'ModificationResult' })

export type ModificationResult = typeof ModificationResultSchema.infer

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

export const SecureRemoteCommerceCheckoutDataSchema = type({
  'checkoutPayload?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('The Secure Remote Commerce checkout payload to process the payment with.'),
  'correlationId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'This is the unique identifier generated by SRC system to track and link SRC messages. Available within the present checkout session (e.g. received in an earlier API response during the present session).',
    ),
  'cvc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The [card verification code](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#card-security-code-cvc-cvv-cid).',
    ),
  'digitalCardId?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'mc'.",
    ),
  'scheme?': type("'mc' | 'visa'").describe('The Secure Remote Commerce scheme.'),
  'tokenReference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'visa'.",
    ),
  '+': 'reject',
}).configure({ ref: 'SecureRemoteCommerceCheckoutData' })

export type SecureRemoteCommerceCheckoutData = typeof SecureRemoteCommerceCheckoutDataSchema.infer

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
  'bankAccount?': BankAccountSchema.describe(
    'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
  ),
  'captureDelayHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The delay between the authorisation and scheduled auto-capture, specified in hours.'),
  'card?': CardSchema.describe(
    'A container for card data.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
  ),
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
  'entityType?': type("'NaturalPerson' | 'CompanyName'").describe(
    'The type of the entity the payment is processed for.',
  ),
  'fraudOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
  ),
  'fundDestination?': FundDestinationSchema.describe('the person or entity receiving the money'),
  'fundSource?': FundSourceSchema.describe('The person or entity funding the money.'),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").describe(
    'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
  ),
  'installments?': InstallmentsSchema.describe(
    'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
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
  'merchantOrderReference?': type('string').describe(
    'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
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
  'nationality?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe("The two-character country code of the shopper's nationality."),
  'orderReference?': type('string').describe(
    'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'recurring?': RecurringSchema.describe(
    'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'secureRemoteCommerceCheckoutData?': SecureRemoteCommerceCheckoutDataSchema.describe(
    'Checkout data for a Secure Remote Commerce payment.',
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
  'storeClickToPayProfile?': type('boolean').describe(
    "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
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
}).configure({ ref: 'PaymentRequest' })

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const PaymentRequest3dSchema = type({
  'accountInfo?': AccountInfoSchema.describe(
    'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
  ),
  'additionalAmount?': AmountSchema.describe(
    'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
  ),
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
  ),
  'amount?': AmountSchema.describe(
    'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
  ),
  'applicationInfo?': ApplicationInfoSchema.describe(
    'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
  ),
  'billingAddress?': AddressSchema.describe(
    'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
  ),
  'browserInfo?': BrowserInfoSchema.describe(
    "The shopper's browser information.\n> You do not need to include `browserInfo` in `/authorise3d`.\n> This endpoint continues a 3D Secure 1 payment and does not initiate 3D Secure 2.\n>\n> To initiate a browser-based 3D Secure 2 payment, include complete `browserInfo` in the initial `/authorise` request.",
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
  md: type('string').describe('The payment session identifier returned by the card issuer.'),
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
  paResponse: type('string').describe(
    'Payment authorisation response returned by the card issuer. The `paResponse` field holds the PaRes value received from the card issuer.',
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
}).configure({ ref: 'PaymentRequest3d' })

export type PaymentRequest3d = typeof PaymentRequest3dSchema.infer

export const PaymentRequest3ds2Schema = type({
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
    "The shopper's browser information.\n> Complete `browserInfo` is required in the `/authorise` request that initiates a browser-based 3D Secure 2 payment.\n>\n> You do not need to include `browserInfo` when you continue the payment through `/authorise3ds2`:\n>* After the device fingerprint, send the `threeDS2Token` and the `threeDS2RequestData.threeDSCompInd` fingerprint completion indicator.\n>* After the shopper completes the challenge, send the `threeDS2Token` and the `threeDS2Result`.",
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
  'recurring?': RecurringSchema.describe(
    'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
  ),
  'recurringProcessingModel?': type(
    "'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'",
  ).describe(
    "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
  ),
  reference: type('string').describe(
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
  'threeDS2Result?': ThreeDS2ResultSchema.describe(
    'The ThreeDS2Result that was returned in the final CRes.',
  ),
  'threeDS2Token?': type('string').describe(
    'The ThreeDS2Token that was returned in the /authorise call.',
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
}).configure({ ref: 'PaymentRequest3ds2' })

export type PaymentRequest3ds2 = typeof PaymentRequest3ds2Schema.infer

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

export const PaymentResultSchema = type({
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
}).configure({ ref: 'PaymentResult' })

export type PaymentResult = typeof PaymentResultSchema.infer

export const RefundRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  modificationAmount: AmountSchema.describe(
    'The amount that needs to be refunded. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  originalReference: type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'RefundRequest' })

export type RefundRequest = typeof RefundRequestSchema.infer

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

export const TechnicalCancelRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'modificationAmount?': AmountSchema.describe(
    'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  originalMerchantReference: type('string').describe('The original merchant reference to cancel.'),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'TechnicalCancelRequest' })

export type TechnicalCancelRequest = typeof TechnicalCancelRequestSchema.infer

export const ThreeDS2ResultRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  pspReference: type('string').describe('The pspReference returned in the /authorise call.'),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2ResultRequest' })

export type ThreeDS2ResultRequest = typeof ThreeDS2ResultRequestSchema.infer

export const ThreeDS2ResultResponseSchema = type({
  'threeDS2Result?': ThreeDS2ResultSchema.describe('The result of the 3D Secure 2 authentication.'),
  '+': 'reject',
}).configure({ ref: 'ThreeDS2ResultResponse' })

export type ThreeDS2ResultResponse = typeof ThreeDS2ResultResponseSchema.infer

export const VoidPendingRefundRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  merchantAccount: type('string').describe(
    'The merchant account that is used to process the payment.',
  ),
  'modificationAmount?': AmountSchema.describe(
    'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
  ),
  'mpiData?': ThreeDSecureDataSchema.describe(
    'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
  ),
  'originalMerchantReference?': type('string').describe(
    'The original merchant reference to cancel.',
  ),
  'originalReference?': type('string').describe(
    'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
  ),
  'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
    'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
  ),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'splits?': type(SplitSchema)
    .array()
    .describe(
      'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
    ),
  'tenderReference?': type('string').describe(
    'The transaction reference provided by the PED. For point-of-sale integrations only.',
  ),
  'uniqueTerminalId?': type('string').describe(
    'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
  ),
  '+': 'reject',
}).configure({ ref: 'VoidPendingRefundRequest' })

export type VoidPendingRefundRequest = typeof VoidPendingRefundRequestSchema.infer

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
export const PostAdjustAuthorisationAdjustAuthorisationExample = {
  summary: 'Increases or decreases the authorised amount',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { currency: 'USD', value: 1700 },
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAdjustAuthorisationAdjustAuthorisation200Example = {
  summary: "Example response for request 'adjustAuthorisation'",
  value: { pspReference: '851617892360718D', response: '[adjustAuthorisation-received]' },
}
export const PostAuthoriseAuthorise3dSecure2Example = {
  summary: 'Make a card payment with 3D Secure 2 native authentication',
  value: {
    amount: { currency: 'USD', value: 1500 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE_NUMBER',
    threeDS2RequestData: {
      deviceChannel: 'browser',
      notificationURL: 'https://www.example.com/YOUR_3DS_NOTIFICATION_URL',
    },
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'en',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: false,
    },
    billingAddress: {
      country: 'US',
      city: 'New York',
      street: 'Redwood Block',
      houseNumberOrName: '37C',
      stateOrProvince: 'NY',
      postalCode: '10039',
    },
    accountInfo: { accountCreationDate: '2019-01-17T13:42:40+01:00' },
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
    card: {
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      number: '4917610000000000',
    },
  },
}
export const PostAuthoriseAuthorise3dsecureExample = {
  summary: 'Initiate a 3D Secure payment',
  value: {
    amount: { value: 1500, currency: 'EUR' },
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'en',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: false,
    },
    card: {
      number: '5212345678901234',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthoriseAuthoriseCardExample = {
  summary: 'Authorise a card payment',
  value: {
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    amount: { value: 1500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthoriseAuthoriseRecurringcontauthExample = {
  summary: 'Authorise a recurring payment',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: 'LATEST',
    recurring: { contract: 'RECURRING' },
    shopperInteraction: 'ContAuth',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthoriseAuthoriseRecurringoneclickExample = {
  summary: 'Authorise a one-click payment',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    card: { cvc: '737' },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: 'LATEST',
    recurring: { contract: 'ONECLICK' },
    shopperInteraction: 'Ecommerce',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthoriseAuthoriseRecurringstoreExample = {
  summary: 'Store card details for recurring payments',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    recurring: { contract: 'RECURRING' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthoriseAuthoriseSplitExample = {
  summary: 'Split a payment between a sub-merchant and a platform account',
  value: {
    card: {
      number: '4111111111111111',
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    amount: { value: 6200, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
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
export const PostAuthorise3dAuthorise3dExample = {
  summary: 'Complete a 3D Secure payment',
  value: {
    md: '31h..........vOXek7w',
    paResponse: 'eNqtmF........wGVA4Ch',
    shopperIP: '61.294.12.12',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostAuthorise3ds2Authorise3ds2Example = {
  summary: 'Submit 3D Secure 2 authentication data to the issuer',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_ORDER_NUMBER',
    threeDS2RequestData: { deviceChannel: 'app', threeDSCompInd: 'Y' },
    threeDS2Token: '— - BINARY DATA - -',
  },
}
export const PostCancelCancelExample = {
  summary: 'Cancel an authorised payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostCancelOrRefundCancelOrRefundExample = {
  summary: 'Cancel or refund a payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostCancelOrRefundCancelOrRefund200Example = {
  summary: "Example response for request 'cancelOrRefund'",
  value: { pspReference: '851617892359708H', response: '[cancelOrRefund-received]' },
}
export const PostCaptureCaptureExample = {
  summary: 'Capture an authorised payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostCaptureCapture200Example = {
  summary: "Example response for request 'capture'",
  value: { pspReference: '861617892359057J', response: '[capture-received]' },
}
export const PostDonateDonateExample = {
  summary: 'Create a payment for the specified donation',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_DONATION_REFERENCE',
    donationAccount: 'AdyenGivingDemo',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostGetAuthenticationResultGetAuthenticationResultExample = {
  summary: 'Retrieve the authentication result after doing a 3D Secure authentication only',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', pspReference: '9935272408535455' },
}
export const PostRefundRefundExample = {
  summary: 'Refund a captured payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostRefundRefund200Example = {
  summary: "Example response for request 'refund'",
  value: { pspReference: '861617892360059B', response: '[refund-received]' },
}
export const PostRetrieve3ds2ResultRetrieve3ds2ResultExample = {
  summary: 'Retrieve authentication details after doing a 3D Secure 2 authentication only',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', pspReference: '9935272408535455' },
}
export const PostTechnicalCancelTechnicalCancelExample = {
  summary: 'Cancel a payment without a PSP reference',
  value: {
    originalMerchantReference: 'YOUR_MERCHANT_REFERENCE',
    reference: 'YOUR_MODIFICATION_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostTechnicalCancelTechnicalCancel200Example = {
  summary: "Example response for request 'technicalCancel'",
  value: { pspReference: '881617892361436J', response: '[technical-cancel-received]' },
}
export const PostVoidPendingRefundVoidpendingrefundPspreferenceExample = {
  summary: 'Cancel a POS refund request with PSP reference before it has been completed',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9914748988390044' },
}
export const PostVoidPendingRefundVoidpendingrefundPspreference200Example = {
  summary: "Example response for request 'voidpendingrefund-pspreference'",
  value: { pspReference: '861617892360062F', response: '[voidPendingRefund-received]' },
}
export const PostVoidPendingRefundVoidpendingrefundTenderreferenceExample = {
  summary: 'Cancels a POS refund request with tender reference before it has been completed',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    tenderReference: '5Iw8001176969533005',
    uniqueTerminalId: 'VX820-123456789',
  },
}
export const PostVoidPendingRefundVoidpendingrefundTenderreference200Example = {
  summary: "Example response for request 'voidpendingrefund-tenderreference'",
  value: { pspReference: '881617892360409G', response: '[voidPendingRefund-received]' },
}
