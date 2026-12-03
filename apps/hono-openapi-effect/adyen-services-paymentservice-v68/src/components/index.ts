import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accountAgeIndicator: Schema.optionalKey(
      Schema.Literals([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ]).annotate({
        description:
          "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      }),
    ),
    accountChangeDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: "Date when the shopper's account was last changed." }),
    ),
    accountChangeIndicator: Schema.optionalKey(
      Schema.Literals([
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ]).annotate({
        description:
          "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      }),
    ),
    accountCreationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: "Date when the shopper's account was created." }),
    ),
    accountType: Schema.optionalKey(
      Schema.Literals(['notApplicable', 'credit', 'debit']).annotate({
        description:
          'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
      }),
    ),
    addCardAttemptsDay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of attempts the shopper tried to add a card to their account in the last day.',
      }),
    ),
    deliveryAddressUsageDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date the selected delivery address was first used.' }),
    ),
    deliveryAddressUsageIndicator: Schema.optionalKey(
      Schema.Literals([
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ]).annotate({
        description:
          'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
      }),
    ),
    homePhone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Shopper's home phone number (including the country code).",
        jsonSchemaDeprecated: true,
      }),
    ),
    mobilePhone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Shopper's mobile phone number (including the country code).",
        jsonSchemaDeprecated: true,
      }),
    ),
    passwordChangeDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when the shopper last changed their password.' }),
    ),
    passwordChangeIndicator: Schema.optionalKey(
      Schema.Literals([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ]).annotate({
        description:
          'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
      }),
    ),
    pastTransactionsDay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
      }),
    ),
    pastTransactionsYear: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past year.',
      }),
    ),
    paymentAccountAge: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: "Date this payment method was added to the shopper's account." }),
    ),
    paymentAccountIndicator: Schema.optionalKey(
      Schema.Literals([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ]).annotate({
        description:
          "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      }),
    ),
    purchasesLast6Months: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of successful purchases in the last six months.',
      }),
    ),
    suspiciousActivity: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether suspicious activity was recorded on this account.',
      }),
    ),
    workPhone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Shopper's work phone number (including the country code).",
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountAgeIndicator',
          'accountChangeDate',
          'accountChangeIndicator',
          'accountCreationDate',
          'accountType',
          'addCardAttemptsDay',
          'deliveryAddressUsageDate',
          'deliveryAddressUsageIndicator',
          'homePhone',
          'mobilePhone',
          'passwordChangeDate',
          'passwordChangeIndicator',
          'pastTransactionsDay',
          'pastTransactionsYear',
          'paymentAccountAge',
          'paymentAccountIndicator',
          'purchasesLast6Months',
          'suspiciousActivity',
          'workPhone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountInfo' })

export type AccountInfo = Schema.Schema.Type<typeof AccountInfoSchema>

export const AcctInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    chAccAgeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05']).annotate({
        description:
          'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      }),
    ),
    chAccChange: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccChangeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04']).annotate({
        description:
          'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      }),
    ),
    chAccPwChange: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccPwChangeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05']).annotate({
        description:
          'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      }),
    ),
    chAccString: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    nbPurchaseAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
      }),
    ),
    paymentAccAge: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    paymentAccInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05']).annotate({
        description:
          'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      }),
    ),
    provisionAttemptsDay: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
      }),
    ),
    shipAddressUsage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    shipAddressUsageInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04']).annotate({
        description:
          'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      }),
    ),
    shipNameIndicator: Schema.optionalKey(
      Schema.Literals(['01', '02']).annotate({
        description:
          'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
      }),
    ),
    suspiciousAccActivity: Schema.optionalKey(
      Schema.Literals(['01', '02']).annotate({
        description:
          'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
      }),
    ),
    txnActivityDay: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ).annotate({
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
      }),
    ),
    txnActivityYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ).annotate({
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'chAccAgeInd',
          'chAccChange',
          'chAccChangeInd',
          'chAccPwChange',
          'chAccPwChangeInd',
          'chAccString',
          'nbPurchaseAccount',
          'paymentAccAge',
          'paymentAccInd',
          'provisionAttemptsDay',
          'shipAddressUsage',
          'shipAddressUsageInd',
          'shipNameIndicator',
          'suspiciousAccActivity',
          'txnActivityDay',
          'txnActivityYear',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AcctInfo' })

export type AcctInfo = Schema.Schema.Type<typeof AcctInfoSchema>

export const AdditionalData3DSecureSchema = Schema.StructWithRest(
  Schema.Struct({
    allow3DS2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
      }),
    ),
    challengeWindowSize: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05']).annotate({
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
      }),
    ),
    executeThreeD: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
      }),
    ),
    mpiImplementationType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'In case of Secure+, this field must be set to **CUPSecurePlus**.',
      }),
    ),
    scaExemption: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    threeDSVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allow3DS2',
          'challengeWindowSize',
          'executeThreeD',
          'mpiImplementationType',
          'scaExemption',
          'threeDSVersion',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalData3DSecure' })

export type AdditionalData3DSecure = Schema.Schema.Type<typeof AdditionalData3DSecureSchema>

export const AdditionalDataAirlineSchema = Schema.StructWithRest(
  Schema.Struct({
    'airline.agency_invoice_number': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
      }),
    ),
    'airline.agency_plan_name': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.airline_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.airline_designator_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.boarding_fee': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
      }),
    ),
    'airline.computerized_reservation_system': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
      }),
    ),
    'airline.customer_reference_number': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
      }),
    ),
    'airline.document_type': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.flight_date': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.issue_date': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
      }),
    ),
    'airline.leg.carrier_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.class_of_travel': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.date_of_travel': Schema.optionalKey(
      Schema.String.annotate({
        description:
          '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.leg.depart_airport': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.depart_tax': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.destination_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.fare_base_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.flight_number': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.stop_over_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
      }),
    ),
    'airline.passenger.date_of_birth': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
      }),
    ),
    'airline.passenger.first_name': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.last_name': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.phone_number': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
      }),
    ),
    'airline.passenger.traveller_type': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
      }),
    ),
    'airline.passenger_name': Schema.String.annotate({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
    }),
    'airline.ticket_issue_address': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.ticket_number': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
      }),
    ),
    'airline.travel_agency_code': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.travel_agency_name': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'airline.agency_invoice_number',
          'airline.agency_plan_name',
          'airline.airline_code',
          'airline.airline_designator_code',
          'airline.boarding_fee',
          'airline.computerized_reservation_system',
          'airline.customer_reference_number',
          'airline.document_type',
          'airline.flight_date',
          'airline.issue_date',
          'airline.leg.carrier_code',
          'airline.leg.class_of_travel',
          'airline.leg.date_of_travel',
          'airline.leg.depart_airport',
          'airline.leg.depart_tax',
          'airline.leg.destination_code',
          'airline.leg.fare_base_code',
          'airline.leg.flight_number',
          'airline.leg.stop_over_code',
          'airline.passenger.date_of_birth',
          'airline.passenger.first_name',
          'airline.passenger.last_name',
          'airline.passenger.phone_number',
          'airline.passenger.traveller_type',
          'airline.passenger_name',
          'airline.ticket_issue_address',
          'airline.ticket_number',
          'airline.travel_agency_code',
          'airline.travel_agency_name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataAirline' })

export type AdditionalDataAirline = Schema.Schema.Type<typeof AdditionalDataAirlineSchema>

export const AdditionalDataCarRentalSchema = Schema.StructWithRest(
  Schema.Struct({
    'carRental.checkOutDate': Schema.optionalKey(
      Schema.String.annotate({ description: 'The pick-up date.\n* Date format: `yyyyMMdd`' }),
    ),
    'carRental.customerServiceTollFreeNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
      }),
    ),
    'carRental.daysRented': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
      }),
    ),
    'carRental.fuelCharges': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
      }),
    ),
    'carRental.insuranceCharges': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCity': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCountry': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.locationStateProvince': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.noShowIndicator': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
      }),
    ),
    'carRental.oneWayDropOffCharges': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
      }),
    ),
    'carRental.rate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
      }),
    ),
    'carRental.rateIndicator': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
      }),
    ),
    'carRental.rentalAgreementNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.rentalClassId': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.renterName': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCity': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCountry': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.returnDate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
      }),
    ),
    'carRental.returnLocationId': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnStateProvince': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.taxExemptIndicator': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
      }),
    ),
    'travelEntertainmentAuthData.duration': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
      }),
    ),
    'travelEntertainmentAuthData.market': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carRental.checkOutDate',
          'carRental.customerServiceTollFreeNumber',
          'carRental.daysRented',
          'carRental.fuelCharges',
          'carRental.insuranceCharges',
          'carRental.locationCity',
          'carRental.locationCountry',
          'carRental.locationStateProvince',
          'carRental.noShowIndicator',
          'carRental.oneWayDropOffCharges',
          'carRental.rate',
          'carRental.rateIndicator',
          'carRental.rentalAgreementNumber',
          'carRental.rentalClassId',
          'carRental.renterName',
          'carRental.returnCity',
          'carRental.returnCountry',
          'carRental.returnDate',
          'carRental.returnLocationId',
          'carRental.returnStateProvince',
          'carRental.taxExemptIndicator',
          'travelEntertainmentAuthData.duration',
          'travelEntertainmentAuthData.market',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataCarRental' })

export type AdditionalDataCarRental = Schema.Schema.Type<typeof AdditionalDataCarRentalSchema>

export const AdditionalDataCommonSchema = Schema.StructWithRest(
  Schema.Struct({
    RequestedTestAcquirerResponseCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
      }),
    ),
    RequestedTestErrorResponseCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
      }),
    ),
    allowPartialAuth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
      }),
    ),
    authorisationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
      }),
    ),
    autoRescue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
      }),
    ),
    customRoutingFlag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    industryUsage: Schema.optionalKey(
      Schema.Literals(['NoShow', 'DelayedCharge']).annotate({
        description:
          'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
      }),
    ),
    manualCapture: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
      }),
    ),
    maxDaysToRescue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
      }),
    ),
    networkTxReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
    overwriteBrand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
      }),
    ),
    subMerchantCity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
      }),
    ),
    subMerchantCountry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
      }),
    ),
    subMerchantEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    subMerchantID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
      }),
    ),
    subMerchantName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
      }),
    ),
    subMerchantPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
      }),
    ),
    subMerchantPostalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
      }),
    ),
    subMerchantState: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
      }),
    ),
    subMerchantStreet: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
      }),
    ),
    subMerchantTaxId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
      }),
    ),
    transactionLinkId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'RequestedTestAcquirerResponseCode',
          'RequestedTestErrorResponseCode',
          'allowPartialAuth',
          'authorisationType',
          'autoRescue',
          'customRoutingFlag',
          'industryUsage',
          'manualCapture',
          'maxDaysToRescue',
          'networkTxReference',
          'overwriteBrand',
          'subMerchantCity',
          'subMerchantCountry',
          'subMerchantEmail',
          'subMerchantID',
          'subMerchantName',
          'subMerchantPhoneNumber',
          'subMerchantPostalCode',
          'subMerchantState',
          'subMerchantStreet',
          'subMerchantTaxId',
          'transactionLinkId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataCommon' })

