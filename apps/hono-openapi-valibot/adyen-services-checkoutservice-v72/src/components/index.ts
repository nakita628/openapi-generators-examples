import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountAgeIndicator: v.pipe(
        v.picklist([
          'notApplicable',
          'thisTransaction',
          'lessThan30Days',
          'from30To60Days',
          'moreThan60Days',
        ]),
        v.description(
          "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        ),
      ),
      accountChangeDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Date when the shopper's account was last changed."),
      ),
      accountChangeIndicator: v.pipe(
        v.picklist(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days']),
        v.description(
          "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        ),
      ),
      accountCreationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Date when the shopper's account was created."),
      ),
      accountType: v.pipe(
        v.picklist(['notApplicable', 'credit', 'debit']),
        v.description(
          'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
        ),
      ),
      addCardAttemptsDay: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of attempts the shopper tried to add a card to their account in the last day.',
        ),
      ),
      deliveryAddressUsageDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the selected delivery address was first used.'),
      ),
      deliveryAddressUsageIndicator: v.pipe(
        v.picklist(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days']),
        v.description(
          'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
        ),
      ),
      homePhone: v.pipe(
        v.string(),
        v.description("Shopper's home phone number (including the country code)."),
        v.metadata({ deprecated: true }),
      ),
      mobilePhone: v.pipe(
        v.string(),
        v.description("Shopper's mobile phone number (including the country code)."),
        v.metadata({ deprecated: true }),
      ),
      passwordChangeDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date when the shopper last changed their password.'),
      ),
      passwordChangeIndicator: v.pipe(
        v.picklist([
          'notApplicable',
          'thisTransaction',
          'lessThan30Days',
          'from30To60Days',
          'moreThan60Days',
        ]),
        v.description(
          'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
        ),
      ),
      pastTransactionsDay: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
        ),
      ),
      pastTransactionsYear: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of all transactions (successful and abandoned) from this shopper in the past year.',
        ),
      ),
      paymentAccountAge: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Date this payment method was added to the shopper's account."),
      ),
      paymentAccountIndicator: v.pipe(
        v.picklist([
          'notApplicable',
          'thisTransaction',
          'lessThan30Days',
          'from30To60Days',
          'moreThan60Days',
        ]),
        v.description(
          "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        ),
      ),
      purchasesLast6Months: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of successful purchases in the last six months.'),
      ),
      suspiciousActivity: v.pipe(
        v.boolean(),
        v.description('Whether suspicious activity was recorded on this account.'),
      ),
      workPhone: v.pipe(
        v.string(),
        v.description("Shopper's work phone number (including the country code)."),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountInfo' }),
)

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const AcctInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      chAccAgeInd: v.pipe(
        v.picklist(['01', '02', '03', '04', '05']),
        v.description(
          'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        ),
      ),
      chAccChange: v.pipe(
        v.string(),
        v.description(
          'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
        ),
      ),
      chAccChangeInd: v.pipe(
        v.picklist(['01', '02', '03', '04']),
        v.description(
          'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
        ),
      ),
      chAccPwChange: v.pipe(
        v.string(),
        v.description(
          'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
        ),
      ),
      chAccPwChangeInd: v.pipe(
        v.picklist(['01', '02', '03', '04', '05']),
        v.description(
          'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        ),
      ),
      chAccString: v.pipe(
        v.string(),
        v.description(
          'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
        ),
      ),
      nbPurchaseAccount: v.pipe(
        v.string(),
        v.description(
          'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
        ),
      ),
      paymentAccAge: v.pipe(
        v.string(),
        v.description(
          'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
        ),
      ),
      paymentAccInd: v.pipe(
        v.picklist(['01', '02', '03', '04', '05']),
        v.description(
          'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        ),
      ),
      provisionAttemptsDay: v.pipe(
        v.string(),
        v.description(
          'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
        ),
      ),
      shipAddressUsage: v.pipe(
        v.string(),
        v.description(
          'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
        ),
      ),
      shipAddressUsageInd: v.pipe(
        v.picklist(['01', '02', '03', '04']),
        v.description(
          'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
        ),
      ),
      shipNameIndicator: v.pipe(
        v.picklist(['01', '02']),
        v.description(
          'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
        ),
      ),
      suspiciousAccActivity: v.pipe(
        v.picklist(['01', '02']),
        v.description(
          'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
        ),
      ),
      txnActivityDay: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3)),
        v.description(
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
        ),
      ),
      txnActivityYear: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3)),
        v.description(
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AcctInfo' }),
)

export type AcctInfo = v.InferOutput<typeof AcctInfoSchema>

export const AchDetailsSchema = v.pipe(
  v.strictObject({
    accountHolderType: v.optional(
      v.pipe(
        v.picklist(['business', 'personal']),
        v.description('The account holder type (personal or business).'),
      ),
    ),
    bankAccountNumber: v.optional(
      v.pipe(v.string(), v.description('The bank account number (without separators).')),
    ),
    bankAccountType: v.optional(
      v.pipe(
        v.picklist(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings']),
        v.description('The bank account type (checking, savings...).'),
      ),
    ),
    bankLocationId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The bank routing number of the account. The field value is `nil` in most cases.',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    encryptedBankAccountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Encrypted bank account number. The bank account number (without separators).',
        ),
      ),
    ),
    encryptedBankLocationId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
        ),
      ),
    ),
    ownerName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    transferInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
        ),
      ),
    ),
    type: v.pipe(v.optional(v.picklist(['ach', 'ach_plaid']), 'ach'), v.description('**ach**')),
  }),
  v.metadata({ ref: 'AchDetails' }),
)

export type AchDetails = v.InferOutput<typeof AchDetailsSchema>

export const AdditionalData3DSecureSchema = v.pipe(
  v.partial(
    v.strictObject({
      allow3DS2: v.pipe(
        v.string(),
        v.description(
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
        ),
        v.metadata({ deprecated: true }),
      ),
      challengeWindowSize: v.pipe(
        v.picklist(['01', '02', '03', '04', '05']),
        v.description(
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        ),
      ),
      executeThreeD: v.pipe(
        v.string(),
        v.description(
          "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
        ),
        v.metadata({ deprecated: true }),
      ),
      mpiImplementationType: v.pipe(
        v.string(),
        v.description('In case of Secure+, this field must be set to **CUPSecurePlus**.'),
      ),
      scaExemption: v.pipe(
        v.string(),
        v.description(
          'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
        ),
      ),
      threeDSVersion: v.pipe(
        v.string(),
        v.description(
          "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalData3DSecure' }),
)

export type AdditionalData3DSecure = v.InferOutput<typeof AdditionalData3DSecureSchema>

export const AdditionalDataAirlineSchema = v.pipe(
  v.strictObject({
    'airline.agency_invoice_number': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
        ),
      ),
    ),
    'airline.agency_plan_name': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
        ),
      ),
    ),
    'airline.airline_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.airline_designator_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.boarding_fee': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
        ),
      ),
    ),
    'airline.computerized_reservation_system': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
        ),
      ),
    ),
    'airline.customer_reference_number': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
        ),
      ),
    ),
    'airline.document_type': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
        ),
      ),
    ),
    'airline.flight_date': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
        ),
      ),
    ),
    'airline.issue_date': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
        ),
      ),
    ),
    'airline.leg.carrier_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.class_of_travel': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.date_of_travel': v.optional(
      v.pipe(
        v.string(),
        v.description(
          '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
        ),
      ),
    ),
    'airline.leg.depart_airport': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.depart_tax': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.destination_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.fare_base_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.flight_number': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.leg.stop_over_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
        ),
      ),
    ),
    'airline.passenger.date_of_birth': v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
        ),
      ),
    ),
    'airline.passenger.first_name': v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
        ),
      ),
    ),
    'airline.passenger.last_name': v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
        ),
      ),
    ),
    'airline.passenger.phone_number': v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
        ),
      ),
    ),
    'airline.passenger.traveller_type': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
        ),
      ),
    ),
    'airline.passenger_name': v.pipe(
      v.string(),
      v.description(
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
      ),
    ),
    'airline.ticket_issue_address': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
        ),
      ),
    ),
    'airline.ticket_number': v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
        ),
      ),
    ),
    'airline.travel_agency_code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
    'airline.travel_agency_name': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdditionalDataAirline' }),
)

export type AdditionalDataAirline = v.InferOutput<typeof AdditionalDataAirlineSchema>

export const AdditionalDataCarRentalSchema = v.pipe(
  v.partial(
    v.strictObject({
      'carRental.checkOutDate': v.pipe(
        v.string(),
        v.description('The pick-up date.\n* Date format: `yyyyMMdd`'),
      ),
      'carRental.customerServiceTollFreeNumber': v.pipe(
        v.string(),
        v.description(
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
        ),
      ),
      'carRental.daysRented': v.pipe(
        v.string(),
        v.description(
          'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
        ),
      ),
      'carRental.fuelCharges': v.pipe(
        v.string(),
        v.description(
          'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
        ),
      ),
      'carRental.insuranceCharges': v.pipe(
        v.string(),
        v.description(
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.locationCity': v.pipe(
        v.string(),
        v.description(
          'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.locationCountry': v.pipe(
        v.string(),
        v.description(
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
        ),
      ),
      'carRental.locationStateProvince': v.pipe(
        v.string(),
        v.description(
          'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.noShowIndicator': v.pipe(
        v.string(),
        v.description(
          "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
        ),
      ),
      'carRental.oneWayDropOffCharges': v.pipe(
        v.string(),
        v.description(
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
        ),
      ),
      'carRental.rate': v.pipe(
        v.string(),
        v.description(
          'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
        ),
      ),
      'carRental.rateIndicator': v.pipe(
        v.string(),
        v.description(
          'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
        ),
      ),
      'carRental.rentalAgreementNumber': v.pipe(
        v.string(),
        v.description(
          'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.rentalClassId': v.pipe(
        v.string(),
        v.description(
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.renterName': v.pipe(
        v.string(),
        v.description(
          'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.returnCity': v.pipe(
        v.string(),
        v.description(
          'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.returnCountry': v.pipe(
        v.string(),
        v.description(
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
        ),
      ),
      'carRental.returnDate': v.pipe(
        v.string(),
        v.description(
          'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
        ),
      ),
      'carRental.returnLocationId': v.pipe(
        v.string(),
        v.description(
          'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.returnStateProvince': v.pipe(
        v.string(),
        v.description(
          'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
        ),
      ),
      'carRental.taxExemptIndicator': v.pipe(
        v.string(),
        v.description(
          'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
        ),
      ),
      'travelEntertainmentAuthData.duration': v.pipe(
        v.string(),
        v.description(
          'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
        ),
      ),
      'travelEntertainmentAuthData.market': v.pipe(
        v.string(),
        v.description(
          "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataCarRental' }),
)

export type AdditionalDataCarRental = v.InferOutput<typeof AdditionalDataCarRentalSchema>

export const AdditionalDataCommonSchema = v.pipe(
  v.partial(
    v.strictObject({
      RequestedTestAcquirerResponseCode: v.pipe(
        v.string(),
        v.description(
          'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
        ),
      ),
      RequestedTestErrorResponseCode: v.pipe(
        v.string(),
        v.description(
          "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
        ),
      ),
      allowPartialAuth: v.pipe(
        v.string(),
        v.description(
          'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
        ),
      ),
      authorisationType: v.pipe(
        v.string(),
        v.description(
          'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
        ),
      ),
      autoRescue: v.pipe(
        v.string(),
        v.description(
          'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
        ),
      ),
      customRoutingFlag: v.pipe(
        v.string(),
        v.description(
          "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
        ),
      ),
      industryUsage: v.pipe(
        v.picklist(['NoShow', 'DelayedCharge']),
        v.description(
          'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
        ),
      ),
      manualCapture: v.pipe(
        v.string(),
        v.description(
          'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
        ),
      ),
      maxDaysToRescue: v.pipe(
        v.string(),
        v.description(
          'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
        ),
      ),
      networkTxReference: v.pipe(
        v.string(),
        v.description(
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
        ),
      ),
      overwriteBrand: v.pipe(
        v.string(),
        v.description(
          'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
        ),
      ),
      subMerchantCity: v.pipe(
        v.string(),
        v.description(
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
        ),
      ),
      subMerchantCountry: v.pipe(
        v.string(),
        v.description(
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
        ),
      ),
      subMerchantEmail: v.pipe(
        v.string(),
        v.description(
          'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
        ),
      ),
      subMerchantID: v.pipe(
        v.string(),
        v.description(
          'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
        ),
      ),
      subMerchantName: v.pipe(
        v.string(),
        v.description(
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
        ),
      ),
      subMerchantPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
        ),
      ),
      subMerchantPostalCode: v.pipe(
        v.string(),
        v.description(
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
        ),
      ),
      subMerchantState: v.pipe(
        v.string(),
        v.description(
          "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
        ),
      ),
      subMerchantStreet: v.pipe(
        v.string(),
        v.description(
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
        ),
      ),
      subMerchantTaxId: v.pipe(
        v.string(),
        v.description(
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
        ),
      ),
      transactionLinkId: v.pipe(
        v.string(),
        v.description(
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataCommon' }),
)

export type AdditionalDataCommon = v.InferOutput<typeof AdditionalDataCommonSchema>

export const AdditionalDataLodgingSchema = v.pipe(
  v.partial(
    v.strictObject({
      'lodging.SpecialProgramCode': v.pipe(
        v.string(),
        v.description(
          'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
        ),
      ),
      'lodging.checkInDate': v.pipe(
        v.string(),
        v.description(
          'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
        ),
      ),
      'lodging.checkOutDate': v.pipe(
        v.string(),
        v.description(
          'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
        ),
      ),
      'lodging.customerServiceTollFreeNumber': v.pipe(
        v.string(),
        v.description(
          'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
        ),
      ),
      'lodging.fireSafetyActIndicator': v.pipe(
        v.string(),
        v.description(
          "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
        ),
      ),
      'lodging.folioCashAdvances': v.pipe(
        v.string(),
        v.description(
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
        ),
      ),
      'lodging.folioNumber': v.pipe(
        v.string(),
        v.description(
          'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
        ),
      ),
      'lodging.foodBeverageCharges': v.pipe(
        v.string(),
        v.description(
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
        ),
      ),
      'lodging.noShowIndicator': v.pipe(
        v.string(),
        v.description(
          "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
        ),
      ),
      'lodging.prepaidExpenses': v.pipe(
        v.string(),
        v.description(
          'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
        ),
      ),
      'lodging.propertyPhoneNumber': v.pipe(
        v.string(),
        v.description(
          "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
        ),
      ),
      'lodging.room1.numberOfNights': v.pipe(
        v.string(),
        v.description(
          'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
        ),
      ),
      'lodging.room1.rate': v.pipe(
        v.string(),
        v.description(
          'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
        ),
      ),
      'lodging.totalRoomTax': v.pipe(
        v.string(),
        v.description(
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
        ),
      ),
      'lodging.totalTax': v.pipe(
        v.string(),
        v.description(
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
        ),
      ),
      'travelEntertainmentAuthData.duration': v.pipe(
        v.string(),
        v.description(
          'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
        ),
      ),
      'travelEntertainmentAuthData.market': v.pipe(
        v.string(),
        v.description(
          "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataLodging' }),
)

export type AdditionalDataLodging = v.InferOutput<typeof AdditionalDataLodgingSchema>

export const AdditionalDataOpenInvoiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      'openinvoicedata.merchantData': v.pipe(
        v.string(),
        v.description(
          "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
        ),
      ),
      'openinvoicedata.numberOfLines': v.pipe(
        v.string(),
        v.description(
          'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
        ),
      ),
      'openinvoicedata.recipientFirstName': v.pipe(
        v.string(),
        v.description(
          'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
        ),
      ),
      'openinvoicedata.recipientLastName': v.pipe(
        v.string(),
        v.description(
          'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
        ),
      ),
      'openinvoicedataLine[itemNr].currencyCode': v.pipe(
        v.string(),
        v.description('The three-character ISO currency code.'),
      ),
      'openinvoicedataLine[itemNr].description': v.pipe(
        v.string(),
        v.description('A text description of the product the invoice line refers to.'),
      ),
      'openinvoicedataLine[itemNr].itemAmount': v.pipe(
        v.string(),
        v.description(
          'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
        ),
      ),
      'openinvoicedataLine[itemNr].itemId': v.pipe(
        v.string(),
        v.description(
          'A unique id for this item. Required for RatePay if the description of each item is not unique.',
        ),
      ),
      'openinvoicedataLine[itemNr].itemVatAmount': v.pipe(
        v.string(),
        v.description('The VAT due for one item in the invoice line, represented in minor units.'),
      ),
      'openinvoicedataLine[itemNr].itemVatPercentage': v.pipe(
        v.string(),
        v.description(
          'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
        ),
      ),
      'openinvoicedataLine[itemNr].numberOfItems': v.pipe(
        v.string(),
        v.description('The number of units purchased of a specific product.'),
      ),
      'openinvoicedataLine[itemNr].returnShippingCompany': v.pipe(
        v.string(),
        v.description('Name of the shipping company handling the the return shipment.'),
      ),
      'openinvoicedataLine[itemNr].returnTrackingNumber': v.pipe(
        v.string(),
        v.description('The tracking number for the return of the shipment.'),
      ),
      'openinvoicedataLine[itemNr].returnTrackingUri': v.pipe(
        v.string(),
        v.description('URI where the customer can track the return of their shipment.'),
      ),
      'openinvoicedataLine[itemNr].shippingCompany': v.pipe(
        v.string(),
        v.description('Name of the shipping company handling the delivery.'),
      ),
      'openinvoicedataLine[itemNr].shippingMethod': v.pipe(
        v.string(),
        v.description('Shipping method.'),
      ),
      'openinvoicedataLine[itemNr].trackingNumber': v.pipe(
        v.string(),
        v.description('The tracking number for the shipment.'),
      ),
      'openinvoicedataLine[itemNr].trackingUri': v.pipe(
        v.string(),
        v.description('URI where the customer can track their shipment.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataOpenInvoice' }),
)

export type AdditionalDataOpenInvoice = v.InferOutput<typeof AdditionalDataOpenInvoiceSchema>

export const AdditionalDataOpiSchema = v.pipe(
  v.partial(
    v.strictObject({
      'opi.includeTransToken': v.pipe(
        v.string(),
        v.description(
          'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataOpi' }),
)

export type AdditionalDataOpi = v.InferOutput<typeof AdditionalDataOpiSchema>

export const AdditionalDataRatepaySchema = v.pipe(
  v.partial(
    v.strictObject({
      'ratepay.installmentAmount': v.pipe(
        v.string(),
        v.description('Amount the customer has to pay each month.'),
      ),
      'ratepay.interestRate': v.pipe(
        v.string(),
        v.description('Interest rate of this installment.'),
      ),
      'ratepay.lastInstallmentAmount': v.pipe(
        v.string(),
        v.description('Amount of the last installment.'),
      ),
      'ratepay.paymentFirstday': v.pipe(
        v.string(),
        v.description('Calendar day of the first payment.'),
      ),
      'ratepaydata.deliveryDate': v.pipe(
        v.string(),
        v.description('Date the merchant delivered the goods to the customer.'),
      ),
      'ratepaydata.dueDate': v.pipe(
        v.string(),
        v.description('Date by which the customer must settle the payment.'),
      ),
      'ratepaydata.invoiceDate': v.pipe(
        v.string(),
        v.description(
          'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
        ),
      ),
      'ratepaydata.invoiceId': v.pipe(
        v.string(),
        v.description('Identification name or number for the invoice, defined by the merchant.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataRatepay' }),
)

export type AdditionalDataRatepay = v.InferOutput<typeof AdditionalDataRatepaySchema>

export const AdditionalDataRetrySchema = v.pipe(
  v.partial(
    v.strictObject({
      'retry.chainAttemptNumber': v.pipe(
        v.string(),
        v.description(
          'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
        ),
      ),
      'retry.orderAttemptNumber': v.pipe(
        v.string(),
        v.description(
          'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
        ),
      ),
      'retry.skipRetry': v.pipe(
        v.string(),
        v.description(
          'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataRetry' }),
)

export type AdditionalDataRetry = v.InferOutput<typeof AdditionalDataRetrySchema>

export const AdditionalDataRiskSchema = v.pipe(
  v.partial(
    v.strictObject({
      'riskdata.[customFieldName]': v.pipe(
        v.string(),
        v.description(
          'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
        ),
      ),
      'riskdata.basket.item[itemNr].amountPerItem': v.pipe(
        v.string(),
        v.description(
          'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
      'riskdata.basket.item[itemNr].brand': v.pipe(v.string(), v.description('Brand of the item.')),
      'riskdata.basket.item[itemNr].category': v.pipe(
        v.string(),
        v.description('Category of the item.'),
      ),
      'riskdata.basket.item[itemNr].color': v.pipe(v.string(), v.description('Color of the item.')),
      'riskdata.basket.item[itemNr].currency': v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
        ),
      ),
      'riskdata.basket.item[itemNr].itemID': v.pipe(v.string(), v.description('ID of the item.')),
      'riskdata.basket.item[itemNr].manufacturer': v.pipe(
        v.string(),
        v.description('Manufacturer of the item.'),
      ),
      'riskdata.basket.item[itemNr].productTitle': v.pipe(
        v.string(),
        v.description('A text description of the product the invoice line refers to.'),
      ),
      'riskdata.basket.item[itemNr].quantity': v.pipe(
        v.string(),
        v.description('Quantity of the item purchased.'),
      ),
      'riskdata.basket.item[itemNr].receiverEmail': v.pipe(
        v.string(),
        v.description(
          'Email associated with the given product in the basket (usually in electronic gift cards).',
        ),
      ),
      'riskdata.basket.item[itemNr].size': v.pipe(v.string(), v.description('Size of the item.')),
      'riskdata.basket.item[itemNr].sku': v.pipe(
        v.string(),
        v.description('[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).'),
      ),
      'riskdata.basket.item[itemNr].upc': v.pipe(
        v.string(),
        v.description(
          '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
        ),
      ),
      'riskdata.promotions.promotion[itemNr].promotionCode': v.pipe(
        v.string(),
        v.description('Code of the promotion.'),
      ),
      'riskdata.promotions.promotion[itemNr].promotionDiscountAmount': v.pipe(
        v.string(),
        v.description(
          'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
      'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency': v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
        ),
      ),
      'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage': v.pipe(
        v.string(),
        v.description(
          "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
        ),
      ),
      'riskdata.promotions.promotion[itemNr].promotionName': v.pipe(
        v.string(),
        v.description('Name of the promotion.'),
      ),
      'riskdata.riskProfileReference': v.pipe(
        v.string(),
        v.description(
          "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
        ),
      ),
      'riskdata.skipRisk': v.pipe(
        v.string(),
        v.description(
          'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataRisk' }),
)

export type AdditionalDataRisk = v.InferOutput<typeof AdditionalDataRiskSchema>

export const AdditionalDataRiskStandaloneSchema = v.pipe(
  v.partial(
    v.strictObject({
      'PayPal.CountryCode': v.pipe(
        v.string(),
        v.description(
          "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
        ),
      ),
      'PayPal.EmailId': v.pipe(v.string(), v.description("Shopper's email.")),
      'PayPal.FirstName': v.pipe(v.string(), v.description("Shopper's first name.")),
      'PayPal.LastName': v.pipe(v.string(), v.description("Shopper's last name.")),
      'PayPal.PayerId': v.pipe(
        v.string(),
        v.description(
          'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
        ),
      ),
      'PayPal.Phone': v.pipe(v.string(), v.description("Shopper's phone number.")),
      'PayPal.ProtectionEligibility': v.pipe(
        v.string(),
        v.description(
          "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
        ),
      ),
      'PayPal.TransactionId': v.pipe(
        v.string(),
        v.description('Unique transaction ID of the payment.'),
      ),
      avsResultRaw: v.pipe(
        v.string(),
        v.description('Raw AVS result received from the acquirer, where available. Example: D'),
      ),
      bin: v.pipe(
        v.string(),
        v.description(
          'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
        ),
      ),
      cvcResultRaw: v.pipe(
        v.string(),
        v.description('Raw CVC result received from the acquirer, where available. Example: 1'),
      ),
      riskToken: v.pipe(
        v.string(),
        v.description("Unique identifier or token for the shopper's card details."),
      ),
      threeDAuthenticated: v.pipe(
        v.string(),
        v.description(
          'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
        ),
      ),
      threeDOffered: v.pipe(
        v.string(),
        v.description(
          'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
        ),
      ),
      tokenDataType: v.pipe(
        v.string(),
        v.description(
          'Required for PayPal payments only. The only supported value is: **paypal**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataRiskStandalone' }),
)

export type AdditionalDataRiskStandalone = v.InferOutput<typeof AdditionalDataRiskStandaloneSchema>

export const AdditionalDataSubMerchantSchema = v.pipe(
  v.partial(
    v.strictObject({
      'subMerchant.numberOfSubSellers': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
        ),
      ),
      'subMerchant.subSeller[subSellerNr].city': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].country': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].email': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
        ),
      ),
      'subMerchant.subSeller[subSellerNr].id': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
        ),
      ),
      'subMerchant.subSeller[subSellerNr].mcc': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].name': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
        ),
      ),
      'subMerchant.subSeller[subSellerNr].phoneNumber': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
        ),
      ),
      'subMerchant.subSeller[subSellerNr].postalCode': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].state': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].street': v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
        ),
      ),
      'subMerchant.subSeller[subSellerNr].taxId': v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataSubMerchant' }),
)

export type AdditionalDataSubMerchant = v.InferOutput<typeof AdditionalDataSubMerchantSchema>

export const AdditionalDataWalletsSchema = v.pipe(
  v.partial(
    v.strictObject({
      'androidpay.token': v.pipe(
        v.string(),
        v.description('The Android Pay token retrieved from the SDK.'),
      ),
      'masterpass.transactionId': v.pipe(
        v.string(),
        v.description('The Mastercard Masterpass Transaction ID retrieved from the SDK.'),
      ),
      'payment.token': v.pipe(
        v.string(),
        v.description('The Apple Pay token retrieved from the SDK.'),
      ),
      'paywithgoogle.token': v.pipe(
        v.string(),
        v.description('The Google Pay token retrieved from the SDK.'),
      ),
      'samsungpay.token': v.pipe(
        v.string(),
        v.description('The Samsung Pay token retrieved from the SDK.'),
      ),
      'visacheckout.callId': v.pipe(
        v.string(),
        v.description('The Visa Checkout Call ID retrieved from the SDK.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalDataWallets' }),
)

export type AdditionalDataWallets = v.InferOutput<typeof AdditionalDataWalletsSchema>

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

export const AffirmDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    financingProgram: v.optional(
      v.pipe(
        v.string(),
        v.description('The Affirm financing program to apply to this transaction.'),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('affirm'), 'affirm'), v.description('**affirm**')),
  }),
  v.metadata({ ref: 'AffirmDetails' }),
)

export type AffirmDetails = v.InferOutput<typeof AffirmDetailsSchema>

export const AfterpayDetailsSchema = v.pipe(
  v.strictObject({
    billingAddress: v.optional(
      v.pipe(v.string(), v.description('The address where to send the invoice.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address where the goods should be delivered.')),
    ),
    personalDetails: v.optional(
      v.pipe(
        v.string(),
        v.description('Shopper name, date of birth, phone number, and email address.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(
        v.picklist([
          'afterpay_default',
          'afterpaytouch',
          'afterpaytouch_US',
          'afterpay_b2b',
          'clearpay',
        ]),
        'afterpay_default',
      ),
      v.description('**afterpay_default**'),
    ),
  }),
  v.metadata({ ref: 'AfterpayDetails' }),
)

export type AfterpayDetails = v.InferOutput<typeof AfterpayDetailsSchema>

export const AgencySchema = v.pipe(
  v.partial(
    v.strictObject({
      invoiceNumber: v.pipe(
        v.string(),
        v.description(
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
        ),
      ),
      planName: v.pipe(
        v.string(),
        v.description(
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Agency' }),
)

export type Agency = v.InferOutput<typeof AgencySchema>

export const LegSchema = v.pipe(
  v.partial(
    v.strictObject({
      carrierCode: v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
        ),
      ),
      classOfTravel: v.pipe(
        v.string(),
        v.description(
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
        ),
      ),
      dateOfTravel: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
        ),
      ),
      departureAirportCode: v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
        ),
      ),
      departureTax: v.pipe(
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
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
        ),
      ),
      destinationAirportCode: v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
        ),
      ),
      fareBasisCode: v.pipe(
        v.string(),
        v.description(
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
        ),
      ),
      flightNumber: v.pipe(
        v.string(),
        v.description(
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
        ),
      ),
      stopOverCode: v.pipe(
        v.string(),
        v.description(
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Leg' }),
)

export type Leg = v.InferOutput<typeof LegSchema>

export const PassengerSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateOfBirth: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
        ),
      ),
      firstName: v.pipe(
        v.string(),
        v.description(
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
        ),
      ),
      lastName: v.pipe(
        v.string(),
        v.description(
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
        ),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
        ),
      ),
      travellerType: v.pipe(
        v.string(),
        v.description(
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Passenger' }),
)

export type Passenger = v.InferOutput<typeof PassengerSchema>

export const TicketSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueAddress: v.pipe(
        v.string(),
        v.description(
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
        ),
      ),
      issueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
        ),
      ),
      number: v.pipe(
        v.string(),
        v.description(
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Ticket' }),
)

export type Ticket = v.InferOutput<typeof TicketSchema>

export const TravelAgencySchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description(
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TravelAgency' }),
)

export type TravelAgency = v.InferOutput<typeof TravelAgencySchema>

export const AirlineSchema = v.pipe(
  v.strictObject({
    agency: v.optional(AgencySchema),
    boardingFee: v.optional(
      v.pipe(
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
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
        ),
      ),
    ),
    computerizedReservationSystem: v.optional(
      v.pipe(
        v.string(),
        v.description(
          ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
        ),
      ),
    ),
    customerReferenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
        ),
      ),
    ),
    designatorCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
        ),
      ),
    ),
    documentType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
        ),
      ),
    ),
    flightDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
        ),
      ),
    ),
    legs: v.optional(v.array(LegSchema)),
    passengerName: v.pipe(
      v.string(),
      v.description(
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
      ),
    ),
    passengers: v.optional(v.array(PassengerSchema)),
    ticket: v.optional(TicketSchema),
    travelAgency: v.optional(TravelAgencySchema),
  }),
  v.metadata({ ref: 'Airline' }),
)

export type Airline = v.InferOutput<typeof AirlineSchema>

export const AlmaDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      feeType: v.pipe(
        v.picklist(['merchantPays', 'shopperPays']),
        v.description('**Alma payment request fee type**'),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      type: v.pipe(v.literal('alma'), v.description('The payment method type.')),
    }),
  ),
  v.metadata({ ref: 'AlmaDetails' }),
)

export type AlmaDetails = v.InferOutput<typeof AlmaDetailsSchema>

export const AmazonPayDetailsSchema = v.pipe(
  v.strictObject({
    amazonPayToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    checkoutSessionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
        ),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('amazonpay'), 'amazonpay'), v.description('**amazonpay**')),
  }),
  v.metadata({ ref: 'AmazonPayDetails' }),
)

export type AmazonPayDetails = v.InferOutput<typeof AmazonPayDetailsSchema>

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

export const AmountsSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      ),
    ),
    values: v.pipe(
      v.array(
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
      ),
      v.description(
        'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amounts' }),
)

export type Amounts = v.InferOutput<typeof AmountsSchema>

export const AncvDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      beneficiaryId: v.pipe(
        v.string(),
        v.description('ANCV account identification (email or account number)'),
      ),
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      recurringDetailReference: v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      type: v.pipe(v.literal('ancv'), v.description('**ancv**')),
    }),
  ),
  v.metadata({ ref: 'AncvDetails' }),
)

export type AncvDetails = v.InferOutput<typeof AncvDetailsSchema>

export const AndroidPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('androidpay'), 'androidpay'),
      v.description('**androidpay**'),
    ),
  }),
  v.metadata({ ref: 'AndroidPayDetails' }),
)