export type AdditionalDataCommon = Schema.Schema.Type<typeof AdditionalDataCommonSchema>

export const AdditionalDataLevel23Schema = Schema.StructWithRest(
  Schema.Struct({
    'enhancedSchemeData.customerReference': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference number to identify the customer and their order. \n* Encoding: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.destinationCountryCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Fixed length: 3 characters',
      }),
    ),
    'enhancedSchemeData.destinationPostalCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
      }),
    ),
    'enhancedSchemeData.destinationStateProvinceCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.',
      }),
    ),
    'enhancedSchemeData.dutyAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      }),
    ),
    'enhancedSchemeData.freightAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].commodityCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].description': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not be blank.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].discountAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].productCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.",
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].quantity': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not start with a space or be all spaces.',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].totalAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes). See [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* For example, 2000 means USD 20.00.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].unitOfMeasure': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.itemDetailLine[itemNr].unitPrice': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unit price in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.orderDate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The order date.\n* Format: `ddMMyy`\n* Encoding: ASCII\n* Max length: 6 characters',
      }),
    ),
    'enhancedSchemeData.shipFromPostalCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
      }),
    ),
    'enhancedSchemeData.totalTaxAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes). \n* For example, 2000 means USD 20.00.\n* Encoding: Numeric \n* Max length: 12 characters \n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enhancedSchemeData.customerReference',
          'enhancedSchemeData.destinationCountryCode',
          'enhancedSchemeData.destinationPostalCode',
          'enhancedSchemeData.destinationStateProvinceCode',
          'enhancedSchemeData.dutyAmount',
          'enhancedSchemeData.freightAmount',
          'enhancedSchemeData.itemDetailLine[itemNr].commodityCode',
          'enhancedSchemeData.itemDetailLine[itemNr].description',
          'enhancedSchemeData.itemDetailLine[itemNr].discountAmount',
          'enhancedSchemeData.itemDetailLine[itemNr].productCode',
          'enhancedSchemeData.itemDetailLine[itemNr].quantity',
          'enhancedSchemeData.itemDetailLine[itemNr].totalAmount',
          'enhancedSchemeData.itemDetailLine[itemNr].unitOfMeasure',
          'enhancedSchemeData.itemDetailLine[itemNr].unitPrice',
          'enhancedSchemeData.orderDate',
          'enhancedSchemeData.shipFromPostalCode',
          'enhancedSchemeData.totalTaxAmount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataLevel23' })

export type AdditionalDataLevel23 = Schema.Schema.Type<typeof AdditionalDataLevel23Schema>

export const AdditionalDataLodgingSchema = Schema.StructWithRest(
  Schema.Struct({
    'lodging.SpecialProgramCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
      }),
    ),
    'lodging.checkInDate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.checkOutDate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.customerServiceTollFreeNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
      }),
    ),
    'lodging.fireSafetyActIndicator': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
      }),
    ),
    'lodging.folioCashAdvances': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.folioNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
      }),
    ),
    'lodging.foodBeverageCharges': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.noShowIndicator': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
      }),
    ),
    'lodging.prepaidExpenses': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.propertyPhoneNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
      }),
    ),
    'lodging.room1.numberOfNights': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
      }),
    ),
    'lodging.room1.rate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalRoomTax': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalTax': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'travelEntertainmentAuthData.duration': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
      }),
    ),
    'travelEntertainmentAuthData.market': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'lodging.SpecialProgramCode',
          'lodging.checkInDate',
          'lodging.checkOutDate',
          'lodging.customerServiceTollFreeNumber',
          'lodging.fireSafetyActIndicator',
          'lodging.folioCashAdvances',
          'lodging.folioNumber',
          'lodging.foodBeverageCharges',
          'lodging.noShowIndicator',
          'lodging.prepaidExpenses',
          'lodging.propertyPhoneNumber',
          'lodging.room1.numberOfNights',
          'lodging.room1.rate',
          'lodging.totalRoomTax',
          'lodging.totalTax',
          'travelEntertainmentAuthData.duration',
          'travelEntertainmentAuthData.market',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataLodging' })

export type AdditionalDataLodging = Schema.Schema.Type<typeof AdditionalDataLodgingSchema>

export const AdditionalDataModificationsSchema = Schema.StructWithRest(
  Schema.Struct({
    'installmentPaymentData.selectedInstallmentOption': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the installment option selected by the shopper. It is required only if specified by the user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['installmentPaymentData.selectedInstallmentOption'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataModifications' })

export type AdditionalDataModifications = Schema.Schema.Type<
  typeof AdditionalDataModificationsSchema
>

export const AdditionalDataOpenInvoiceSchema = Schema.StructWithRest(
  Schema.Struct({
    'openinvoicedata.merchantData': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
      }),
    ),
    'openinvoicedata.numberOfLines': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
      }),
    ),
    'openinvoicedata.recipientFirstName': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedata.recipientLastName': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedataLine[itemNr].currencyCode': Schema.optionalKey(
      Schema.String.annotate({ description: 'The three-character ISO currency code.' }),
    ),
    'openinvoicedataLine[itemNr].description': Schema.optionalKey(
      Schema.String.annotate({
        description: 'A text description of the product the invoice line refers to.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemId': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique id for this item. Required for RatePay if the description of each item is not unique.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatAmount': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The VAT due for one item in the invoice line, represented in minor units.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatPercentage': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
      }),
    ),
    'openinvoicedataLine[itemNr].numberOfItems': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The number of units purchased of a specific product.',
      }),
    ),
    'openinvoicedataLine[itemNr].returnShippingCompany': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the shipping company handling the the return shipment.',
      }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingNumber': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tracking number for the return of the shipment.',
      }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingUri': Schema.optionalKey(
      Schema.String.annotate({
        description: 'URI where the customer can track the return of their shipment.',
      }),
    ),
    'openinvoicedataLine[itemNr].shippingCompany': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the shipping company handling the delivery.',
      }),
    ),
    'openinvoicedataLine[itemNr].shippingMethod': Schema.optionalKey(
      Schema.String.annotate({ description: 'Shipping method.' }),
    ),
    'openinvoicedataLine[itemNr].trackingNumber': Schema.optionalKey(
      Schema.String.annotate({ description: 'The tracking number for the shipment.' }),
    ),
    'openinvoicedataLine[itemNr].trackingUri': Schema.optionalKey(
      Schema.String.annotate({ description: 'URI where the customer can track their shipment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'openinvoicedata.merchantData',
          'openinvoicedata.numberOfLines',
          'openinvoicedata.recipientFirstName',
          'openinvoicedata.recipientLastName',
          'openinvoicedataLine[itemNr].currencyCode',
          'openinvoicedataLine[itemNr].description',
          'openinvoicedataLine[itemNr].itemAmount',
          'openinvoicedataLine[itemNr].itemId',
          'openinvoicedataLine[itemNr].itemVatAmount',
          'openinvoicedataLine[itemNr].itemVatPercentage',
          'openinvoicedataLine[itemNr].numberOfItems',
          'openinvoicedataLine[itemNr].returnShippingCompany',
          'openinvoicedataLine[itemNr].returnTrackingNumber',
          'openinvoicedataLine[itemNr].returnTrackingUri',
          'openinvoicedataLine[itemNr].shippingCompany',
          'openinvoicedataLine[itemNr].shippingMethod',
          'openinvoicedataLine[itemNr].trackingNumber',
          'openinvoicedataLine[itemNr].trackingUri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataOpenInvoice' })

export type AdditionalDataOpenInvoice = Schema.Schema.Type<typeof AdditionalDataOpenInvoiceSchema>

export const AdditionalDataOpiSchema = Schema.StructWithRest(
  Schema.Struct({
    'opi.includeTransToken': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opi.includeTransToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AdditionalDataOpi' })

export type AdditionalDataOpi = Schema.Schema.Type<typeof AdditionalDataOpiSchema>

export const AdditionalDataRatepaySchema = Schema.StructWithRest(
  Schema.Struct({
    'ratepay.installmentAmount': Schema.optionalKey(
      Schema.String.annotate({ description: 'Amount the customer has to pay each month.' }),
    ),
    'ratepay.interestRate': Schema.optionalKey(
      Schema.String.annotate({ description: 'Interest rate of this installment.' }),
    ),
    'ratepay.lastInstallmentAmount': Schema.optionalKey(
      Schema.String.annotate({ description: 'Amount of the last installment.' }),
    ),
    'ratepay.paymentFirstday': Schema.optionalKey(
      Schema.String.annotate({ description: 'Calendar day of the first payment.' }),
    ),
    'ratepaydata.deliveryDate': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date the merchant delivered the goods to the customer.',
      }),
    ),
    'ratepaydata.dueDate': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date by which the customer must settle the payment.',
      }),
    ),
    'ratepaydata.invoiceDate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
      }),
    ),
    'ratepaydata.invoiceId': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Identification name or number for the invoice, defined by the merchant.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ratepay.installmentAmount',
          'ratepay.interestRate',
          'ratepay.lastInstallmentAmount',
          'ratepay.paymentFirstday',
          'ratepaydata.deliveryDate',
          'ratepaydata.dueDate',
          'ratepaydata.invoiceDate',
          'ratepaydata.invoiceId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataRatepay' })

export type AdditionalDataRatepay = Schema.Schema.Type<typeof AdditionalDataRatepaySchema>

export const AdditionalDataRetrySchema = Schema.StructWithRest(
  Schema.Struct({
    'retry.chainAttemptNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.orderAttemptNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.skipRetry': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['retry.chainAttemptNumber', 'retry.orderAttemptNumber', 'retry.skipRetry'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataRetry' })

export type AdditionalDataRetry = Schema.Schema.Type<typeof AdditionalDataRetrySchema>

export const AdditionalDataRiskSchema = Schema.StructWithRest(
  Schema.Struct({
    'riskdata.[customFieldName]': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
      }),
    ),
    'riskdata.basket.item[itemNr].amountPerItem': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.basket.item[itemNr].brand': Schema.optionalKey(
      Schema.String.annotate({ description: 'Brand of the item.' }),
    ),
    'riskdata.basket.item[itemNr].category': Schema.optionalKey(
      Schema.String.annotate({ description: 'Category of the item.' }),
    ),
    'riskdata.basket.item[itemNr].color': Schema.optionalKey(
      Schema.String.annotate({ description: 'Color of the item.' }),
    ),
    'riskdata.basket.item[itemNr].currency': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.basket.item[itemNr].itemID': Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the item.' }),
    ),
    'riskdata.basket.item[itemNr].manufacturer': Schema.optionalKey(
      Schema.String.annotate({ description: 'Manufacturer of the item.' }),
    ),
    'riskdata.basket.item[itemNr].productTitle': Schema.optionalKey(
      Schema.String.annotate({
        description: 'A text description of the product the invoice line refers to.',
      }),
    ),
    'riskdata.basket.item[itemNr].quantity': Schema.optionalKey(
      Schema.String.annotate({ description: 'Quantity of the item purchased.' }),
    ),
    'riskdata.basket.item[itemNr].receiverEmail': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    'riskdata.basket.item[itemNr].size': Schema.optionalKey(
      Schema.String.annotate({ description: 'Size of the item.' }),
    ),
    'riskdata.basket.item[itemNr].sku': Schema.optionalKey(
      Schema.String.annotate({
        description: '[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).',
      }),
    ),
    'riskdata.basket.item[itemNr].upc': Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionCode': Schema.optionalKey(
      Schema.String.annotate({ description: 'Code of the promotion.' }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionName': Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the promotion.' }),
    ),
    'riskdata.riskProfileReference': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
      }),
    ),
    'riskdata.skipRisk': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'riskdata.[customFieldName]',
          'riskdata.basket.item[itemNr].amountPerItem',
          'riskdata.basket.item[itemNr].brand',
          'riskdata.basket.item[itemNr].category',
          'riskdata.basket.item[itemNr].color',
          'riskdata.basket.item[itemNr].currency',
          'riskdata.basket.item[itemNr].itemID',
          'riskdata.basket.item[itemNr].manufacturer',
          'riskdata.basket.item[itemNr].productTitle',
          'riskdata.basket.item[itemNr].quantity',
          'riskdata.basket.item[itemNr].receiverEmail',
          'riskdata.basket.item[itemNr].size',
          'riskdata.basket.item[itemNr].sku',
          'riskdata.basket.item[itemNr].upc',
          'riskdata.promotions.promotion[itemNr].promotionCode',
          'riskdata.promotions.promotion[itemNr].promotionDiscountAmount',
          'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency',
          'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage',
          'riskdata.promotions.promotion[itemNr].promotionName',
          'riskdata.riskProfileReference',
          'riskdata.skipRisk',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataRisk' })

export type AdditionalDataRisk = Schema.Schema.Type<typeof AdditionalDataRiskSchema>

export const AdditionalDataRiskStandaloneSchema = Schema.StructWithRest(
  Schema.Struct({
    'PayPal.CountryCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
      }),
    ),
    'PayPal.EmailId': Schema.optionalKey(
      Schema.String.annotate({ description: "Shopper's email." }),
    ),
    'PayPal.FirstName': Schema.optionalKey(
      Schema.String.annotate({ description: "Shopper's first name." }),
    ),
    'PayPal.LastName': Schema.optionalKey(
      Schema.String.annotate({ description: "Shopper's last name." }),
    ),
    'PayPal.PayerId': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    'PayPal.Phone': Schema.optionalKey(
      Schema.String.annotate({ description: "Shopper's phone number." }),
    ),
    'PayPal.ProtectionEligibility': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
      }),
    ),
    'PayPal.TransactionId': Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique transaction ID of the payment.' }),
    ),
    avsResultRaw: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw AVS result received from the acquirer, where available. Example: D',
      }),
    ),
    bin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
      }),
    ),
    cvcResultRaw: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw CVC result received from the acquirer, where available. Example: 1',
      }),
    ),
    riskToken: Schema.optionalKey(
      Schema.String.annotate({
        description: "Unique identifier or token for the shopper's card details.",
      }),
    ),
    threeDAuthenticated: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
      }),
    ),
    threeDOffered: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
      }),
    ),
    tokenDataType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required for PayPal payments only. The only supported value is: **paypal**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'PayPal.CountryCode',
          'PayPal.EmailId',
          'PayPal.FirstName',
          'PayPal.LastName',
          'PayPal.PayerId',
          'PayPal.Phone',
          'PayPal.ProtectionEligibility',
          'PayPal.TransactionId',
          'avsResultRaw',
          'bin',
          'cvcResultRaw',
          'riskToken',
          'threeDAuthenticated',
          'threeDOffered',
          'tokenDataType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataRiskStandalone' })

export type AdditionalDataRiskStandalone = Schema.Schema.Type<
  typeof AdditionalDataRiskStandaloneSchema
>

export const AdditionalDataSubMerchantSchema = Schema.StructWithRest(
  Schema.Struct({
    'subMerchant.numberOfSubSellers': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].city': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].country': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].email': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].id': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].mcc': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].name': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].phoneNumber': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].postalCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].state': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].street': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].taxId': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subMerchant.numberOfSubSellers',
          'subMerchant.subSeller[subSellerNr].city',
          'subMerchant.subSeller[subSellerNr].country',
          'subMerchant.subSeller[subSellerNr].email',
          'subMerchant.subSeller[subSellerNr].id',
          'subMerchant.subSeller[subSellerNr].mcc',
          'subMerchant.subSeller[subSellerNr].name',
          'subMerchant.subSeller[subSellerNr].phoneNumber',
          'subMerchant.subSeller[subSellerNr].postalCode',
          'subMerchant.subSeller[subSellerNr].state',
          'subMerchant.subSeller[subSellerNr].street',
          'subMerchant.subSeller[subSellerNr].taxId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataSubMerchant' })

export type AdditionalDataSubMerchant = Schema.Schema.Type<typeof AdditionalDataSubMerchantSchema>

export const AdditionalDataTemporaryServicesSchema = Schema.StructWithRest(
  Schema.Struct({
    'enhancedSchemeData.customerReference': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The customer code, if supplied by a customer.\n* Encoding: ASCII\n* maxLength: 25',
      }),
    ),
    'enhancedSchemeData.employeeName': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name or ID of the person working in a temporary capacity.\n* maxLength: 40.  \n* Must not be all spaces. \n*Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.jobDescription': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The job description of the person working in a temporary capacity.\n* maxLength: 40 \n* Must not be all spaces. \n*Must not be all zeros.',
      }),
    ),
    'enhancedSchemeData.regularHoursRate': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount paid for regular hours worked, [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
      }),
    ),
    'enhancedSchemeData.regularHoursWorked': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The hours worked.\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
      }),
    ),
    'enhancedSchemeData.requestName': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the person requesting temporary services.\n* maxLength: 40\n* Must not be all zeros\n* Must not be all spaces',
      }),
    ),
    'enhancedSchemeData.tempStartDate': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing period start date.\n* Format: ddMMyy\n* maxLength: 6',
      }),
    ),
    'enhancedSchemeData.tempWeekEnding': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing period end date.\n* Format: ddMMyy\n* maxLength: 6',
      }),
    ),
    'enhancedSchemeData.totalTaxAmount': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). For example, 2000 means USD 20.00\n* maxLength: 12',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enhancedSchemeData.customerReference',
          'enhancedSchemeData.employeeName',
          'enhancedSchemeData.jobDescription',
          'enhancedSchemeData.regularHoursRate',
          'enhancedSchemeData.regularHoursWorked',
          'enhancedSchemeData.requestName',
          'enhancedSchemeData.tempStartDate',
          'enhancedSchemeData.tempWeekEnding',
          'enhancedSchemeData.totalTaxAmount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataTemporaryServices' })

export type AdditionalDataTemporaryServices = Schema.Schema.Type<
  typeof AdditionalDataTemporaryServicesSchema
>

export const AdditionalDataWalletsSchema = Schema.StructWithRest(
  Schema.Struct({
    'androidpay.token': Schema.optionalKey(
      Schema.String.annotate({ description: 'The Android Pay token retrieved from the SDK.' }),
    ),
    'masterpass.transactionId': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Mastercard Masterpass Transaction ID retrieved from the SDK.',
      }),
    ),
    'payment.token': Schema.optionalKey(
      Schema.String.annotate({ description: 'The Apple Pay token retrieved from the SDK.' }),
    ),
    'paywithgoogle.token': Schema.optionalKey(
      Schema.String.annotate({ description: 'The Google Pay token retrieved from the SDK.' }),
    ),
    'samsungpay.token': Schema.optionalKey(
      Schema.String.annotate({ description: 'The Samsung Pay token retrieved from the SDK.' }),
    ),
    'visacheckout.callId': Schema.optionalKey(
      Schema.String.annotate({ description: 'The Visa Checkout Call ID retrieved from the SDK.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'androidpay.token',
          'masterpass.transactionId',
          'payment.token',
          'paywithgoogle.token',
          'samsungpay.token',
          'visacheckout.callId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdditionalDataWallets' })

export type AdditionalDataWallets = Schema.Schema.Type<typeof AdditionalDataWalletsSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: Schema.String.annotate({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Schema.String.annotate({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'city',
          'country',
          'houseNumberOrName',
          'postalCode',
          'stateOrProvince',
          'street',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const ThreeDSecureDataSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationResponse: Schema.optionalKey(
      Schema.Literals(['Y', 'N', 'U', 'A']).annotate({
        description:
          'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
      }),
    ),
    cavv: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
      }),
    ),
    cavvAlgorithm: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The CAVV algorithm used. Include this only for 3D Secure 1.',
      }),
    ),
    challengeCancel: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06', '07']).annotate({
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
      }),
    ),
    directoryResponse: Schema.optionalKey(
      Schema.Literals(['A', 'C', 'D', 'I', 'N', 'R', 'U', 'Y']).annotate({
        description: 'In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n',
      }),
    ),
    dsTransID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
      }),
    ),
    eci: Schema.optionalKey(
      Schema.String.annotate({ description: 'The electronic commerce indicator.' }),
    ),
    riskScore: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
      }),
    ),
    threeDSVersion: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the 3D Secure protocol.' }),
    ),
    tokenAuthenticationVerificationValue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Network token authentication verification value (TAVV). The network token cryptogram.',
      }),
    ),
    transStatusReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    xid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'authenticationResponse',
          'cavv',
          'cavvAlgorithm',
          'challengeCancel',
          'directoryResponse',
          'dsTransID',
          'eci',
          'riskScore',
          'threeDSVersion',
          'tokenAuthenticationVerificationValue',
          'transStatusReason',
          'xid',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDSecureData' })

export type ThreeDSecureData = Schema.Schema.Type<typeof ThreeDSecureDataSchema>