export type AndroidPayDetails = v.InferOutput<typeof AndroidPayDetailsSchema>

export const AppIdentifierInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      androidPackageId: v.pipe(
        v.string(),
        v.description('The Android package identifier for this app.'),
      ),
      iosScheme: v.pipe(v.string(), v.description('The iOS URL scheme for this app.')),
    }),
  ),
  v.metadata({ ref: 'AppIdentifierInfo' }),
)

export type AppIdentifierInfo = v.InferOutput<typeof AppIdentifierInfoSchema>

export const ApplePayDetailsSchema = v.pipe(
  v.strictObject({
    applePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description(
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('applepay'), 'applepay'), v.description('**applepay**')),
  }),
  v.metadata({ ref: 'ApplePayDetails' }),
)

export type ApplePayDetails = v.InferOutput<typeof ApplePayDetailsSchema>

export const ApplePayDonationsSchema = v.pipe(
  v.strictObject({
    applePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description(
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('applepay'), 'applepay'), v.description('**applepay**')),
  }),
  v.metadata({ ref: 'ApplePayDonations' }),
)

export type ApplePayDonations = v.InferOutput<typeof ApplePayDonationsSchema>

export const ApplePaySessionRequestSchema = v.pipe(
  v.strictObject({
    displayName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
      ),
    ),
    domainName: v.pipe(
      v.string(),
      v.description(
        'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
      ),
    ),
    merchantIdentifier: v.pipe(
      v.string(),
      v.description(
        'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
      ),
    ),
  }),
  v.metadata({ ref: 'ApplePaySessionRequest' }),
)

export type ApplePaySessionRequest = v.InferOutput<typeof ApplePaySessionRequestSchema>

export const ApplePaySessionResponseSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      v.string(),
      v.description(
        'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
      ),
    ),
  }),
  v.metadata({ ref: 'ApplePaySessionResponse' }),
)

export type ApplePaySessionResponse = v.InferOutput<typeof ApplePaySessionResponseSchema>

export const CommonFieldSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the field. For example, Name of External Platform.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Version of the field. For example, Version of External Platform.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommonField' }),
)

export type CommonField = v.InferOutput<typeof CommonFieldSchema>

export const ExternalPlatformSchema = v.pipe(
  v.partial(
    v.strictObject({
      integrator: v.pipe(v.string(), v.description('External platform integrator.')),
      name: v.pipe(
        v.string(),
        v.description('Name of the field. For example, Name of External Platform.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Version of the field. For example, Version of External Platform.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ExternalPlatform' }),
)

export type ExternalPlatform = v.InferOutput<typeof ExternalPlatformSchema>

export const MerchantDeviceSchema = v.pipe(
  v.partial(
    v.strictObject({
      os: v.pipe(v.string(), v.description('Operating system running on the merchant device.')),
      osVersion: v.pipe(
        v.string(),
        v.description('Version of the operating system on the merchant device.'),
      ),
      reference: v.pipe(v.string(), v.description('Merchant device reference.')),
    }),
  ),
  v.metadata({ ref: 'MerchantDevice' }),
)

export type MerchantDevice = v.InferOutput<typeof MerchantDeviceSchema>

export const ShopperInteractionDeviceSchema = v.pipe(
  v.partial(
    v.strictObject({
      locale: v.pipe(v.string(), v.description('Locale on the shopper interaction device.')),
      os: v.pipe(
        v.string(),
        v.description('Operating system running on the shopper interaction device.'),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description('Version of the operating system on the shopper interaction device.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ShopperInteractionDevice' }),
)

export type ShopperInteractionDevice = v.InferOutput<typeof ShopperInteractionDeviceSchema>

export const ApplicationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      adyenLibrary: v.pipe(
        CommonFieldSchema,
        v.description(
          'Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc.',
        ),
      ),
      adyenPaymentSource: v.pipe(
        CommonFieldSchema,
        v.description(
          'Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc.',
        ),
      ),
      externalPlatform: v.pipe(
        ExternalPlatformSchema,
        v.description(
          'Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc.',
        ),
      ),
      merchantApplication: v.pipe(
        CommonFieldSchema,
        v.description(
          'Merchant developed software, such as cashier application, used to interact with the Adyen API.',
        ),
      ),
      merchantDevice: v.pipe(MerchantDeviceSchema, v.description('Merchant device information.')),
      shopperInteractionDevice: v.pipe(
        ShopperInteractionDeviceSchema,
        v.description(
          'Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApplicationInfo' }),
)

export type ApplicationInfo = v.InferOutput<typeof ApplicationInfoSchema>

export const AuPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('aupay'), 'aupay'), v.description('**aupay**')),
  }),
  v.metadata({ ref: 'AuPayDetails' }),
)

export type AuPayDetails = v.InferOutput<typeof AuPayDetailsSchema>

export const ThreeDSRequestDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      challengeWindowSize: v.pipe(
        v.picklist(['01', '02', '03', '04', '05']),
        v.description(
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        ),
      ),
      dataOnly: v.pipe(
        v.picklist(['false', 'true']),
        v.description(
          'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
        ),
      ),
      nativeThreeDS: v.pipe(
        v.picklist(['preferred', 'disabled']),
        v.description(
          "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
        ),
      ),
      threeDSVersion: v.pipe(
        v.picklist(['2.1.0', '2.2.0']),
        v.description(
          'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSRequestData' }),
)

export type ThreeDSRequestData = v.InferOutput<typeof ThreeDSRequestDataSchema>

export const AuthenticationDataSchema = v.pipe(
  v.strictObject({
    attemptAuthentication: v.optional(
      v.pipe(
        v.picklist(['always', 'never']),
        v.description(
          "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
        ),
      ),
    ),
    authenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
      ),
    ),
    threeDSRequestData: v.optional(
      v.pipe(
        ThreeDSRequestDataSchema,
        v.description('Object with additional parameters for the 3D Secure authentication flow.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AuthenticationData' }),
)

export type AuthenticationData = v.InferOutput<typeof AuthenticationDataSchema>

export const BacsDirectDebitDetailsSchema = v.pipe(
  v.strictObject({
    bankAccountNumber: v.optional(
      v.pipe(v.string(), v.description('The bank account number (without separators).')),
    ),
    bankLocationId: v.optional(
      v.pipe(v.string(), v.description('The bank routing number of the account.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    holderName: v.optional(
      v.pipe(v.string(), v.description('The name of the bank account holder.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    transferInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('directdebit_GB'), 'directdebit_GB'),
      v.description('**directdebit_GB**'),
    ),
  }),
  v.metadata({ ref: 'BacsDirectDebitDetails' }),
)

export type BacsDirectDebitDetails = v.InferOutput<typeof BacsDirectDebitDetailsSchema>

export const BrowserInfoSchema = v.pipe(
  v.strictObject({
    acceptHeader: v.pipe(
      v.string(),
      v.description("The accept header value of the shopper's browser."),
    ),
    colorDepth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
      ),
    ),
    javaEnabled: v.pipe(
      v.boolean(),
      v.description("Boolean value indicating if the shopper's browser is able to execute Java."),
    ),
    javaScriptEnabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
      ),
    ),
    screenHeight: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The total height of the shopper's device screen in pixels."),
    ),
    screenWidth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The total width of the shopper's device screen in pixels."),
    ),
    timeZoneOffset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "Time difference between UTC time and the shopper's browser local time, in minutes.",
      ),
    ),
    userAgent: v.pipe(v.string(), v.description("The user agent value of the shopper's browser.")),
  }),
  v.metadata({ ref: 'BrowserInfo' }),
)

export type BrowserInfo = v.InferOutput<typeof BrowserInfoSchema>

export const ForexQuoteSchema = v.pipe(
  v.strictObject({
    account: v.optional(v.pipe(v.string(), v.description('The account name.'))),
    accountType: v.optional(v.pipe(v.string(), v.description('The account type.'))),
    baseAmount: v.optional(v.pipe(AmountSchema, v.description('The base amount.'))),
    basePoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The base points.'),
    ),
    buy: v.optional(v.pipe(AmountSchema, v.description('The buy rate.'))),
    interbank: v.optional(v.pipe(AmountSchema, v.description('The interbank amount.'))),
    reference: v.optional(
      v.pipe(v.string(), v.description('The reference assigned to the forex quote request.')),
    ),
    sell: v.optional(v.pipe(AmountSchema, v.description('The sell rate.'))),
    signature: v.optional(
      v.pipe(v.string(), v.description('The signature to validate the integrity.')),
    ),
    source: v.optional(v.pipe(v.string(), v.description('The source of the forex quote.'))),
    type: v.optional(v.pipe(v.string(), v.description('The type of forex.'))),
    validTill: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date until which the forex quote is valid.'),
    ),
  }),
  v.metadata({ ref: 'ForexQuote' }),
)

export type ForexQuote = v.InferOutput<typeof ForexQuoteSchema>

export const InstallmentsSchema = v.pipe(
  v.strictObject({
    extra: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
        ),
      ),
    ),
    plan: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
        ),
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
      ),
    ),
  }),
  v.metadata({ ref: 'Installments' }),
)

export type Installments = v.InferOutput<typeof InstallmentsSchema>

export const MerchantRiskIndicatorSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressMatch: v.pipe(
        v.boolean(),
        v.description('Whether the chosen delivery address is identical to the billing address.'),
      ),
      deliveryAddressIndicator: v.pipe(
        v.picklist([
          'shipToBillingAddress',
          'shipToVerifiedAddress',
          'shipToNewAddress',
          'shipToStore',
          'digitalGoods',
          'goodsNotShipped',
          'other',
        ]),
        v.description(
          'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
        ),
      ),
      deliveryEmail: v.pipe(
        v.string(),
        v.description('The delivery email address (for digital goods).'),
        v.metadata({ deprecated: true }),
      ),
      deliveryEmailAddress: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(254)),
        v.description(
          'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
        ),
      ),
      deliveryTimeframe: v.pipe(
        v.picklist([
          'electronicDelivery',
          'sameDayShipping',
          'overnightShipping',
          'twoOrMoreDaysShipping',
        ]),
        v.description(
          'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
        ),
      ),
      giftCardAmount: v.pipe(
        AmountSchema,
        v.description(
          'For prepaid or gift card purchase, the purchase amount total of prepaid or gift card(s).',
        ),
      ),
      giftCardCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
        ),
      ),
      giftCardCurr: v.pipe(
        v.string(),
        v.description(
          'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
        ),
      ),
      preOrderDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'For pre-order purchases, the expected date this product will be available to the shopper.',
        ),
      ),
      preOrderPurchase: v.pipe(
        v.boolean(),
        v.description('Indicator for whether this transaction is for pre-ordering a product.'),
      ),
      preOrderPurchaseInd: v.pipe(
        v.string(),
        v.description(
          'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
        ),
      ),
      reorderItems: v.pipe(
        v.boolean(),
        v.description(
          'Indicator for whether the shopper has already purchased the same items in the past.',
        ),
      ),
      reorderItemsInd: v.pipe(
        v.string(),
        v.description(
          'Indicates whether the cardholder is reordering previously purchased merchandise.',
        ),
      ),
      shipIndicator: v.pipe(
        v.string(),
        v.description('Indicates shipping method chosen for the transaction.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MerchantRiskIndicator' }),
)

export type MerchantRiskIndicator = v.InferOutput<typeof MerchantRiskIndicatorSchema>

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

export const NameSchema = v.pipe(
  v.strictObject({
    firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
    lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
  }),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const SplitAmountSchema = v.pipe(
  v.strictObject({
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
        ),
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
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
  v.metadata({ ref: 'SplitAmount' }),
)

export type SplitAmount = v.InferOutput<typeof SplitAmountSchema>

export const SplitSchema = v.pipe(
  v.strictObject({
    account: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
        ),
      ),
    ),
    amount: v.optional(
      v.pipe(
        SplitAmountSchema,
        v.description(
          'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Your description for the split item.')),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
      ),
    ),
  }),
  v.metadata({ ref: 'Split' }),
)

export type Split = v.InferOutput<typeof SplitSchema>

export const DeviceRenderOptionsSchema = v.pipe(
  v.strictObject({
    sdkInterface: v.pipe(
      v.optional(v.picklist(['native', 'html', 'both']), 'both'),
      v.description('Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both'),
    ),
    sdkUiType: v.optional(
      v.pipe(
        v.array(v.picklist(['multiSelect', 'otherHtml', 'outOfBand', 'singleSelect', 'text'])),
        v.description(
          'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DeviceRenderOptions' }),
)

export type DeviceRenderOptions = v.InferOutput<typeof DeviceRenderOptionsSchema>

export const PhoneSchema = v.pipe(
  v.partial(
    v.strictObject({
      cc: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('Country code. Length: 1–3 digits.'),
      ),
      subscriber: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15)),
        v.description('Subscriber number. Length: 4-15  digits.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const SDKEphemPubKeySchema = v.pipe(
  v.partial(
    v.strictObject({
      crv: v.pipe(
        v.string(),
        v.description('The `crv` value as received from the 3D Secure 2 SDK.'),
      ),
      kty: v.pipe(
        v.string(),
        v.description('The `kty` value as received from the 3D Secure 2 SDK.'),
      ),
      x: v.pipe(v.string(), v.description('The `x` value as received from the 3D Secure 2 SDK.')),
      y: v.pipe(v.string(), v.description('The `y` value as received from the 3D Secure 2 SDK.')),
    }),
  ),
  v.metadata({ ref: 'SDKEphemPubKey' }),
)

export type SDKEphemPubKey = v.InferOutput<typeof SDKEphemPubKeySchema>

export const ThreeDSRequestorAuthenticationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      threeDSReqAuthData: v.pipe(
        v.string(),
        v.description(
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
        ),
      ),
      threeDSReqAuthMethod: v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06']),
        v.description(
          'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
        ),
      ),
      threeDSReqAuthTimestamp: v.pipe(
        v.pipe(v.string(), v.codePoints(12)),
        v.description(
          'Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSRequestorAuthenticationInfo' }),
)

export type ThreeDSRequestorAuthenticationInfo = v.InferOutput<
  typeof ThreeDSRequestorAuthenticationInfoSchema
>

export const ThreeDSRequestorPriorAuthenticationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      threeDSReqPriorAuthData: v.pipe(
        v.string(),
        v.description(
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
        ),
      ),
      threeDSReqPriorAuthMethod: v.pipe(
        v.picklist(['01', '02', '03', '04']),
        v.description(
          'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
        ),
      ),
      threeDSReqPriorAuthTimestamp: v.pipe(
        v.pipe(v.string(), v.codePoints(12)),
        v.description(
          'Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM',
        ),
      ),
      threeDSReqPriorRef: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description(
          'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSRequestorPriorAuthenticationInfo' }),
)

export type ThreeDSRequestorPriorAuthenticationInfo = v.InferOutput<
  typeof ThreeDSRequestorPriorAuthenticationInfoSchema
>

export const ThreeDS2RequestDataSchema = v.pipe(
  v.strictObject({
    acctInfo: v.optional(
      v.pipe(
        AcctInfoSchema,
        v.description(
          'Additional information about the cardholder’s account provided by the 3DS Requestor.',
        ),
      ),
    ),
    acctType: v.optional(
      v.pipe(
        v.picklist(['01', '02', '03']),
        v.description(
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
        ),
      ),
    ),
    acquirerBIN: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
        ),
      ),
    ),
    acquirerMerchantID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
        ),
      ),
    ),
    addrMatch: v.optional(
      v.pipe(
        v.picklist(['Y', 'N']),
        v.description(
          'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
        ),
      ),
    ),
    authenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
      ),
      v.metadata({ deprecated: true }),
    ),
    challengeIndicator: v.optional(
      v.pipe(
        v.picklist([
          'noPreference',
          'requestNoChallenge',
          'requestChallenge',
          'requestChallengeAsMandate',
        ]),
        v.description(
          'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    deviceChannel: v.pipe(
      v.string(),
      v.description('The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`'),
    ),
    deviceRenderOptions: v.optional(
      v.pipe(
        DeviceRenderOptionsSchema,
        v.description(
          'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
        ),
      ),
    ),
    homePhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
        ),
      ),
    ),
    merchantName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
        ),
      ),
    ),
    messageVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The `messageVersion` value indicating the 3D Secure 2 protocol version.'),
      ),
    ),
    mobilePhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
    notificationURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
        ),
      ),
    ),
    payTokenInd: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
        ),
      ),
    ),
    paymentAuthenticationUseCase: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Indicates the type of payment for which an authentication is requested (message extension)',
        ),
      ),
    ),
    purchaseInstalData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
        ),
      ),
    ),
    recurringExpiry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
        ),
      ),
    ),
    recurringFrequency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4)),
        v.description(
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
        ),
      ),
    ),
    sdkAppID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    sdkEncData: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    sdkEphemPubKey: v.optional(
      v.pipe(
        SDKEphemPubKeySchema,
        v.description(
          'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    sdkMaxTimeout: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        60,
      ),
      v.description(
        'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
      ),
    ),
    sdkReferenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    sdkTransID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    sdkVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
        ),
      ),
    ),
    threeDSCompInd: v.optional(
      v.pipe(v.string(), v.description('Completion indicator for the device fingerprinting.')),
    ),
    threeDSRequestorAuthenticationInd: v.optional(
      v.pipe(v.string(), v.description('Indicates the type of Authentication request.')),
    ),
    threeDSRequestorAuthenticationInfo: v.optional(
      v.pipe(
        ThreeDSRequestorAuthenticationInfoSchema,
        v.description(
          'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
        ),
      ),
    ),
    threeDSRequestorChallengeInd: v.optional(
      v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06']),
        v.description(
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        ),
      ),
    ),
    threeDSRequestorID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
        ),
      ),
    ),
    threeDSRequestorName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
        ),
      ),
    ),
    threeDSRequestorPriorAuthenticationInfo: v.optional(
      v.pipe(
        ThreeDSRequestorPriorAuthenticationInfoSchema,
        v.description(
          'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
        ),
      ),
    ),
    threeDSRequestorURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
        ),
      ),
    ),
    transType: v.optional(
      v.pipe(
        v.picklist(['01', '03', '10', '11', '28']),
        v.description(
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        ),
      ),
    ),
    transactionType: v.optional(
      v.pipe(
        v.picklist([
          'goodsOrServicePurchase',
          'checkAcceptance',
          'accountFunding',
          'quasiCashTransaction',
          'prepaidActivationAndLoad',
        ]),
        v.description('Identify the type of the transaction being authenticated.'),
      ),
    ),
    whiteListStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
        ),
      ),
    ),
    workPhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ThreeDS2RequestData' }),
)

export type ThreeDS2RequestData = v.InferOutput<typeof ThreeDS2RequestDataSchema>

export const BalanceCheckRequestSchema = v.pipe(
  v.strictObject({
    accountInfo: v.optional(
      v.pipe(
        AccountInfoSchema,
        v.description(
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    additionalAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
        ),
      ),
    ),
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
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
    browserInfo: v.optional(
      v.pipe(
        BrowserInfoSchema,
        v.description(
          "The shopper's browser information.\n> The 3D Secure 2 guidance for `browserInfo` applies to the later `/payments` request, not to this balance check. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`.\n>\n> This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment.",
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
        ),
      ),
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
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    dccQuote: v.optional(
      v.pipe(
        ForexQuoteSchema,
        v.description('The forex quote as returned in the response of the forex service.'),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    deliveryDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        ),
      ),
    ),
    deviceFingerprint: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description(
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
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
    installments: v.optional(
      v.pipe(
        InstallmentsSchema,
        v.description(
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
        ),
      ),
    ),
    localizedShopperStatement: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
        ),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
        ),
      ),
    ),
    merchantRiskIndicator: v.optional(
      v.pipe(
        MerchantRiskIndicatorSchema,
        v.description(
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
        ),
      ),
    ),
    orderReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
        ),
      ),
    ),
    paymentMethod: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The collection that contains the type of the payment method and its specific information.',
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
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
        ),
      ),
    ),
    selectedBrand: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
        ),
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
    sessionId: v.optional(
      v.pipe(v.string(), v.description('A session ID used to identify a payment session.')),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
        ),
      ),
    ),
    shopperIP: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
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
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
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
    shopperStatement: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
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
    threeDS2RequestData: v.optional(
      v.pipe(
        ThreeDS2RequestDataSchema,
        v.description(
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
        ),
      ),
    ),
    threeDSAuthenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      ),
      v.metadata({ deprecated: true }),
    ),
    totalsGroup: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description(
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
        ),
      ),
    ),
    trustedShopper: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set to true if the payment should be routed to a trusted MID.'),
      ),
    ),
  }),
  v.metadata({ ref: 'BalanceCheckRequest' }),
)

export type BalanceCheckRequest = v.InferOutput<typeof BalanceCheckRequestSchema>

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

export const FraudResultSchema = v.pipe(
  v.strictObject({
    accountScore: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total fraud score generated by the risk checks.'),
    ),
    results: v.optional(
      v.pipe(
        v.array(FraudCheckResultSchema),
        v.description('The result of the individual risk checks.'),
      ),
    ),
  }),
  v.metadata({ ref: 'FraudResult' }),
)

export type FraudResult = v.InferOutput<typeof FraudResultSchema>

export const BalanceCheckResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
    ),
    balance: v.pipe(AmountSchema, v.description('The balance for the payment method.')),
    fraudResult: v.optional(
      v.pipe(FraudResultSchema, v.description('The fraud result properties of the payment.')),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
    ),
    refusalReason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
        ),
      ),
    ),
    resultCode: v.pipe(
      v.picklist(['Success', 'NotEnoughBalance', 'Failed']),
      v.description(
        'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
      ),
    ),
    transactionLimit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The maximum spendable balance for a single transaction. Applicable to some gift cards.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'BalanceCheckResponse' }),
)

export type BalanceCheckResponse = v.InferOutput<typeof BalanceCheckResponseSchema>

export const BillDeskDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.pipe(v.string(), v.description("The issuer id of the shopper's selected bank.")),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.picklist(['billdesk_online', 'billdesk_wallet']), v.description('**billdesk**')),
  }),
  v.metadata({ ref: 'BillDeskDetails' }),
)

export type BillDeskDetails = v.InferOutput<typeof BillDeskDetailsSchema>

export const BillingAddressSchema = v.pipe(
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
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description(
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3)),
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
  v.metadata({ ref: 'BillingAddress' }),
)

export type BillingAddress = v.InferOutput<typeof BillingAddressSchema>