export const PlatformChargebackLogicSchema = Schema.StructWithRest(
  Schema.Struct({
    behavior: Schema.optionalKey(
      Schema.Literals([
        'deductAccordingToSplitRatio',
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
      ]).annotate({
        description:
          'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      }),
    ),
    costAllocationAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
      }),
    ),
    targetAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['behavior', 'costAllocationAccount', 'targetAccount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PlatformChargebackLogic' })

export type PlatformChargebackLogic = Schema.Schema.Type<typeof PlatformChargebackLogicSchema>

export const SplitAmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SplitAmount' })

export type SplitAmount = Schema.Schema.Type<typeof SplitAmountSchema>

export const SplitSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: Schema.optionalKey(
      SplitAmountSchema.annotate({
        description:
          'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for the split item.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: Schema.Literals([
      'AcquiringFees',
      'AdyenCommission',
      'AdyenFees',
      'AdyenMarkup',
      'BalanceAccount',
      'Commission',
      'Default',
      'Interchange',
      'MarketPlace',
      'PaymentFee',
      'Remainder',
      'SchemeFee',
      'Surcharge',
      'Tip',
      'TopUp',
      'VAT',
    ]).annotate({
      description:
        "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account', 'amount', 'description', 'reference', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Split' })

export type Split = Schema.Schema.Type<typeof SplitSchema>

export const AdjustAuthorisationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: AmountSchema.annotate({
      description:
        'The currency and value of the new total amount in minor units. For example, to increase the amount, the value is the sum of the pre-authorized amount and the additional amount.',
    }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.String.annotate({
      description:
        'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'modificationAmount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdjustAuthorisationRequest' })

export type AdjustAuthorisationRequest = Schema.Schema.Type<typeof AdjustAuthorisationRequestSchema>

export const CommonFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the field. For example, Name of External Platform.',
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Version of the field. For example, Version of External Platform.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'version'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommonField' })

export type CommonField = Schema.Schema.Type<typeof CommonFieldSchema>

export const ExternalPlatformSchema = Schema.StructWithRest(
  Schema.Struct({
    integrator: Schema.optionalKey(
      Schema.String.annotate({ description: 'External platform integrator.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the field. For example, Name of External Platform.',
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Version of the field. For example, Version of External Platform.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['integrator', 'name', 'version'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ExternalPlatform' })

export type ExternalPlatform = Schema.Schema.Type<typeof ExternalPlatformSchema>

export const MerchantDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    os: Schema.optionalKey(
      Schema.String.annotate({ description: 'Operating system running on the merchant device.' }),
    ),
    osVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Version of the operating system on the merchant device.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant device reference.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['os', 'osVersion', 'reference'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MerchantDevice' })

export type MerchantDevice = Schema.Schema.Type<typeof MerchantDeviceSchema>

export const ShopperInteractionDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    locale: Schema.optionalKey(
      Schema.String.annotate({ description: 'Locale on the shopper interaction device.' }),
    ),
    os: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Operating system running on the shopper interaction device.',
      }),
    ),
    osVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Version of the operating system on the shopper interaction device.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['locale', 'os', 'osVersion'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ShopperInteractionDevice' })

export type ShopperInteractionDevice = Schema.Schema.Type<typeof ShopperInteractionDeviceSchema>

export const ApplicationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    adyenLibrary: Schema.optionalKey(
      CommonFieldSchema.annotate({
        description:
          'Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc.',
      }),
    ),
    adyenPaymentSource: Schema.optionalKey(
      CommonFieldSchema.annotate({
        description:
          'Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc.',
      }),
    ),
    externalPlatform: Schema.optionalKey(
      ExternalPlatformSchema.annotate({
        description:
          'Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc.',
      }),
    ),
    merchantApplication: Schema.optionalKey(
      CommonFieldSchema.annotate({
        description:
          'Merchant developed software, such as cashier application, used to interact with the Adyen API.',
      }),
    ),
    merchantDevice: Schema.optionalKey(
      MerchantDeviceSchema.annotate({ description: 'Merchant device information.' }),
    ),
    shopperInteractionDevice: Schema.optionalKey(
      ShopperInteractionDeviceSchema.annotate({
        description:
          'Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'adyenLibrary',
          'adyenPaymentSource',
          'externalPlatform',
          'merchantApplication',
          'merchantDevice',
          'shopperInteractionDevice',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ApplicationInfo' })

export type ApplicationInfo = Schema.Schema.Type<typeof ApplicationInfoSchema>

export const AuthenticationResultRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account identifier, with which the authentication was processed.',
    }),
    pspReference: Schema.String.annotate({
      description: 'The pspReference identifier for the transaction.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['merchantAccount', 'pspReference'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AuthenticationResultRequest' })

export type AuthenticationResultRequest = Schema.Schema.Type<
  typeof AuthenticationResultRequestSchema
>

export const ThreeDS1ResultSchema = Schema.StructWithRest(
  Schema.Struct({
    cavv: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The cardholder authentication value (base64 encoded).',
      }),
    ),
    cavvAlgorithm: Schema.optionalKey(
      Schema.String.annotate({ description: 'The CAVV algorithm used.' }),
    ),
    eci: Schema.optionalKey(
      Schema.String.annotate({ description: '3D Secure Electronic Commerce Indicator (ECI).' }),
    ),
    threeDAuthenticatedResponse: Schema.optionalKey(
      Schema.String.annotate({ description: 'The authentication response from the ACS.' }),
    ),
    threeDOfferedResponse: Schema.optionalKey(
      Schema.String.annotate({ description: 'Whether 3D Secure was offered or not.' }),
    ),
    xid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique transaction identifier generated by the MPI on behalf of the merchant to identify the 3D Secure transaction, in `Base64` encoding.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cavv',
          'cavvAlgorithm',
          'eci',
          'threeDAuthenticatedResponse',
          'threeDOfferedResponse',
          'xid',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDS1Result' })

export type ThreeDS1Result = Schema.Schema.Type<typeof ThreeDS1ResultSchema>

export const ThreeDS2ResultSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationValue: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    cavvAlgorithm: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
      }),
    ),
    challengeCancel: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06', '07']).annotate({
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
      }),
    ),
    dsTransID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `dsTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    eci: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `eci` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    exemptionIndicator: Schema.optionalKey(
      Schema.Literals([
        'lowValue',
        'secureCorporate',
        'trustedBeneficiary',
        'transactionRiskAnalysis',
      ]).annotate({
        description:
          'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
      }),
    ),
    messageVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `messageVersion` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    riskScore: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Risk score calculated by Cartes Bancaires Directory Server (DS).',
      }),
    ),
    threeDSRequestorChallengeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06']).annotate({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      }),
    ),
    threeDSServerTransID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `timestamp` value of the 3D Secure 2 authentication.',
      }),
    ),
    transStatus: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `transStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    transStatusReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    whiteListStatus: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `whiteListStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'authenticationValue',
          'cavvAlgorithm',
          'challengeCancel',
          'dsTransID',
          'eci',
          'exemptionIndicator',
          'messageVersion',
          'riskScore',
          'threeDSRequestorChallengeInd',
          'threeDSServerTransID',
          'timestamp',
          'transStatus',
          'transStatusReason',
          'whiteListStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDS2Result' })

export type ThreeDS2Result = Schema.Schema.Type<typeof ThreeDS2ResultSchema>

export const AuthenticationResultResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    threeDS1Result: Schema.optionalKey(
      ThreeDS1ResultSchema.annotate({ description: 'The result of the 3D Secure authentication.' }),
    ),
    threeDS2Result: Schema.optionalKey(
      ThreeDS2ResultSchema.annotate({
        description: 'The result of the 3D Secure 2 authentication.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['threeDS1Result', 'threeDS2Result'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AuthenticationResultResponse' })

export type AuthenticationResultResponse = Schema.Schema.Type<
  typeof AuthenticationResultResponseSchema
>

export const BankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: Schema.optionalKey(Schema.String.annotate({ description: 'The bank city.' })),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bank.' })),
    bic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({ description: "The bank account holder's tax ID." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bankAccountNumber',
          'bankCity',
          'bankLocationId',
          'bankName',
          'bic',
          'countryCode',
          'iban',
          'ownerName',
          'taxId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BankAccount' })

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const BrowserInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptHeader: Schema.String.annotate({
      description: "The accept header value of the shopper's browser.",
    }),
    colorDepth: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
    }),
    javaEnabled: Schema.Boolean.annotate({
      description: "Boolean value indicating if the shopper's browser is able to execute Java.",
    }),
    javaScriptEnabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
    }),
    language: Schema.String.annotate({
      description:
        "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
    }),
    screenHeight: Schema.Number.check(Schema.isInt32()).annotate({
      description: "The total height of the shopper's device screen in pixels.",
    }),
    screenWidth: Schema.Number.check(Schema.isInt32()).annotate({
      description: "The total width of the shopper's device screen in pixels.",
    }),
    timeZoneOffset: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Time difference between UTC time and the shopper's browser local time, in minutes.",
    }),
    userAgent: Schema.String.annotate({
      description: "The user agent value of the shopper's browser.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acceptHeader',
          'colorDepth',
          'javaEnabled',
          'javaScriptEnabled',
          'language',
          'screenHeight',
          'screenWidth',
          'timeZoneOffset',
          'userAgent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BrowserInfo' })

export type BrowserInfo = Schema.Schema.Type<typeof BrowserInfoSchema>

export const CancelOrRefundRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.String.annotate({
      description:
        'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CancelOrRefundRequest' })

export type CancelOrRefundRequest = Schema.Schema.Type<typeof CancelOrRefundRequestSchema>

export const CancelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.String.annotate({
      description:
        'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CancelRequest' })

export type CancelRequest = Schema.Schema.Type<typeof CancelRequestSchema>

export const CaptureRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: AmountSchema.annotate({
      description:
        'The amount that needs to be captured. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.String.annotate({
      description:
        'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'modificationAmount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CaptureRequest' })

export type CaptureRequest = Schema.Schema.Type<typeof CaptureRequestSchema>

export const CardSchema = Schema.StructWithRest(
  Schema.Struct({
    cvc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({ description: 'The card expiry year.\nFormat: 4 digits. For example: 2020' }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The name of the cardholder, as printed on the card.' }),
    ),
    issueNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({ description: 'The issue number of the card (for some UK debit cards only).' }),
    ),
    number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 19, {
          expected: 'a string of at most 19 characters',
        }),
      ).annotate({
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      }),
    ),
    startMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({
        description: 'The month component of the start date (for some UK debit cards only).',
      }),
    ),
    startYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description: 'The year component of the start date (for some UK debit cards only).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cvc',
          'expiryMonth',
          'expiryYear',
          'holderName',
          'issueNumber',
          'number',
          'startMonth',
          'startYear',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Card' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const DeviceRenderOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkInterface: Schema.Literals(['native', 'html', 'both'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description: 'Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both',
      }),
    sdkUiType: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['multiSelect', 'otherHtml', 'outOfBand', 'singleSelect', 'text']),
      ).annotate({
        description:
          'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sdkInterface', 'sdkUiType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeviceRenderOptions' })

export type DeviceRenderOptions = Schema.Schema.Type<typeof DeviceRenderOptionsSchema>

export const DonationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    donationAccount: Schema.String.annotate({
      description: 'The Adyen account name of the charity.',
    }),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: AmountSchema.annotate({
      description:
        'The amount to be donated.The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    originalReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'donationAccount',
          'merchantAccount',
          'modificationAmount',
          'originalReference',
          'platformChargebackLogic',
          'reference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DonationRequest' })

export type DonationRequest = Schema.Schema.Type<typeof DonationRequestSchema>

export const ForexQuoteSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(Schema.String.annotate({ description: 'The account name.' })),
    accountType: Schema.optionalKey(Schema.String.annotate({ description: 'The account type.' })),
    baseAmount: Schema.optionalKey(AmountSchema.annotate({ description: 'The base amount.' })),
    basePoints: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The base points.' }),
    buy: Schema.optionalKey(AmountSchema.annotate({ description: 'The buy rate.' })),
    interbank: Schema.optionalKey(AmountSchema.annotate({ description: 'The interbank amount.' })),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference assigned to the forex quote request.' }),
    ),
    sell: Schema.optionalKey(AmountSchema.annotate({ description: 'The sell rate.' })),
    signature: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signature to validate the integrity.' }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({ description: 'The source of the forex quote.' }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of forex.' })),
    validTill: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date until which the forex quote is valid.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account',
          'accountType',
          'baseAmount',
          'basePoints',
          'buy',
          'interbank',
          'reference',
          'sell',
          'signature',
          'source',
          'type',
          'validTill',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ForexQuote' })

export type ForexQuote = Schema.Schema.Type<typeof ForexQuoteSchema>

export const FraudCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accountScore: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The fraud score generated by the risk check.',
    }),
    checkId: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the risk check.',
    }),
    name: Schema.String.annotate({ description: 'The name of the risk check.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountScore', 'checkId', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FraudCheckResult' })

export type FraudCheckResult = Schema.Schema.Type<typeof FraudCheckResultSchema>

export const FraudCheckResultWrapperSchema = Schema.Struct({
  FraudCheckResult: Schema.optionalKey(FraudCheckResultSchema),
}).annotate({ identifier: 'FraudCheckResultWrapper' })

export type FraudCheckResultWrapper = Schema.Schema.Type<typeof FraudCheckResultWrapperSchema>

export const FraudResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accountScore: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total fraud score generated by the risk checks.',
    }),
    results: Schema.optionalKey(
      Schema.Array(FraudCheckResultWrapperSchema).annotate({
        description: 'The result of the individual risk checks.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountScore', 'results'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FraudResult' })

export type FraudResult = Schema.Schema.Type<typeof FraudResultSchema>

export const NameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The first name.' }),
    lastName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The last name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const SubMerchantSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['city', 'country', 'mcc', 'name', 'taxId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SubMerchant' })

export type SubMerchant = Schema.Schema.Type<typeof SubMerchantSchema>

export const FundDestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    IBAN: Schema.optionalKey(
      Schema.String.annotate({ description: 'Bank Account Number of the recipient' }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'a map of name/value pairs for passing in additional/industry-specific data',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
      }),
    ),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'the email address of the person' }),
    ),
    shopperName: Schema.optionalKey(NameSchema.annotate({ description: 'the name of the person' })),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    subMerchant: Schema.optionalKey(
      SubMerchantSchema.annotate({
        description:
          'Required for Back-to-Back/ purchase driven load in Wallet transactions.\nContains the final merchant who will be receiving the money, also known as subMerchant, information.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'the telephone number of the person' }),
    ),
    walletPurpose: Schema.optionalKey(
      Schema.String.annotate({ description: 'The purpose of a digital wallet transaction.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IBAN',
          'additionalData',
          'billingAddress',
          'card',
          'selectedRecurringDetailReference',
          'shopperEmail',
          'shopperName',
          'shopperReference',
          'subMerchant',
          'telephoneNumber',
          'walletPurpose',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FundDestination' })

export type FundDestination = Schema.Schema.Type<typeof FundDestinationSchema>

export const FundSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'A map of name-value pairs for passing additional or industry-specific data.',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'Email address of the person.' }),
    ),
    shopperName: Schema.optionalKey(NameSchema.annotate({ description: 'Name of the person.' })),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Phone number of the person' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'billingAddress',
          'card',
          'shopperEmail',
          'shopperName',
          'telephoneNumber',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FundSource' })

export type FundSource = Schema.Schema.Type<typeof FundSourceSchema>

export const InstallmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    extra: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
      }),
    ),
    plan: Schema.optionalKey(
      Schema.Literals([
        'bonus',
        'buynow_paylater',
        'interes_refund_prctg',
        'interest_bonus',
        'nointeres_refund_prctg',
        'nointerest_bonus',
        'refund_prctg',
        'regular',
        'revolving',
        'with_interest',
      ]).annotate({
        description:
          'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
      }),
    ),
    value: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['extra', 'plan', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Installments' })

export type Installments = Schema.Schema.Type<typeof InstallmentsSchema>

export const MandateSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.String.annotate({
      description: 'The billing amount (in minor units) of the recurring transactions.',
    }),
    amountRule: Schema.optionalKey(
      Schema.Literals(['max', 'exact']).annotate({
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
      }),
    ),
    billingAttemptsRule: Schema.optionalKey(
      Schema.Literals(['on', 'before', 'after']).annotate({
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
      }),
    ),
    billingDay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      }),
    ),
    count: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The number of transactions that can be performed within the given frequency.',
      }),
    ),
    endsAt: Schema.String.annotate({
      description: 'End date of the billing plan, in YYYY-MM-DD format.',
    }),
    frequency: Schema.Literals([
      'adhoc',
      'daily',
      'weekly',
      'biWeekly',
      'monthly',
      'quarterly',
      'halfYearly',
      'yearly',
    ]).annotate({
      description:
        'The frequency with which a shopper should be charged.\n\nPossible values: **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
    }),
    remarks: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The message shown by UPI to the shopper on the approval screen.',
      }),
    ),
    startsAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'amountRule',
          'billingAttemptsRule',
          'billingDay',
          'count',
          'endsAt',
          'frequency',
          'remarks',
          'startsAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Mandate' })

export type Mandate = Schema.Schema.Type<typeof MandateSchema>

export const MerchantRiskIndicatorSchema = Schema.StructWithRest(
  Schema.Struct({
    addressMatch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the chosen delivery address is identical to the billing address.',
      }),
    ),
    deliveryAddressIndicator: Schema.optionalKey(
      Schema.Literals([
        'shipToBillingAddress',
        'shipToVerifiedAddress',
        'shipToNewAddress',
        'shipToStore',
        'digitalGoods',
        'goodsNotShipped',
        'other',
      ]).annotate({
        description:
          'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
      }),
    ),
    deliveryEmail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The delivery email address (for digital goods).',
        jsonSchemaDeprecated: true,
      }),
    ),
    deliveryEmailAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ).annotate({
        description:
          'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
      }),
    ),
    deliveryTimeframe: Schema.optionalKey(
      Schema.Literals([
        'electronicDelivery',
        'sameDayShipping',
        'overnightShipping',
        'twoOrMoreDaysShipping',
      ]).annotate({
        description:
          'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
      }),
    ),
    giftCardAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'For prepaid or gift card purchase, the purchase amount total of prepaid or gift card(s).',
      }),
    ),
    giftCardCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
      }),
    ),
    giftCardCurr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
      }),
    ),
    preOrderDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'For pre-order purchases, the expected date this product will be available to the shopper.',
      }),
    ),
    preOrderPurchase: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicator for whether this transaction is for pre-ordering a product.',
      }),
    ),
    preOrderPurchaseInd: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
      }),
    ),
    reorderItems: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicator for whether the shopper has already purchased the same items in the past.',
      }),
    ),
    reorderItemsInd: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates whether the cardholder is reordering previously purchased merchandise.',
      }),
    ),
    shipIndicator: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicates shipping method chosen for the transaction.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressMatch',
          'deliveryAddressIndicator',
          'deliveryEmail',
          'deliveryEmailAddress',
          'deliveryTimeframe',
          'giftCardAmount',
          'giftCardCount',
          'giftCardCurr',
          'preOrderDate',
          'preOrderPurchase',
          'preOrderPurchaseInd',
          'reorderItems',
          'reorderItemsInd',
          'shipIndicator',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MerchantRiskIndicator' })

export type MerchantRiskIndicator = Schema.Schema.Type<typeof MerchantRiskIndicatorSchema>

export const ModificationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be returned in a particular modification response.',
      }),
    ),
    pspReference: Schema.String.annotate({
      description:
        "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
    }),
    response: Schema.Literals([
      '[capture-received]',
      '[cancel-received]',
      '[refund-received]',
      '[cancelOrRefund-received]',
      '[adjustAuthorisation-received]',
      '[donation-received]',
      '[technical-cancel-received]',
      '[voidPendingRefund-received]',
      'Authorised',
      'Refused',
      'Error',
    ]).annotate({
      description: 'Indicates if the modification request has been received for processing.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalData', 'pspReference', 'response'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ModificationResult' })

export type ModificationResult = Schema.Schema.Type<typeof ModificationResultSchema>

export const RecurringSchema = Schema.StructWithRest(
  Schema.Struct({
    contract: Schema.optionalKey(
      Schema.Literals([
        'ONECLICK',
        'ONECLICK,RECURRING',
        'RECURRING',
        'PAYOUT',
        'EXTERNAL',
      ]).annotate({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      }),
    ),
    recurringDetailName: Schema.optionalKey(
      Schema.String.annotate({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Schema.optionalKey(
      Schema.Literals([
        'VISATOKENSERVICE',
        'MCTOKENSERVICE',
        'AMEXTOKENSERVICE',
        'TOKEN_SHARING',
      ]).annotate({ description: 'The name of the token service.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'contract',
          'recurringDetailName',
          'recurringExpiry',
          'recurringFrequency',
          'tokenService',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Recurring' })

export type Recurring = Schema.Schema.Type<typeof RecurringSchema>

export const SecureRemoteCommerceCheckoutDataSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutPayload: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description: 'The Secure Remote Commerce checkout payload to process the payment with.',
      }),
    ),
    correlationId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'This is the unique identifier generated by SRC system to track and link SRC messages. Available within the present checkout session (e.g. received in an earlier API response during the present session).',
      }),
    ),
    cvc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description:
          'The [card verification code](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#card-security-code-cvc-cvv-cid).',
      }),
    ),
    digitalCardId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'mc'.",
      }),
    ),
    scheme: Schema.optionalKey(
      Schema.Literals(['mc', 'visa']).annotate({
        description: 'The Secure Remote Commerce scheme.',
      }),
    ),
    tokenReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'visa'.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'checkoutPayload',
          'correlationId',
          'cvc',
          'digitalCardId',
          'scheme',
          'tokenReference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SecureRemoteCommerceCheckoutData' })

export type SecureRemoteCommerceCheckoutData = Schema.Schema.Type<
  typeof SecureRemoteCommerceCheckoutDataSchema
>

export const PhoneSchema = Schema.StructWithRest(
  Schema.Struct({
    cc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ).annotate({ description: 'Country code. Length: 1–3 digits.' }),
    ),
    subscriber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ).annotate({ description: 'Subscriber number. Length: 4-15  digits.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cc', 'subscriber'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Phone' })

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const SDKEphemPubKeySchema = Schema.StructWithRest(
  Schema.Struct({
    crv: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `crv` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    kty: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `kty` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    x: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `x` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    y: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `y` value as received from the 3D Secure 2 SDK.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['crv', 'kty', 'x', 'y'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SDKEphemPubKey' })

export type SDKEphemPubKey = Schema.Schema.Type<typeof SDKEphemPubKeySchema>

export const ThreeDSRequestorAuthenticationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    threeDSReqAuthData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqAuthMethod: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06']).annotate({
        description:
          'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
      }),
    ),
    threeDSReqAuthTimestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 12, {
          expected: 'a string of 12 characters',
        }),
      ).annotate({
        description: 'Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['threeDSReqAuthData', 'threeDSReqAuthMethod', 'threeDSReqAuthTimestamp'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDSRequestorAuthenticationInfo' })

export type ThreeDSRequestorAuthenticationInfo = Schema.Schema.Type<
  typeof ThreeDSRequestorAuthenticationInfoSchema
>

export const ThreeDSRequestorPriorAuthenticationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    threeDSReqPriorAuthData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqPriorAuthMethod: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04']).annotate({
        description:
          'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
      }),
    ),
    threeDSReqPriorAuthTimestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 12, {
          expected: 'a string of 12 characters',
        }),
      ).annotate({
        description:
          'Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
    threeDSReqPriorRef: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 36, {
          expected: 'a string of 36 characters',
        }),
      ).annotate({
        description:
          'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'threeDSReqPriorAuthData',
          'threeDSReqPriorAuthMethod',
          'threeDSReqPriorAuthTimestamp',
          'threeDSReqPriorRef',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDSRequestorPriorAuthenticationInfo' })

export type ThreeDSRequestorPriorAuthenticationInfo = Schema.Schema.Type<
  typeof ThreeDSRequestorPriorAuthenticationInfoSchema
>

export const ThreeDS2RequestDataSchema = Schema.StructWithRest(
  Schema.Struct({
    acctInfo: Schema.optionalKey(
      AcctInfoSchema.annotate({
        description:
          'Additional information about the cardholder’s account provided by the 3DS Requestor.',
      }),
    ),
    acctType: Schema.optionalKey(
      Schema.Literals(['01', '02', '03']).annotate({
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
      }),
    ),
    acquirerBIN: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      }),
    ),
    acquirerMerchantID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      }),
    ),
    addrMatch: Schema.optionalKey(
      Schema.Literals(['Y', 'N']).annotate({
        description:
          'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
      }),
    ),
    authenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
      jsonSchemaDeprecated: true,
    }),
    challengeIndicator: Schema.optionalKey(
      Schema.Literals([
        'noPreference',
        'requestNoChallenge',
        'requestChallenge',
        'requestChallengeAsMandate',
      ]).annotate({
        description:
          'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    deviceChannel: Schema.String.annotate({
      description: 'The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`',
    }),
    deviceRenderOptions: Schema.optionalKey(
      DeviceRenderOptionsSchema.annotate({
        description:
          'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
      }),
    ),
    homePhone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      }),
    ),
    merchantName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      }),
    ),
    messageVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      }),
    ),
    mobilePhone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
      }),
    ),
    notificationURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      }),
    ),
    payTokenInd: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      }),
    ),
    paymentAuthenticationUseCase: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      }),
    ),
    purchaseInstalData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ).annotate({
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ).annotate({
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      }),
    ),
    sdkAppID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEncData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEphemPubKey: Schema.optionalKey(
      SDKEphemPubKeySchema.annotate({
        description:
          'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkMaxTimeout: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
      .annotate({
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
      }),
    sdkReferenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkTransID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    threeDSCompInd: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Completion indicator for the device fingerprinting.',
      }),
    ),
    threeDSRequestorAuthenticationInd: Schema.optionalKey(
      Schema.String.annotate({ description: 'Indicates the type of Authentication request.' }),
    ),
    threeDSRequestorAuthenticationInfo: Schema.optionalKey(
      ThreeDSRequestorAuthenticationInfoSchema.annotate({
        description:
          'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
      }),
    ),
    threeDSRequestorChallengeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06']).annotate({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      }),
    ),
    threeDSRequestorID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorPriorAuthenticationInfo: Schema.optionalKey(
      ThreeDSRequestorPriorAuthenticationInfoSchema.annotate({
        description:
          'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
      }),
    ),
    threeDSRequestorURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      }),
    ),
    transType: Schema.optionalKey(
      Schema.Literals(['01', '03', '10', '11', '28']).annotate({
        description:
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
      }),
    ),
    transactionType: Schema.optionalKey(
      Schema.Literals([
        'goodsOrServicePurchase',
        'checkAcceptance',
        'accountFunding',
        'quasiCashTransaction',
        'prepaidActivationAndLoad',
      ]).annotate({ description: 'Identify the type of the transaction being authenticated.' }),
    ),
    whiteListStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      }),
    ),
    workPhone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acctInfo',
          'acctType',
          'acquirerBIN',
          'acquirerMerchantID',
          'addrMatch',
          'authenticationOnly',
          'challengeIndicator',
          'deviceChannel',
          'deviceRenderOptions',
          'homePhone',
          'mcc',
          'merchantName',
          'messageVersion',
          'mobilePhone',
          'notificationURL',
          'payTokenInd',
          'paymentAuthenticationUseCase',
          'purchaseInstalData',
          'recurringExpiry',
          'recurringFrequency',
          'sdkAppID',
          'sdkEncData',
          'sdkEphemPubKey',
          'sdkMaxTimeout',
          'sdkReferenceNumber',
          'sdkTransID',
          'sdkVersion',
          'threeDSCompInd',
          'threeDSRequestorAuthenticationInd',
          'threeDSRequestorAuthenticationInfo',
          'threeDSRequestorChallengeInd',
          'threeDSRequestorID',
          'threeDSRequestorName',
          'threeDSRequestorPriorAuthenticationInfo',
          'threeDSRequestorURL',
          'transType',
          'transactionType',
          'whiteListStatus',
          'workPhone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThreeDS2RequestData' })

export type ThreeDS2RequestData = Schema.Schema.Type<typeof ThreeDS2RequestDataSchema>

export const PaymentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountInfo: Schema.optionalKey(
      AccountInfoSchema.annotate({
        description:
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    additionalAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
      }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema.annotate({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    bankAccount: Schema.optionalKey(
      BankAccountSchema.annotate({
        description:
          'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
      }),
    ),
    browserInfo: Schema.optionalKey(
      BrowserInfoSchema.annotate({
        description:
          "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'A container for card data.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
      }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: Schema.optionalKey(
      ForexQuoteSchema.annotate({
        description: 'The forex quote as returned in the response of the forex service.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    deliveryDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deviceFingerprint: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5000, {
          expected: 'a string of at most 5000 characters',
        }),
      ).annotate({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    entityType: Schema.optionalKey(
      Schema.Literals(['NaturalPerson', 'CompanyName']).annotate({
        description: 'The type of the entity the payment is processed for.',
      }),
    ),
    fraudOffset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    fundDestination: Schema.optionalKey(
      FundDestinationSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    fundSource: Schema.optionalKey(
      FundSourceSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    installments: Schema.optionalKey(
      InstallmentsSchema.annotate({
        description:
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
      }),
    ),
    localizedShopperStatement: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mandate: Schema.optionalKey(
      MandateSchema.annotate({
        description: 'The mandate details to initiate recurring transaction.',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    merchantRiskIndicator: Schema.optionalKey(
      MerchantRiskIndicatorSchema.annotate({
        description:
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    nationality: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({ description: "The two-character country code of the shopper's nationality." }),
    ),
    orderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    recurring: Schema.optionalKey(
      RecurringSchema.annotate({
        description:
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    secureRemoteCommerceCheckoutData: Schema.optionalKey(
      SecureRemoteCommerceCheckoutDataSchema.annotate({
        description: 'Checkout data for a Secure Remote Commerce payment.',
      }),
    ),
    selectedBrand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      }),
    ),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    sessionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'A session ID used to identify a payment session.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: "The shopper's full name." }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeClickToPayProfile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      ThreeDS2RequestDataSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
    }),
    totalsGroup: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      }),
    ),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountInfo',
          'additionalAmount',
          'additionalData',
          'amount',
          'applicationInfo',
          'bankAccount',
          'billingAddress',
          'browserInfo',
          'captureDelayHours',
          'card',
          'dateOfBirth',
          'dccQuote',
          'deliveryAddress',
          'deliveryDate',
          'deviceFingerprint',
          'entityType',
          'fraudOffset',
          'fundDestination',
          'fundSource',
          'fundingSource',
          'installments',
          'localizedShopperStatement',
          'mandate',
          'mcc',
          'merchantAccount',
          'merchantOrderReference',
          'merchantRiskIndicator',
          'metadata',
          'mpiData',
          'nationality',
          'orderReference',
          'platformChargebackLogic',
          'recurring',
          'recurringProcessingModel',
          'reference',
          'secureRemoteCommerceCheckoutData',
          'selectedBrand',
          'selectedRecurringDetailReference',
          'sessionId',
          'shopperEmail',
          'shopperIP',
          'shopperInteraction',
          'shopperLocale',
          'shopperName',
          'shopperReference',
          'shopperStatement',
          'socialSecurityNumber',
          'splits',
          'store',
          'storeClickToPayProfile',
          'telephoneNumber',
          'threeDS2RequestData',
          'threeDSAuthenticationOnly',
          'totalsGroup',
          'trustedShopper',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentRequest' })

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const PaymentRequest3dSchema = Schema.StructWithRest(
  Schema.Struct({
    accountInfo: Schema.optionalKey(
      AccountInfoSchema.annotate({
        description:
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    additionalAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
      }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      }),
    ),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
      }),
    ),
    browserInfo: Schema.optionalKey(
      BrowserInfoSchema.annotate({
        description:
          "The shopper's browser information.\n> You do not need to include `browserInfo` in `/authorise3d`.\n> This endpoint continues a 3D Secure 1 payment and does not initiate 3D Secure 2.\n>\n> To initiate a browser-based 3D Secure 2 payment, include complete `browserInfo` in the initial `/authorise` request.",
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: Schema.optionalKey(
      ForexQuoteSchema.annotate({
        description: 'The forex quote as returned in the response of the forex service.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    deliveryDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deviceFingerprint: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5000, {
          expected: 'a string of at most 5000 characters',
        }),
      ).annotate({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    fraudOffset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    installments: Schema.optionalKey(
      InstallmentsSchema.annotate({
        description:
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
      }),
    ),
    localizedShopperStatement: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    md: Schema.String.annotate({
      description: 'The payment session identifier returned by the card issuer.',
    }),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    merchantRiskIndicator: Schema.optionalKey(
      MerchantRiskIndicatorSchema.annotate({
        description:
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    orderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    paResponse: Schema.String.annotate({
      description:
        'Payment authorisation response returned by the card issuer. The `paResponse` field holds the PaRes value received from the card issuer.',
    }),
    recurring: Schema.optionalKey(
      RecurringSchema.annotate({
        description:
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    selectedBrand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      }),
    ),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    sessionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'A session ID used to identify a payment session.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: "The shopper's full name." }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      ThreeDS2RequestDataSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
    }),
    totalsGroup: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      }),
    ),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountInfo',
          'additionalAmount',
          'additionalData',
          'amount',
          'applicationInfo',
          'billingAddress',
          'browserInfo',
          'captureDelayHours',
          'dateOfBirth',
          'dccQuote',
          'deliveryAddress',
          'deliveryDate',
          'deviceFingerprint',
          'fraudOffset',
          'installments',
          'localizedShopperStatement',
          'mcc',
          'md',
          'merchantAccount',
          'merchantOrderReference',
          'merchantRiskIndicator',
          'metadata',
          'orderReference',
          'paResponse',
          'recurring',
          'recurringProcessingModel',
          'reference',
          'selectedBrand',
          'selectedRecurringDetailReference',
          'sessionId',
          'shopperEmail',
          'shopperIP',
          'shopperInteraction',
          'shopperLocale',
          'shopperName',
          'shopperReference',
          'shopperStatement',
          'socialSecurityNumber',
          'splits',
          'store',
          'telephoneNumber',
          'threeDS2RequestData',
          'threeDSAuthenticationOnly',
          'totalsGroup',
          'trustedShopper',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentRequest3d' })

export type PaymentRequest3d = Schema.Schema.Type<typeof PaymentRequest3dSchema>

export const PaymentRequest3ds2Schema = Schema.StructWithRest(
  Schema.Struct({
    accountInfo: Schema.optionalKey(
      AccountInfoSchema.annotate({
        description:
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    additionalAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
      }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema.annotate({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
      }),
    ),
    browserInfo: Schema.optionalKey(
      BrowserInfoSchema.annotate({
        description:
          "The shopper's browser information.\n> Complete `browserInfo` is required in the `/authorise` request that initiates a browser-based 3D Secure 2 payment.\n>\n> You do not need to include `browserInfo` when you continue the payment through `/authorise3ds2`:\n>* After the device fingerprint, send the `threeDS2Token` and the `threeDS2RequestData.threeDSCompInd` fingerprint completion indicator.\n>* After the shopper completes the challenge, send the `threeDS2Token` and the `threeDS2Result`.",
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: Schema.optionalKey(
      ForexQuoteSchema.annotate({
        description: 'The forex quote as returned in the response of the forex service.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    deliveryDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deviceFingerprint: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5000, {
          expected: 'a string of at most 5000 characters',
        }),
      ).annotate({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    fraudOffset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    installments: Schema.optionalKey(
      InstallmentsSchema.annotate({
        description:
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
      }),
    ),
    localizedShopperStatement: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    merchantRiskIndicator: Schema.optionalKey(
      MerchantRiskIndicatorSchema.annotate({
        description:
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    orderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    recurring: Schema.optionalKey(
      RecurringSchema.annotate({
        description:
          'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    selectedBrand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      }),
    ),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    sessionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'A session ID used to identify a payment session.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: "The shopper's full name." }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      ThreeDS2RequestDataSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
      }),
    ),
    threeDS2Result: Schema.optionalKey(
      ThreeDS2ResultSchema.annotate({
        description: 'The ThreeDS2Result that was returned in the final CRes.',
      }),
    ),
    threeDS2Token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ThreeDS2Token that was returned in the /authorise call.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
    }),
    totalsGroup: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      }),
    ),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountInfo',
          'additionalAmount',
          'additionalData',
          'amount',
          'applicationInfo',
          'billingAddress',
          'browserInfo',
          'captureDelayHours',
          'dateOfBirth',
          'dccQuote',
          'deliveryAddress',
          'deliveryDate',
          'deviceFingerprint',
          'fraudOffset',
          'installments',
          'localizedShopperStatement',
          'mcc',
          'merchantAccount',
          'merchantOrderReference',
          'merchantRiskIndicator',
          'metadata',
          'orderReference',
          'recurring',
          'recurringProcessingModel',
          'reference',
          'selectedBrand',
          'selectedRecurringDetailReference',
          'sessionId',
          'shopperEmail',
          'shopperIP',
          'shopperInteraction',
          'shopperLocale',
          'shopperName',
          'shopperReference',
          'shopperStatement',
          'socialSecurityNumber',
          'splits',
          'store',
          'telephoneNumber',
          'threeDS2RequestData',
          'threeDS2Result',
          'threeDS2Token',
          'threeDSAuthenticationOnly',
          'totalsGroup',
          'trustedShopper',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentRequest3ds2' })

export type PaymentRequest3ds2 = Schema.Schema.Type<typeof PaymentRequest3ds2Schema>

export const ResponseAdditionalData3DSecureSchema = Schema.StructWithRest(
  Schema.Struct({
    cardHolderInfo: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
      }),
    ),
    cavv: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
      }),
    ),
    cavvAlgorithm: Schema.optionalKey(
      Schema.String.annotate({ description: 'The CAVV algorithm used.' }),
    ),
    scaExemptionRequested: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    'threeds2.cardEnrolled': Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether a card is enrolled for 3D Secure 2.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cardHolderInfo',
          'cavv',
          'cavvAlgorithm',
          'scaExemptionRequested',
          'threeds2.cardEnrolled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalData3DSecure' })

export type ResponseAdditionalData3DSecure = Schema.Schema.Type<
  typeof ResponseAdditionalData3DSecureSchema
>

export const ResponseAdditionalDataBillingAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    'billingAddress.city': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing address city passed in the payment request.',
      }),
    ),
    'billingAddress.country': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing address country passed in the payment request.\n\nExample: NL',
      }),
    ),
    'billingAddress.houseNumberOrName': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing address house number or name passed in the payment request.',
      }),
    ),
    'billingAddress.postalCode': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
      }),
    ),
    'billingAddress.stateOrProvince': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The billing address state or province passed in the payment request.\n\nExample: NH',
      }),
    ),
    'billingAddress.street': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The billing address street passed in the payment request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'billingAddress.city',
          'billingAddress.country',
          'billingAddress.houseNumberOrName',
          'billingAddress.postalCode',
          'billingAddress.stateOrProvince',
          'billingAddress.street',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataBillingAddress' })