export const BlikDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      blikCode: v.pipe(v.string(), v.description('BLIK code consisting of 6 digits.')),
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      recurringDetailReference: v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      type: v.pipe(v.literal('blik'), v.description('**blik**')),
    }),
  ),
  v.metadata({ ref: 'BlikDetails' }),
)

export type BlikDetails = v.InferOutput<typeof BlikDetailsSchema>

export const EncryptedOrderDataSchema = v.pipe(
  v.strictObject({
    orderData: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The encrypted order data.'),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('The `pspReference` that belongs to the order.'),
    ),
  }),
  v.metadata({ ref: 'EncryptedOrderData' }),
)

export type EncryptedOrderData = v.InferOutput<typeof EncryptedOrderDataSchema>

export const CancelOrderRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account identifier that orderData belongs to.'),
    ),
    order: v.pipe(
      EncryptedOrderDataSchema,
      v.description(
        'The order request object that contains a pspReference that represents the order and the matching encrypted order data.',
      ),
    ),
  }),
  v.metadata({ ref: 'CancelOrderRequest' }),
)

export type CancelOrderRequest = v.InferOutput<typeof CancelOrderRequestSchema>

export const CancelOrderResponseSchema = v.pipe(
  v.strictObject({
    pspReference: v.pipe(
      v.string(),
      v.description('A unique reference of the cancellation request.'),
    ),
    resultCode: v.pipe(
      v.literal('Received'),
      v.description(
        'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
      ),
    ),
  }),
  v.metadata({ ref: 'CancelOrderResponse' }),
)

export type CancelOrderResponse = v.InferOutput<typeof CancelOrderResponseSchema>

export const PickupInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(
        v.string(),
        v.description(
          'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
        ),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
        ),
      ),
      stateOrProvince: v.pipe(
        v.string(),
        v.description(
          'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PickupInfo' }),
)

export type PickupInfo = v.InferOutput<typeof PickupInfoSchema>

export const RentalSurchargesSchema = v.pipe(
  v.partial(
    v.strictObject({
      fuel: v.pipe(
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
          'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
        ),
      ),
      insurance: v.pipe(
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
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
        ),
      ),
      oneWayDropOff: v.pipe(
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
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RentalSurcharges' }),
)

export type RentalSurcharges = v.InferOutput<typeof RentalSurchargesSchema>

export const ReturnInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(
        v.string(),
        v.description(
          'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
        ),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
        ),
      ),
      stateOrProvince: v.pipe(
        v.string(),
        v.description(
          'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ReturnInfo' }),
)

export type ReturnInfo = v.InferOutput<typeof ReturnInfoSchema>

export const CarRentalSchema = v.pipe(
  v.strictObject({
    customerServicePhoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
        ),
      ),
    ),
    noShow: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
        ),
      ),
    ),
    pickupInfo: v.optional(PickupInfoSchema),
    rateType: v.optional(
      v.pipe(
        v.picklist(['daily', 'weekly']),
        v.description(
          'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
        ),
      ),
    ),
    rentalAgreementNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
        ),
      ),
    ),
    rentalClassId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
        ),
      ),
    ),
    rentalDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
        ),
      ),
    ),
    rentalRate: v.optional(
      v.pipe(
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
          'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
        ),
      ),
    ),
    rentalSurcharges: v.optional(RentalSurchargesSchema),
    renterName: v.pipe(
      v.string(),
      v.description(
        'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
      ),
    ),
    returnInfo: v.optional(ReturnInfoSchema),
    taxExempt: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CarRental' }),
)

export type CarRental = v.InferOutput<typeof CarRentalSchema>

export const CardBrandDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      healthcare: v.pipe(
        v.boolean(),
        v.description('Indicates if the card supports FSA/HSA healthcare payments.'),
      ),
      supported: v.pipe(v.boolean(), v.description('Indicates if you support the card brand.')),
      type: v.pipe(v.string(), v.description('The name of the card brand.')),
    }),
  ),
  v.metadata({ ref: 'CardBrandDetails' }),
)

export type CardBrandDetails = v.InferOutput<typeof CardBrandDetailsSchema>

export const CardDetailsSchema = v.pipe(
  v.strictObject({
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
        ),
      ),
    ),
    brand: v.optional(
      v.pipe(
        v.string(),
        v.description('Secondary brand of the card. For example: **plastix**, **hmclub**.'),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    'cupsecureplus.smscode': v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
    cvc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    encryptedCard: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40000)),
        v.description(
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
        ),
      ),
    ),
    encryptedCardNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card number.'),
      ),
    ),
    encryptedExpiryMonth: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry month.'),
      ),
    ),
    encryptedExpiryYear: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry year.'),
      ),
    ),
    encryptedPassword: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description(
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
        ),
      ),
    ),
    encryptedSecurityCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card verification code.'),
      ),
    ),
    expiryMonth: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    expiryYear: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    fastlaneData: v.optional(v.pipe(v.string(), v.description('The encoded fastlane data blob'))),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    holderName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The name of the card holder.'),
      ),
    ),
    networkPaymentReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
        ),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
        ),
      ),
    ),
    srcCorrelationId: v.optional(
      v.pipe(v.string(), v.description('An identifier used for the Click to Pay transaction.')),
    ),
    srcDigitalCardId: v.optional(
      v.pipe(v.string(), v.description('The SRC reference for the Click to Pay token.')),
    ),
    srcScheme: v.optional(
      v.pipe(v.string(), v.description('The scheme that is being used for Click to Pay.')),
    ),
    srcTokenReference: v.optional(
      v.pipe(v.string(), v.description('The reference for the Click to Pay token.')),
    ),
    storeClickToPayProfile: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(
        v.picklist(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay']),
        'scheme',
      ),
      v.description(
        'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      ),
    ),
  }),
  v.metadata({ ref: 'CardDetails' }),
)

export type CardDetails = v.InferOutput<typeof CardDetailsSchema>

export const CardDetailsRequestSchema = v.pipe(
  v.strictObject({
    cardNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
        ),
      ),
    ),
    encryptedCardNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card number.'),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
        ),
      ),
    ),
    supportedBrands: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CardDetailsRequest' }),
)

export type CardDetailsRequest = v.InferOutput<typeof CardDetailsRequestSchema>

export const CardDetailsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      brands: v.pipe(
        v.array(CardBrandDetailsSchema),
        v.description('The list of brands identified for the card.'),
      ),
      fundingSource: v.pipe(
        v.string(),
        v.description(
          'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
        ),
      ),
      isCardCommercial: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
        ),
      ),
      issuingCountryCode: v.pipe(
        v.string(),
        v.description('The two-letter country code  of the country where the card was issued.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CardDetailsResponse' }),
)

export type CardDetailsResponse = v.InferOutput<typeof CardDetailsResponseSchema>

export const CardDonationsSchema = v.pipe(
  v.strictObject({
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
        ),
      ),
    ),
    brand: v.optional(
      v.pipe(
        v.string(),
        v.description('Secondary brand of the card. For example: **plastix**, **hmclub**.'),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    'cupsecureplus.smscode': v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
    cvc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    encryptedCard: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40000)),
        v.description(
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
        ),
      ),
    ),
    encryptedCardNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card number.'),
      ),
    ),
    encryptedExpiryMonth: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry month.'),
      ),
    ),
    encryptedExpiryYear: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry year.'),
      ),
    ),
    encryptedPassword: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description(
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
        ),
      ),
    ),
    encryptedSecurityCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card verification code.'),
      ),
    ),
    expiryMonth: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    expiryYear: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    fastlaneData: v.optional(v.pipe(v.string(), v.description('The encoded fastlane data blob'))),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    holderName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The name of the card holder.'),
      ),
    ),
    networkPaymentReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
        ),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
        ),
      ),
    ),
    srcCorrelationId: v.optional(
      v.pipe(v.string(), v.description('An identifier used for the Click to Pay transaction.')),
    ),
    srcDigitalCardId: v.optional(
      v.pipe(v.string(), v.description('The SRC reference for the Click to Pay token.')),
    ),
    srcScheme: v.optional(
      v.pipe(v.string(), v.description('The scheme that is being used for Click to Pay.')),
    ),
    srcTokenReference: v.optional(
      v.pipe(v.string(), v.description('The reference for the Click to Pay token.')),
    ),
    storeClickToPayProfile: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(
        v.picklist(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay']),
        'scheme',
      ),
      v.description(
        'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      ),
    ),
  }),
  v.metadata({ ref: 'CardDonations' }),
)

export type CardDonations = v.InferOutput<typeof CardDonationsSchema>

export const CashAppDetailsSchema = v.pipe(
  v.strictObject({
    cashtag: v.optional(
      v.pipe(v.string(), v.description('Cash App issued cashtag for recurring payment')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    customerId: v.optional(
      v.pipe(v.string(), v.description('Cash App issued customerId for recurring payment')),
    ),
    grantId: v.optional(
      v.pipe(v.string(), v.description('Cash App issued grantId for one time payment')),
    ),
    onFileGrantId: v.optional(
      v.pipe(v.string(), v.description('Cash App issued onFileGrantId for recurring payment')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    requestId: v.optional(v.pipe(v.string(), v.description('Cash App request id'))),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    subtype: v.optional(v.pipe(v.string(), v.description('The payment method subtype.'))),
    type: v.pipe(v.optional(v.literal('cashapp'), 'cashapp'), v.description('cashapp')),
  }),
  v.metadata({ ref: 'CashAppDetails' }),
)

export type CashAppDetails = v.InferOutput<typeof CashAppDetailsSchema>

export const CellulantDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.optional(v.pipe(v.string(), v.description('The Cellulant issuer.'))),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('cellulant'), 'cellulant'), v.description('**Cellulant**')),
  }),
  v.metadata({ ref: 'CellulantDetails' }),
)

export type CellulantDetails = v.InferOutput<typeof CellulantDetailsSchema>

export const CheckoutAwaitActionSchema = v.pipe(
  v.strictObject({
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    type: v.pipe(v.literal('await'), v.description('**await**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutAwaitAction' }),
)

export type CheckoutAwaitAction = v.InferOutput<typeof CheckoutAwaitActionSchema>

export const CheckoutBankAccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountType: v.pipe(
        v.picklist(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings']),
        v.description('The type of the bank account.'),
      ),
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
  v.metadata({ ref: 'CheckoutBankAccount' }),
)

export type CheckoutBankAccount = v.InferOutput<typeof CheckoutBankAccountSchema>

export const CheckoutBankTransferActionSchema = v.pipe(
  v.strictObject({
    accountNumber: v.optional(
      v.pipe(v.string(), v.description('The account number of the bank transfer.')),
    ),
    bankCode: v.optional(v.pipe(v.string(), v.description('The bank code of the bank transfer.'))),
    beneficiary: v.optional(v.pipe(v.string(), v.description('The name of the account holder.'))),
    bic: v.optional(v.pipe(v.string(), v.description('The BIC of the IBAN.'))),
    branchCode: v.optional(
      v.pipe(v.string(), v.description('The branch code of the bank transfer.')),
    ),
    downloadUrl: v.optional(
      v.pipe(v.string(), v.description('The url to download payment details with.')),
    ),
    iban: v.optional(v.pipe(v.string(), v.description('The IBAN of the bank transfer.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    reference: v.optional(v.pipe(v.string(), v.description('The transfer reference.'))),
    routingNumber: v.optional(
      v.pipe(v.string(), v.description('The routing number of the bank transfer.')),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.string(),
        v.description('The e-mail of the shopper, included if an e-mail was sent to the shopper.'),
      ),
    ),
    sortCode: v.optional(v.pipe(v.string(), v.description('The sort code of the bank transfer.'))),
    totalAmount: v.optional(
      v.pipe(AmountSchema, v.description('The amount of the bank transfer.')),
    ),
    type: v.pipe(v.literal('bankTransfer'), v.description('The type of the action.')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutBankTransferAction' }),
)

export type CheckoutBankTransferAction = v.InferOutput<typeof CheckoutBankTransferActionSchema>

export const CheckoutDelegatedAuthenticationActionSchema = v.pipe(
  v.strictObject({
    authorisationToken: v.optional(
      v.pipe(v.string(), v.description('A token needed to authorise a payment.')),
    ),
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description('A token to pass to the delegatedAuthentication component.'),
      ),
    ),
    type: v.pipe(
      v.literal('delegatedAuthentication'),
      v.description('**delegatedAuthentication**'),
    ),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutDelegatedAuthenticationAction' }),
)

export type CheckoutDelegatedAuthenticationAction = v.InferOutput<
  typeof CheckoutDelegatedAuthenticationActionSchema
>

export const CheckoutForwardAccountUpdateResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      result: v.pipe(
        v.picklist([
          'CardChanged',
          'CardExpiryChanged',
          'CloseAccount',
          'ContactCardAccountHolder',
          'Error',
          'NoChange',
        ]),
        v.description(
          'The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nPossible values:\n* NoChange\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n* ContactCardAccountHolder\n* Error',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutForwardAccountUpdateResult' }),
)

export type CheckoutForwardAccountUpdateResult = v.InferOutput<
  typeof CheckoutForwardAccountUpdateResultSchema
>

export const CheckoutForwardNetworkTokenResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      swapped: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutForwardNetworkTokenResult' }),
)

export type CheckoutForwardNetworkTokenResult = v.InferOutput<
  typeof CheckoutForwardNetworkTokenResultSchema
>

export const CheckoutNetworkTokenOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      includeCryptogram: v.pipe(
        v.boolean(),
        v.description('Set to **true** to enable forwarding network token cryptograms.'),
      ),
      useNetworkToken: v.pipe(
        v.boolean(),
        v.description('Set to **true** to forward the network token for a card.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutNetworkTokenOption' }),
)

export type CheckoutNetworkTokenOption = v.InferOutput<typeof CheckoutNetworkTokenOptionSchema>

export const CheckoutForwardRequestOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountUpdate: v.pipe(
        v.boolean(),
        v.description('Set to **true** to check if the account tied to the card has been updated.'),
      ),
      dryRun: v.pipe(
        v.boolean(),
        v.description(
          'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
        ),
      ),
      networkToken: v.pipe(
        CheckoutNetworkTokenOptionSchema,
        v.description('The object that contains the details for forwarding a network token.'),
      ),
      networkTxReferencePaths: v.pipe(
        v.array(v.string()),
        v.description(
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
        ),
      ),
      tokenize: v.pipe(
        v.boolean(),
        v.description(
          'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
        ),
      ),
      transactionLinkIdPaths: v.pipe(
        v.array(v.string()),
        v.description(
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutForwardRequestOptions' }),
)

export type CheckoutForwardRequestOptions = v.InferOutput<
  typeof CheckoutForwardRequestOptionsSchema
>

export const CheckoutForwardRequestCardSchema = v.pipe(
  v.strictObject({
    cvc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
        ),
      ),
    ),
    encryptedCardNumber: v.optional(
      v.pipe(v.string(), v.description('The encrypted card number.')),
    ),
    encryptedExpiryMonth: v.optional(
      v.pipe(v.string(), v.description('The encrypted expiryMonth')),
    ),
    encryptedExpiryYear: v.optional(
      v.pipe(v.string(), v.description('The encrypted card expiry year.')),
    ),
    encryptedSecurityCode: v.optional(
      v.pipe(v.string(), v.description('The encrypted security code.')),
    ),
    expiryMonth: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
        ),
      ),
    ),
    expiryYear: v.optional(v.pipe(v.string(), v.description('The card expiry year.'))),
    holderName: v.optional(v.pipe(v.string(), v.description('The name of the cardholder.'))),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('scheme'), 'scheme'),
      v.description(
        'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      ),
    ),
  }),
  v.metadata({ ref: 'CheckoutForwardRequestCard' }),
)

export type CheckoutForwardRequestCard = v.InferOutput<typeof CheckoutForwardRequestCardSchema>

export const CheckoutOutgoingForwardRequestSchema = v.pipe(
  v.strictObject({
    body: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20000)),
      v.description(
        'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
      ),
    ),
    credentials: v.optional(
      v.pipe(
        v.string(),
        v.description('Your credentials that are needed to authenticate with the third party.'),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
        ),
      ),
    ),
    httpMethod: v.pipe(
      v.picklist(['post', 'put', 'patch']),
      v.description(
        'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
      ),
    ),
    urlSuffix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CheckoutOutgoingForwardRequest' }),
)

export type CheckoutOutgoingForwardRequest = v.InferOutput<
  typeof CheckoutOutgoingForwardRequestSchema
>

export const CheckoutForwardRequestSchema = v.pipe(
  v.strictObject({
    amount: v.optional(v.pipe(AmountSchema, v.description('The amount of the forwarded payment.'))),
    baseUrl: v.pipe(
      v.string(),
      v.description(
        'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
      ),
    ),
    merchantAccount: v.pipe(v.string(), v.description('Your merchant account.')),
    merchantReference: v.optional(
      v.pipe(v.string(), v.description('Merchant defined payment reference.')),
    ),
    options: v.optional(
      v.pipe(
        CheckoutForwardRequestOptionsSchema,
        v.description('The customizations that can be applied when making a forward request.'),
      ),
    ),
    paymentMethod: v.optional(
      v.pipe(CheckoutForwardRequestCardSchema, v.description('The card details.')),
    ),
    request: v.pipe(
      CheckoutOutgoingForwardRequestSchema,
      v.description(
        'The [details of the request](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#request-to-adyen-card) that you want to forward to the third-party.',
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CheckoutForwardRequest' }),
)

export type CheckoutForwardRequest = v.InferOutput<typeof CheckoutForwardRequestSchema>

export const CheckoutForwardResponseFromUrlSchema = v.pipe(
  v.partial(
    v.strictObject({
      body: v.pipe(
        v.string(),
        v.description(
          'The body of the response Adyen received from the third party, in string format.',
        ),
      ),
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The HTTP headers of the response Adyen received from the third party.'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status of the response Adyen received from the third party.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutForwardResponseFromUrl' }),
)

export type CheckoutForwardResponseFromUrl = v.InferOutput<
  typeof CheckoutForwardResponseFromUrlSchema
>

export const CheckoutForwardResponseSchema = v.pipe(
  v.strictObject({
    accountUpdate: v.optional(
      v.pipe(
        CheckoutForwardAccountUpdateResultSchema,
        v.description(
          'Account update details for the forwarded request, including the result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nReturning the result of the Real Time Account Updater is in [pilot phase](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#handle-the-result), and not yet widely available.',
        ),
      ),
    ),
    merchantReference: v.optional(
      v.pipe(v.string(), v.description('Merchant defined payment reference.')),
    ),
    networkToken: v.optional(
      v.pipe(
        CheckoutForwardNetworkTokenResultSchema,
        v.description(
          'Network token details for the forwarded request, including whether the Primary Account Number (PAN) was successfully swapped for a network token.',
        ),
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
        ),
      ),
    ),
    response: v.pipe(
      CheckoutForwardResponseFromUrlSchema,
      v.description('The details of the response Adyen received from the third party.'),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the token.')),
    ),
  }),
  v.metadata({ ref: 'CheckoutForwardResponse' }),
)

export type CheckoutForwardResponse = v.InferOutput<typeof CheckoutForwardResponseSchema>

export const CheckoutNativeRedirectActionSchema = v.pipe(
  v.strictObject({
    data: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
        ),
      ),
    ),
    method: v.optional(
      v.pipe(v.string(), v.description('Specifies the HTTP method, for example GET or POST.')),
    ),
    nativeRedirectData: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
        ),
      ),
    ),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    type: v.pipe(v.literal('nativeRedirect'), v.description('**nativeRedirect**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutNativeRedirectAction' }),
)

export type CheckoutNativeRedirectAction = v.InferOutput<typeof CheckoutNativeRedirectActionSchema>

export const CheckoutOrderResponseSchema = v.pipe(
  v.strictObject({
    amount: v.optional(v.pipe(AmountSchema, v.description('The initial amount of the order.'))),
    expiresAt: v.optional(v.pipe(v.string(), v.description('The expiry date for the order.'))),
    orderData: v.optional(v.pipe(v.string(), v.description('The encrypted order data.'))),
    pspReference: v.pipe(
      v.string(),
      v.description('The `pspReference` that belongs to the order.'),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('The merchant reference for the order.')),
    ),
    remainingAmount: v.optional(
      v.pipe(AmountSchema, v.description('The updated remaining amount.')),
    ),
  }),
  v.metadata({ ref: 'CheckoutOrderResponse' }),
)

export type CheckoutOrderResponse = v.InferOutput<typeof CheckoutOrderResponseSchema>

export const CheckoutQrCodeActionSchema = v.pipe(
  v.strictObject({
    expiresAt: v.optional(v.pipe(v.string(), v.description('Expiry time of the QR code.'))),
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    qrCodeData: v.optional(
      v.pipe(v.string(), v.description('The contents of the QR code as a UTF8 string.')),
    ),
    type: v.pipe(v.literal('qrCode'), v.description('**qrCode**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutQrCodeAction' }),
)

export type CheckoutQrCodeAction = v.InferOutput<typeof CheckoutQrCodeActionSchema>

export const CheckoutRedirectActionSchema = v.pipe(
  v.strictObject({
    data: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
        ),
      ),
    ),
    method: v.optional(
      v.pipe(v.string(), v.description('Specifies the HTTP method, for example GET or POST.')),
    ),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    type: v.pipe(v.literal('redirect'), v.description('**redirect**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutRedirectAction' }),
)

export type CheckoutRedirectAction = v.InferOutput<typeof CheckoutRedirectActionSchema>

export const CheckoutSDKActionSchema = v.pipe(
  v.strictObject({
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    sdkData: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('The data to pass to the SDK.')),
    ),
    type: v.pipe(v.picklist(['sdk', 'wechatpaySDK']), v.description('The type of the action.')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutSDKAction' }),
)

export type CheckoutSDKAction = v.InferOutput<typeof CheckoutSDKActionSchema>

export const CheckoutSessionInstallmentOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      plans: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
        ),
      ),
      preselectedValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Preselected number of installments offered for this payment method.'),
      ),
      values: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutSessionInstallmentOption' }),
)

export type CheckoutSessionInstallmentOption = v.InferOutput<
  typeof CheckoutSessionInstallmentOptionSchema
>

export const CheckoutSessionThreeDS2RequestDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      homePhone: v.pipe(
        PhoneSchema,
        v.description(
          "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
      mobilePhone: v.pipe(
        PhoneSchema,
        v.description(
          "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
      threeDSRequestorChallengeInd: v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06']),
        v.description(
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        ),
      ),
      workPhone: v.pipe(
        PhoneSchema,
        v.description(
          "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckoutSessionThreeDS2RequestData' }),
)

export type CheckoutSessionThreeDS2RequestData = v.InferOutput<
  typeof CheckoutSessionThreeDS2RequestDataSchema
>

export const CheckoutThreeDS2ActionSchema = v.pipe(
  v.strictObject({
    authorisationToken: v.optional(
      v.pipe(v.string(), v.description('A token needed to authorise a payment.')),
    ),
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    subtype: v.optional(v.pipe(v.string(), v.description('A subtype of the token.'))),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description('A token to pass to the 3DS2 Component to get the fingerprint.'),
      ),
    ),
    type: v.pipe(v.literal('threeDS2'), v.description('**threeDS2**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutThreeDS2Action' }),
)

export type CheckoutThreeDS2Action = v.InferOutput<typeof CheckoutThreeDS2ActionSchema>

export const CheckoutVoucherActionSchema = v.pipe(
  v.strictObject({
    alternativeReference: v.optional(
      v.pipe(v.string(), v.description('The voucher alternative reference code.')),
    ),
    collectionInstitutionNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('A collection institution number (store number) for Econtext Pay-Easy ATM.'),
      ),
    ),
    downloadUrl: v.optional(v.pipe(v.string(), v.description('The URL to download the voucher.'))),
    entity: v.optional(v.pipe(v.string(), v.description('An entity number of Multibanco.'))),
    expiresAt: v.optional(
      v.pipe(v.string(), v.description('The date time of the voucher expiry.')),
    ),
    initialAmount: v.optional(v.pipe(AmountSchema, v.description('The initial amount.'))),
    instructionsUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL to the detailed instructions to make payment using the voucher.'),
      ),
    ),
    issuer: v.optional(v.pipe(v.string(), v.description('The issuer of the voucher.'))),
    maskedTelephoneNumber: v.optional(
      v.pipe(v.string(), v.description('The shopper telephone number (partially masked).')),
    ),
    merchantName: v.optional(v.pipe(v.string(), v.description('The merchant name.'))),
    merchantReference: v.optional(v.pipe(v.string(), v.description('The merchant reference.'))),
    passCreationToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
        ),
      ),
    ),
    paymentData: v.optional(v.pipe(v.string(), v.description('Encoded payment data.'))),
    paymentMethodType: v.optional(
      v.pipe(v.string(), v.description('Specifies the payment method.')),
    ),
    reference: v.optional(v.pipe(v.string(), v.description('The voucher reference code.'))),
    shopperEmail: v.optional(v.pipe(v.string(), v.description('The shopper email.'))),
    shopperName: v.optional(v.pipe(v.string(), v.description('The shopper name.'))),
    surcharge: v.optional(v.pipe(AmountSchema, v.description('The surcharge amount.'))),
    totalAmount: v.optional(
      v.pipe(AmountSchema, v.description('The total amount (initial plus surcharge amount).')),
    ),
    type: v.pipe(v.literal('voucher'), v.description('**voucher**')),
    url: v.optional(v.pipe(v.string(), v.description('Specifies the URL to redirect to.'))),
  }),
  v.metadata({ ref: 'CheckoutVoucherAction' }),
)

export type CheckoutVoucherAction = v.InferOutput<typeof CheckoutVoucherActionSchema>

export const CompanySchema = v.pipe(
  v.partial(
    v.strictObject({
      homepage: v.pipe(v.string(), v.description("The company website's home page.")),
      name: v.pipe(v.string(), v.description('The company name.')),
      registrationNumber: v.pipe(v.string(), v.description('Registration number of the company.')),
      registryLocation: v.pipe(v.string(), v.description('Registry location of the company.')),
      taxId: v.pipe(v.string(), v.description('Tax ID of the company.')),
      type: v.pipe(v.string(), v.description('The company type.')),
    }),
  ),
  v.metadata({ ref: 'Company' }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const ConfidenceScoreSchema = v.pipe(
  v.partial(v.strictObject({ errors: v.array(v.string()), score: v.number() })),
  v.metadata({ ref: 'ConfidenceScore' }),
)

export type ConfidenceScore = v.InferOutput<typeof ConfidenceScoreSchema>

export const DeliveryAddressSchema = v.pipe(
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
    firstName: v.optional(v.string()),
    houseNumberOrName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('The number or name of the house. Maximum length: 3000 characters.'),
    ),
    lastName: v.optional(v.string()),
    postalCode: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description(
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3)),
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
  v.metadata({ ref: 'DeliveryAddress' }),
)

export type DeliveryAddress = v.InferOutput<typeof DeliveryAddressSchema>

export const HealthcareSchema = v.pipe(
  v.strictObject({
    dentalValue: v.optional(
      v.pipe(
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
          'The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
        ),
      ),
    ),
    otherMedicalValue: v.optional(
      v.pipe(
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
          'The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
        ),
      ),
    ),
    prescriptionValue: v.optional(
      v.pipe(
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
          'The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
        ),
      ),
    ),
    totalHealthcareValue: v.pipe(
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
        'The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      ),
    ),
    visionPrescriptionValue: v.optional(
      v.pipe(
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
          'The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Healthcare' }),
)

export type Healthcare = v.InferOutput<typeof HealthcareSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.strictObject({
      countryCode: v.pipe(
        v.string(),
        v.description(
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
        ),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
        ),
      ),
      stateOrProvince: v.pipe(
        v.string(),
        v.description(
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const ItemDetailLineSchema = v.pipe(
  v.partial(
    v.strictObject({
      commodityCode: v.pipe(
        v.string(),
        v.description(
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
        ),
      ),
      discountAmount: v.pipe(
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
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
        ),
      ),
      productCode: v.pipe(
        v.string(),
        v.description(
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
        ),
      ),
      quantity: v.pipe(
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
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
        ),
      ),
      totalAmount: v.pipe(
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
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
        ),
      ),
      unitOfMeasure: v.pipe(
        v.string(),
        v.description(
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
        ),
      ),
      unitPrice: v.pipe(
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
          'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ItemDetailLine' }),
)

export type ItemDetailLine = v.InferOutput<typeof ItemDetailLineSchema>

export const LevelTwoThreeSchema = v.pipe(
  v.partial(
    v.strictObject({
      customerReferenceNumber: v.pipe(
        v.string(),
        v.description(
          'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
        ),
      ),
      destination: v.pipe(DestinationSchema, v.description('The destination address information.')),
      dutyAmount: v.pipe(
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
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
        ),
      ),
      freightAmount: v.pipe(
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
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
        ),
      ),
      itemDetailLines: v.pipe(
        v.array(ItemDetailLineSchema),
        v.description('The list of item detail lines.'),
      ),
      orderDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
        ),
      ),
      shipFromPostalCode: v.pipe(
        v.string(),
        v.description(
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
        ),
      ),
      totalTaxAmount: v.pipe(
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
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LevelTwoThree' }),
)

export type LevelTwoThree = v.InferOutput<typeof LevelTwoThreeSchema>

export const FolioSchema = v.pipe(
  v.partial(
    v.strictObject({
      cashAdvances: v.pipe(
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
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
        ),
      ),
      number: v.pipe(
        v.string(),
        v.description(
          "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Folio' }),
)

export type Folio = v.InferOutput<typeof FolioSchema>

export const RoomSchema = v.pipe(
  v.partial(
    v.strictObject({
      numberOfNights: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
        ),
      ),
      rate: v.pipe(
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
          'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const LodgingSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkInDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
        ),
      ),
      checkOutDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
        ),
      ),
      customerServicePhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
        ),
      ),
      fireSafetyCompliance: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
        ),
      ),
      folio: v.pipe(FolioSchema, v.description('The folio information for the booking.')),
      foodBeverageCharges: v.pipe(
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
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
        ),
      ),
      lodgingChargeType: v.pipe(
        v.picklist(['advanceDeposit', 'noShow', 'stay']),
        v.description(
          'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
        ),
      ),
      noShow: v.pipe(
        v.boolean(),
        v.description(
          "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
        ),
      ),
      prepaidExpenses: v.pipe(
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
          'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
        ),
      ),
      propertyPhoneNumber: v.pipe(
        v.string(),
        v.description(
          "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
        ),
      ),
      renterName: v.pipe(
        v.string(),
        v.description(
          'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
        ),
      ),
      rooms: v.pipe(v.array(RoomSchema), v.description('The list of rooms booked.')),
      totalRoomTax: v.pipe(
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
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
        ),
      ),
      totalTax: v.pipe(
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
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Lodging' }),
)

export type Lodging = v.InferOutput<typeof LodgingSchema>

export const TemporaryServicesSchema = v.pipe(
  v.partial(
    v.strictObject({
      employeeName: v.pipe(
        v.string(),
        v.description(
          'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
        ),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
        ),
      ),
      hourRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
        ),
      ),
      hoursWorked: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
        ),
      ),
      jobDescription: v.pipe(
        v.string(),
        v.description(
          'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
        ),
      ),
      serviceRequestor: v.pipe(
        v.string(),
        v.description(
          'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
        ),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TemporaryServices' }),
)

export type TemporaryServices = v.InferOutput<typeof TemporaryServicesSchema>

export const EnhancedSchemeDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      airline: v.pipe(
        AirlineSchema,
        v.description(
          '[Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings.',
        ),
      ),
      carRental: v.pipe(
        CarRentalSchema,
        v.description(
          '[Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings.',
        ),
      ),
      healthcare: v.pipe(
        HealthcareSchema,
        v.description(
          'Healthcare auto-substantiation amounts for FSA/HSA card transactions. The amounts are used to qualify for reduced interchange rates on healthcare-eligible cards.',
        ),
      ),
      levelTwoThree: v.pipe(
        LevelTwoThreeSchema,
        v.description(
          '[Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings.',
        ),
      ),
      lodging: v.pipe(
        LodgingSchema,
        v.description(
          '[Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings.',
        ),
      ),
      temporaryServices: v.pipe(
        TemporaryServicesSchema,
        v.description(
          '[Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EnhancedSchemeData' }),
)

export type EnhancedSchemeData = v.InferOutput<typeof EnhancedSchemeDataSchema>

export const FundOriginSchema = v.pipe(
  v.partial(
    v.strictObject({
      billingAddress: v.pipe(
        AddressSchema,
        v.description('The address where to send the invoice.'),
      ),
      shopperEmail: v.pipe(
        v.string(),
        v.description('The email address of the person funding the money.'),
      ),
      shopperName: v.pipe(NameSchema, v.description('The name of the person funding the money.')),
      telephoneNumber: v.pipe(
        v.string(),
        v.description('The phone number of the person funding the money.'),
      ),
      walletIdentifier: v.pipe(
        v.string(),
        v.description('The unique identifier of the wallet where the funds are coming from.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FundOrigin' }),
)

export type FundOrigin = v.InferOutput<typeof FundOriginSchema>

export const SubMerchantSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(
        v.string(),
        v.description(
          "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
        ),
      ),
      country: v.pipe(
        v.string(),
        v.description(
          "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
        ),
      ),
      mcc: v.pipe(
        v.string(),
        v.description(
          "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
        ),
      ),
      taxId: v.pipe(
        v.string(),
        v.description(
          'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SubMerchant' }),
)

export type SubMerchant = v.InferOutput<typeof SubMerchantSchema>

export const FundRecipientSchema = v.pipe(
  v.partial(
    v.strictObject({
      IBAN: v.pipe(
        v.string(),
        v.description('The IBAN of the bank account where the funds are being transferred to.'),
      ),
      billingAddress: v.pipe(
        AddressSchema,
        v.description('The address where to send the invoice.'),
      ),
      paymentMethod: v.pipe(
        CardDetailsSchema,
        v.description('The payment method used by the shopper.'),
      ),
      shopperEmail: v.pipe(v.string(), v.description('The email address of the shopper.')),
      shopperName: v.pipe(NameSchema, v.description('The name of the shopper.')),
      shopperReference: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      subMerchant: v.pipe(
        SubMerchantSchema,
        v.description(
          "Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient.\nThe final merchant who will receive the money, also known as a [sub-merchant](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#submerchant).",
        ),
      ),
      telephoneNumber: v.pipe(v.string(), v.description('The telephone number of the shopper.')),
      walletIdentifier: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
        ),
      ),
      walletOwnerTaxId: v.pipe(
        v.string(),
        v.description('The tax identifier of the person receiving the funds.'),
      ),
      walletPurpose: v.pipe(
        v.picklist([
          'identifiedBoleto',
          'transferDifferentWallet',
          'transferOwnWallet',
          'transferSameWallet',
          'unidentifiedBoleto',
        ]),
        v.description('The purpose of a digital wallet transaction.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FundRecipient' }),
)

export type FundRecipient = v.InferOutput<typeof FundRecipientSchema>

export const LineItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      amountExcludingTax: v.pipe(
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
          'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        ),
      ),
      amountIncludingTax: v.pipe(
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
          'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        ),
      ),
      brand: v.pipe(v.string(), v.description('Brand of the item.')),
      color: v.pipe(v.string(), v.description('Color of the item.')),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('Description of the line item.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the line item.')),
      imageUrl: v.pipe(v.string(), v.description('Link to the picture of the purchased item.')),
      itemCategory: v.pipe(
        v.string(),
        v.description('Item category, used by the payment methods PayPal and Ratepay.'),
      ),
      manufacturer: v.pipe(v.string(), v.description('Manufacturer of the item.')),
      marketplaceSellerId: v.pipe(v.string(), v.description('Marketplace seller id.')),
      productUrl: v.pipe(v.string(), v.description('Link to the purchased item.')),
      quantity: v.pipe(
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
        v.description('Number of items.'),
      ),
      receiverEmail: v.pipe(
        v.string(),
        v.description(
          'Email associated with the given product in the basket (usually in electronic gift cards).',
        ),
      ),
      returnShippingCompany: v.pipe(
        v.string(),
        v.description('Shipping company handling the return of the item.'),
      ),
      returnTrackingNumber: v.pipe(
        v.string(),
        v.description('Tracking number for the return of the item.'),
      ),
      returnTrackingUri: v.pipe(
        v.string(),
        v.description('Tracking URI for the return of the item.'),
      ),
      riskCategory: v.pipe(
        v.string(),
        v.description(
          'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
        ),
      ),
      shippingCompany: v.pipe(
        v.string(),
        v.description('Shipping company handling the delivery of the item.'),
      ),
      shippingMethod: v.pipe(
        v.string(),
        v.description('Shipping method used to deliver the item.'),
      ),
      size: v.pipe(v.string(), v.description('Size of the item.')),
      sku: v.pipe(v.string(), v.description('Stock keeping unit.')),
      taxAmount: v.pipe(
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
          'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        ),
      ),
      taxPercentage: v.pipe(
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
          'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
        ),
      ),
      trackingNumber: v.pipe(
        v.string(),
        v.description('Tracking number for the delivery of the item.'),
      ),
      trackingUri: v.pipe(v.string(), v.description('Tracking URI for the delivery of the item.')),
      upc: v.pipe(v.string(), v.description('Universal Product Code.')),
    }),
  ),
  v.metadata({ ref: 'LineItem' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const MandateSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.string(),
      v.description('The billing amount (in minor units) of the recurring transactions.'),
    ),
    amountRule: v.optional(
      v.pipe(
        v.picklist(['max', 'exact']),
        v.description(
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
        ),
      ),
    ),
    billingAttemptsRule: v.optional(
      v.pipe(
        v.picklist(['on', 'before', 'after']),
        v.description(
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
        ),
      ),
    ),
    billingDay: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
        ),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of transactions that can be performed within the given frequency.',
        ),
      ),
    ),
    endsAt: v.pipe(
      v.string(),
      v.description('End date of the billing plan, in YYYY-MM-DD format.'),
    ),
    frequency: v.pipe(
      v.picklist([
        'adhoc',
        'daily',
        'weekly',
        'biWeekly',
        'monthly',
        'quarterly',
        'halfYearly',
        'yearly',
      ]),
      v.description(
        'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      ),
    ),
    remarks: v.optional(
      v.pipe(
        v.string(),
        v.description('The message shown by UPI to the shopper on the approval screen.'),
      ),
    ),
    startsAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Mandate' }),
)

export type Mandate = v.InferOutput<typeof MandateSchema>

export const ThreeDSecureDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      authenticationResponse: v.pipe(
        v.picklist(['Y', 'N', 'U', 'A']),
        v.description(
          'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
        ),
      ),
      cavv: v.pipe(
        v.string(),
        v.description(
          'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
        ),
      ),
      cavvAlgorithm: v.pipe(
        v.string(),
        v.description('The CAVV algorithm used. Include this only for 3D Secure 1.'),
      ),
      challengeCancel: v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06', '07']),
        v.description(
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        ),
      ),
      directoryResponse: v.pipe(
        v.picklist(['A', 'C', 'D', 'I', 'N', 'R', 'U', 'Y']),
        v.description('In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n'),
      ),
      dsTransID: v.pipe(
        v.string(),
        v.description(
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
        ),
      ),
      eci: v.pipe(v.string(), v.description('The electronic commerce indicator.')),
      riskScore: v.pipe(
        v.string(),
        v.description(
          'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
        ),
      ),
      threeDSVersion: v.pipe(v.string(), v.description('The version of the 3D Secure protocol.')),
      tokenAuthenticationVerificationValue: v.pipe(
        v.string(),
        v.description(
          'Network token authentication verification value (TAVV). The network token cryptogram.',
        ),
      ),
      transStatusReason: v.pipe(
        v.string(),
        v.description(
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
        ),
      ),
      xid: v.pipe(
        v.string(),
        v.description(
          'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSecureData' }),
)

export type ThreeDSecureData = v.InferOutput<typeof ThreeDSecureDataSchema>

export const PlatformChargebackLogicSchema = v.pipe(
  v.partial(
    v.strictObject({
      behavior: v.pipe(
        v.picklist([
          'deductFromOneBalanceAccount',
          'deductAccordingToSplitRatio',
          'deductFromLiableAccount',
        ]),
        v.description(
          'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
        ),
      ),
      costAllocationAccount: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
        ),
      ),
      targetAccount: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PlatformChargebackLogic' }),
)

export type PlatformChargebackLogic = v.InferOutput<typeof PlatformChargebackLogicSchema>

export const RiskDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      clientData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description(
          'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
        ),
      ),
      customFields: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Any custom fields used as part of the input to configured risk rules.'),
      ),
      fraudOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
        ),
      ),
      profileReference: v.pipe(
        v.string(),
        v.description(
          "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RiskData' }),
)

export type RiskData = v.InferOutput<typeof RiskDataSchema>

export const ShopperNameSchema = v.pipe(
  v.strictObject({
    firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
    lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
  }),
  v.metadata({ ref: 'ShopperName' }),
)

export type ShopperName = v.InferOutput<typeof ShopperNameSchema>

export const ThirdPartyTokenRedundancyInfoSchema = v.pipe(
  v.strictObject({
    requestParameters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
        ),
      ),
    ),
    requestTemplateCode: v.pipe(
      v.string(),
      v.description(
        'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
      ),
    ),
  }),
  v.metadata({ ref: 'ThirdPartyTokenRedundancyInfo' }),
)

export type ThirdPartyTokenRedundancyInfo = v.InferOutput<
  typeof ThirdPartyTokenRedundancyInfoSchema
>

export const CreateCheckoutSessionRequestSchema = v.pipe(
  v.strictObject({
    accountInfo: v.optional(
      v.pipe(
        AccountInfoSchema,
        v.description(
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    additionalAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
        ),
      ),
    ),
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    allowedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The amount of the payment.')),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    authenticationData: v.optional(
      v.pipe(AuthenticationDataSchema, v.description('Configuration data for 3DS payments.')),
    ),
    billingAddress: v.optional(
      v.pipe(BillingAddressSchema, v.description('The address where to send the invoice.')),
    ),
    blockedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.picklist(['iOS', 'Android', 'Web']),
        v.description(
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
        ),
      ),
    ),
    company: v.optional(v.pipe(CompanySchema, v.description('Information regarding the company.'))),
    countryCode: v.optional(
      v.pipe(v.string(), v.description("The shopper's two-letter country code.")),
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
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    deliverAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        DeliveryAddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    enableOneClick: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
        ),
      ),
    ),
    enablePayOut: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
        ),
      ),
    ),
    enableRecurring: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
        ),
      ),
    ),
    enhancedSchemeData: v.optional(
      v.pipe(
        EnhancedSchemeDataSchema,
        v.description(
          '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
        ),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
        ),
      ),
    ),
    fundOrigin: v.optional(
      v.pipe(FundOriginSchema, v.description('The person or entity funding the money.')),
    ),
    fundRecipient: v.optional(
      v.pipe(FundRecipientSchema, v.description('the person or entity receiving the money')),
    ),
    installmentOptions: v.optional(
      v.pipe(
        v.record(v.string(), CheckoutSessionInstallmentOptionSchema),
        v.description(
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    mandate: v.optional(
      v.pipe(
        MandateSchema,
        v.description('The mandate details to initiate recurring transaction.'),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
        ),
      ),
    ),
    mode: v.pipe(
      v.optional(v.picklist(['embedded', 'hosted']), 'embedded'),
      v.description(
        'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      ),
    ),
    mpiData: v.optional(
      v.pipe(
        ThreeDSecureDataSchema,
        v.description(
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
        ),
      ),
    ),
    payable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
        ),
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
      ),
    ),
    recurringExpiry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
        ),
      ),
    ),
    recurringFrequency: v.optional(
      v.pipe(
        v.string(),
        v.description('Minimum number of days between authorisations. Only for 3D Secure 2.'),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    redirectFromIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
        ),
      ),
    ),
    redirectToIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
        ),
      ),
    ),
    reference: v.pipe(v.string(), v.description('The reference to uniquely identify a payment.')),
    returnUrl: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      ),
    ),
    riskData: v.optional(
      v.pipe(RiskDataSchema, v.description('Any risk-related settings to apply to the payment.')),
    ),
    shopperConversionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
        ),
      ),
    ),
    shopperEmail: v.optional(v.pipe(v.string(), v.description("The shopper's email address."))),
    shopperIP: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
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
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
        ),
      ),
    ),
    shopperName: v.optional(
      v.pipe(
        ShopperNameSchema,
        v.description(
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    showInstallmentAmount: v.optional(
      v.pipe(v.boolean(), v.description('Set to true to show the payment amount per installment.')),
    ),
    showRemovePaymentMethodButton: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    splitCardFundingSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
        ),
      ),
    ),
    storeFiltrationMode: v.optional(
      v.pipe(
        v.picklist(['exclusive', 'inclusive', 'skipFilter']),
        v.description(
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        ),
      ),
    ),
    storePaymentMethod: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
        ),
      ),
    ),
    storePaymentMethodMode: v.optional(
      v.pipe(
        v.picklist(['askForConsent', 'disabled', 'enabled']),
        v.description(
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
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
    themeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
        ),
      ),
    ),
    thirdPartyTokenRedundancyInfo: v.optional(
      v.pipe(
        ThirdPartyTokenRedundancyInfoSchema,
        v.description(
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
        ),
      ),
    ),
    threeDS2RequestData: v.optional(
      v.pipe(
        CheckoutSessionThreeDS2RequestDataSchema,
        v.description(
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
        ),
      ),
    ),
    threeDSAuthenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      ),
      v.metadata({ deprecated: true }),
    ),
    trustedShopper: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set to true if the payment should be routed to a trusted MID.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateCheckoutSessionRequest' }),
)

export type CreateCheckoutSessionRequest = v.InferOutput<typeof CreateCheckoutSessionRequestSchema>

export const CreateCheckoutSessionResponseSchema = v.pipe(
  v.strictObject({
    accountInfo: v.optional(
      v.pipe(
        AccountInfoSchema,
        v.description(
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    additionalAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
        ),
      ),
    ),
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    allowedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The amount of the payment.')),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    authenticationData: v.optional(
      v.pipe(AuthenticationDataSchema, v.description('Configuration data for 3DS payments.')),
    ),
    billingAddress: v.optional(
      v.pipe(BillingAddressSchema, v.description('The address where to send the invoice.')),
    ),
    blockedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.picklist(['iOS', 'Android', 'Web']),
        v.description(
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
        ),
      ),
    ),
    company: v.optional(v.pipe(CompanySchema, v.description('Information regarding the company.'))),
    countryCode: v.optional(
      v.pipe(v.string(), v.description("The shopper's two-letter country code.")),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
        ),
      ),
    ),
    deliverAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        DeliveryAddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    enableOneClick: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
        ),
      ),
    ),
    enablePayOut: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
        ),
      ),
    ),
    enableRecurring: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
        ),
      ),
    ),
    enhancedSchemeData: v.optional(
      v.pipe(
        EnhancedSchemeDataSchema,
        v.description(
          '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
        ),
      ),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      ),
    ),
    fundOrigin: v.optional(
      v.pipe(FundOriginSchema, v.description('The person or entity funding the money.')),
    ),
    fundRecipient: v.optional(
      v.pipe(FundRecipientSchema, v.description('the person or entity receiving the money')),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique identifier of the session.'),
      v.metadata({ readOnly: true }),
    ),
    installmentOptions: v.optional(
      v.pipe(
        v.record(v.string(), CheckoutSessionInstallmentOptionSchema),
        v.description(
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    mandate: v.optional(
      v.pipe(
        MandateSchema,
        v.description('The mandate details to initiate recurring transaction.'),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
        ),
      ),
    ),
    mode: v.pipe(
      v.optional(v.picklist(['embedded', 'hosted']), 'embedded'),
      v.description(
        'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      ),
    ),
    mpiData: v.optional(
      v.pipe(
        ThreeDSecureDataSchema,
        v.description(
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
        ),
      ),
    ),
    payable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
        ),
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
      ),
    ),
    recurringExpiry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
        ),
      ),
    ),
    recurringFrequency: v.optional(
      v.pipe(
        v.string(),
        v.description('Minimum number of days between authorisations. Only for 3D Secure 2.'),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    redirectFromIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
        ),
      ),
    ),
    redirectToIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
        ),
      ),
    ),
    reference: v.pipe(v.string(), v.description('The reference to uniquely identify a payment.')),
    returnUrl: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      ),
    ),
    riskData: v.optional(
      v.pipe(RiskDataSchema, v.description('Any risk-related settings to apply to the payment.')),
    ),
    sessionData: v.optional(
      v.pipe(
        v.string(),
        v.description('The payment session data you need to pass to your front end.'),
      ),
    ),
    shopperEmail: v.optional(v.pipe(v.string(), v.description("The shopper's email address."))),
    shopperIP: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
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
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
        ),
      ),
    ),
    shopperName: v.optional(
      v.pipe(
        ShopperNameSchema,
        v.description(
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    showInstallmentAmount: v.optional(
      v.pipe(v.boolean(), v.description('Set to true to show the payment amount per installment.')),
    ),
    showRemovePaymentMethodButton: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    splitCardFundingSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
        ),
      ),
    ),
    storeFiltrationMode: v.optional(
      v.pipe(
        v.picklist(['exclusive', 'inclusive', 'skipFilter']),
        v.description(
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        ),
      ),
    ),
    storePaymentMethod: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
        ),
      ),
    ),
    storePaymentMethodMode: v.optional(
      v.pipe(
        v.picklist(['askForConsent', 'disabled', 'enabled']),
        v.description(
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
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
    themeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
        ),
      ),
    ),
    thirdPartyTokenRedundancyInfo: v.optional(
      v.pipe(
        ThirdPartyTokenRedundancyInfoSchema,
        v.description(
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
        ),
      ),
    ),
    threeDS2RequestData: v.optional(
      v.pipe(
        CheckoutSessionThreeDS2RequestDataSchema,
        v.description(
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
        ),
      ),
    ),
    threeDSAuthenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      ),
      v.metadata({ deprecated: true }),
    ),
    trustedShopper: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set to true if the payment should be routed to a trusted MID.'),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateCheckoutSessionResponse' }),
)

export type CreateCheckoutSessionResponse = v.InferOutput<
  typeof CreateCheckoutSessionResponseSchema
>

export const CreateOrderRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The total amount of the order.')),
    expiresAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account identifier, with which you want to process the order.'),
    ),
    reference: v.pipe(v.string(), v.description('A custom reference identifying the order.')),
  }),
  v.metadata({ ref: 'CreateOrderRequest' }),
)

export type CreateOrderRequest = v.InferOutput<typeof CreateOrderRequestSchema>

export const CreateOrderResponseSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The initial amount of the order.')),
    expiresAt: v.pipe(v.string(), v.description('The date that the order will expire.')),
    fraudResult: v.optional(
      v.pipe(FraudResultSchema, v.description('The fraud result properties of the payment.')),
    ),
    orderData: v.pipe(
      v.string(),
      v.description(
        'The encrypted data that will be used by merchant for adding payments to the order.',
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference provided by merchant for creating the order.'),
      ),
    ),
    refusalReason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
        ),
      ),
    ),
    remainingAmount: v.pipe(AmountSchema, v.description('The remaining amount in the order.')),
    resultCode: v.pipe(
      v.literal('Success'),
      v.description('The result of the order creation request.\n The value is always **Success**.'),
    ),
  }),
  v.metadata({ ref: 'CreateOrderResponse' }),
)

export type CreateOrderResponse = v.InferOutput<typeof CreateOrderResponseSchema>

export const DBaraiDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('dbarai'), 'dbarai'), v.description('**dbarai**')),
  }),
  v.metadata({ ref: 'DBaraiDetails' }),
)

export type DBaraiDetails = v.InferOutput<typeof DBaraiDetailsSchema>

export const DeliveryMethodSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(AmountSchema, v.description('The cost of this delivery method.')),
      description: v.pipe(
        v.string(),
        v.description('The name of the delivery method as shown to the shopper.'),
      ),
      reference: v.pipe(v.string(), v.description('The reference of the delivery method.')),
      selected: v.pipe(
        v.boolean(),
        v.description(
          'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
        ),
      ),
      type: v.pipe(v.literal('Shipping'), v.description('The type of the delivery method.')),
    }),
  ),
  v.metadata({ ref: 'DeliveryMethod' }),
)

export type DeliveryMethod = v.InferOutput<typeof DeliveryMethodSchema>

export const DetailsRequestAuthenticationDataSchema = v.pipe(
  v.strictObject({
    authenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      ),
    ),
  }),
  v.metadata({ ref: 'DetailsRequestAuthenticationData' }),
)

export type DetailsRequestAuthenticationData = v.InferOutput<
  typeof DetailsRequestAuthenticationDataSchema
>

export const DirectDebitAuDetailsSchema = v.pipe(
  v.strictObject({
    bankAccountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description("The shopper's banking account number used to complete payment."),
      ),
    ),
    bankBranchCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's BSB (their bank's branch code) number used to complete payment.",
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    holderName: v.pipe(v.string(), v.description('The name of the bank account holder.')),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('directdebit_AU'), 'directdebit_AU'),
      v.description('**directdebit_AU**'),
    ),
  }),
  v.metadata({ ref: 'DirectDebitAuDetails' }),
)

export type DirectDebitAuDetails = v.InferOutput<typeof DirectDebitAuDetailsSchema>

export const DokuDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    firstName: v.pipe(v.string(), v.description("The shopper's first name.")),
    lastName: v.pipe(v.string(), v.description("The shopper's last name.")),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description("The shopper's email.")),
    type: v.pipe(
      v.picklist([
        'doku_mandiri_va',
        'doku_cimb_va',
        'doku_danamon_va',
        'doku_bni_va',
        'doku_permata_lite_atm',
        'doku_bri_va',
        'doku_bca_va',
        'doku_alfamart',
        'doku_indomaret',
        'doku_wallet',
        'doku_ovo',
      ]),
      v.description('**doku**'),
    ),
  }),
  v.metadata({ ref: 'DokuDetails' }),
)

export type DokuDetails = v.InferOutput<typeof DokuDetailsSchema>

export const DonationSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      ),
    ),
    donationType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    maxRoundupAmount: v.optional(
      v.pipe(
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
          'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
        ),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(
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
        ),
        v.description(
          'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Donation' }),
)

export type Donation = v.InferOutput<typeof DonationSchema>