export type ResponseAdditionalDataBillingAddress = Schema.Schema.Type<
  typeof ResponseAdditionalDataBillingAddressSchema
>

export const ResponseAdditionalDataCardSchema = Schema.StructWithRest(
  Schema.Struct({
    cardAltID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
      }),
    ),
    cardBin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
      }),
    ),
    cardHolderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The cardholder name passed in the payment request.' }),
    ),
    cardIssuingBank: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
      }),
    ),
    cardIssuingCountry: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The country where the card was issued.\n\nExample: US',
      }),
    ),
    cardIssuingCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
      }),
    ),
    cardPaymentMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The card payment method used for the transaction.\n\nExample: amex',
      }),
    ),
    cardProductId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
      }),
    ),
    cardSummary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
      }),
    ),
    issuerBin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cardAltID',
          'cardBin',
          'cardHolderName',
          'cardIssuingBank',
          'cardIssuingCountry',
          'cardIssuingCurrency',
          'cardPaymentMethod',
          'cardProductId',
          'cardSummary',
          'issuerBin',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataCard' })

export type ResponseAdditionalDataCard = Schema.Schema.Type<typeof ResponseAdditionalDataCardSchema>

export const ResponseAdditionalDataCommonSchema = Schema.StructWithRest(
  Schema.Struct({
    acquirerAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
      }),
    ),
    acquirerCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
      }),
    ),
    acquirerReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
      }),
    ),
    alias: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Adyen alias of the card.\n\nExample: H167852639363479',
      }),
    ),
    aliasType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the card alias.\n\nExample: Default' }),
    ),
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
      }),
    ),
    authorisationMid: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant ID known by the acquirer.' }),
    ),
    authorisedAmountCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    authorisedAmountValue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    avsResult: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
      }),
    ),
    avsResultRaw: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Raw AVS result received from the acquirer, where available.\n\nExample: D',
      }),
    ),
    bic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
      }),
    ),
    coBrandedWith: Schema.optionalKey(
      Schema.String.annotate({ description: 'Includes the co-branded card information.' }),
    ),
    cvcResult: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The result of CVC verification.',
        jsonSchemaExamples: ['1 Matches'],
      }),
    ),
    cvcResultRaw: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The raw result of CVC verification.',
        jsonSchemaExamples: ['M'],
      }),
    ),
    dsTransID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
      }),
    ),
    eci: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
      }),
    ),
    expiryDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
      }),
    ),
    extraCostsCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
      }),
    ),
    extraCostsValue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
      }),
    ),
    'fraudCheck-[itemNr]-[FraudCheckname]': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
      }),
    ),
    fraudManualReview: Schema.optionalKey(
      Schema.String.annotate({ description: 'Indicates if the payment is sent to manual review.' }),
    ),
    fraudResultType: Schema.optionalKey(
      Schema.Literals(['AMBER', 'GREEN', 'RED']).annotate({
        description:
          'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
      }),
    ),
    fraudRiskLevel: Schema.optionalKey(
      Schema.Literals(['veryLow', 'low', 'medium', 'high', 'veryHigh']).annotate({
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
      }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
      }),
    ),
    fundsAvailability: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
      }),
    ),
    inferredRefusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
      }),
    ),
    isCardCommercial: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicates if the card is used for business purposes only.',
      }),
    ),
    issuerCountry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
      }),
    ),
    liabilityShift: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Boolean value indicating whether a liability shift was offered for this payment.',
      }),
    ),
    mcBankNetReferenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    merchantAdviceCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference provided for the transaction.' }),
    ),
    networkProcessingMode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    networkTxReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
      }),
    ),
    paymentAccountReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
      }),
    ),
    paymentMethod: Schema.optionalKey(
      Schema.String.annotate({ description: 'The payment method used in the transaction.' }),
    ),
    paymentMethodVariant: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
      }),
    ),
    payoutEligible: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
      }),
    ),
    realtimeAccountUpdaterStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
      }),
    ),
    receiptFreeText: Schema.optionalKey(
      Schema.String.annotate({ description: 'Message to be displayed on the terminal.' }),
    ),
    'recurring.contractTypes': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The recurring contract types applicable to the transaction.',
      }),
    ),
    'recurring.firstPspReference': Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
      }),
    ),
    'recurring.recurringDetailReference': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference that uniquely identifies the recurring transaction.',
        jsonSchemaDeprecated: true,
      }),
    ),
    'recurring.shopperReference': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The provided reference of the shopper for a recurring transaction.',
        jsonSchemaDeprecated: true,
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description: 'The processing model used for the recurring transaction.',
      }),
    ),
    referred: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    requestAmount: Schema.optionalKey(
      Schema.String.annotate({ description: 'The amount of the payment request.' }),
    ),
    requestCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency of the payment request.' }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
      }),
    ),
    terminalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The terminal ID used in a point-of-sale payment.\n\nExample: 06022622',
      }),
    ),
    threeDAuthenticated: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: Schema.optionalKey(
      Schema.String.annotate({ description: 'The 3D Secure 2 version.' }),
    ),
    'tokenization.shopperReference': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference for the shopper that you sent when tokenizing the payment details.',
      }),
    ),
    'tokenization.store.operationType': Schema.optionalKey(
      Schema.Literals(['created', 'updated', 'alreadyExisting']).annotate({
        description:
          'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
      }),
    ),
    'tokenization.storedPaymentMethodId': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference that uniquely identifies tokenized payment details.',
      }),
    ),
    transactionLinkId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
      }),
    ),
    visaTransactionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    xid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acquirerAccountCode',
          'acquirerCode',
          'acquirerReference',
          'alias',
          'aliasType',
          'authCode',
          'authorisationMid',
          'authorisedAmountCurrency',
          'authorisedAmountValue',
          'avsResult',
          'avsResultRaw',
          'bic',
          'coBrandedWith',
          'cvcResult',
          'cvcResultRaw',
          'dsTransID',
          'eci',
          'expiryDate',
          'extraCostsCurrency',
          'extraCostsValue',
          'fraudCheck-[itemNr]-[FraudCheckname]',
          'fraudManualReview',
          'fraudResultType',
          'fraudRiskLevel',
          'fundingSource',
          'fundsAvailability',
          'inferredRefusalReason',
          'isCardCommercial',
          'issuerCountry',
          'liabilityShift',
          'mcBankNetReferenceNumber',
          'merchantAdviceCode',
          'merchantReference',
          'networkProcessingMode',
          'networkTxReference',
          'ownerName',
          'paymentAccountReference',
          'paymentMethod',
          'paymentMethodVariant',
          'payoutEligible',
          'realtimeAccountUpdaterStatus',
          'receiptFreeText',
          'recurring.contractTypes',
          'recurring.firstPspReference',
          'recurring.recurringDetailReference',
          'recurring.shopperReference',
          'recurringProcessingModel',
          'referred',
          'refusalReasonRaw',
          'requestAmount',
          'requestCurrencyCode',
          'shopperInteraction',
          'shopperReference',
          'terminalId',
          'threeDAuthenticated',
          'threeDAuthenticatedResponse',
          'threeDOffered',
          'threeDOfferedResponse',
          'threeDSVersion',
          'tokenization.shopperReference',
          'tokenization.store.operationType',
          'tokenization.storedPaymentMethodId',
          'transactionLinkId',
          'visaTransactionId',
          'xid',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataCommon' })