export const DonationCampaignSchema = v.pipe(
  v.partial(
    v.strictObject({
      amounts: v.pipe(
        AmountsSchema,
        v.description(
          'The object that contains the fixed donation amounts that the shopper can select from.',
        ),
      ),
      bannerUrl: v.pipe(
        v.string(),
        v.description('The URL for the banner of the nonprofit or campaign.'),
      ),
      campaignName: v.pipe(v.string(), v.description('The name of the donation campaign..')),
      causeName: v.pipe(v.string(), v.description('The cause of the nonprofit.')),
      donation: v.pipe(
        DonationSchema,
        v.description('The object that contains the details of the donation.'),
      ),
      id: v.pipe(v.string(), v.description('The unique campaign ID of the donation campaign.')),
      logoUrl: v.pipe(v.string(), v.description('The URL for the logo of the nonprofit.')),
      nonprofitDescription: v.pipe(v.string(), v.description('The description of the nonprofit.')),
      nonprofitName: v.pipe(
        v.string(),
        v.description('The name of the nonprofit organization that receives the donation.'),
      ),
      nonprofitUrl: v.pipe(v.string(), v.description('The website URL of the nonprofit.')),
      termsAndConditionsUrl: v.pipe(
        v.string(),
        v.description(
          'The URL of the terms and conditions page of the nonprofit and the campaign.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DonationCampaign' }),
)

export type DonationCampaign = v.InferOutput<typeof DonationCampaignSchema>

export const DonationCampaignsRequestSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description('The label that is assigned to the donation campaign.'),
      ),
    ),
    locale: v.optional(
      v.pipe(v.string(), v.description('Locale on the shopper interaction device.')),
    ),
    merchantAccount: v.pipe(v.string(), v.description('Your merchant account identifier.')),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DonationCampaignsRequest' }),
)

export type DonationCampaignsRequest = v.InferOutput<typeof DonationCampaignsRequestSchema>

export const DonationCampaignsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      donationCampaigns: v.pipe(
        v.array(DonationCampaignSchema),
        v.description('List of active donation campaigns for your merchant account.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DonationCampaignsResponse' }),
)

export type DonationCampaignsResponse = v.InferOutput<typeof DonationCampaignsResponseSchema>

export const GooglePayDonationsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    googlePayCardNetwork: v.optional(
      v.pipe(v.string(), v.description('The selected payment card network. ')),
    ),
    googlePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description(
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('googlepay'), 'googlepay'),
      v.description('**googlepay**, **paywithgoogle**'),
    ),
  }),
  v.metadata({ ref: 'GooglePayDonations' }),
)

export type GooglePayDonations = v.InferOutput<typeof GooglePayDonationsSchema>

export const IdealDonationsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('ideal'), 'ideal'), v.description('**ideal**')),
  }),
  v.metadata({ ref: 'IdealDonations' }),
)

export type IdealDonations = v.InferOutput<typeof IdealDonationsSchema>

export const PayWithGoogleDonationsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    googlePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description(
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('paywithgoogle'), 'paywithgoogle'),
      v.description('**paywithgoogle**'),
    ),
  }),
  v.metadata({ ref: 'PayWithGoogleDonations' }),
)

export type PayWithGoogleDonations = v.InferOutput<typeof PayWithGoogleDonationsSchema>

export const SepaDirectDebitDonationsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('sepadirectdebit'), 'sepadirectdebit'),
      v.description('**sepadirectdebit**'),
    ),
  }),
  v.metadata({ ref: 'SepaDirectDebitDonations' }),
)

export type SepaDirectDebitDonations = v.InferOutput<typeof SepaDirectDebitDonationsSchema>

export const ThreeDS2RequestFieldsSchema = v.pipe(
  v.strictObject({
    acctInfo: v.optional(
      v.pipe(
        AcctInfoSchema,
        v.description(
          'Additional information about the cardholder’s account provided by the 3DS Requestor.',
        ),
      ),
    ),
    acctType: v.optional(
      v.pipe(
        v.picklist(['01', '02', '03']),
        v.description(
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
        ),
      ),
    ),
    acquirerBIN: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
        ),
      ),
    ),
    acquirerMerchantID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
        ),
      ),
    ),
    addrMatch: v.optional(
      v.pipe(
        v.picklist(['Y', 'N']),
        v.description(
          'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
        ),
      ),
    ),
    authenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
      ),
      v.metadata({ deprecated: true }),
    ),
    challengeIndicator: v.optional(
      v.pipe(
        v.picklist([
          'noPreference',
          'requestNoChallenge',
          'requestChallenge',
          'requestChallengeAsMandate',
        ]),
        v.description(
          'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    deviceRenderOptions: v.optional(
      v.pipe(
        DeviceRenderOptionsSchema,
        v.description(
          'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
        ),
      ),
    ),
    homePhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
        ),
      ),
    ),
    merchantName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
        ),
      ),
    ),
    messageVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The `messageVersion` value indicating the 3D Secure 2 protocol version.'),
      ),
    ),
    mobilePhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
    notificationURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
        ),
      ),
    ),
    payTokenInd: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
        ),
      ),
    ),
    paymentAuthenticationUseCase: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Indicates the type of payment for which an authentication is requested (message extension)',
        ),
      ),
    ),
    purchaseInstalData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
        ),
      ),
    ),
    recurringExpiry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
        ),
      ),
    ),
    recurringFrequency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4)),
        v.description(
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
        ),
      ),
    ),
    sdkAppID: v.optional(
      v.pipe(
        v.string(),
        v.description('The `sdkAppID` value as received from the 3D Secure 2 SDK.'),
      ),
    ),
    sdkEphemPubKey: v.optional(
      v.pipe(
        SDKEphemPubKeySchema,
        v.description('The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.'),
      ),
    ),
    sdkMaxTimeout: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        60,
      ),
      v.description(
        'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
      ),
    ),
    sdkReferenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.'),
      ),
    ),
    sdkTransID: v.optional(
      v.pipe(
        v.string(),
        v.description('The `sdkTransID` value as received from the 3D Secure 2 SDK.'),
      ),
    ),
    threeDSCompInd: v.optional(
      v.pipe(v.string(), v.description('Completion indicator for the device fingerprinting.')),
    ),
    threeDSRequestorAuthenticationInd: v.optional(
      v.pipe(v.string(), v.description('Indicates the type of Authentication request.')),
    ),
    threeDSRequestorAuthenticationInfo: v.optional(
      v.pipe(
        ThreeDSRequestorAuthenticationInfoSchema,
        v.description(
          'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
        ),
      ),
    ),
    threeDSRequestorChallengeInd: v.optional(
      v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06']),
        v.description(
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        ),
      ),
    ),
    threeDSRequestorID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
        ),
      ),
    ),
    threeDSRequestorName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
        ),
      ),
    ),
    threeDSRequestorPriorAuthenticationInfo: v.optional(
      v.pipe(
        ThreeDSRequestorPriorAuthenticationInfoSchema,
        v.description(
          'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
        ),
      ),
    ),
    threeDSRequestorURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
        ),
      ),
    ),
    transType: v.optional(
      v.pipe(
        v.picklist(['01', '03', '10', '11', '28']),
        v.description(
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        ),
      ),
    ),
    transactionType: v.optional(
      v.pipe(
        v.picklist([
          'goodsOrServicePurchase',
          'checkAcceptance',
          'accountFunding',
          'quasiCashTransaction',
          'prepaidActivationAndLoad',
        ]),
        v.description('Identify the type of the transaction being authenticated.'),
      ),
    ),
    whiteListStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
        ),
      ),
    ),
    workPhone: v.optional(
      v.pipe(
        PhoneSchema,
        v.description(
          "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ThreeDS2RequestFields' }),
)

export type ThreeDS2RequestFields = v.InferOutput<typeof ThreeDS2RequestFieldsSchema>

export const DonationPaymentRequestSchema = v.pipe(
  v.strictObject({
    accountInfo: v.optional(
      v.pipe(
        AccountInfoSchema,
        v.description(
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    authenticationData: v.optional(
      v.pipe(AuthenticationDataSchema, v.description('Data for 3DS authentication.')),
    ),
    billingAddress: v.optional(
      v.pipe(
        BillingAddressSchema,
        v.description(
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
        ),
      ),
    ),
    browserInfo: v.optional(
      v.pipe(
        BrowserInfoSchema,
        v.description(
          "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.picklist(['iOS', 'Android', 'Web']),
        v.description(
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
        ),
      ),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        DeliveryAddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    deviceFingerprint: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description(
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
        ),
      ),
    ),
    donationAccount: v.optional(
      v.pipe(v.string(), v.description('Donation account to which the transaction is credited.')),
    ),
    donationCampaignId: v.optional(
      v.pipe(
        v.string(),
        v.description('The donation campaign ID received in the `/donationCampaigns` call.'),
      ),
    ),
    donationOriginalPspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
        ),
      ),
    ),
    donationToken: v.optional(
      v.pipe(v.string(), v.description('Donation token received in the `/payments` call.')),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    merchantRiskIndicator: v.optional(
      v.pipe(
        MerchantRiskIndicatorSchema,
        v.description(
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
        ),
      ),
    ),
    mpiData: v.optional(
      v.pipe(
        ThreeDSecureDataSchema,
        v.description(
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
        ),
      ),
    ),
    origin: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
        ),
      ),
    ),
    paymentMethod: v.optional(
      v.pipe(
        v.union([
          v.intersect([ApplePayDonationsSchema, v.object({ type: v.literal('applepay') })]),
          v.intersect([
            CardDonationsSchema,
            v.object({ type: v.picklist(['scheme', 'networkToken', 'card']) }),
          ]),
          v.intersect([GooglePayDonationsSchema, v.object({ type: v.literal('googlepay') })]),
          v.intersect([IdealDonationsSchema, v.object({ type: v.literal('ideal') })]),
          v.intersect([
            PayWithGoogleDonationsSchema,
            v.object({ type: v.literal('paywithgoogle') }),
          ]),
          v.intersect([
            SepaDirectDebitDonationsSchema,
            v.object({ type: v.literal('sepadirectdebit') }),
          ]),
        ]),
        v.description(
          'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
        ),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    redirectFromIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
        ),
      ),
    ),
    redirectToIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
        ),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      ),
    ),
    returnUrl: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      ),
    ),
    sessionValidity: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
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
    shopperIP: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
        ),
      ),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS']),
        v.description(
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        ),
      ),
    ),
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
        ),
      ),
    ),
    shopperName: v.optional(v.pipe(ShopperNameSchema, v.description("The shopper's full name."))),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
        ),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(v.string(), v.description("The shopper's social security number.")),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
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
    threeDS2RequestData: v.optional(
      v.pipe(
        ThreeDS2RequestFieldsSchema,
        v.description(
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DonationPaymentRequest' }),
)

export type DonationPaymentRequest = v.InferOutput<typeof DonationPaymentRequestSchema>

export const OpiResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      issuerId: v.pipe(v.string(), v.description('The OPI issuer id.')),
      transToken: v.pipe(v.string(), v.description('The OPI transaction token.')),
    }),
  ),
  v.metadata({ ref: 'OpiResponse' }),
)

export type OpiResponse = v.InferOutput<typeof OpiResponseSchema>

export const ResponsePaymentMethodSchema = v.pipe(
  v.partial(
    v.strictObject({
      brand: v.pipe(
        v.string(),
        v.description(
          'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The `paymentMethod.type` value used in the request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponsePaymentMethod' }),
)

export type ResponsePaymentMethod = v.InferOutput<typeof ResponsePaymentMethodSchema>

export const PaymentValidationsNameResultRawResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      firstName: v.pipe(
        v.string(),
        v.description(
          'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
        ),
      ),
      fullName: v.pipe(
        v.string(),
        v.description(
          'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
        ),
      ),
      lastName: v.pipe(
        v.string(),
        v.description(
          'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
        ),
      ),
      middleName: v.pipe(
        v.string(),
        v.description(
          'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentValidationsNameResultRawResponse' }),
)

export type PaymentValidationsNameResultRawResponse = v.InferOutput<
  typeof PaymentValidationsNameResultRawResponseSchema
>

export const PaymentValidationsNameResultResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      firstName: v.pipe(
        v.string(),
        v.description(
          'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
        ),
      ),
      fullName: v.pipe(
        v.string(),
        v.description(
          'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
        ),
      ),
      lastName: v.pipe(
        v.string(),
        v.description(
          'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
        ),
      ),
      middleName: v.pipe(
        v.string(),
        v.description(
          'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentValidationsNameResultResponse' }),
)

export type PaymentValidationsNameResultResponse = v.InferOutput<
  typeof PaymentValidationsNameResultResponseSchema
>

export const PaymentValidationsNameResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      rawResponse: v.pipe(
        PaymentValidationsNameResultRawResponseSchema,
        v.description(
          'Contains the raw response(s) returned by the scheme for the name validation.',
        ),
      ),
      result: v.pipe(
        PaymentValidationsNameResultResponseSchema,
        v.description('Contains the scheme-agnostic match values returned by Adyen.'),
      ),
      status: v.pipe(
        v.picklist(['notPerformed', 'notSupported', 'performed']),
        v.description(
          'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentValidationsNameResponse' }),
)

export type PaymentValidationsNameResponse = v.InferOutput<
  typeof PaymentValidationsNameResponseSchema
>

export const PaymentValidationsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        PaymentValidationsNameResponseSchema,
        v.description(
          'Object that contains the status and outcomes of the [name validation](https://docs.adyen.com/payment-methods/cards/name-validation).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentValidationsResponse' }),
)

export type PaymentValidationsResponse = v.InferOutput<typeof PaymentValidationsResponseSchema>

export const ThreeDS2ResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      acsChallengeMandated: v.string(),
      acsOperatorID: v.string(),
      acsReferenceNumber: v.string(),
      acsSignedContent: v.string(),
      acsTransID: v.string(),
      acsURL: v.string(),
      authenticationType: v.string(),
      cardHolderInfo: v.string(),
      cavvAlgorithm: v.string(),
      challengeIndicator: v.string(),
      dsReferenceNumber: v.string(),
      dsTransID: v.string(),
      exemptionIndicator: v.string(),
      messageVersion: v.string(),
      riskScore: v.string(),
      sdkEphemPubKey: v.string(),
      threeDSServerTransID: v.string(),
      transStatus: v.string(),
      transStatusReason: v.string(),
    }),
  ),
  v.metadata({ ref: 'ThreeDS2ResponseData' }),
)

export type ThreeDS2ResponseData = v.InferOutput<typeof ThreeDS2ResponseDataSchema>

export const ThreeDS2ResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      authenticationValue: v.pipe(
        v.string(),
        v.description(
          'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
        ),
      ),
      cavvAlgorithm: v.pipe(
        v.string(),
        v.description(
          'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
        ),
      ),
      challengeCancel: v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06', '07']),
        v.description(
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        ),
      ),
      dsTransID: v.pipe(
        v.string(),
        v.description('The `dsTransID` value as defined in the 3D Secure 2 specification.'),
      ),
      eci: v.pipe(
        v.string(),
        v.description('The `eci` value as defined in the 3D Secure 2 specification.'),
      ),
      exemptionIndicator: v.pipe(
        v.picklist([
          'lowValue',
          'secureCorporate',
          'trustedBeneficiary',
          'transactionRiskAnalysis',
        ]),
        v.description(
          'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
        ),
      ),
      messageVersion: v.pipe(
        v.string(),
        v.description('The `messageVersion` value as defined in the 3D Secure 2 specification.'),
      ),
      riskScore: v.pipe(
        v.string(),
        v.description('Risk score calculated by Cartes Bancaires Directory Server (DS).'),
      ),
      threeDSRequestorChallengeInd: v.pipe(
        v.picklist(['01', '02', '03', '04', '05', '06']),
        v.description(
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        ),
      ),
      threeDSServerTransID: v.pipe(
        v.string(),
        v.description(
          'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('The `timestamp` value of the 3D Secure 2 authentication.'),
      ),
      transStatus: v.pipe(
        v.string(),
        v.description('The `transStatus` value as defined in the 3D Secure 2 specification.'),
      ),
      transStatusReason: v.pipe(
        v.string(),
        v.description(
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
        ),
      ),
      whiteListStatus: v.pipe(
        v.string(),
        v.description('The `whiteListStatus` value as defined in the 3D Secure 2 specification.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDS2Result' }),
)

export type ThreeDS2Result = v.InferOutput<typeof ThreeDS2ResultSchema>

export const PaymentResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      action: v.pipe(
        v.union([
          v.intersect([CheckoutAwaitActionSchema, v.object({ type: v.literal('await') })]),
          v.intersect([
            CheckoutBankTransferActionSchema,
            v.object({ type: v.literal('bankTransfer') }),
          ]),
          v.intersect([
            CheckoutDelegatedAuthenticationActionSchema,
            v.object({ type: v.literal('delegatedAuthentication') }),
          ]),
          v.intersect([
            CheckoutNativeRedirectActionSchema,
            v.object({ type: v.literal('nativeRedirect') }),
          ]),
          v.intersect([CheckoutQrCodeActionSchema, v.object({ type: v.literal('qrCode') })]),
          v.intersect([CheckoutRedirectActionSchema, v.object({ type: v.literal('redirect') })]),
          v.intersect([
            CheckoutSDKActionSchema,
            v.object({ type: v.picklist(['sdk', 'wechatpaySDK']) }),
          ]),
          v.intersect([CheckoutThreeDS2ActionSchema, v.object({ type: v.literal('threeDS2') })]),
          v.intersect([CheckoutVoucherActionSchema, v.object({ type: v.literal('voucher') })]),
        ]),
        v.description('Action to be taken for completing the payment.'),
      ),
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
      amount: v.pipe(AmountSchema, v.description('Authorised amount in the transaction.')),
      donationToken: v.pipe(
        v.string(),
        v.description('Donation Token containing payment details for Adyen Giving.'),
      ),
      fraudResult: v.pipe(
        FraudResultSchema,
        v.description('The fraud result properties of the payment.'),
      ),
      merchantReference: v.pipe(
        v.string(),
        v.description(
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
        ),
      ),
      opi: v.pipe(
        OpiResponseSchema,
        v.description(
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
        ),
      ),
      order: v.pipe(
        CheckoutOrderResponseSchema,
        v.description(
          'Contains updated information regarding the order in case order information was provided in the request.',
        ),
      ),
      paymentMethod: v.pipe(
        ResponsePaymentMethodSchema,
        v.description(
          'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
        ),
      ),
      paymentValidations: v.pipe(
        PaymentValidationsResponseSchema,
        v.description(
          'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
        ),
      ),
      refusalReasonCode: v.pipe(
        v.string(),
        v.description(
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
      threeDS2ResponseData: v.pipe(
        ThreeDS2ResponseDataSchema,
        v.description('Response of the 3D Secure 2 authentication.'),
      ),
      threeDS2Result: v.pipe(
        ThreeDS2ResultSchema,
        v.description('Result of the 3D Secure 2 authentication.'),
      ),
      threeDSPaymentData: v.pipe(
        v.string(),
        v.description(
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentResponse' }),
)

export type PaymentResponse = v.InferOutput<typeof PaymentResponseSchema>

export const DonationPaymentResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(AmountSchema, v.description('Authorised amount in the transaction.')),
      donationAccount: v.pipe(
        v.string(),
        v.description(
          'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
        ),
      ),
      id: v.pipe(v.string(), v.description('Your unique resource identifier.')),
      merchantAccount: v.pipe(
        v.string(),
        v.description(
          'The merchant account identifier, with which you want to process the transaction.',
        ),
      ),
      payment: v.pipe(
        PaymentResponseSchema,
        v.description('Action to be taken for completing the payment.'),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
        ),
      ),
      status: v.pipe(
        v.picklist(['completed', 'pending', 'refused']),
        v.description(
          'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DonationPaymentResponse' }),
)

export type DonationPaymentResponse = v.InferOutput<typeof DonationPaymentResponseSchema>

export const DragonpayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.pipe(
      v.string(),
      v.description(
        "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperEmail: v.optional(v.pipe(v.string(), v.description('The shopper’s email address.'))),
    type: v.pipe(
      v.picklist([
        'dragonpay_ebanking',
        'dragonpay_otc_banking',
        'dragonpay_otc_non_banking',
        'dragonpay_otc_philippines',
      ]),
      v.description('**dragonpay**'),
    ),
  }),
  v.metadata({ ref: 'DragonpayDetails' }),
)

export type DragonpayDetails = v.InferOutput<typeof DragonpayDetailsSchema>

export const EBankingFinlandDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description("The Ebanking Finland issuer value of the shopper's selected bank."),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('ebanking_FI'), 'ebanking_FI'),
      v.description('**ebanking_FI**'),
    ),
  }),
  v.metadata({ ref: 'EBankingFinlandDetails' }),
)

export type EBankingFinlandDetails = v.InferOutput<typeof EBankingFinlandDetailsSchema>

export const EcontextVoucherDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    firstName: v.pipe(v.string(), v.description("The shopper's first name.")),
    lastName: v.pipe(v.string(), v.description("The shopper's last name.")),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description("The shopper's email.")),
    telephoneNumber: v.pipe(
      v.string(),
      v.description(
        "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
      ),
    ),
    type: v.pipe(
      v.picklist([
        'econtext_seven_eleven',
        'econtext_online',
        'econtext',
        'econtext_stores',
        'econtext_atm',
      ]),
      v.description('**econtextvoucher**'),
    ),
  }),
  v.metadata({ ref: 'EcontextVoucherDetails' }),
)

export type EcontextVoucherDetails = v.InferOutput<typeof EcontextVoucherDetailsSchema>

export const EftDetailsSchema = v.pipe(
  v.strictObject({
    bankAccountNumber: v.optional(
      v.pipe(v.string(), v.description('The bank account number (without separators).')),
    ),
    bankCode: v.optional(v.pipe(v.string(), v.description('The financial institution code.'))),
    bankLocationId: v.optional(
      v.pipe(v.string(), v.description('The bank routing number of the account.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    ownerName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('eft_directdebit_CA'), 'eft_directdebit_CA'),
      v.description('**eft**'),
    ),
  }),
  v.metadata({ ref: 'EftDetails' }),
)

export type EftDetails = v.InferOutput<typeof EftDetailsSchema>

export const ExternalTokenDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    expiryMonth: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    expiryYear: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    holderName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The name of the card holder.'),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
    ),
    storeClickToPayProfile: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
        ),
      ),
    ),
    storedPaymentMethodId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('Identifier used to fetch the token from the external service'),
    ),
    subtype: v.pipe(
      v.literal('hilton'),
      v.description(
        'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('externalToken'), 'externalToken'),
      v.description('The type of token. Allowed value: **externalToken**.'),
    ),
  }),
  v.metadata({ ref: 'ExternalTokenDetails' }),
)

export type ExternalTokenDetails = v.InferOutput<typeof ExternalTokenDetailsSchema>

export const FastlaneDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fastlaneData: v.pipe(v.string(), v.description('The encoded fastlane data blob')),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('fastlane'), 'fastlane'), v.description('**fastlane**')),
  }),
  v.metadata({ ref: 'FastlaneDetails' }),
)

export type FastlaneDetails = v.InferOutput<typeof FastlaneDetailsSchema>

export const GenericIssuerPaymentMethodDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.pipe(v.string(), v.description("The issuer id of the shopper's selected bank.")),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'onlineBanking_PL',
        'eps',
        'onlineBanking_SK',
        'onlineBanking_CZ',
        'onlinebanking_IN',
      ]),
      v.description('**genericissuer**'),
    ),
  }),
  v.metadata({ ref: 'GenericIssuerPaymentMethodDetails' }),
)

export type GenericIssuerPaymentMethodDetails = v.InferOutput<
  typeof GenericIssuerPaymentMethodDetailsSchema
>

export const GooglePayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    googlePayCardNetwork: v.optional(
      v.pipe(v.string(), v.description('The selected payment card network. ')),
    ),
    googlePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description(
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('googlepay'), 'googlepay'),
      v.description('**googlepay**, **paywithgoogle**'),
    ),
  }),
  v.metadata({ ref: 'GooglePayDetails' }),
)

export type GooglePayDetails = v.InferOutput<typeof GooglePayDetailsSchema>

export const IdealDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('ideal'), 'ideal'), v.description('**ideal**')),
  }),
  v.metadata({ ref: 'IdealDetails' }),
)

export type IdealDetails = v.InferOutput<typeof IdealDetailsSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('The value to provide in the result.')),
      name: v.pipe(v.string(), v.description('The display name.')),
    }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const SubInputDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      configuration: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Configuration parameters for the required input.'),
      ),
      items: v.pipe(
        v.array(ItemSchema),
        v.description('In case of a select, the items to choose from.'),
      ),
      key: v.pipe(v.string(), v.description('The value to provide in the result.')),
      optional: v.pipe(v.boolean(), v.description('True if this input is optional to provide.')),
      type: v.pipe(v.string(), v.description('The type of the required input.')),
      value: v.pipe(v.string(), v.description('The value can be pre-filled, if available.')),
    }),
  ),
  v.metadata({ ref: 'SubInputDetail' }),
)

export type SubInputDetail = v.InferOutput<typeof SubInputDetailSchema>

export const InputDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      configuration: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Configuration parameters for the required input.'),
      ),
      details: v.pipe(
        v.array(SubInputDetailSchema),
        v.description('Input details can also be provided recursively.'),
      ),
      inputDetails: v.pipe(
        v.array(SubInputDetailSchema),
        v.description('Input details can also be provided recursively (deprecated).'),
        v.metadata({ deprecated: true }),
      ),
      itemSearchUrl: v.pipe(
        v.string(),
        v.description('In case of a select, the URL from which to query the items.'),
      ),
      items: v.pipe(
        v.array(ItemSchema),
        v.description('In case of a select, the items to choose from.'),
      ),
      key: v.pipe(v.string(), v.description('The value to provide in the result.')),
      optional: v.pipe(v.boolean(), v.description('True if this input value is optional.')),
      type: v.pipe(v.string(), v.description('The type of the required input.')),
      value: v.pipe(v.string(), v.description('The value can be pre-filled, if available.')),
    }),
  ),
  v.metadata({ ref: 'InputDetail' }),
)

export type InputDetail = v.InferOutput<typeof InputDetailSchema>

export const InstallmentOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      maxValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of installments offered for this payment method.'),
      ),
      plans: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
        ),
      ),
      preselectedValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Preselected number of installments offered for this payment method.'),
      ),
      values: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallmentOption' }),
)

export type InstallmentOption = v.InferOutput<typeof InstallmentOptionSchema>

export const KlarnaDetailsSchema = v.pipe(
  v.strictObject({
    billingAddress: v.optional(
      v.pipe(v.string(), v.description('The address where to send the invoice.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address where the goods should be delivered.')),
    ),
    merchantData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10240)),
        v.description(
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization.',
        ),
      ),
    ),
    personalDetails: v.optional(
      v.pipe(
        v.string(),
        v.description('Shopper name, date of birth, phone number, and email address.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    subtype: v.optional(v.pipe(v.string(), v.description('The type of flow to initiate.'))),
    type: v.pipe(
      v.optional(
        v.picklist([
          'klarna',
          'klarnapayments',
          'klarnapayments_account',
          'klarnapayments_b2b',
          'klarna_paynow',
          'klarna_account',
          'klarna_b2b',
        ]),
        'klarna',
      ),
      v.description('**klarna**'),
    ),
  }),
  v.metadata({ ref: 'KlarnaDetails' }),
)

export type KlarnaDetails = v.InferOutput<typeof KlarnaDetailsSchema>

export const KlarnaNetworkDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    klarnaNetworkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10240)),
        v.description(
          'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
        ),
      ),
    ),
    klarnaNetworkPaymentAccountId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
        ),
      ),
    ),
    klarnaNetworkSessionToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10240)),
        v.description('The token obtained from the Klarna SDK during an Express Checkout flow.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    subtype: v.optional(
      v.pipe(
        v.picklist(['redirect', 'sdk']),
        v.description('The type of flow to initiate. Defaults to redirect when omitted.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('klarna_network'), 'klarna_network'),
      v.description('**klarna_network**'),
    ),
  }),
  v.metadata({ ref: 'KlarnaNetworkDetails' }),
)

export type KlarnaNetworkDetails = v.InferOutput<typeof KlarnaNetworkDetailsSchema>

export const TokenMandateSchema = v.pipe(
  v.strictObject({
    accountIdType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of account identifier for the masked account number.'),
      ),
    ),
    amount: v.pipe(
      v.string(),
      v.description('The billing amount (in minor units) of the recurring transactions.'),
    ),
    amountRule: v.optional(
      v.pipe(
        v.picklist(['max', 'exact']),
        v.description(
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
        ),
      ),
    ),
    billingAttemptsRule: v.optional(
      v.pipe(
        v.picklist(['on', 'before', 'after']),
        v.description(
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
        ),
      ),
    ),
    billingDay: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
        ),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of transactions that can be performed within the given frequency.',
        ),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    endsAt: v.pipe(
      v.string(),
      v.description('End date of the billing plan, in YYYY-MM-DD format.'),
    ),
    frequency: v.pipe(
      v.picklist([
        'adhoc',
        'daily',
        'weekly',
        'biWeekly',
        'monthly',
        'quarterly',
        'halfYearly',
        'yearly',
      ]),
      v.description(
        'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      ),
    ),
    mandateId: v.pipe(v.string(), v.description('The unique identifier of the mandate.')),
    maskedAccountId: v.optional(
      v.pipe(v.string(), v.description('The masked account number associated with the mandate.')),
    ),
    minAmount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
        ),
      ),
    ),
    previousMandateId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
        ),
      ),
    ),
    providerId: v.pipe(
      v.string(),
      v.description('The provider-specific identifier for this mandate.'),
    ),
    purposeCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
        ),
      ),
    ),
    recurringAmount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
        ),
      ),
    ),
    recurringStatement: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description(
          "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
        ),
      ),
    ),
    remarks: v.optional(
      v.pipe(v.string(), v.description('Additional remarks or notes about the mandate.')),
    ),
    retryPolicy: v.optional(
      v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'When set to true, you can retry for failed recurring payments. The default value is true.',
        ),
      ),
    ),
    startsAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
        ),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the mandate. Examples : active, revoked, completed, expired'),
    ),
    txVariant: v.pipe(v.string(), v.description('The transaction variant used for this mandate.')),
  }),
  v.metadata({ ref: 'TokenMandate' }),
)

export type TokenMandate = v.InferOutput<typeof TokenMandateSchema>

export const StoredPaymentMethodResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      alias: v.pipe(
        v.string(),
        v.description(
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
        ),
      ),
      aliasType: v.pipe(
        v.string(),
        v.description(
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
        ),
      ),
      billingAddress: v.pipe(
        AddressSchema,
        v.description('The billing address associated with the stored payment method.'),
      ),
      brand: v.pipe(v.string(), v.description('The brand of the card.')),
      cardBin: v.pipe(
        v.string(),
        v.description('The bank identification number (BIN) of the card.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the recurring details were created.'),
      ),
      expiryMonth: v.pipe(v.string(), v.description('The month the card expires.')),
      expiryYear: v.pipe(
        v.string(),
        v.description(
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
        ),
      ),
      externalResponseCode: v.pipe(
        v.string(),
        v.description(
          'The response code returned by an external system (for example after a provisioning operation).',
        ),
      ),
      externalTokenReference: v.pipe(
        v.string(),
        v.description(
          'The token reference of a linked token in an external system (for example a network token reference).',
        ),
      ),
      firstPspReference: v.pipe(
        v.string(),
        v.description('The PSP reference of the first payment that created this recurring detail.'),
      ),
      holderName: v.pipe(v.string(), v.description('The unique payment method code.')),
      iban: v.pipe(v.string(), v.description('The IBAN of the bank account.')),
      id: v.pipe(v.string(), v.description('A unique identifier of this stored payment method.')),
      issuerName: v.pipe(v.string(), v.description('The name of the issuer of token or card.')),
      lastFour: v.pipe(v.string(), v.description('The last four digits of the PAN.')),
      mandate: v.pipe(
        TokenMandateSchema,
        v.description('Mandate details for the stored payment method.'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the stored payment method.')),
      networkTxReference: v.pipe(
        v.string(),
        v.description(
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
        ),
      ),
      opi: v.pipe(
        OpiResponseSchema,
        v.description(
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
        ),
      ),
      ownerName: v.pipe(v.string(), v.description('The name of the bank account holder.')),
      shopperEmail: v.pipe(v.string(), v.description('The shopper’s email address.')),
      shopperReference: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
      supportedRecurringProcessingModels: v.pipe(
        v.array(v.string()),
        v.description(
          "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
        ),
      ),
      type: v.pipe(v.string(), v.description('The type of payment method.')),
    }),
  ),
  v.metadata({ ref: 'StoredPaymentMethodResource' }),
)

export type StoredPaymentMethodResource = v.InferOutput<typeof StoredPaymentMethodResourceSchema>

export const ListStoredPaymentMethodsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      merchantAccount: v.pipe(v.string(), v.description('Your merchant account.')),
      shopperReference: v.pipe(
        v.string(),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
        ),
      ),
      storedPaymentMethods: v.pipe(
        v.array(StoredPaymentMethodResourceSchema),
        v.description('List of all stored payment methods.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListStoredPaymentMethodsResponse' }),
)

export type ListStoredPaymentMethodsResponse = v.InferOutput<
  typeof ListStoredPaymentMethodsResponseSchema
>

export const MasterpassDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    masterpassTransactionId: v.pipe(v.string(), v.description('The Masterpass transaction ID.')),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('masterpass'), 'masterpass'),
      v.description('**masterpass**'),
    ),
  }),
  v.metadata({ ref: 'MasterpassDetails' }),
)

export type MasterpassDetails = v.InferOutput<typeof MasterpassDetailsSchema>

export const MbwayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperEmail: v.pipe(v.string(), v.description('')),
    telephoneNumber: v.pipe(v.string(), v.description('')),
    type: v.pipe(v.optional(v.literal('mbway'), 'mbway'), v.description('**mbway**')),
  }),
  v.metadata({ ref: 'MbwayDetails' }),
)

export type MbwayDetails = v.InferOutput<typeof MbwayDetailsSchema>

export const MobilePayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('mobilepay'), 'mobilepay'), v.description('**mobilepay**')),
  }),
  v.metadata({ ref: 'MobilePayDetails' }),
)

export type MobilePayDetails = v.InferOutput<typeof MobilePayDetailsSchema>

export const MolPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.pipe(
      v.string(),
      v.description(
        "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['molpay_ebanking_fpx_MY', 'molpay_ebanking_TH']),
      v.description('**molpay**'),
    ),
  }),
  v.metadata({ ref: 'MolPayDetails' }),
)

export type MolPayDetails = v.InferOutput<typeof MolPayDetailsSchema>

export const OpenInvoiceDetailsSchema = v.pipe(
  v.strictObject({
    billingAddress: v.optional(
      v.pipe(v.string(), v.description('The address where to send the invoice.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address where the goods should be delivered.')),
    ),
    personalDetails: v.optional(
      v.pipe(
        v.string(),
        v.description('Shopper name, date of birth, phone number, and email address.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['openinvoice', 'afterpay_directdebit', 'atome_pos']), 'openinvoice'),
      v.description('**openinvoice**'),
    ),
  }),
  v.metadata({ ref: 'OpenInvoiceDetails' }),
)

export type OpenInvoiceDetails = v.InferOutput<typeof OpenInvoiceDetailsSchema>

export const OpiRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      includeIssuerId: v.pipe(
        v.boolean(),
        v.description('When set to true, includes the OPI issuer ID in the response.'),
      ),
      includeTransToken: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OpiRequest' }),
)

export type OpiRequest = v.InferOutput<typeof OpiRequestSchema>

export const PayByBankAISDirectDebitDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('paybybank_AIS_DD'), 'paybybank_AIS_DD'),
      v.description('**paybybank_AIS_DD**'),
    ),
  }),
  v.metadata({ ref: 'PayByBankAISDirectDebitDetails' }),
)

export type PayByBankAISDirectDebitDetails = v.InferOutput<
  typeof PayByBankAISDirectDebitDetailsSchema
>

export const PayByBankCADirectDebitDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('paybybank_ca'), 'paybybank_ca'),
      v.description('The type of payment method'),
    ),
  }),
  v.metadata({ ref: 'PayByBankCADirectDebitDetails' }),
)

export type PayByBankCADirectDebitDetails = v.InferOutput<
  typeof PayByBankCADirectDebitDetailsSchema
>

export const PayByBankDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description("The PayByBank issuer value of the shopper's selected bank."),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('paybybank'), 'paybybank'), v.description('**paybybank**')),
  }),
  v.metadata({ ref: 'PayByBankDetails' }),
)

export type PayByBankDetails = v.InferOutput<typeof PayByBankDetailsSchema>

export const PayPalDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    orderID: v.optional(
      v.pipe(v.string(), v.description('The unique ID associated with the order.')),
    ),
    payeePreferred: v.optional(
      v.pipe(v.string(), v.description('IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED')),
    ),
    payerID: v.optional(
      v.pipe(v.string(), v.description('The unique ID associated with the payer.')),
    ),
    payerSelected: v.optional(v.pipe(v.string(), v.description('PAYPAL or PAYPAL_CREDIT'))),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    subtype: v.optional(
      v.pipe(
        v.picklist(['express', 'redirect', 'sdk']),
        v.description('The type of flow to initiate.'),
      ),
    ),
    type: v.pipe(v.optional(v.literal('paypal'), 'paypal'), v.description('**paypal**')),
  }),
  v.metadata({ ref: 'PayPalDetails' }),
)

export type PayPalDetails = v.InferOutput<typeof PayPalDetailsSchema>

export const PayPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('paypay'), 'paypay'), v.description('**paypay**')),
  }),
  v.metadata({ ref: 'PayPayDetails' }),
)

export type PayPayDetails = v.InferOutput<typeof PayPayDetailsSchema>

export const PayToDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperAccountIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's banking details or payId reference, used to complete payment.",
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('payto'), 'payto'), v.description('**payto**')),
  }),
  v.metadata({ ref: 'PayToDetails' }),
)

export type PayToDetails = v.InferOutput<typeof PayToDetailsSchema>

export const PayUUpiDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('payu_IN_upi'), 'payu_IN_upi'),
      v.description('**payu_IN_upi**'),
    ),
    virtualPaymentAddress: v.optional(
      v.pipe(v.string(), v.description('The virtual payment address for UPI.')),
    ),
  }),
  v.metadata({ ref: 'PayUUpiDetails' }),
)

export type PayUUpiDetails = v.InferOutput<typeof PayUUpiDetailsSchema>

export const PayWithGoogleDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    googlePayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description(
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    threeDS2SdkVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description('Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('paywithgoogle'), 'paywithgoogle'),
      v.description('**paywithgoogle**'),
    ),
  }),
  v.metadata({ ref: 'PayWithGoogleDetails' }),
)

export type PayWithGoogleDetails = v.InferOutput<typeof PayWithGoogleDetailsSchema>

export const PaymentSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(AmountSchema, v.description('Authorised amount in the transaction.')),
      paymentMethod: v.pipe(
        ResponsePaymentMethodSchema,
        v.description(
          'Only returned for `resultCode`: **Authorised**. \nDetails about the payment method used in the transaction.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
        ),
      ),
      resultCode: v.pipe(
        v.picklist(['Authorised', 'Received', 'Pending']),
        v.description(
          'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const PaymentAmountUpdateRequestSchema = v.pipe(
  v.strictObject({
    adjustAuthType: v.optional(
      v.pipe(
        v.picklist(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction']),
        v.description(
          'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
        ),
      ),
    ),
    adjustAuthorisationData: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The updated amount. The `currency` must match the currency used in authorisation.',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    industryUsage: v.optional(
      v.pipe(
        v.picklist(['delayedCharge', 'installment', 'noShow']),
        v.description(
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    mpiData: v.optional(
      v.pipe(
        ThreeDSecureDataSchema,
        v.description(
          'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your reference for the amount update request. Maximum length: 80 characters.',
        ),
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentAmountUpdateRequest' }),
)

export type PaymentAmountUpdateRequest = v.InferOutput<typeof PaymentAmountUpdateRequestSchema>

export const PaymentAmountUpdateResponseSchema = v.pipe(
  v.strictObject({
    adjustAuthorisationData: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used.',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The updated amount.')),
    industryUsage: v.optional(
      v.pipe(
        v.picklist(['delayedCharge', 'installment', 'noShow']),
        v.description(
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentPspReference: v.pipe(
      v.string(),
      v.description(
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the amount update request."),
    ),
    reference: v.pipe(
      v.string(),
      v.description('Your reference for the amount update request. Maximum length: 80 characters.'),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['authorised', 'received', 'refused']),
      v.description(
        'The status of your request. \n\nIf you included `adjustAuthorisationData` in your request, possible values are the following: \n\n* **authorised** \n\n* **refused** \n\nOtherwise, the value is **received**.',
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentAmountUpdateResponse' }),
)

export type PaymentAmountUpdateResponse = v.InferOutput<typeof PaymentAmountUpdateResponseSchema>

export const PaymentCancelRequestSchema = v.pipe(
  v.strictObject({
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Your reference for the cancel request. Maximum length: 80 characters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentCancelRequest' }),
)

export type PaymentCancelRequest = v.InferOutput<typeof PaymentCancelRequestSchema>

export const PaymentCancelResponseSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentPspReference: v.pipe(
      v.string(),
      v.description(
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the cancel request."),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the cancel request.')),
    ),
    status: v.pipe(
      v.literal('received'),
      v.description('The status of your request. This will always have the value **received**.'),
    ),
  }),
  v.metadata({ ref: 'PaymentCancelResponse' }),
)

export type PaymentCancelResponse = v.InferOutput<typeof PaymentCancelResponseSchema>

export const SubMerchantInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(
        BillingAddressSchema,
        v.description(
          "Required for transactions performed by registered payment facilitators. The sub-merchant's address.\n",
        ),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description(
          "Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops.",
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(320)),
        v.description(
          "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
        ),
      ),
      mcc: v.pipe(
        v.string(),
        v.description(
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
        ),
      ),
      phoneNumber: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20)),
        v.description(
          "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
        ),
      ),
      registeredSince: v.string(),
      taxId: v.pipe(
        v.string(),
        v.description(
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(320)),
        v.description(
          "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SubMerchantInfo' }),
)

export type SubMerchantInfo = v.InferOutput<typeof SubMerchantInfoSchema>

export const PaymentCaptureRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    enhancedSchemeData: v.optional(
      v.pipe(
        EnhancedSchemeDataSchema,
        v.description(
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Your reference for the capture request. Maximum length: 80 characters.'),
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
        ),
      ),
    ),
    subMerchants: v.optional(
      v.pipe(v.array(SubMerchantInfoSchema), v.description('A List of sub-merchants.')),
    ),
  }),
  v.metadata({ ref: 'PaymentCaptureRequest' }),
)

export type PaymentCaptureRequest = v.InferOutput<typeof PaymentCaptureRequestSchema>

export const PaymentCaptureResponseSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The captured amount.')),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentPspReference: v.pipe(
      v.string(),
      v.description(
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the capture request."),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the capture request.')),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
        ),
      ),
    ),
    status: v.pipe(
      v.literal('received'),
      v.description('The status of your request. This will always have the value **received**.'),
    ),
    subMerchants: v.optional(
      v.pipe(v.array(SubMerchantInfoSchema), v.description('List of sub-merchants.')),
    ),
  }),
  v.metadata({ ref: 'PaymentCaptureResponse' }),
)

export type PaymentCaptureResponse = v.InferOutput<typeof PaymentCaptureResponseSchema>

export const PaymentCompletionDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      MD: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description('A payment session identifier returned by the card issuer.'),
      ),
      PaReq: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description('(3D) Payment Authentication Request data for the card issuer.'),
      ),
      PaRes: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description('(3D) Payment Authentication Response data by the card issuer.'),
      ),
      authorization_token: v.string(),
      billingToken: v.pipe(
        v.string(),
        v.description('PayPal-generated token for recurring payments.'),
      ),
      'cupsecureplus.smscode': v.pipe(
        v.string(),
        v.description('The SMS verification code collected from the shopper.'),
      ),
      facilitatorAccessToken: v.pipe(
        v.string(),
        v.description('PayPal-generated third party access token.'),
      ),
      oneTimePasscode: v.pipe(
        v.string(),
        v.description(
          'A random number sent to the mobile phone number of the shopper to verify the payment.',
        ),
      ),
      orderID: v.pipe(v.string(), v.description('PayPal-assigned ID for the order.')),
      payerID: v.pipe(v.string(), v.description('PayPal-assigned ID for the payer (shopper).')),
      payload: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description('Payload appended to the `returnURL` as a result of the redirect.'),
      ),
      paymentID: v.pipe(v.string(), v.description('PayPal-generated ID for the payment.')),
      paymentStatus: v.pipe(
        v.string(),
        v.description(
          'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
        ),
      ),
      redirectResult: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description('The result of the redirect as appended to the `returnURL`.'),
      ),
      resultCode: v.pipe(v.string(), v.description('Value you received from the WeChat Pay SDK.')),
      returnUrlQueryString: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20000)),
        v.description(
          'The query string as appended to the `returnURL` when using direct issuer links .',
        ),
      ),
      threeDSResult: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
        ),
      ),
      'threeds2.challengeResult': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
        ),
      ),
      'threeds2.fingerprint': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100000)),
        v.description(
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
        ),
      ),
      vaultToken: v.pipe(
        v.string(),
        v.description('PayPalv2-generated token for recurring payments.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentCompletionDetails' }),
)

export type PaymentCompletionDetails = v.InferOutput<typeof PaymentCompletionDetailsSchema>

export const PaymentDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The payment method type.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentDetails' }),
)

export type PaymentDetails = v.InferOutput<typeof PaymentDetailsSchema>

export const PaymentDetailsRequestSchema = v.pipe(
  v.strictObject({
    authenticationData: v.optional(
      v.pipe(DetailsRequestAuthenticationDataSchema, v.description('Data for 3DS authentication.')),
    ),
    details: v.pipe(
      PaymentCompletionDetailsSchema,
      v.description(
        'Use this collection to submit the details that were returned as a result of the `/payments` call.',
      ),
    ),
    paymentData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200000)),
        v.description(
          'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
        ),
      ),
    ),
    threeDSAuthenticationOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentDetailsRequest' }),
)

export type PaymentDetailsRequest = v.InferOutput<typeof PaymentDetailsRequestSchema>

export const PaymentDetailsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      action: v.pipe(
        v.union([
          v.intersect([CheckoutThreeDS2ActionSchema, v.object({ type: v.literal('threeDS2') })]),
        ]),
        v.description(
          'Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases.',
        ),
      ),
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
      amount: v.pipe(AmountSchema, v.description('Authorised amount in the transaction.')),
      donationToken: v.pipe(
        v.string(),
        v.description('Donation Token containing payment details for Adyen Giving.'),
      ),
      fraudResult: v.pipe(
        FraudResultSchema,
        v.description('The fraud result properties of the payment.'),
      ),
      merchantReference: v.pipe(
        v.string(),
        v.description('The reference used during the /payments request.'),
      ),
      opi: v.pipe(
        OpiResponseSchema,
        v.description(
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
        ),
      ),
      order: v.pipe(
        CheckoutOrderResponseSchema,
        v.description(
          'Contains updated information regarding the order in case order information was provided in the request.',
        ),
      ),
      paymentMethod: v.pipe(
        ResponsePaymentMethodSchema,
        v.description(
          'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
        ),
      ),
      paymentValidations: v.pipe(
        PaymentValidationsResponseSchema,
        v.description(
          'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description(
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
        ),
      ),
      refusalReason: v.pipe(
        v.string(),
        v.description(
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
        ),
      ),
      refusalReasonCode: v.pipe(
        v.string(),
        v.description(
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
      shopperLocale: v.pipe(v.string(), v.description('The shopperLocale.')),
      threeDS2ResponseData: v.pipe(
        ThreeDS2ResponseDataSchema,
        v.description('Response of the 3D Secure 2 authentication.'),
      ),
      threeDS2Result: v.pipe(
        ThreeDS2ResultSchema,
        v.description('Result of the 3D Secure 2 authentication.'),
      ),
      threeDSPaymentData: v.pipe(
        v.string(),
        v.description(
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentDetailsResponse' }),
)

export type PaymentDetailsResponse = v.InferOutput<typeof PaymentDetailsResponseSchema>

export const PaymentLinkRequestSchema = v.pipe(
  v.strictObject({
    allowedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The payment amount and currency.')),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(AddressSchema, v.description('The address where to send the invoice.')),
    ),
    blockedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description("The shopper's two-letter country code."),
      ),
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
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    deliverAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
        ),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
        ),
      ),
    ),
    fundOrigin: v.optional(
      v.pipe(FundOriginSchema, v.description('The person or entity funding the money.')),
    ),
    fundRecipient: v.optional(
      v.pipe(FundRecipientSchema, v.description('the person or entity receiving the money')),
    ),
    installmentOptions: v.optional(
      v.pipe(
        v.record(v.string(), InstallmentOptionSchema),
        v.description(
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    manualCapture: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
        ),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(16)),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account identifier for which the payment link is created.'),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
        ),
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
        ),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
      ),
    ),
    requiredShopperFields: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'billingAddress',
            'deliveryAddress',
            'shopperEmail',
            'shopperName',
            'telephoneNumber',
          ]),
        ),
        v.description(
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        ),
      ),
    ),
    returnUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(8000)),
        v.description(
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
        ),
      ),
    ),
    reusable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
        ),
      ),
    ),
    riskData: v.optional(
      v.pipe(RiskDataSchema, v.description('Any risk-related settings to apply to the payment.')),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description("The shopper's email address."),
      ),
    ),
    shopperLocale: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
        ),
      ),
    ),
    shopperName: v.optional(
      v.pipe(
        NameSchema,
        v.description(
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    showRemovePaymentMethodButton: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description("The shopper's social security number."),
      ),
    ),
    splitCardFundingSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(v.string(), v.description('The physical store, for which this payment is processed.')),
    ),
    storePaymentMethodMode: v.optional(
      v.pipe(
        v.picklist(['askForConsent', 'disabled', 'enabled']),
        v.description(
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        ),
      ),
    ),
    telephoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
        ),
      ),
    ),
    themeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
        ),
      ),
    ),
    threeDS2RequestData: v.optional(
      v.pipe(
        CheckoutSessionThreeDS2RequestDataSchema,
        v.description(
          'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentLinkRequest' }),
)

export type PaymentLinkRequest = v.InferOutput<typeof PaymentLinkRequestSchema>

export const PaymentLinkResponseSchema = v.pipe(
  v.strictObject({
    allowedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The payment amount and currency.')),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(AddressSchema, v.description('The address where to send the invoice.')),
    ),
    blockedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description("The shopper's two-letter country code."),
      ),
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
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    deliverAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
        ),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
        ),
      ),
    ),
    fundOrigin: v.optional(
      v.pipe(FundOriginSchema, v.description('The person or entity funding the money.')),
    ),
    fundRecipient: v.optional(
      v.pipe(FundRecipientSchema, v.description('the person or entity receiving the money')),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique identifier of the payment link.'),
      v.metadata({ readOnly: true }),
    ),
    installmentOptions: v.optional(
      v.pipe(
        v.record(v.string(), InstallmentOptionSchema),
        v.description(
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    manualCapture: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
        ),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(16)),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account identifier for which the payment link is created.'),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
        ),
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
        ),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
      ),
    ),
    requiredShopperFields: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'billingAddress',
            'deliveryAddress',
            'shopperEmail',
            'shopperName',
            'telephoneNumber',
          ]),
        ),
        v.description(
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        ),
      ),
    ),
    returnUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(8000)),
        v.description(
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
        ),
      ),
    ),
    reusable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
        ),
      ),
    ),
    riskData: v.optional(
      v.pipe(RiskDataSchema, v.description('Any risk-related settings to apply to the payment.')),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description("The shopper's email address."),
      ),
    ),
    shopperLocale: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
        ),
      ),
    ),
    shopperName: v.optional(
      v.pipe(
        NameSchema,
        v.description(
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    showRemovePaymentMethodButton: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description("The shopper's social security number."),
      ),
    ),
    splitCardFundingSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'completed', 'expired', 'paid', 'paymentPending']),
      v.description(
        'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
      ),
    ),
    store: v.optional(
      v.pipe(v.string(), v.description('The physical store, for which this payment is processed.')),
    ),
    storePaymentMethodMode: v.optional(
      v.pipe(
        v.picklist(['askForConsent', 'disabled', 'enabled']),
        v.description(
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        ),
      ),
    ),
    telephoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
        ),
      ),
    ),
    themeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
        ),
      ),
    ),
    threeDS2RequestData: v.optional(
      v.pipe(
        CheckoutSessionThreeDS2RequestDataSchema,
        v.description(
          'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
        ),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL at which the shopper can complete the payment.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'PaymentLinkResponse' }),
)

export type PaymentLinkResponse = v.InferOutput<typeof PaymentLinkResponseSchema>

export const PaymentMethodUPIAppsSchema = v.pipe(
  v.strictObject({
    appIdentifierInfo: v.optional(
      v.pipe(
        AppIdentifierInfoSchema,
        v.description(
          'The app identifier information containing iOS scheme and Android package ID.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of this app, to submit in requests to /payments.'),
    ),
    name: v.pipe(v.string(), v.description('A localized name of the app.')),
  }),
  v.metadata({ ref: 'PaymentMethodUPIApps' }),
)

export type PaymentMethodUPIApps = v.InferOutput<typeof PaymentMethodUPIAppsSchema>

export const PaymentMethodGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('The name of the group.')),
      paymentMethodData: v.pipe(
        v.string(),
        v.description(
          'Echo data to be used if the payment method is displayed as part of this group.',
        ),
      ),
      type: v.pipe(v.string(), v.description('The unique code of the group.')),
    }),
  ),
  v.metadata({ ref: 'PaymentMethodGroup' }),
)

export type PaymentMethodGroup = v.InferOutput<typeof PaymentMethodGroupSchema>

export const PaymentMethodIssuerSchema = v.pipe(
  v.strictObject({
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of this issuer, to submit in requests to /payments.'),
    ),
    name: v.pipe(v.string(), v.description('A localized name of the issuer.')),
  }),
  v.metadata({ ref: 'PaymentMethodIssuer' }),
)