export type ResponseAdditionalDataCommon = Schema.Schema.Type<
  typeof ResponseAdditionalDataCommonSchema
>

export const ResponseAdditionalDataDomesticErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    domesticRefusalReasonRaw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
      }),
    ),
    domesticShopperAdvice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['domesticRefusalReasonRaw', 'domesticShopperAdvice'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataDomesticError' })

export type ResponseAdditionalDataDomesticError = Schema.Schema.Type<
  typeof ResponseAdditionalDataDomesticErrorSchema
>

export const ResponseAdditionalDataInstallmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    'installmentPaymentData.installmentType': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
      }),
    ),
    'installmentPaymentData.option[itemNr].annualPercentageRate': Schema.optionalKey(
      Schema.String.annotate({ description: 'Annual interest rate.' }),
    ),
    'installmentPaymentData.option[itemNr].firstInstallmentAmount': Schema.optionalKey(
      Schema.String.annotate({ description: 'First Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].installmentFee': Schema.optionalKey(
      Schema.String.annotate({ description: 'Installment fee amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].interestRate': Schema.optionalKey(
      Schema.String.annotate({ description: 'Interest rate for the installment period.' }),
    ),
    'installmentPaymentData.option[itemNr].maximumNumberOfInstallments': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maximum number of installments possible for this payment.',
      }),
    ),
    'installmentPaymentData.option[itemNr].minimumNumberOfInstallments': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of installments possible for this payment.',
      }),
    ),
    'installmentPaymentData.option[itemNr].numberOfInstallments': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Total number of installments possible for this payment.',
      }),
    ),
    'installmentPaymentData.option[itemNr].subsequentInstallmentAmount': Schema.optionalKey(
      Schema.String.annotate({ description: 'Subsequent Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].totalAmountDue': Schema.optionalKey(
      Schema.String.annotate({ description: 'Total amount in minor units.' }),
    ),
    'installmentPaymentData.paymentOptions': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
      }),
    ),
    'installments.value': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'installmentPaymentData.installmentType',
          'installmentPaymentData.option[itemNr].annualPercentageRate',
          'installmentPaymentData.option[itemNr].firstInstallmentAmount',
          'installmentPaymentData.option[itemNr].installmentFee',
          'installmentPaymentData.option[itemNr].interestRate',
          'installmentPaymentData.option[itemNr].maximumNumberOfInstallments',
          'installmentPaymentData.option[itemNr].minimumNumberOfInstallments',
          'installmentPaymentData.option[itemNr].numberOfInstallments',
          'installmentPaymentData.option[itemNr].subsequentInstallmentAmount',
          'installmentPaymentData.option[itemNr].totalAmountDue',
          'installmentPaymentData.paymentOptions',
          'installments.value',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataInstallments' })