export type PaymentMethodIssuer = v.InferOutput<typeof PaymentMethodIssuerSchema>

export const PaymentMethodSchema = v.pipe(
  v.partial(
    v.strictObject({
      apps: v.pipe(
        v.array(PaymentMethodUPIAppsSchema),
        v.description('A list of apps for this payment method.'),
      ),
      brand: v.pipe(
        v.string(),
        v.description('Brand for the selected gift card. For example: plastix, hmclub.'),
      ),
      brands: v.pipe(
        v.array(v.string()),
        v.description('List of possible brands. For example: visa, mc.'),
      ),
      configuration: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The configuration of the payment method.'),
      ),
      fundingSource: v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description('The funding source of the payment method.'),
      ),
      group: v.pipe(
        PaymentMethodGroupSchema,
        v.description('The group where this payment method belongs to.'),
      ),
      inputDetails: v.pipe(
        v.array(InputDetailSchema),
        v.description(
          'All input details to be provided to complete the payment with this payment method.',
        ),
        v.metadata({ deprecated: true }),
      ),
      issuers: v.pipe(
        v.array(PaymentMethodIssuerSchema),
        v.description('A list of issuers for this payment method.'),
      ),
      name: v.pipe(v.string(), v.description('The displayable name of this payment method.')),
      promoted: v.pipe(
        v.boolean(),
        v.description('Indicates whether this payment method should be promoted or not.'),
      ),
      type: v.pipe(v.string(), v.description('The unique payment method code.')),
    }),
  ),
  v.metadata({ ref: 'PaymentMethod' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodToStoreSchema = v.pipe(
  v.partial(
    v.strictObject({
      brand: v.pipe(
        v.string(),
        v.description('Secondary brand of the card. For example: **plastix**, **hmclub**.'),
      ),
      cvc: v.pipe(
        v.string(),
        v.description(
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
      encryptedCard: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40000)),
        v.description('The encrypted card.'),
      ),
      encryptedCardNumber: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card number.'),
      ),
      encryptedExpiryMonth: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry month.'),
      ),
      encryptedExpiryYear: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card expiry year.'),
      ),
      encryptedSecurityCode: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15000)),
        v.description('The encrypted card verification code.'),
      ),
      expiryMonth: v.pipe(
        v.string(),
        v.description(
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
      expiryYear: v.pipe(
        v.string(),
        v.description(
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
      holderName: v.pipe(v.string(), v.description('The name of the card holder.')),
      number: v.pipe(
        v.string(),
        v.description(
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
        ),
      ),
      type: v.pipe(v.string(), v.description('Set to **scheme**.')),
    }),
  ),
  v.metadata({ ref: 'PaymentMethodToStore' }),
)

export type PaymentMethodToStore = v.InferOutput<typeof PaymentMethodToStoreSchema>

export const PaymentMethodsRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    allowedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    amount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
        ),
      ),
    ),
    blockedPaymentMethods: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
        ),
      ),
    ),
    browserInfo: v.optional(
      v.pipe(
        BrowserInfoSchema,
        v.description(
          "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> If you proceed with a 3D Secure 2 payment, the following requirements apply to `browserInfo` in the `/payments` request. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`. If the `/payments` request of a browser-based payment has missing or incomplete `browserInfo`, the transaction is treated as ineligible for 3D Secure 2 and can be authorized without liability shift. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.picklist(['iOS', 'Android', 'Web']),
        v.description(
          'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    order: v.optional(
      v.pipe(
        EncryptedOrderDataSchema,
        v.description('The order information required for partial payments.'),
      ),
    ),
    shopperConversionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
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
    shopperIP: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
        ),
      ),
    ),
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
        ),
      ),
    ),
    splitCardFundingSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      ),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
        ),
      ),
    ),
    storeFiltrationMode: v.optional(
      v.pipe(
        v.picklist(['exclusive', 'inclusive', 'skipFilter']),
        v.description(
          'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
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
  v.metadata({ ref: 'PaymentMethodsRequest' }),
)

export type PaymentMethodsRequest = v.InferOutput<typeof PaymentMethodsRequestSchema>

export const StoredPaymentMethodSchema = v.pipe(
  v.partial(
    v.strictObject({
      bankAccountNumber: v.pipe(
        v.string(),
        v.description('The bank account number (without separators).'),
      ),
      bankLocationId: v.pipe(
        v.string(),
        v.description('The location id of the bank. The field value is `nil` in most cases.'),
      ),
      brand: v.pipe(v.string(), v.description('The brand of the card.')),
      cashtag: v.pipe(v.string(), v.description('The shopper’s Cash App Pay Cashtag.')),
      expiryMonth: v.pipe(v.string(), v.description('The two-digit month when the card expires')),
      expiryYear: v.pipe(
        v.string(),
        v.description(
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
        ),
      ),
      externalToken: v.pipe(
        v.string(),
        v.description(
          "The token issued by an external tokenization service representing the shopper's payment method",
        ),
      ),
      holderName: v.pipe(v.string(), v.description('The name of the payment method holder.')),
      iban: v.pipe(v.string(), v.description('The IBAN of the bank account.')),
      id: v.pipe(v.string(), v.description('A unique identifier of this stored payment method.')),
      label: v.pipe(v.string(), v.description('The shopper’s issuer account label')),
      lastFour: v.pipe(v.string(), v.description('The last four digits of the PAN.')),
      name: v.pipe(v.string(), v.description('The display name of the stored payment method.')),
      networkTxReference: v.pipe(
        v.string(),
        v.description(
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
        ),
      ),
      ownerName: v.pipe(v.string(), v.description('The name of the bank account holder.')),
      shopperEmail: v.pipe(v.string(), v.description('The shopper’s email address.')),
      supportedRecurringProcessingModels: v.pipe(
        v.array(v.string()),
        v.description('The supported recurring processing models for this stored payment method.'),
      ),
      supportedShopperInteractions: v.pipe(
        v.array(v.string()),
        v.description('The supported shopper interactions for this stored payment method.'),
      ),
      type: v.pipe(v.string(), v.description('The type of payment method.')),
    }),
  ),
  v.metadata({ ref: 'StoredPaymentMethod' }),
)

export type StoredPaymentMethod = v.InferOutput<typeof StoredPaymentMethodSchema>

export const PaymentMethodsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      paymentMethods: v.pipe(
        v.array(PaymentMethodSchema),
        v.description('Detailed list of payment methods required to generate payment forms.'),
      ),
      storedPaymentMethods: v.pipe(
        v.array(StoredPaymentMethodSchema),
        v.description('List of all stored payment methods.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentMethodsResponse' }),
)

export type PaymentMethodsResponse = v.InferOutput<typeof PaymentMethodsResponseSchema>

export const PaymentRefundRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    capturePspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
        ),
      ),
    ),
    enhancedSchemeData: v.optional(
      v.pipe(
        EnhancedSchemeDataSchema,
        v.description(
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    merchantRefundReason: v.optional(
      v.pipe(
        v.nullable(v.picklist(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])),
        v.description(
          'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Your reference for the refund request. Maximum length: 80 characters.'),
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentRefundRequest' }),
)

export type PaymentRefundRequest = v.InferOutput<typeof PaymentRefundRequestSchema>

export const PaymentRefundResponseSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The refund amount.')),
    capturePspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    merchantRefundReason: v.optional(
      v.pipe(
        v.nullable(v.picklist(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])),
        v.description('Your reason for the refund request.'),
      ),
    ),
    paymentPspReference: v.pipe(
      v.string(),
      v.description(
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the refund request."),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the refund request.')),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
        ),
      ),
    ),
    status: v.pipe(
      v.literal('received'),
      v.description('The status of your request. This will always have the value **received**.'),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentRefundResponse' }),
)

export type PaymentRefundResponse = v.InferOutput<typeof PaymentRefundResponseSchema>

export const PixRecurringSchema = v.pipe(
  v.partial(
    v.strictObject({
      billingDate: v.pipe(
        v.string(),
        v.description(
          "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
        ),
      ),
      businessDayOnly: v.pipe(
        v.boolean(),
        v.description('Flag used to define whether liquidation can happen only on business days'),
      ),
      endsAt: v.pipe(
        v.string(),
        v.description(
          'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
        ),
      ),
      frequency: v.pipe(
        v.picklist(['weekly', 'monthly', 'quarterly', 'half-yearly', 'yearly']),
        v.description('The frequency at which the shopper will be charged.'),
      ),
      minAmount: v.pipe(
        AmountSchema,
        v.description(
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
        ),
      ),
      originalPspReference: v.pipe(
        v.string(),
        v.description(
          'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
        ),
      ),
      recurringAmount: v.pipe(
        AmountSchema,
        v.description(
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
        ),
      ),
      recurringStatement: v.pipe(
        v.string(),
        v.description(
          "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
        ),
      ),
      retryPolicy: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, you can retry for failed recurring payments. The default value is true.',
        ),
      ),
      startsAt: v.pipe(
        v.string(),
        v.description(
          'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PixRecurring' }),
)

export type PixRecurring = v.InferOutput<typeof PixRecurringSchema>

export const PixDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      pixRecurring: PixRecurringSchema,
      recurringDetailReference: v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      type: v.pipe(v.literal('pix'), v.description('The payment method type.')),
    }),
  ),
  v.metadata({ ref: 'PixDetails' }),
)

export type PixDetails = v.InferOutput<typeof PixDetailsSchema>

export const ScreenDimensionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ScreenDimensions' }),
)

export type ScreenDimensions = v.InferOutput<typeof ScreenDimensionsSchema>

export const PixPayByBankRiskSignalsSchema = v.pipe(
  v.partial(
    v.strictObject({
      confidenceScore: ConfidenceScoreSchema,
      elapsedTimeSinceBoot: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isRootedDevice: v.boolean(),
      language: v.string(),
      osVersion: v.pipe(v.string(), v.maxCodePoints(32)),
      screenBrightness: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      screenDimensions: ScreenDimensionsSchema,
      userTimeZoneOffset: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PixPayByBankRiskSignals' }),
)

export type PixPayByBankRiskSignals = v.InferOutput<typeof PixPayByBankRiskSignalsSchema>

export const PixPayByBankDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deviceId: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
    issuer: v.optional(v.string()),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    riskSignals: v.optional(PixPayByBankRiskSignalsSchema),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('paybybank_pix'), 'paybybank_pix'),
      v.description('**paybybank_pix**'),
    ),
  }),
  v.metadata({ ref: 'PixPayByBankDetails' }),
)

export type PixPayByBankDetails = v.InferOutput<typeof PixPayByBankDetailsSchema>

export const PseDetailsSchema = v.pipe(
  v.strictObject({
    bank: v.pipe(v.string(), v.description("The shopper's bank.")),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    clientType: v.pipe(v.string(), v.description('The client type.')),
    identification: v.pipe(v.string(), v.description('The identification code.')),
    identificationType: v.pipe(v.string(), v.description('The identification type.')),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.optional(v.pipe(v.literal('pse_payulatam'), v.description('The payment method type.'))),
  }),
  v.metadata({ ref: 'PseDetails' }),
)

export type PseDetails = v.InferOutput<typeof PseDetailsSchema>

export const RakutenPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('rakutenpay'), 'rakutenpay'),
      v.description('**rakutenpay**'),
    ),
  }),
  v.metadata({ ref: 'RakutenPayDetails' }),
)

export type RakutenPayDetails = v.InferOutput<typeof RakutenPayDetailsSchema>

export const RatepayDetailsSchema = v.pipe(
  v.strictObject({
    billingAddress: v.optional(
      v.pipe(v.string(), v.description('The address where to send the invoice.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address where the goods should be delivered.')),
    ),
    personalDetails: v.optional(
      v.pipe(
        v.string(),
        v.description('Shopper name, date of birth, phone number, and email address.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['ratepay', 'ratepay_directdebit']), 'ratepay'),
      v.description('**ratepay**'),
    ),
  }),
  v.metadata({ ref: 'RatepayDetails' }),
)

export type RatepayDetails = v.InferOutput<typeof RatepayDetailsSchema>

export const RivertyDetailsSchema = v.pipe(
  v.strictObject({
    billingAddress: v.optional(
      v.pipe(v.string(), v.description('The address where to send the invoice.')),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    deliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address where the goods should be delivered.')),
    ),
    deviceFingerprint: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description(
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
        ),
      ),
    ),
    iban: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(34)),
        v.description('The iban number of the customer '),
      ),
    ),
    merchantData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10240)),
        v.description(
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization.',
        ),
      ),
    ),
    personalDetails: v.optional(
      v.pipe(
        v.string(),
        v.description('Shopper name, date of birth, phone number, and email address.'),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    subtype: v.optional(v.pipe(v.string(), v.description('The payment method subtype.'))),
    type: v.pipe(
      v.optional(
        v.picklist([
          'riverty',
          'riverty_account',
          'riverty_installments',
          'sepadirectdebit_riverty',
        ]),
        'riverty',
      ),
      v.description('**riverty**'),
    ),
  }),
  v.metadata({ ref: 'RivertyDetails' }),
)

export type RivertyDetails = v.InferOutput<typeof RivertyDetailsSchema>

export const SamsungPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    samsungPayToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description('The payload you received from the Samsung Pay SDK response.'),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('samsungpay'), 'samsungpay'),
      v.description('**samsungpay**'),
    ),
  }),
  v.metadata({ ref: 'SamsungPayDetails' }),
)

export type SamsungPayDetails = v.InferOutput<typeof SamsungPayDetailsSchema>

export const SepaDirectDebitDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    dueDate: v.optional(
      v.pipe(v.string(), v.description("The date that the the shopper's bank account is charged.")),
    ),
    iban: v.optional(
      v.pipe(v.string(), v.description('The International Bank Account Number (IBAN).')),
    ),
    ownerName: v.optional(
      v.pipe(v.string(), v.description('The name of the bank account holder.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    transferInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['sepadirectdebit', 'sepadirectdebit_amazonpay']), 'sepadirectdebit'),
      v.description('**sepadirectdebit**'),
    ),
  }),
  v.metadata({ ref: 'SepaDirectDebitDetails' }),
)

export type SepaDirectDebitDetails = v.InferOutput<typeof SepaDirectDebitDetailsSchema>

export const StoredPaymentMethodDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      recurringDetailReference: v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The payment method type.'),
      ),
    }),
  ),
  v.metadata({ ref: 'StoredPaymentMethodDetails' }),
)

export type StoredPaymentMethodDetails = v.InferOutput<typeof StoredPaymentMethodDetailsSchema>

export const TwintDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkoutAttemptId: v.pipe(v.string(), v.description('The checkout attempt identifier.')),
      recurringDetailReference: v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sdkData: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
      subtype: v.pipe(v.string(), v.description('The type of flow to initiate.')),
      type: v.pipe(v.literal('twint'), v.description('The payment method type.')),
    }),
  ),
  v.metadata({ ref: 'TwintDetails' }),
)

export type TwintDetails = v.InferOutput<typeof TwintDetailsSchema>

export const UpiCollectDetailsSchema = v.pipe(
  v.strictObject({
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('upi_collect'), 'upi_collect'),
      v.description('**upi_collect**'),
    ),
    virtualPaymentAddress: v.optional(
      v.pipe(v.string(), v.description('The virtual payment address for UPI.')),
    ),
  }),
  v.metadata({ ref: 'UpiCollectDetails' }),
)

export type UpiCollectDetails = v.InferOutput<typeof UpiCollectDetailsSchema>

export const UpiIntentDetailsSchema = v.pipe(
  v.strictObject({
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'TPAP (Third Party Application) Id that is being used to make the UPI payment',
        ),
      ),
    ),
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('upi_intent'), 'upi_intent'),
      v.description('**upi_intent**'),
    ),
  }),
  v.metadata({ ref: 'UpiIntentDetails' }),
)

export type UpiIntentDetails = v.InferOutput<typeof UpiIntentDetailsSchema>

export const UpiQrDetailsSchema = v.pipe(
  v.strictObject({
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    shopperNotificationReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('upi_qr'), 'upi_qr'), v.description('**upi_qr**')),
  }),
  v.metadata({ ref: 'UpiQrDetails' }),
)

export type UpiQrDetails = v.InferOutput<typeof UpiQrDetailsSchema>

export const VippsDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    telephoneNumber: v.pipe(v.string(), v.description('')),
    type: v.pipe(v.optional(v.literal('vipps'), 'vipps'), v.description('**vipps**')),
  }),
  v.metadata({ ref: 'VippsDetails' }),
)

export type VippsDetails = v.InferOutput<typeof VippsDetailsSchema>

export const VisaCheckoutDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    fundingSource: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit', 'prepaid']),
        v.description(
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        ),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('visacheckout'), 'visacheckout'),
      v.description('**visacheckout**'),
    ),
    visaCheckoutCallId: v.pipe(
      v.string(),
      v.description(
        'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
      ),
    ),
  }),
  v.metadata({ ref: 'VisaCheckoutDetails' }),
)

export type VisaCheckoutDetails = v.InferOutput<typeof VisaCheckoutDetailsSchema>

export const WeChatPayDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['wechatpay', 'wechatpay_pos']), 'wechatpay'),
      v.description('**wechatpay**'),
    ),
  }),
  v.metadata({ ref: 'WeChatPayDetails' }),
)

export type WeChatPayDetails = v.InferOutput<typeof WeChatPayDetailsSchema>

export const WeChatPayMiniProgramDetailsSchema = v.pipe(
  v.strictObject({
    appId: v.optional(v.string()),
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    openid: v.optional(v.string()),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('wechatpayMiniProgram'), 'wechatpayMiniProgram'),
      v.description('**wechatpayMiniProgram**'),
    ),
  }),
  v.metadata({ ref: 'WeChatPayMiniProgramDetails' }),
)

export type WeChatPayMiniProgramDetails = v.InferOutput<typeof WeChatPayMiniProgramDetailsSchema>

export const ZipDetailsSchema = v.pipe(
  v.strictObject({
    checkoutAttemptId: v.optional(
      v.pipe(v.string(), v.description('The checkout attempt identifier.')),
    ),
    clickAndCollect: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
        ),
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    sdkData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50000)),
        v.description(
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
        ),
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.picklist(['zip', 'zip_pos']), 'zip'), v.description('**zip**')),
  }),
  v.metadata({ ref: 'ZipDetails' }),
)

export type ZipDetails = v.InferOutput<typeof ZipDetailsSchema>

export const PaymentValidationsNameRequestSchema = v.pipe(
  v.strictObject({
    status: v.pipe(
      v.string(),
      v.description(
        'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentValidationsNameRequest' }),
)

export type PaymentValidationsNameRequest = v.InferOutput<
  typeof PaymentValidationsNameRequestSchema
>

export const PaymentValidationsSchema = v.pipe(
  v.partial(v.strictObject({ name: PaymentValidationsNameRequestSchema })),
  v.metadata({ ref: 'PaymentValidations' }),
)

export type PaymentValidations = v.InferOutput<typeof PaymentValidationsSchema>

export const TokenizedShopperTaxIdentificationSchema = v.pipe(
  v.strictObject({
    verifiedShopperTaxIdentificationToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description(
        'The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it.',
      ),
    ),
  }),
  v.metadata({ ref: 'TokenizedShopperTaxIdentification' }),
)

export type TokenizedShopperTaxIdentification = v.InferOutput<
  typeof TokenizedShopperTaxIdentificationSchema
>

export const ShopperTaxInfoSchema = v.pipe(
  v.strictObject({
    taxCountryCode: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2)),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
      ),
    ),
    taxIdentificationNumber: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description('The shopper’s tax identification number.'),
    ),
  }),
  v.metadata({ ref: 'ShopperTaxInfo' }),
)

export type ShopperTaxInfo = v.InferOutput<typeof ShopperTaxInfoSchema>

export const SurchargeSchema = v.pipe(
  v.strictObject({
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
        'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
      ),
    ),
  }),
  v.metadata({ ref: 'Surcharge' }),
)

export type Surcharge = v.InferOutput<typeof SurchargeSchema>

export const TokenizedTaxCalculationSchema = v.pipe(
  v.strictObject({
    taxCalculationToken: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description(
        'The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it.',
      ),
    ),
  }),
  v.metadata({ ref: 'TokenizedTaxCalculation' }),
)

export type TokenizedTaxCalculation = v.InferOutput<typeof TokenizedTaxCalculationSchema>