export type ResponseAdditionalDataInstallments = Schema.Schema.Type<
  typeof ResponseAdditionalDataInstallmentsSchema
>

export const ResponseAdditionalDataNetworkTokensSchema = Schema.StructWithRest(
  Schema.Struct({
    'networkToken.available': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicates whether a network token is available for the specified card.',
      }),
    ),
    'networkToken.bin': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
      }),
    ),
    'networkToken.tokenSummary': Schema.optionalKey(
      Schema.String.annotate({ description: 'The last four digits of a network token.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['networkToken.available', 'networkToken.bin', 'networkToken.tokenSummary'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataNetworkTokens' })

export type ResponseAdditionalDataNetworkTokens = Schema.Schema.Type<
  typeof ResponseAdditionalDataNetworkTokensSchema
>

export const ResponseAdditionalDataOpiSchema = Schema.StructWithRest(
  Schema.Struct({
    'opi.transToken': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['opi.transToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataOpi' })

export type ResponseAdditionalDataOpi = Schema.Schema.Type<typeof ResponseAdditionalDataOpiSchema>

export const ResponseAdditionalDataSepaSchema = Schema.StructWithRest(
  Schema.Struct({
    'sepadirectdebit.dateOfSignature': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The transaction signature date.\n\nFormat: yyyy-MM-dd',
      }),
    ),
    'sepadirectdebit.mandateId': Schema.optionalKey(
      Schema.String.annotate({
        description: 'Its value corresponds to the pspReference value of the transaction.',
      }),
    ),
    'sepadirectdebit.sepadirectdebit.dueDate': Schema.optionalKey(
      Schema.String.annotate({
        description: "The date that the the shopper's bank account is charged.",
      }),
    ),
    'sepadirectdebit.sequenceType': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sepadirectdebit.dateOfSignature',
          'sepadirectdebit.mandateId',
          'sepadirectdebit.sepadirectdebit.dueDate',
          'sepadirectdebit.sequenceType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataSepa' })

export type ResponseAdditionalDataSepa = Schema.Schema.Type<typeof ResponseAdditionalDataSepaSchema>

export const ResponseAdditionalDataSwishSchema = Schema.StructWithRest(
  Schema.Struct({
    'swish.payerAlias': Schema.optionalKey(
      Schema.String.annotate({ description: "A Swish shopper's telephone number." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['swish.payerAlias'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResponseAdditionalDataSwish' })

export type ResponseAdditionalDataSwish = Schema.Schema.Type<
  typeof ResponseAdditionalDataSwishSchema
>

export const PaymentResultSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    authCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      }),
    ),
    dccAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'Includes the currency of the conversion and the value of the transaction.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
      }),
    ),
    dccSignature: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cryptographic signature used to verify `dccQuote`.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
      }),
    ),
    fraudResult: Schema.optionalKey(
      FraudResultSchema.annotate({ description: 'The fraud result properties of the payment.' }),
    ),
    issuerUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to direct the shopper to.\n> In case of SecurePlus, do not redirect a shopper to this URL.',
      }),
    ),
    md: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({ description: 'The payment session.' }),
    ),
    paRequest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 3D request data for the issuer.\n\nIf the value is **CUPSecurePlus-CollectSMSVerificationCode**, collect an SMS code from the shopper and pass it in the `/authorise3D` request. For more information, see [3D Secure](https://docs.adyen.com/classic-integration/3d-secure).',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'authCode',
          'dccAmount',
          'dccSignature',
          'fraudResult',
          'issuerUrl',
          'md',
          'paRequest',
          'pspReference',
          'refusalReason',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentResult' })

export type PaymentResult = Schema.Schema.Type<typeof PaymentResultSchema>

export const RefundRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: AmountSchema.annotate({
      description:
        'The amount that needs to be refunded. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.String.annotate({
      description:
        'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'modificationAmount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RefundRequest' })

export type RefundRequest = Schema.Schema.Type<typeof RefundRequestSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalData', 'errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const TechnicalCancelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
      }),
    ),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.String.annotate({
      description: 'The original merchant reference to cancel.',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'modificationAmount',
          'mpiData',
          'originalMerchantReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TechnicalCancelRequest' })

export type TechnicalCancelRequest = Schema.Schema.Type<typeof TechnicalCancelRequestSchema>

export const ThreeDS2ResultRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    pspReference: Schema.String.annotate({
      description: 'The pspReference returned in the /authorise call.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['merchantAccount', 'pspReference'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ThreeDS2ResultRequest' })

export type ThreeDS2ResultRequest = Schema.Schema.Type<typeof ThreeDS2ResultRequestSchema>

export const ThreeDS2ResultResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    threeDS2Result: Schema.optionalKey(
      ThreeDS2ResultSchema.annotate({
        description: 'The result of the 3D Secure 2 authentication.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['threeDS2Result'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ThreeDS2ResultResponse' })

export type ThreeDS2ResultResponse = Schema.Schema.Type<typeof ThreeDS2ResultResponseSchema>

export const VoidPendingRefundRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    modificationAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
      }),
    ),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    originalMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original merchant reference to cancel.' }),
    ),
    originalReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      }),
    ),
    tenderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      }),
    ),
    uniqueTerminalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'merchantAccount',
          'modificationAmount',
          'mpiData',
          'originalMerchantReference',
          'originalReference',
          'platformChargebackLogic',
          'reference',
          'splits',
          'tenderReference',
          'uniqueTerminalId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VoidPendingRefundRequest' })

export type VoidPendingRefundRequest = Schema.Schema.Type<typeof VoidPendingRefundRequestSchema>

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