export const PaymentRequestSchema = v.pipe(
  v.strictObject({
    accountInfo: v.optional(
      v.pipe(
        AccountInfoSchema,
        v.description(
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    additionalAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
        ),
      ),
    ),
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      ),
    ),
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    authenticationData: v.optional(
      v.pipe(AuthenticationDataSchema, v.description('Data for 3DS authentication.')),
    ),
    bankAccount: v.optional(
      v.pipe(
        CheckoutBankAccountSchema,
        v.description(
          'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        BillingAddressSchema,
        v.description(
          'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
        ),
      ),
    ),
    browserInfo: v.optional(
      v.pipe(
        BrowserInfoSchema,
        v.description(
          "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
        ),
      ),
    ),
    captureDelayHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.picklist(['iOS', 'Android', 'Web']),
        v.description(
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
        ),
      ),
    ),
    checkoutAttemptId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
        ),
      ),
    ),
    company: v.optional(v.pipe(CompanySchema, v.description('Information regarding the company.'))),
    countryCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
        ),
      ),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
        ),
      ),
    ),
    dccQuote: v.optional(
      v.pipe(
        ForexQuoteSchema,
        v.description('The forex quote as returned in the response of the forex service.'),
      ),
    ),
    deliverAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        ),
      ),
    ),
    deliveryAddress: v.optional(
      v.pipe(
        DeliveryAddressSchema,
        v.description('The address where the purchased goods should be delivered.'),
      ),
    ),
    deliveryDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    deviceFingerprint: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description(
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
        ),
      ),
    ),
    enableOneClick: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
        ),
      ),
    ),
    enablePayOut: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
        ),
      ),
    ),
    enableRecurring: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
        ),
      ),
    ),
    enhancedSchemeData: v.optional(
      v.pipe(
        EnhancedSchemeDataSchema,
        v.description(
          '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
        ),
      ),
    ),
    entityType: v.optional(
      v.pipe(
        v.picklist(['NaturalPerson', 'CompanyName']),
        v.description('The type of the entity the payment is processed for.'),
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
    fundOrigin: v.optional(
      v.pipe(FundOriginSchema, v.description('The person or entity funding the money.')),
    ),
    fundRecipient: v.optional(
      v.pipe(FundRecipientSchema, v.description('the person or entity receiving the money')),
    ),
    industryUsage: v.optional(
      v.pipe(
        v.picklist(['delayedCharge', 'installment', 'noShow']),
        v.description(
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        ),
      ),
    ),
    installments: v.optional(
      v.pipe(
        InstallmentsSchema,
        v.description(
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
        ),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        v.array(LineItemSchema),
        v.description(
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
        ),
      ),
    ),
    localizedShopperStatement: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
        ),
      ),
    ),
    mandate: v.optional(
      v.pipe(
        MandateSchema,
        v.description('The mandate details to initiate recurring transaction.'),
      ),
    ),
    mcc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    merchantOrderReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
        ),
      ),
    ),
    merchantRiskIndicator: v.optional(
      v.pipe(
        MerchantRiskIndicatorSchema,
        v.description(
          'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
        ),
      ),
    ),
    mpiData: v.optional(
      v.pipe(
        ThreeDSecureDataSchema,
        v.description(
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
        ),
      ),
    ),
    opi: v.optional(
      v.pipe(
        OpiRequestSchema,
        v.description('Configuration for Oracle Payment Interface (OPI) integrations.'),
      ),
    ),
    order: v.optional(
      v.pipe(
        EncryptedOrderDataSchema,
        v.description('The order information required for partial payments.'),
      ),
    ),
    orderReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
        ),
      ),
    ),
    origin: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
        ),
      ),
    ),
    paymentMethod: v.pipe(
      v.union([
        v.intersect([AchDetailsSchema, v.object({ type: v.picklist(['ach', 'ach_plaid']) })]),
        v.intersect([AffirmDetailsSchema, v.object({ type: v.literal('affirm') })]),
        v.intersect([
          AfterpayDetailsSchema,
          v.object({
            type: v.picklist([
              'afterpay_default',
              'afterpaytouch',
              'afterpaytouch_US',
              'afterpaytouch_pos',
              'clearpay',
              'afterpay_b2b',
            ]),
          }),
        ]),
        v.intersect([AlmaDetailsSchema, v.object({ type: v.literal('alma') })]),
        v.intersect([AmazonPayDetailsSchema, v.object({ type: v.literal('amazonpay') })]),
        v.intersect([AncvDetailsSchema, v.object({ type: v.literal('ancv') })]),
        v.intersect([AndroidPayDetailsSchema, v.object({ type: v.literal('androidpay') })]),
        v.intersect([ApplePayDetailsSchema, v.object({ type: v.literal('applepay') })]),
        v.intersect([AuPayDetailsSchema, v.object({ type: v.literal('aupay') })]),
        v.intersect([
          BacsDirectDebitDetailsSchema,
          v.object({ type: v.literal('directdebit_GB') }),
        ]),
        v.intersect([
          BillDeskDetailsSchema,
          v.object({ type: v.picklist(['billdesk_online', 'billdesk_wallet']) }),
        ]),
        v.intersect([BlikDetailsSchema, v.object({ type: v.literal('blik') })]),
        v.intersect([
          CardDetailsSchema,
          v.object({
            type: v.picklist([
              'bcmc',
              'scheme',
              'networkToken',
              'altId',
              'giftcard',
              'alliancedata',
              'card',
            ]),
          }),
        ]),
        v.intersect([CashAppDetailsSchema, v.object({ type: v.literal('cashapp') })]),
        v.intersect([CellulantDetailsSchema, v.object({ type: v.literal('cellulant') })]),
        v.intersect([DBaraiDetailsSchema, v.object({ type: v.literal('dbarai') })]),
        v.intersect([DirectDebitAuDetailsSchema, v.object({ type: v.literal('directdebit_AU') })]),
        v.intersect([
          DokuDetailsSchema,
          v.object({
            type: v.picklist([
              'doku',
              'doku_wallet',
              'doku_ovo',
              'doku_permata_lite_atm',
              'doku_permata_atm',
              'doku_alfamart',
              'doku_indomaret',
              'doku_sinarmas_va',
              'doku_bca_va',
              'doku_mandiri_va',
              'doku_cimb_va',
              'doku_danamon_va',
              'doku_bri_va',
              'doku_bni_va',
              'doku_bni',
              'doku_paymentmethods',
              'doku_atm_mandiri_va',
              'doku_briepay',
              'doku_mandiri_multipayment_lite',
              'doku_card',
              'doku_atm_mandiri_va_lite',
              'doku_bca_klikpay',
              'doku_mandiri_multipayment',
              'doku_mandiri_clickpay',
            ]),
          }),
        ]),
        v.intersect([
          DragonpayDetailsSchema,
          v.object({
            type: v.picklist([
              'dragonpay_ebanking',
              'dragonpay_otc_banking',
              'dragonpay_otc_non_banking',
              'dragonpay_otc_philippines',
            ]),
          }),
        ]),
        v.intersect([EBankingFinlandDetailsSchema, v.object({ type: v.literal('ebanking_FI') })]),
        v.intersect([
          EcontextVoucherDetailsSchema,
          v.object({
            type: v.picklist([
              'econtext_seven_eleven',
              'econtext_online',
              'econtext',
              'econtext_stores',
              'econtext_atm',
            ]),
          }),
        ]),
        v.intersect([EftDetailsSchema, v.object({ type: v.literal('eft_directdebit_CA') })]),
        v.intersect([ExternalTokenDetailsSchema, v.object({ type: v.literal('externalToken') })]),
        v.intersect([FastlaneDetailsSchema, v.object({ type: v.literal('fastlane') })]),
        v.intersect([
          GenericIssuerPaymentMethodDetailsSchema,
          v.object({
            type: v.picklist([
              'onlineBanking_PL',
              'eps',
              'onlineBanking_SK',
              'onlineBanking_CZ',
              'onlinebanking_IN',
            ]),
          }),
        ]),
        v.intersect([GooglePayDetailsSchema, v.object({ type: v.literal('googlepay') })]),
        v.intersect([IdealDetailsSchema, v.object({ type: v.literal('ideal') })]),
        v.intersect([
          KlarnaDetailsSchema,
          v.object({
            type: v.picklist([
              'klarna',
              'klarnapayments',
              'klarnapayments_account',
              'klarnapayments_b2b',
              'klarna_paynow',
              'klarna_account',
              'klarna_b2b',
            ]),
          }),
        ]),
        v.intersect([KlarnaNetworkDetailsSchema, v.object({ type: v.literal('klarna_network') })]),
        v.intersect([MasterpassDetailsSchema, v.object({ type: v.literal('masterpass') })]),
        v.intersect([MbwayDetailsSchema, v.object({ type: v.literal('mbway') })]),
        v.intersect([MobilePayDetailsSchema, v.object({ type: v.literal('mobilepay') })]),
        v.intersect([
          MolPayDetailsSchema,
          v.object({
            type: v.picklist([
              'molpay_ebanking_fpx_MY',
              'molpay_ebanking_TH',
              'molpay_krungsribank',
              'molpay_krungthaibank',
              'molpay_siamcommercialbank',
              'molpay_bangkokbank',
              'molpay_kbank',
            ]),
          }),
        ]),
        v.intersect([
          OpenInvoiceDetailsSchema,
          v.object({ type: v.picklist(['openinvoice', 'afterpay_directdebit', 'atome_pos']) }),
        ]),
        v.intersect([
          PayByBankAISDirectDebitDetailsSchema,
          v.object({ type: v.literal('paybybank_AIS_DD') }),
        ]),
        v.intersect([
          PayByBankCADirectDebitDetailsSchema,
          v.object({ type: v.literal('paybybank_ca') }),
        ]),
        v.intersect([PayByBankDetailsSchema, v.object({ type: v.literal('paybybank') })]),
        v.intersect([PayPalDetailsSchema, v.object({ type: v.literal('paypal') })]),
        v.intersect([PayPayDetailsSchema, v.object({ type: v.literal('paypay') })]),
        v.intersect([PayToDetailsSchema, v.object({ type: v.literal('payto') })]),
        v.intersect([PayUUpiDetailsSchema, v.object({ type: v.literal('payu_IN_upi') })]),
        v.intersect([PayWithGoogleDetailsSchema, v.object({ type: v.literal('paywithgoogle') })]),
        v.intersect([
          PaymentDetailsSchema,
          v.object({
            type: v.picklist([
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
            ]),
          }),
        ]),
        v.intersect([PixDetailsSchema, v.object({ type: v.literal('pix') })]),
        v.intersect([PixPayByBankDetailsSchema, v.object({ type: v.literal('paybybank_pix') })]),
        v.intersect([PseDetailsSchema, v.object({ type: v.literal('pse_payulatam') })]),
        v.intersect([RakutenPayDetailsSchema, v.object({ type: v.literal('rakutenpay') })]),
        v.intersect([
          RatepayDetailsSchema,
          v.object({ type: v.picklist(['ratepay', 'ratepay_directdebit']) }),
        ]),
        v.intersect([
          RivertyDetailsSchema,
          v.object({
            type: v.picklist([
              'riverty_account',
              'riverty',
              'riverty_installments',
              'sepadirectdebit_riverty',
            ]),
          }),
        ]),
        v.intersect([SamsungPayDetailsSchema, v.object({ type: v.literal('samsungpay') })]),
        v.intersect([
          SepaDirectDebitDetailsSchema,
          v.object({ type: v.picklist(['sepadirectdebit', 'sepadirectdebit_amazonpay']) }),
        ]),
        v.intersect([
          StoredPaymentMethodDetailsSchema,
          v.object({
            type: v.picklist([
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
            ]),
          }),
        ]),
        v.intersect([TwintDetailsSchema, v.object({ type: v.literal('twint') })]),
        v.intersect([UpiCollectDetailsSchema, v.object({ type: v.literal('upi_collect') })]),
        v.intersect([UpiIntentDetailsSchema, v.object({ type: v.literal('upi_intent') })]),
        v.intersect([UpiQrDetailsSchema, v.object({ type: v.literal('upi_qr') })]),
        v.intersect([VippsDetailsSchema, v.object({ type: v.literal('vipps') })]),
        v.intersect([VisaCheckoutDetailsSchema, v.object({ type: v.literal('visacheckout') })]),
        v.intersect([
          WeChatPayDetailsSchema,
          v.object({ type: v.picklist(['wechatpay', 'wechatpay_pos']) }),
        ]),
        v.intersect([
          WeChatPayMiniProgramDetailsSchema,
          v.object({ type: v.literal('wechatpayMiniProgram') }),
        ]),
        v.intersect([ZipDetailsSchema, v.object({ type: v.picklist(['zip', 'zip_pos']) })]),
      ]),
      v.description('The type and required details of a payment method to use.'),
    ),
    paymentValidations: v.optional(
      v.pipe(
        PaymentValidationsSchema,
        v.description(
          'The object that you can use to enable payment validations for a transaction.',
        ),
      ),
    ),
    platformChargebackLogic: v.optional(
      v.pipe(
        PlatformChargebackLogicSchema,
        v.description(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
      ),
    ),
    recurringExpiry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
        ),
      ),
    ),
    recurringFrequency: v.optional(
      v.pipe(
        v.string(),
        v.description('Minimum number of days between authorisations. Only for 3D Secure 2.'),
      ),
    ),
    recurringProcessingModel: v.optional(
      v.pipe(
        v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
        v.description(
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        ),
      ),
    ),
    redirectFromIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
        ),
      ),
    ),
    redirectToIssuerMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
        ),
      ),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
      ),
    ),
    returnUrl: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      ),
    ),
    riskData: v.optional(
      v.pipe(
        RiskDataSchema,
        v.description(
          'Contains risk data, such as client-side data, used to identify risk for a transaction.',
        ),
      ),
    ),
    sessionValidity: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
        ),
      ),
    ),
    shopperConversionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
        ),
      ),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          "The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
        ),
      ),
    ),
    shopperIP: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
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
    shopperLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
        ),
      ),
    ),
    shopperName: v.optional(v.pipe(ShopperNameSchema, v.description("The shopper's full name."))),
    shopperReference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
        v.description(
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
        ),
      ),
    ),
    shopperStatement: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
        ),
      ),
    ),
    shopperTaxIdentification: v.optional(
      v.pipe(
        TokenizedShopperTaxIdentificationSchema,
        v.description(
          "The shopper's tax identification, verified by Adyen. Contains the token returned by `/verifyShopperTaxIdentification`.",
        ),
      ),
    ),
    shopperTaxInfo: v.optional(
      v.pipe(
        ShopperTaxInfoSchema,
        v.description('The tax info of the shopper'),
        v.metadata({ deprecated: true }),
      ),
    ),
    socialSecurityNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description("The shopper's social security number."),
      ),
    ),
    splits: v.optional(
      v.pipe(
        v.array(SplitSchema),
        v.description(
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
        ),
      ),
    ),
    storePaymentMethod: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
        ),
      ),
    ),
    subMerchants: v.optional(
      v.pipe(
        v.array(SubMerchantInfoSchema),
        v.description(
          'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
        ),
      ),
    ),
    surcharge: v.optional(
      v.pipe(
        SurchargeSchema,
        v.description(
          'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
        ),
      ),
    ),
    taxCalculation: v.optional(
      v.pipe(
        TokenizedTaxCalculationSchema,
        v.description(
          'The tax calculated by Adyen for this payment. Contains the token returned by `/calculateTax`.',
        ),
      ),
    ),
    telephoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
        ),
      ),
    ),
    thirdPartyTokenRedundancyInfo: v.optional(
      v.pipe(
        ThirdPartyTokenRedundancyInfoSchema,
        v.description(
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
        ),
      ),
    ),
    threeDS2RequestData: v.optional(
      v.pipe(
        ThreeDS2RequestFieldsSchema,
        v.description(
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
        ),
      ),
    ),
    threeDSAuthenticationOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      ),
      v.metadata({ deprecated: true }),
    ),
    trustedShopper: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set to true if the payment should be routed to a trusted MID.'),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentRequest' }),
)

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const PaymentReversalRequestSchema = v.pipe(
  v.strictObject({
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Your reference for the reversal request. Maximum length: 80 characters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentReversalRequest' }),
)

export type PaymentReversalRequest = v.InferOutput<typeof PaymentReversalRequestSchema>

export const PaymentReversalResponseSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentPspReference: v.pipe(
      v.string(),
      v.description(
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the reversal request."),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the reversal request.')),
    ),
    status: v.pipe(
      v.literal('received'),
      v.description('The status of your request. This will always have the value **received**.'),
    ),
  }),
  v.metadata({ ref: 'PaymentReversalResponse' }),
)

export type PaymentReversalResponse = v.InferOutput<typeof PaymentReversalResponseSchema>

export const TaxTotalSchema = v.pipe(
  v.partial(v.strictObject({ amount: AmountSchema })),
  v.metadata({ ref: 'TaxTotal' }),
)

export type TaxTotal = v.InferOutput<typeof TaxTotalSchema>

export const PaypalUpdateOrderRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The updated final payment amount. This amount is the item total plus the shipping costs of the selected `deliveryMethod`.',
        ),
      ),
      deliveryAddress: v.pipe(
        DeliveryAddressSchema,
        v.description('The delivery address for this order.'),
      ),
      deliveryMethods: v.pipe(
        v.array(DeliveryMethodSchema),
        v.description('The list of new delivery methods and the cost of each.'),
      ),
      discountAmount: v.pipe(AmountSchema, v.description('The discount amount for this order.')),
      paymentData: v.pipe(
        v.string(),
        v.description(
          'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The original `pspReference` from the `/payments` response.'),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description('The original `sessionId` from the `/sessions` response.'),
      ),
      shippingAmount: v.pipe(AmountSchema, v.description('The shipping amount for this order.')),
      taxTotal: v.pipe(TaxTotalSchema, v.description('Total tax amount from the order. ')),
    }),
  ),
  v.metadata({ ref: 'PaypalUpdateOrderRequest' }),
)

export type PaypalUpdateOrderRequest = v.InferOutput<typeof PaypalUpdateOrderRequestSchema>

export const PaypalUpdateOrderResponseSchema = v.pipe(
  v.strictObject({
    paymentData: v.pipe(v.string(), v.description('The updated paymentData.')),
    status: v.pipe(
      v.picklist(['error', 'success']),
      v.description(
        'The status of the request. This indicates whether the order was successfully updated with PayPal.',
      ),
    ),
  }),
  v.metadata({ ref: 'PaypalUpdateOrderResponse' }),
)

export type PaypalUpdateOrderResponse = v.InferOutput<typeof PaypalUpdateOrderResponseSchema>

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

export const SessionResultResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
        ),
      ),
      id: v.pipe(v.string(), v.description('A unique identifier of the session.')),
      payments: v.pipe(
        v.array(PaymentSchema),
        v.description('A list of all authorised payments done for this session.'),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
        ),
      ),
      status: v.pipe(
        v.picklist(['active', 'canceled', 'completed', 'expired', 'paymentPending', 'refused']),
        v.description(
          "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SessionResultResponse' }),
)

export type SessionResultResponse = v.InferOutput<typeof SessionResultResponseSchema>

export const StandalonePaymentCancelRequestSchema = v.pipe(
  v.strictObject({
    applicationInfo: v.optional(
      v.pipe(
        ApplicationInfoSchema,
        v.description(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentReference: v.pipe(
      v.string(),
      v.description(
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Your reference for the cancel request. Maximum length: 80 characters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StandalonePaymentCancelRequest' }),
)

export type StandalonePaymentCancelRequest = v.InferOutput<
  typeof StandalonePaymentCancelRequestSchema
>

export const StandalonePaymentCancelResponseSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account that is used to process the payment.'),
    ),
    paymentReference: v.pipe(
      v.string(),
      v.description(
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
      ),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description("Adyen's 16-character reference associated with the cancel request."),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the cancel request.')),
    ),
    status: v.pipe(
      v.literal('received'),
      v.description('The status of your request. This will always have the value **received**.'),
    ),
  }),
  v.metadata({ ref: 'StandalonePaymentCancelResponse' }),
)

export type StandalonePaymentCancelResponse = v.InferOutput<
  typeof StandalonePaymentCancelResponseSchema
>

export const StoredPaymentMethodRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    opi: v.optional(
      v.pipe(
        OpiRequestSchema,
        v.description('Configuration for Oracle Payment Interface (OPI) integrations.'),
      ),
    ),
    paymentMethod: v.pipe(
      PaymentMethodToStoreSchema,
      v.description('Contains the information required to store a payment method.'),
    ),
    recurringProcessingModel: v.pipe(
      v.picklist(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']),
      v.description(
        "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      ),
    ),
    shopperEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
        ),
      ),
    ),
    shopperIP: v.optional(v.pipe(v.string(), v.description('The IP address of a shopper.'))),
    shopperReference: v.pipe(
      v.string(),
      v.description('A unique identifier for the shopper (for example, user ID or account ID).'),
    ),
  }),
  v.metadata({ ref: 'StoredPaymentMethodRequest' }),
)

export type StoredPaymentMethodRequest = v.InferOutput<typeof StoredPaymentMethodRequestSchema>

export const UpdatePaymentLinkRequestSchema = v.pipe(
  v.strictObject({
    status: v.pipe(
      v.literal('expired'),
      v.description('Status of the payment link. Possible values:\n* **expired**'),
    ),
  }),
  v.metadata({ ref: 'UpdatePaymentLinkRequest' }),
)

export type UpdatePaymentLinkRequest = v.InferOutput<typeof UpdatePaymentLinkRequestSchema>

export const UtilityRequestSchema = v.pipe(
  v.strictObject({
    originDomains: v.pipe(
      v.array(v.string()),
      v.description('The list of origin domains, for which origin keys are requested.'),
    ),
  }),
  v.metadata({ ref: 'UtilityRequest' }),
)

export type UtilityRequest = v.InferOutput<typeof UtilityRequestSchema>

export const UtilityResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      originKeys: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UtilityResponse' }),
)

export type UtilityResponse = v.InferOutput<typeof UtilityResponseSchema>

export const CalculationTypeSchema = v.pipe(
  v.literal('lrsTcs'),
  v.metadata({ ref: 'CalculationType' }),
)

export type CalculationType = v.InferOutput<typeof CalculationTypeSchema>

export const RemittancePurposeSchema = v.pipe(
  v.picklist(['tourProgramme', 'travelNonTour', 'education', 'digital']),
  v.metadata({ ref: 'RemittancePurpose' }),
)

export type RemittancePurpose = v.InferOutput<typeof RemittancePurposeSchema>

export const SublimitStatusSchema = v.pipe(
  v.picklist(['exceeded', 'notExceeded']),
  v.metadata({ ref: 'SublimitStatus' }),
)

export type SublimitStatus = v.InferOutput<typeof SublimitStatusSchema>

export const LrsContextSchema = v.pipe(
  v.object({
    remittancePurpose: v.pipe(
      RemittancePurposeSchema,
      v.description(
        'The purpose of the remittance under the Liberalised Remittance Scheme. Possible values:\n\n* **tourProgramme**: a tour program.\n* **travelNonTour**: travel that is not a tour program.\n* **education**: education.\n* **digital**: digital services.\n',
      ),
    ),
    sublimitStatus: v.pipe(
      SublimitStatusSchema,
      v.description(
        'The status of the INR 1 million Liberalised Remittance Scheme sublimit. Possible values:\n\n* **exceeded**: the sublimit is exceeded.\n* **notExceeded**: the sublimit is not exceeded.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'LrsContext' }),
)

export type LrsContext = v.InferOutput<typeof LrsContextSchema>

export const TaxCalculationContextSchema = v.pipe(
  v.object({
    calculationType: v.pipe(
      CalculationTypeSchema,
      v.description(
        'The type of tax calculation. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
      ),
    ),
    lrs: v.pipe(
      LrsContextSchema,
      v.description(
        "The shopper's declarations for the Indian Liberalised Remittance Scheme (LRS).",
      ),
    ),
    taxCountryCode: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z]{2}$/), v.codePoints(2)),
      v.description(
        'The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.',
      ),
    ),
  }),
  v.metadata({ ref: 'TaxCalculationContext' }),
)

export type TaxCalculationContext = v.InferOutput<typeof TaxCalculationContextSchema>

export const TaxableAmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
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
        v.minValue(1n),
        v.maxValue(10000000000n),
      ),
      v.description(
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units)',
      ),
    ),
  }),
  v.metadata({ ref: 'TaxableAmount' }),
)

export type TaxableAmount = v.InferOutput<typeof TaxableAmountSchema>

export const CalculateTaxRequestSchema = v.pipe(
  v.object({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    taxCalculationContext: v.pipe(
      TaxCalculationContextSchema,
      v.description('The context used to calculate the tax.'),
    ),
    taxableAmount: v.pipe(
      TaxableAmountSchema,
      v.description(
        'The amount on which Adyen calculates the tax. The value must be greater than zero.',
      ),
    ),
  }),
  v.metadata({ ref: 'CalculateTaxRequest' }),
)

export type CalculateTaxRequest = v.InferOutput<typeof CalculateTaxRequestSchema>

export const TaxAmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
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
        v.minValue(0n),
        v.maxValue(10000000000n),
      ),
      v.description(
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      ),
    ),
  }),
  v.metadata({ ref: 'TaxAmount' }),
)

export type TaxAmount = v.InferOutput<typeof TaxAmountSchema>

export const TaxCalculationComponentSchema = v.pipe(
  v.partial(
    v.object({
      taxAmount: v.pipe(
        TaxAmountSchema,
        v.description('The calculated tax amount of this component.'),
      ),
      type: v.pipe(
        CalculationTypeSchema,
        v.description(
          'The type of tax calculated. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TaxCalculationComponent' }),
)

export type TaxCalculationComponent = v.InferOutput<typeof TaxCalculationComponentSchema>

export const TaxCalculationSchema = v.pipe(
  v.partial(
    v.object({
      merchantAccount: v.pipe(
        v.string(),
        v.description(
          'The merchant account identifier, with which you want to process the transaction.',
        ),
      ),
      taxCalculationContext: v.pipe(
        TaxCalculationContextSchema,
        v.description('The tax country, calculation type, and LRS declarations from the request.'),
      ),
      taxCalculations: v.pipe(
        v.array(TaxCalculationComponentSchema),
        v.description('The individual tax components calculated by Adyen.'),
      ),
      taxableAmount: v.pipe(
        TaxAmountSchema,
        v.description('The taxable amount from the request, before tax.'),
      ),
      totalAmount: v.pipe(
        TaxAmountSchema,
        v.description(
          'The sum of `taxableAmount` and `totalTaxAmount`. Use this amount as `amount` in `/payments`.',
        ),
      ),
      totalTaxAmount: v.pipe(
        TaxAmountSchema,
        v.description('The sum of the individual tax amounts in `taxCalculations`.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TaxCalculation' }),
)

export type TaxCalculation = v.InferOutput<typeof TaxCalculationSchema>

export const CalculateTaxResponseSchema = v.pipe(
  v.partial(
    v.object({
      taxCalculation: v.pipe(TaxCalculationSchema, v.description('The tax calculation results.')),
      taxCalculationReference: v.pipe(
        v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
        v.description('The unique reference for the tax calculation.'),
      ),
      taxCalculationToken: v.pipe(
        v.string(),
        v.description(
          'The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CalculateTaxResponse' }),
)

export type CalculateTaxResponse = v.InferOutput<typeof CalculateTaxResponseSchema>

export const CheckoutErrorResponseEntitySchema = v.pipe(
  v.object({
    errorCode: v.string(),
    errorType: v.string(),
    message: v.string(),
    pspReference: v.optional(v.string()),
    status: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'CheckoutErrorResponseEntity' }),
)

export type CheckoutErrorResponseEntity = v.InferOutput<typeof CheckoutErrorResponseEntitySchema>

export const SessionAmountUpdateSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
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
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
  v.metadata({ ref: 'SessionAmountUpdate' }),
)

export type SessionAmountUpdate = v.InferOutput<typeof SessionAmountUpdateSchema>

export const CheckoutSessionPatchSessionRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      SessionAmountUpdateSchema,
      v.description('The amount to update for the payment session.'),
    ),
    payable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
        ),
      ),
    ),
    sessionData: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
      ),
    ),
  }),
  v.metadata({ ref: 'CheckoutSessionPatchSessionRequest' }),
)

export type CheckoutSessionPatchSessionRequest = v.InferOutput<
  typeof CheckoutSessionPatchSessionRequestSchema
>

export const CheckoutSessionPatchSessionResponseSchema = v.pipe(
  v.partial(v.object({ sessionData: v.string() })),
  v.metadata({ ref: 'CheckoutSessionPatchSessionResponse' }),
)

export type CheckoutSessionPatchSessionResponse = v.InferOutput<
  typeof CheckoutSessionPatchSessionResponseSchema
>

export const ShopperIdPaymentMethodSchema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.regex(/payTo|upi_collect/), v.minCodePoints(0), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'ShopperIdPaymentMethod' }),
)

export type ShopperIdPaymentMethod = v.InferOutput<typeof ShopperIdPaymentMethodSchema>

export const PayToPaymentMethodSchema = v.pipe(
  v.intersect([
    ShopperIdPaymentMethodSchema,
    v.partial(
      v.object({ shopperReference: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)) }),
    ),
  ]),
  v.metadata({ ref: 'PayToPaymentMethod' }),
)

export type PayToPaymentMethod = v.InferOutput<typeof PayToPaymentMethodSchema>

export const ResultSchema = v.pipe(
  v.picklist(['VALID', 'INVALID', 'UNKNOWN', 'NOT_REQUIRED']),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const TaxIdentificationTypeSchema = v.pipe(
  v.literal('PAN'),
  v.metadata({ ref: 'TaxIdentificationType' }),
)

export type TaxIdentificationType = v.InferOutput<typeof TaxIdentificationTypeSchema>

export const ShopperTaxIdentificationSchema = v.pipe(
  v.object({
    taxCountryCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
      ),
    ),
    taxIdentificationNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The tax identification number submitted for verification.'),
    ),
    taxIdentificationType: v.pipe(
      TaxIdentificationTypeSchema,
      v.description(
        'The type of tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
      ),
    ),
  }),
  v.metadata({ ref: 'ShopperTaxIdentification' }),
)

export type ShopperTaxIdentification = v.InferOutput<typeof ShopperTaxIdentificationSchema>

export const UPIPaymentMethodSchema = v.pipe(
  v.intersect([
    ShopperIdPaymentMethodSchema,
    v.partial(
      v.object({
        virtualPaymentAddress: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
  ]),
  v.metadata({ ref: 'UPIPaymentMethod' }),
)

export type UPIPaymentMethod = v.InferOutput<typeof UPIPaymentMethodSchema>

export const ValidateShopperIdRequestSchema = v.pipe(
  v.object({
    merchantAccount: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    paymentMethod: v.pipe(ShopperIdPaymentMethodSchema, v.description('paymentMethod')),
    shopperEmail: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(300))),
    shopperIP: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15))),
    shopperReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))),
  }),
  v.metadata({ ref: 'ValidateShopperIdRequest' }),
)

export type ValidateShopperIdRequest = v.InferOutput<typeof ValidateShopperIdRequestSchema>

export const ValidateShopperIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(v.string(), v.description('Reason for the result.')),
      result: v.pipe(
        ResultSchema,
        v.description('Result of the validation. Ex: valid, invalid, unknown'),
      ),
    }),
  ),
  v.metadata({ ref: 'ValidateShopperIdResponse' }),
)

export type ValidateShopperIdResponse = v.InferOutput<typeof ValidateShopperIdResponseSchema>

export const VerifiedShopperTaxIdentificationSchema = v.pipe(
  v.partial(
    v.object({
      maskedName: v.pipe(
        v.string(),
        v.description(
          'The masked name of the tax identification holder. The full name is not returned.',
        ),
      ),
      taxCountryCode: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z]{2}$/), v.codePoints(2)),
        v.description(
          "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
        ),
      ),
      taxIdentificationType: v.pipe(
        TaxIdentificationTypeSchema,
        v.description(
          'The type of verified tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VerifiedShopperTaxIdentification' }),
)

export type VerifiedShopperTaxIdentification = v.InferOutput<
  typeof VerifiedShopperTaxIdentificationSchema
>

export const VerifyShopperTaxIdentificationRequestSchema = v.pipe(
  v.object({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    shopperReference: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(256)),
      v.description(
        'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`.\n\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      ),
    ),
    shopperTaxIdentification: v.pipe(
      ShopperTaxIdentificationSchema,
      v.description("The shopper's tax identification to verify."),
    ),
  }),
  v.metadata({ ref: 'VerifyShopperTaxIdentificationRequest' }),
)

export type VerifyShopperTaxIdentificationRequest = v.InferOutput<
  typeof VerifyShopperTaxIdentificationRequestSchema
>

export const VerifyShopperTaxIdentificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.string(),
        v.description(
          'The human-readable reason for an **INVALID** or **UNKNOWN** verification result.',
        ),
      ),
      reasonCode: v.pipe(
        v.string(),
        v.description('The code for an unsuccessful verification, if available.'),
      ),
      result: v.pipe(
        ResultSchema,
        v.description(
          "The result of verifying the shopper's tax identification. Possible results for this endpoint:\n\n* **VALID**: verification succeeded. The response includes a token and masked tax identification.\n* **INVALID**: the tax identification is invalid or unsupported. The response includes a `reason` and no token.\n* **UNKNOWN**: verification did not return the required details. The response includes a `reason` and no token.\n",
        ),
      ),
      taxVerificationReference: v.pipe(
        v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
        v.description(
          'The unique reference for the verification. Returned only when `result` is **VALID**.',
        ),
      ),
      verifiedShopperTaxIdentification: v.pipe(
        VerifiedShopperTaxIdentificationSchema,
        v.description(
          'The masked representation of the verified tax identification. Returned only when `result` is **VALID**.',
        ),
      ),
      verifiedShopperTaxIdentificationToken: v.pipe(
        v.string(),
        v.description(
          'The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VerifyShopperTaxIdentificationResponse' }),
)

export type VerifyShopperTaxIdentificationResponse = v.InferOutput<
  typeof VerifyShopperTaxIdentificationResponseSchema
>

export const IdempotencyKeyParamsSchema = resolver(v.string())

export const IdempotencyKeyHeaderSchema = resolver(v.string())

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
