import { defineHandler } from 'hono/factory'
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
).check(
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
).check(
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

export type AcctInfo = Schema.Schema.Type<typeof AcctInfoSchema>

export const AchDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderType: Schema.optionalKey(
      Schema.Literals(['business', 'personal']).annotate({
        description: 'The account holder type (personal or business).',
      }),
    ),
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankAccountType: Schema.optionalKey(
      Schema.Literals([
        'balance',
        'checking',
        'deposit',
        'general',
        'other',
        'payment',
        'savings',
      ]).annotate({ description: 'The bank account type (checking, savings...).' }),
    ),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    encryptedBankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Encrypted bank account number. The bank account number (without separators).',
      }),
    ),
    encryptedBankLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Schema.Literals(['ach', 'ach_plaid'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('ach')))
      .annotate({ description: '**ach**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderType',
        'bankAccountNumber',
        'bankAccountType',
        'bankLocationId',
        'checkoutAttemptId',
        'encryptedBankAccountNumber',
        'encryptedBankLocationId',
        'ownerName',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'transferInstrumentId',
        'type',
      ].includes(key),
    ),
  ),
)

export type AchDetails = Schema.Schema.Type<typeof AchDetailsSchema>

export const AdditionalData3DSecureSchema = Schema.StructWithRest(
  Schema.Struct({
    allow3DS2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
        jsonSchemaDeprecated: true,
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
        jsonSchemaDeprecated: true,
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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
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

export type AdditionalDataLodging = Schema.Schema.Type<typeof AdditionalDataLodgingSchema>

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['opi.includeTransToken'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['retry.chainAttemptNumber', 'retry.orderAttemptNumber', 'retry.skipRetry'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'houseNumberOrName', 'postalCode', 'stateOrProvince', 'street'].includes(
        key,
      ),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AffirmDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    financingProgram: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Affirm financing program to apply to this transaction.',
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('affirm')
      .pipe(Schema.withDecodingDefault(Effect.succeed('affirm')))
      .annotate({ description: '**affirm**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'financingProgram', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type AffirmDetails = Schema.Schema.Type<typeof AffirmDetailsSchema>

export const AfterpayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shopper name, date of birth, phone number, and email address.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literals([
      'afterpay_default',
      'afterpaytouch',
      'afterpaytouch_US',
      'afterpay_b2b',
      'clearpay',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('afterpay_default')))
      .annotate({ description: '**afterpay_default**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'checkoutAttemptId',
        'deliveryAddress',
        'personalDetails',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type AfterpayDetails = Schema.Schema.Type<typeof AfterpayDetailsSchema>

export const AgencySchema = Schema.StructWithRest(
  Schema.Struct({
    invoiceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
      }),
    ),
    planName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['invoiceNumber', 'planName'].includes(key)),
  ),
)

export type Agency = Schema.Schema.Type<typeof AgencySchema>

export const LegSchema = Schema.StructWithRest(
  Schema.Struct({
    carrierCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
      }),
    ),
    classOfTravel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
      }),
    ),
    dateOfTravel: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
      }),
    ),
    departureAirportCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
      }),
    ),
    departureTax: Schema.optionalKey(
      Schema.Union([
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
            'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
        }),
    ),
    destinationAirportCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
      }),
    ),
    fareBasisCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
      }),
    ),
    flightNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
      }),
    ),
    stopOverCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'carrierCode',
        'classOfTravel',
        'dateOfTravel',
        'departureAirportCode',
        'departureTax',
        'destinationAirportCode',
        'fareBasisCode',
        'flightNumber',
        'stopOverCode',
      ].includes(key),
    ),
  ),
)

export type Leg = Schema.Schema.Type<typeof LegSchema>

export const PassengerSchema = Schema.StructWithRest(
  Schema.Struct({
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
      }),
    ),
    travellerType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dateOfBirth', 'firstName', 'lastName', 'phoneNumber', 'travellerType'].includes(key),
    ),
  ),
)

export type Passenger = Schema.Schema.Type<typeof PassengerSchema>

export const TicketSchema = Schema.StructWithRest(
  Schema.Struct({
    issueAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
      }),
    ),
    issueDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['issueAddress', 'issueDate', 'number'].includes(key)),
  ),
)

export type Ticket = Schema.Schema.Type<typeof TicketSchema>

export const TravelAgencySchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
)

export type TravelAgency = Schema.Schema.Type<typeof TravelAgencySchema>

export const AirlineSchema = Schema.StructWithRest(
  Schema.Struct({
    agency: Schema.optionalKey(AgencySchema),
    boardingFee: Schema.optionalKey(
      Schema.Union([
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
            'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
        }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
      }),
    ),
    computerizedReservationSystem: Schema.optionalKey(
      Schema.String.annotate({
        description:
          ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
      }),
    ),
    customerReferenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
      }),
    ),
    designatorCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
      }),
    ),
    documentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
      }),
    ),
    flightDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
      }),
    ),
    legs: Schema.optionalKey(Schema.Array(LegSchema)),
    passengerName: Schema.String.annotate({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
    }),
    passengers: Schema.optionalKey(Schema.Array(PassengerSchema)),
    ticket: Schema.optionalKey(TicketSchema),
    travelAgency: Schema.optionalKey(TravelAgencySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'agency',
        'boardingFee',
        'code',
        'computerizedReservationSystem',
        'customerReferenceNumber',
        'designatorCode',
        'documentType',
        'flightDate',
        'legs',
        'passengerName',
        'passengers',
        'ticket',
        'travelAgency',
      ].includes(key),
    ),
  ),
)

export type Airline = Schema.Schema.Type<typeof AirlineSchema>

export const AlmaDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    feeType: Schema.optionalKey(
      Schema.Literals(['merchantPays', 'shopperPays']).annotate({
        description: '**Alma payment request fee type**',
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('alma').annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'feeType', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type AlmaDetails = Schema.Schema.Type<typeof AlmaDetailsSchema>

export const AmazonPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    amazonPayToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    checkoutSessionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('amazonpay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('amazonpay')))
      .annotate({ description: '**amazonpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amazonPayToken', 'checkoutAttemptId', 'checkoutSessionId', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type AmazonPayDetails = Schema.Schema.Type<typeof AmazonPayDetailsSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AmountsSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    values: Schema.Array(
      Schema.Union([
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
        ),
    ).annotate({
      description:
        'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'values'].includes(key)),
  ),
)

export type Amounts = Schema.Schema.Type<typeof AmountsSchema>

export const AncvDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    beneficiaryId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ANCV account identification (email or account number)',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('ancv').annotate({ description: '**ancv**' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'beneficiaryId',
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type AncvDetails = Schema.Schema.Type<typeof AncvDetailsSchema>

export const AndroidPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('androidpay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('androidpay')))
      .annotate({ description: '**androidpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['checkoutAttemptId', 'sdkData', 'type'].includes(key)),
  ),
)

export type AndroidPayDetails = Schema.Schema.Type<typeof AndroidPayDetailsSchema>

export const AppIdentifierInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    androidPackageId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Android package identifier for this app.' }),
    ),
    iosScheme: Schema.optionalKey(
      Schema.String.annotate({ description: 'The iOS URL scheme for this app.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['androidPackageId', 'iosScheme'].includes(key)),
  ),
)

export type AppIdentifierInfo = Schema.Schema.Type<typeof AppIdentifierInfoSchema>

export const ApplePayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    applePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('applepay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('applepay')))
      .annotate({ description: '**applepay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'applePayToken',
        'checkoutAttemptId',
        'fundingSource',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type ApplePayDetails = Schema.Schema.Type<typeof ApplePayDetailsSchema>

export const ApplePayDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    applePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('applepay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('applepay')))
      .annotate({ description: '**applepay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'applePayToken',
        'checkoutAttemptId',
        'fundingSource',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type ApplePayDonations = Schema.Schema.Type<typeof ApplePayDonationsSchema>

export const ApplePaySessionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
    domainName: Schema.String.annotate({
      description:
        'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
    }),
    merchantIdentifier: Schema.String.annotate({
      description:
        'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayName', 'domainName', 'merchantIdentifier'].includes(key),
    ),
  ),
)

export type ApplePaySessionRequest = Schema.Schema.Type<typeof ApplePaySessionRequestSchema>

export const ApplePaySessionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.String.annotate({
      description:
        'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type ApplePaySessionResponse = Schema.Schema.Type<typeof ApplePaySessionResponseSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'version'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['integrator', 'name', 'version'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['os', 'osVersion', 'reference'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['locale', 'os', 'osVersion'].includes(key)),
  ),
)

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
).check(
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

export type ApplicationInfo = Schema.Schema.Type<typeof ApplicationInfoSchema>

export const AuPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('aupay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('aupay')))
      .annotate({ description: '**aupay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type AuPayDetails = Schema.Schema.Type<typeof AuPayDetailsSchema>

export const ThreeDSRequestDataSchema = Schema.StructWithRest(
  Schema.Struct({
    challengeWindowSize: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05']).annotate({
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
      }),
    ),
    dataOnly: Schema.optionalKey(
      Schema.Literals(['false', 'true']).annotate({
        description:
          'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
      }),
    ),
    nativeThreeDS: Schema.optionalKey(
      Schema.Literals(['preferred', 'disabled']).annotate({
        description:
          "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
      }),
    ),
    threeDSVersion: Schema.optionalKey(
      Schema.Literals(['2.1.0', '2.2.0']).annotate({
        description:
          'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['challengeWindowSize', 'dataOnly', 'nativeThreeDS', 'threeDSVersion'].includes(key),
    ),
  ),
)

export type ThreeDSRequestData = Schema.Schema.Type<typeof ThreeDSRequestDataSchema>

export const AuthenticationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    attemptAuthentication: Schema.optionalKey(
      Schema.Literals(['always', 'never']).annotate({
        description:
          "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
      }),
    ),
    authenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
    }),
    threeDSRequestData: Schema.optionalKey(
      ThreeDSRequestDataSchema.annotate({
        description: 'Object with additional parameters for the 3D Secure authentication flow.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['attemptAuthentication', 'authenticationOnly', 'threeDSRequestData'].includes(key),
    ),
  ),
)

export type AuthenticationData = Schema.Schema.Type<typeof AuthenticationDataSchema>

export const BacsDirectDebitDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account holder.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Schema.Literal('directdebit_GB')
      .pipe(Schema.withDecodingDefault(Effect.succeed('directdebit_GB')))
      .annotate({ description: '**directdebit_GB**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bankAccountNumber',
        'bankLocationId',
        'checkoutAttemptId',
        'holderName',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'transferInstrumentId',
        'type',
      ].includes(key),
    ),
  ),
)

export type BacsDirectDebitDetails = Schema.Schema.Type<typeof BacsDirectDebitDetailsSchema>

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
).check(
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

export type BrowserInfo = Schema.Schema.Type<typeof BrowserInfoSchema>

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
).check(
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

export type ForexQuote = Schema.Schema.Type<typeof ForexQuoteSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['extra', 'plan', 'value'].includes(key)),
  ),
)

export type Installments = Schema.Schema.Type<typeof InstallmentsSchema>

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
).check(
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

export type MerchantRiskIndicator = Schema.Schema.Type<typeof MerchantRiskIndicatorSchema>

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
).check(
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

export type Recurring = Schema.Schema.Type<typeof RecurringSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
  ),
)

export type Name = Schema.Schema.Type<typeof NameSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['account', 'amount', 'description', 'reference', 'type'].includes(key),
    ),
  ),
)

export type Split = Schema.Schema.Type<typeof SplitSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sdkInterface', 'sdkUiType'].includes(key)),
  ),
)

export type DeviceRenderOptions = Schema.Schema.Type<typeof DeviceRenderOptionsSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cc', 'subscriber'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['crv', 'kty', 'x', 'y'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['threeDSReqAuthData', 'threeDSReqAuthMethod', 'threeDSReqAuthTimestamp'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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

export type ThreeDS2RequestData = Schema.Schema.Type<typeof ThreeDS2RequestDataSchema>

export const BalanceCheckRequestSchema = Schema.StructWithRest(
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
          "The shopper's browser information.\n> The 3D Secure 2 guidance for `browserInfo` applies to the later `/payments` request, not to this balance check. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`.\n>\n> This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment.",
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
    paymentMethod: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The collection that contains the type of the payment method and its specific information.',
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
      jsonSchemaDeprecated: true,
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
).check(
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
        'paymentMethod',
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

export type BalanceCheckRequest = Schema.Schema.Type<typeof BalanceCheckRequestSchema>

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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['domesticRefusalReasonRaw', 'domesticShopperAdvice'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['networkToken.available', 'networkToken.bin', 'networkToken.tokenSummary'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['opi.transToken'].includes(key))),
)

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
).check(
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

export type ResponseAdditionalDataSepa = Schema.Schema.Type<typeof ResponseAdditionalDataSepaSchema>

export const ResponseAdditionalDataSwishSchema = Schema.StructWithRest(
  Schema.Struct({
    'swish.payerAlias': Schema.optionalKey(
      Schema.String.annotate({ description: "A Swish shopper's telephone number." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['swish.payerAlias'].includes(key)),
  ),
)

export type ResponseAdditionalDataSwish = Schema.Schema.Type<
  typeof ResponseAdditionalDataSwishSchema
>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountScore', 'checkId', 'name'].includes(key)),
  ),
)

export type FraudCheckResult = Schema.Schema.Type<typeof FraudCheckResultSchema>

export const FraudResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accountScore: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total fraud score generated by the risk checks.',
    }),
    results: Schema.optionalKey(
      Schema.Array(FraudCheckResultSchema).annotate({
        description: 'The result of the individual risk checks.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountScore', 'results'].includes(key)),
  ),
)

export type FraudResult = Schema.Schema.Type<typeof FraudResultSchema>

export const BalanceCheckResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    balance: AmountSchema.annotate({ description: 'The balance for the payment method.' }),
    fraudResult: Schema.optionalKey(
      FraudResultSchema.annotate({ description: 'The fraud result properties of the payment.' }),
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
    resultCode: Schema.Literals(['Success', 'NotEnoughBalance', 'Failed']).annotate({
      description:
        'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
    }),
    transactionLimit: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The maximum spendable balance for a single transaction. Applicable to some gift cards.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additionalData',
        'balance',
        'fraudResult',
        'pspReference',
        'refusalReason',
        'resultCode',
        'transactionLimit',
      ].includes(key),
    ),
  ),
)

export type BalanceCheckResponse = Schema.Schema.Type<typeof BalanceCheckResponseSchema>

export const BillDeskDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.String.annotate({
      description: "The issuer id of the shopper's selected bank.",
    }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literals(['billdesk_online', 'billdesk_wallet']).annotate({
      description: '**billdesk**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type BillDeskDetails = Schema.Schema.Type<typeof BillDeskDetailsSchema>

export const BillingAddressSchema = Schema.StructWithRest(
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
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'houseNumberOrName', 'postalCode', 'stateOrProvince', 'street'].includes(
        key,
      ),
    ),
  ),
)

export type BillingAddress = Schema.Schema.Type<typeof BillingAddressSchema>

export const BlikDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    blikCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'BLIK code consisting of 6 digits.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('blik').annotate({ description: '**blik**' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'blikCode',
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type BlikDetails = Schema.Schema.Type<typeof BlikDetailsSchema>

export const EncryptedOrderDataSchema = Schema.StructWithRest(
  Schema.Struct({
    orderData: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({ description: 'The encrypted order data.' }),
    pspReference: Schema.String.annotate({
      description: 'The `pspReference` that belongs to the order.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['orderData', 'pspReference'].includes(key)),
  ),
)

export type EncryptedOrderData = Schema.Schema.Type<typeof EncryptedOrderDataSchema>

export const CancelOrderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account identifier that orderData belongs to.',
    }),
    order: EncryptedOrderDataSchema.annotate({
      description:
        'The order request object that contains a pspReference that represents the order and the matching encrypted order data.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantAccount', 'order'].includes(key)),
  ),
)

export type CancelOrderRequest = Schema.Schema.Type<typeof CancelOrderRequestSchema>

export const CancelOrderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    pspReference: Schema.String.annotate({
      description: 'A unique reference of the cancellation request.',
    }),
    resultCode: Schema.Literal('Received').annotate({
      description:
        'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pspReference', 'resultCode'].includes(key)),
  ),
)

export type CancelOrderResponse = Schema.Schema.Type<typeof CancelOrderResponseSchema>

export const PickupInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
      }),
    ),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'countryCode', 'date', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type PickupInfo = Schema.Schema.Type<typeof PickupInfoSchema>

export const RentalSurchargesSchema = Schema.StructWithRest(
  Schema.Struct({
    fuel: Schema.optionalKey(
      Schema.Union([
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
            'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
        }),
    ),
    insurance: Schema.optionalKey(
      Schema.Union([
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
            'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
        }),
    ),
    oneWayDropOff: Schema.optionalKey(
      Schema.Union([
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
            'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fuel', 'insurance', 'oneWayDropOff'].includes(key)),
  ),
)

export type RentalSurcharges = Schema.Schema.Type<typeof RentalSurchargesSchema>

export const ReturnInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
      }),
    ),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
      }),
    ),
    locationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'countryCode', 'date', 'locationId', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type ReturnInfo = Schema.Schema.Type<typeof ReturnInfoSchema>

export const CarRentalSchema = Schema.StructWithRest(
  Schema.Struct({
    customerServicePhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
      }),
    ),
    noShow: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
      }),
    ),
    pickupInfo: Schema.optionalKey(PickupInfoSchema),
    rateType: Schema.optionalKey(
      Schema.Literals(['daily', 'weekly']).annotate({
        description:
          'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
      }),
    ),
    rentalAgreementNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
      }),
    ),
    rentalClassId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
      }),
    ),
    rentalDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
      }),
    ),
    rentalRate: Schema.optionalKey(
      Schema.Union([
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
            'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
        }),
    ),
    rentalSurcharges: Schema.optionalKey(RentalSurchargesSchema),
    renterName: Schema.String.annotate({
      description:
        'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
    }),
    returnInfo: Schema.optionalKey(ReturnInfoSchema),
    taxExempt: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'customerServicePhoneNumber',
        'noShow',
        'pickupInfo',
        'rateType',
        'rentalAgreementNumber',
        'rentalClassId',
        'rentalDays',
        'rentalRate',
        'rentalSurcharges',
        'renterName',
        'returnInfo',
        'taxExempt',
      ].includes(key),
    ),
  ),
)

export type CarRental = Schema.Schema.Type<typeof CarRentalSchema>

export const CardBrandDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    supported: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if you support the card brand.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the card brand.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['supported', 'type'].includes(key)),
  ),
)

export type CardBrandDetails = Schema.Schema.Type<typeof CardBrandDetailsSchema>

export const CardDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    'cupsecureplus.smscode': Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaDeprecated: true }),
    ),
    cvc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40000, {
          expected: 'a string of at most 40000 characters',
        }),
      ).annotate({
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encoded fastlane data blob' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An identifier used for the Click to Pay transaction.',
      }),
    ),
    srcDigitalCardId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: Schema.optionalKey(
      Schema.String.annotate({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference for the Click to Pay token.' }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literals(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('scheme')))
      .annotate({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingSequenceNumber',
        'brand',
        'checkoutAttemptId',
        'cupsecureplus.smscode',
        'cvc',
        'encryptedCard',
        'encryptedCardNumber',
        'encryptedExpiryMonth',
        'encryptedExpiryYear',
        'encryptedPassword',
        'encryptedSecurityCode',
        'expiryMonth',
        'expiryYear',
        'fastlaneData',
        'fundingSource',
        'holderName',
        'networkPaymentReference',
        'number',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'srcCorrelationId',
        'srcDigitalCardId',
        'srcScheme',
        'srcTokenReference',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type CardDetails = Schema.Schema.Type<typeof CardDetailsSchema>

export const CardDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cardNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card number.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
      }),
    ),
    supportedBrands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cardNumber',
        'countryCode',
        'encryptedCardNumber',
        'merchantAccount',
        'shopperReference',
        'storedPaymentMethodId',
        'supportedBrands',
      ].includes(key),
    ),
  ),
)

export type CardDetailsRequest = Schema.Schema.Type<typeof CardDetailsRequestSchema>

export const CardDetailsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    brands: Schema.optionalKey(
      Schema.Array(CardBrandDetailsSchema).annotate({
        description: 'The list of brands identified for the card.',
      }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
      }),
    ),
    isCardCommercial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
      }),
    ),
    issuingCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The two-letter country code  of the country where the card was issued.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['brands', 'fundingSource', 'isCardCommercial', 'issuingCountryCode'].includes(key),
    ),
  ),
)

export type CardDetailsResponse = Schema.Schema.Type<typeof CardDetailsResponseSchema>

export const CardDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    'cupsecureplus.smscode': Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaDeprecated: true }),
    ),
    cvc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40000, {
          expected: 'a string of at most 40000 characters',
        }),
      ).annotate({
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encoded fastlane data blob' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An identifier used for the Click to Pay transaction.',
      }),
    ),
    srcDigitalCardId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: Schema.optionalKey(
      Schema.String.annotate({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference for the Click to Pay token.' }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literals(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('scheme')))
      .annotate({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingSequenceNumber',
        'brand',
        'checkoutAttemptId',
        'cupsecureplus.smscode',
        'cvc',
        'encryptedCard',
        'encryptedCardNumber',
        'encryptedExpiryMonth',
        'encryptedExpiryYear',
        'encryptedPassword',
        'encryptedSecurityCode',
        'expiryMonth',
        'expiryYear',
        'fastlaneData',
        'fundingSource',
        'holderName',
        'networkPaymentReference',
        'number',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'srcCorrelationId',
        'srcDigitalCardId',
        'srcScheme',
        'srcTokenReference',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type CardDonations = Schema.Schema.Type<typeof CardDonationsSchema>

export const CashAppDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    cashtag: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cash App issued cashtag for recurring payment' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    customerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cash App issued customerId for recurring payment' }),
    ),
    grantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cash App issued grantId for one time payment' }),
    ),
    onFileGrantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Cash App issued onFileGrantId for recurring payment',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    requestId: Schema.optionalKey(Schema.String.annotate({ description: 'Cash App request id' })),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The payment method subtype.' }),
    ),
    type: Schema.Literal('cashapp')
      .pipe(Schema.withDecodingDefault(Effect.succeed('cashapp')))
      .annotate({ description: 'cashapp' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cashtag',
        'checkoutAttemptId',
        'customerId',
        'grantId',
        'onFileGrantId',
        'recurringDetailReference',
        'requestId',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type CashAppDetails = Schema.Schema.Type<typeof CashAppDetailsSchema>

export const CellulantDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.optionalKey(Schema.String.annotate({ description: 'The Cellulant issuer.' })),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('cellulant')
      .pipe(Schema.withDecodingDefault(Effect.succeed('cellulant')))
      .annotate({ description: '**Cellulant**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type CellulantDetails = Schema.Schema.Type<typeof CellulantDetailsSchema>

export const CheckoutAwaitActionSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    type: Schema.Literal('await').annotate({ description: '**await**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['paymentData', 'paymentMethodType', 'type', 'url'].includes(key),
    ),
  ),
)

export type CheckoutAwaitAction = Schema.Schema.Type<typeof CheckoutAwaitActionSchema>

export const CheckoutBankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountType: Schema.optionalKey(
      Schema.Literals([
        'balance',
        'checking',
        'deposit',
        'general',
        'other',
        'payment',
        'savings',
      ]).annotate({ description: 'The type of the bank account.' }),
    ),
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountType',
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

export type CheckoutBankAccount = Schema.Schema.Type<typeof CheckoutBankAccountSchema>

export const CheckoutBankTransferActionSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The account number of the bank transfer.' }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank code of the bank transfer.' }),
    ),
    beneficiary: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the account holder.' }),
    ),
    bic: Schema.optionalKey(Schema.String.annotate({ description: 'The BIC of the IBAN.' })),
    branchCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The branch code of the bank transfer.' }),
    ),
    downloadUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'The url to download payment details with.' }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({ description: 'The IBAN of the bank transfer.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The transfer reference.' }),
    ),
    routingNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The routing number of the bank transfer.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The e-mail of the shopper, included if an e-mail was sent to the shopper.',
      }),
    ),
    sortCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The sort code of the bank transfer.' }),
    ),
    totalAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount of the bank transfer.' }),
    ),
    type: Schema.Literal('bankTransfer').annotate({ description: 'The type of the action.' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountNumber',
        'bankCode',
        'beneficiary',
        'bic',
        'branchCode',
        'downloadUrl',
        'iban',
        'paymentMethodType',
        'reference',
        'routingNumber',
        'shopperEmail',
        'sortCode',
        'totalAmount',
        'type',
        'url',
      ].includes(key),
    ),
  ),
)

export type CheckoutBankTransferAction = Schema.Schema.Type<typeof CheckoutBankTransferActionSchema>

export const CheckoutDelegatedAuthenticationActionSchema = Schema.StructWithRest(
  Schema.Struct({
    authorisationToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token to pass to the delegatedAuthentication component.',
      }),
    ),
    type: Schema.Literal('delegatedAuthentication').annotate({
      description: '**delegatedAuthentication**',
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authorisationToken', 'paymentData', 'paymentMethodType', 'token', 'type', 'url'].includes(
        key,
      ),
    ),
  ),
)

export type CheckoutDelegatedAuthenticationAction = Schema.Schema.Type<
  typeof CheckoutDelegatedAuthenticationActionSchema
>

export const CheckoutNetworkTokenOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    includeCryptogram: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** to enable forwarding network token cryptograms.',
      }),
    ),
    useNetworkToken: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** to forward the network token for a card.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['includeCryptogram', 'useNetworkToken'].includes(key)),
  ),
)

export type CheckoutNetworkTokenOption = Schema.Schema.Type<typeof CheckoutNetworkTokenOptionSchema>

export const CheckoutForwardRequestOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** to check if the account tied to the card has been updated.',
      }),
    ),
    dryRun: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
      }),
    ),
    networkToken: Schema.optionalKey(
      CheckoutNetworkTokenOptionSchema.annotate({
        description: 'The object that contains the details for forwarding a network token.',
      }),
    ),
    networkTxReferencePaths: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
      }),
    ),
    tokenize: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
      }),
    ),
    transactionLinkIdPaths: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountUpdate',
        'dryRun',
        'networkToken',
        'networkTxReferencePaths',
        'tokenize',
        'transactionLinkIdPaths',
      ].includes(key),
    ),
  ),
)

export type CheckoutForwardRequestOptions = Schema.Schema.Type<
  typeof CheckoutForwardRequestOptionsSchema
>

export const CheckoutForwardRequestCardSchema = Schema.StructWithRest(
  Schema.Struct({
    cvc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
      }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encrypted expiryMonth' }),
    ),
    encryptedExpiryYear: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encrypted card expiry year.' }),
    ),
    encryptedSecurityCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encrypted security code.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({ description: 'The card expiry year.' }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the cardholder.' }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
      }),
    ),
    type: Schema.Literal('scheme')
      .pipe(Schema.withDecodingDefault(Effect.succeed('scheme')))
      .annotate({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cvc',
        'encryptedCardNumber',
        'encryptedExpiryMonth',
        'encryptedExpiryYear',
        'encryptedSecurityCode',
        'expiryMonth',
        'expiryYear',
        'holderName',
        'number',
        'type',
      ].includes(key),
    ),
  ),
)

export type CheckoutForwardRequestCard = Schema.Schema.Type<typeof CheckoutForwardRequestCardSchema>

export const CheckoutOutgoingForwardRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description:
        'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
    }),
    credentials: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your credentials that are needed to authenticate with the third party.',
      }),
    ),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
      }),
    ),
    httpMethod: Schema.Literals(['post', 'put', 'patch']).annotate({
      description:
        'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
    }),
    urlSuffix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['body', 'credentials', 'headers', 'httpMethod', 'urlSuffix'].includes(key),
    ),
  ),
)

export type CheckoutOutgoingForwardRequest = Schema.Schema.Type<
  typeof CheckoutOutgoingForwardRequestSchema
>

export const CheckoutForwardRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount of the forwarded payment.' }),
    ),
    baseUrl: Schema.String.annotate({
      description:
        'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
    }),
    merchantAccount: Schema.String.annotate({ description: 'Your merchant account.' }),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant defined payment reference.' }),
    ),
    options: Schema.optionalKey(
      CheckoutForwardRequestOptionsSchema.annotate({
        description: 'The customizations that can be applied when making a forward request.',
      }),
    ),
    paymentMethod: Schema.optionalKey(
      CheckoutForwardRequestCardSchema.annotate({ description: 'The card details.' }),
    ),
    request: CheckoutOutgoingForwardRequestSchema.annotate({
      description:
        'The [details of the request](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#request-to-adyen-card) that you want to forward to the third-party.',
    }),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'baseUrl',
        'merchantAccount',
        'merchantReference',
        'options',
        'paymentMethod',
        'request',
        'shopperReference',
        'storedPaymentMethodId',
      ].includes(key),
    ),
  ),
)

export type CheckoutForwardRequest = Schema.Schema.Type<typeof CheckoutForwardRequestSchema>

export const CheckoutForwardResponseFromUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The body of the response Adyen received from the third party, in string format.',
      }),
    ),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The HTTP headers of the response Adyen received from the third party.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The HTTP status of the response Adyen received from the third party.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['body', 'headers', 'status'].includes(key)),
  ),
)

export type CheckoutForwardResponseFromUrl = Schema.Schema.Type<
  typeof CheckoutForwardResponseFromUrlSchema
>

export const CheckoutForwardResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant defined payment reference.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    response: CheckoutForwardResponseFromUrlSchema.annotate({
      description: 'The details of the response Adyen received from the third party.',
    }),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the token.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantReference', 'pspReference', 'response', 'storedPaymentMethodId'].includes(key),
    ),
  ),
)

export type CheckoutForwardResponse = Schema.Schema.Type<typeof CheckoutForwardResponseSchema>

export const CheckoutNativeRedirectActionSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the HTTP method, for example GET or POST.',
      }),
    ),
    nativeRedirectData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
      }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    type: Schema.Literal('nativeRedirect').annotate({ description: '**nativeRedirect**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['data', 'method', 'nativeRedirectData', 'paymentMethodType', 'type', 'url'].includes(key),
    ),
  ),
)

export type CheckoutNativeRedirectAction = Schema.Schema.Type<
  typeof CheckoutNativeRedirectActionSchema
>

export const CheckoutOrderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The initial amount of the order.' }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'The expiry date for the order.' }),
    ),
    orderData: Schema.optionalKey(
      Schema.String.annotate({ description: 'The encrypted order data.' }),
    ),
    pspReference: Schema.String.annotate({
      description: 'The `pspReference` that belongs to the order.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant reference for the order.' }),
    ),
    remainingAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The updated remaining amount.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'expiresAt', 'orderData', 'pspReference', 'reference', 'remainingAmount'].includes(
        key,
      ),
    ),
  ),
)

export type CheckoutOrderResponse = Schema.Schema.Type<typeof CheckoutOrderResponseSchema>

export const CheckoutQrCodeActionSchema = Schema.StructWithRest(
  Schema.Struct({
    expiresAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'Expiry time of the QR code.' }),
    ),
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    qrCodeData: Schema.optionalKey(
      Schema.String.annotate({ description: 'The contents of the QR code as a UTF8 string.' }),
    ),
    type: Schema.Literal('qrCode').annotate({ description: '**qrCode**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['expiresAt', 'paymentData', 'paymentMethodType', 'qrCodeData', 'type', 'url'].includes(key),
    ),
  ),
)

export type CheckoutQrCodeAction = Schema.Schema.Type<typeof CheckoutQrCodeActionSchema>

export const CheckoutRedirectActionSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the HTTP method, for example GET or POST.',
      }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    type: Schema.Literal('redirect').annotate({ description: '**redirect**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['data', 'method', 'paymentMethodType', 'type', 'url'].includes(key),
    ),
  ),
)

export type CheckoutRedirectAction = Schema.Schema.Type<typeof CheckoutRedirectActionSchema>

export const CheckoutSDKActionSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The data to pass to the SDK.',
      }),
    ),
    type: Schema.Literals(['sdk', 'wechatpaySDK']).annotate({
      description: 'The type of the action.',
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['paymentData', 'paymentMethodType', 'sdkData', 'type', 'url'].includes(key),
    ),
  ),
)

export type CheckoutSDKAction = Schema.Schema.Type<typeof CheckoutSDKActionSchema>

export const CheckoutSessionInstallmentOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ).annotate({
        description:
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
      }),
    ),
    preselectedValue: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['plans', 'preselectedValue', 'values'].includes(key)),
  ),
)

export type CheckoutSessionInstallmentOption = Schema.Schema.Type<
  typeof CheckoutSessionInstallmentOptionSchema
>

export const CheckoutSessionThreeDS2RequestDataSchema = Schema.StructWithRest(
  Schema.Struct({
    homePhone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
      }),
    ),
    mobilePhone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
      }),
    ),
    threeDSRequestorChallengeInd: Schema.optionalKey(
      Schema.Literals(['01', '02', '03', '04', '05', '06']).annotate({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['homePhone', 'mobilePhone', 'threeDSRequestorChallengeInd', 'workPhone'].includes(key),
    ),
  ),
)

export type CheckoutSessionThreeDS2RequestData = Schema.Schema.Type<
  typeof CheckoutSessionThreeDS2RequestDataSchema
>

export const CheckoutThreeDS2ActionSchema = Schema.StructWithRest(
  Schema.Struct({
    authorisationToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    subtype: Schema.optionalKey(Schema.String.annotate({ description: 'A subtype of the token.' })),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token to pass to the 3DS2 Component to get the fingerprint.',
      }),
    ),
    type: Schema.Literal('threeDS2').annotate({ description: '**threeDS2**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authorisationToken',
        'paymentData',
        'paymentMethodType',
        'subtype',
        'token',
        'type',
        'url',
      ].includes(key),
    ),
  ),
)

export type CheckoutThreeDS2Action = Schema.Schema.Type<typeof CheckoutThreeDS2ActionSchema>

export const CheckoutVoucherActionSchema = Schema.StructWithRest(
  Schema.Struct({
    alternativeReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The voucher alternative reference code.' }),
    ),
    collectionInstitutionNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A collection institution number (store number) for Econtext Pay-Easy ATM.',
      }),
    ),
    downloadUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL to download the voucher.' }),
    ),
    entity: Schema.optionalKey(
      Schema.String.annotate({ description: 'An entity number of Multibanco.' }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'The date time of the voucher expiry.' }),
    ),
    initialAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The initial amount.' }),
    ),
    instructionsUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL to the detailed instructions to make payment using the voucher.',
      }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({ description: 'The issuer of the voucher.' }),
    ),
    maskedTelephoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper telephone number (partially masked).' }),
    ),
    merchantName: Schema.optionalKey(Schema.String.annotate({ description: 'The merchant name.' })),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant reference.' }),
    ),
    passCreationToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
      }),
    ),
    paymentData: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encoded payment data.' }),
    ),
    paymentMethodType: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the payment method.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The voucher reference code.' }),
    ),
    shopperEmail: Schema.optionalKey(Schema.String.annotate({ description: 'The shopper email.' })),
    shopperName: Schema.optionalKey(Schema.String.annotate({ description: 'The shopper name.' })),
    surcharge: Schema.optionalKey(AmountSchema.annotate({ description: 'The surcharge amount.' })),
    totalAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The total amount (initial plus surcharge amount).' }),
    ),
    type: Schema.Literal('voucher').annotate({ description: '**voucher**' }),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Specifies the URL to redirect to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alternativeReference',
        'collectionInstitutionNumber',
        'downloadUrl',
        'entity',
        'expiresAt',
        'initialAmount',
        'instructionsUrl',
        'issuer',
        'maskedTelephoneNumber',
        'merchantName',
        'merchantReference',
        'passCreationToken',
        'paymentData',
        'paymentMethodType',
        'reference',
        'shopperEmail',
        'shopperName',
        'surcharge',
        'totalAmount',
        'type',
        'url',
      ].includes(key),
    ),
  ),
)

export type CheckoutVoucherAction = Schema.Schema.Type<typeof CheckoutVoucherActionSchema>

export const CompanySchema = Schema.StructWithRest(
  Schema.Struct({
    homepage: Schema.optionalKey(
      Schema.String.annotate({ description: "The company website's home page." }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The company name.' })),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Registration number of the company.' }),
    ),
    registryLocation: Schema.optionalKey(
      Schema.String.annotate({ description: 'Registry location of the company.' }),
    ),
    taxId: Schema.optionalKey(Schema.String.annotate({ description: 'Tax ID of the company.' })),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The company type.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['homepage', 'name', 'registrationNumber', 'registryLocation', 'taxId', 'type'].includes(key),
    ),
  ),
)

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ConfidenceScoreSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.optionalKey(Schema.Array(Schema.String)),
    score: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errors', 'score'].includes(key)),
  ),
)

export type ConfidenceScore = Schema.Schema.Type<typeof ConfidenceScoreSchema>

export const DeliveryAddressSchema = Schema.StructWithRest(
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
    firstName: Schema.optionalKey(Schema.String),
    houseNumberOrName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    lastName: Schema.optionalKey(Schema.String),
    postalCode: Schema.String.annotate({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'country',
        'firstName',
        'houseNumberOrName',
        'lastName',
        'postalCode',
        'stateOrProvince',
        'street',
      ].includes(key),
    ),
  ),
)

export type DeliveryAddress = Schema.Schema.Type<typeof DeliveryAddressSchema>

export const FundOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the person funding the money.' }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: 'The name of the person funding the money.' }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The phone number of the person funding the money.' }),
    ),
    walletIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the wallet where the funds are coming from.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'shopperEmail',
        'shopperName',
        'telephoneNumber',
        'walletIdentifier',
      ].includes(key),
    ),
  ),
)

export type FundOrigin = Schema.Schema.Type<typeof FundOriginSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['city', 'country', 'mcc', 'name', 'taxId'].includes(key)),
  ),
)

export type SubMerchant = Schema.Schema.Type<typeof SubMerchantSchema>

export const FundRecipientSchema = Schema.StructWithRest(
  Schema.Struct({
    IBAN: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IBAN of the bank account where the funds are being transferred to.',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    paymentMethod: Schema.optionalKey(
      CardDetailsSchema.annotate({ description: 'The payment method used by the shopper.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the shopper.' }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: 'The name of the shopper.' }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subMerchant: Schema.optionalKey(
      SubMerchantSchema.annotate({
        description:
          "Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient.\nThe final merchant who will receive the money, also known as a [sub-merchant](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#submerchant).",
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The telephone number of the shopper.' }),
    ),
    walletIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
      }),
    ),
    walletOwnerTaxId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tax identifier of the person receiving the funds.',
      }),
    ),
    walletPurpose: Schema.optionalKey(
      Schema.Literals([
        'identifiedBoleto',
        'transferDifferentWallet',
        'transferOwnWallet',
        'transferSameWallet',
        'unidentifiedBoleto',
      ]).annotate({ description: 'The purpose of a digital wallet transaction.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'IBAN',
        'billingAddress',
        'paymentMethod',
        'shopperEmail',
        'shopperName',
        'shopperReference',
        'storedPaymentMethodId',
        'subMerchant',
        'telephoneNumber',
        'walletIdentifier',
        'walletOwnerTaxId',
        'walletPurpose',
      ].includes(key),
    ),
  ),
)

export type FundRecipient = Schema.Schema.Type<typeof FundRecipientSchema>

export const LineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amountExcludingTax: Schema.optionalKey(
      Schema.Union([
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
            'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        }),
    ),
    amountIncludingTax: Schema.optionalKey(
      Schema.Union([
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
            'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        }),
    ),
    brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the item.' })),
    color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the item.' })),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({ description: 'Description of the line item.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the line item.' })),
    imageUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to the picture of the purchased item.' }),
    ),
    itemCategory: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Item category, used by the payment methods PayPal and Ratepay.',
      }),
    ),
    manufacturer: Schema.optionalKey(
      Schema.String.annotate({ description: 'Manufacturer of the item.' }),
    ),
    marketplaceSellerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Marketplace seller id.' }),
    ),
    productUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to the purchased item.' }),
    ),
    quantity: Schema.optionalKey(
      Schema.Union([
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
        .annotate({ description: 'Number of items.' }),
    ),
    receiverEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    riskCategory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
      }),
    ),
    size: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the item.' })),
    sku: Schema.optionalKey(Schema.String.annotate({ description: 'Stock keeping unit.' })),
    taxAmount: Schema.optionalKey(
      Schema.Union([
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
            'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
        }),
    ),
    taxPercentage: Schema.optionalKey(
      Schema.Union([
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
            'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
        }),
    ),
    upc: Schema.optionalKey(Schema.String.annotate({ description: 'Universal Product Code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amountExcludingTax',
        'amountIncludingTax',
        'brand',
        'color',
        'description',
        'id',
        'imageUrl',
        'itemCategory',
        'manufacturer',
        'marketplaceSellerId',
        'productUrl',
        'quantity',
        'receiverEmail',
        'riskCategory',
        'size',
        'sku',
        'taxAmount',
        'taxPercentage',
        'upc',
      ].includes(key),
    ),
  ),
)

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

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
        'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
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
).check(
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

export type Mandate = Schema.Schema.Type<typeof MandateSchema>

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
).check(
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

export type ThreeDSecureData = Schema.Schema.Type<typeof ThreeDSecureDataSchema>

export const PlatformChargebackLogicSchema = Schema.StructWithRest(
  Schema.Struct({
    behavior: Schema.optionalKey(
      Schema.Literals([
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
        'deductFromLiableAccount',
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['behavior', 'costAllocationAccount', 'targetAccount'].includes(key),
    ),
  ),
)

export type PlatformChargebackLogic = Schema.Schema.Type<typeof PlatformChargebackLogicSchema>

export const RiskDataSchema = Schema.StructWithRest(
  Schema.Struct({
    clientData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5000, {
          expected: 'a string of at most 5000 characters',
        }),
      ).annotate({
        description:
          'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
      }),
    ),
    customFields: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Any custom fields used as part of the input to configured risk rules.',
      }),
    ),
    fraudOffset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    profileReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['clientData', 'customFields', 'fraudOffset', 'profileReference'].includes(key),
    ),
  ),
)

export type RiskData = Schema.Schema.Type<typeof RiskDataSchema>

export const ShopperNameSchema = Schema.StructWithRest(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
  ),
)

export type ShopperName = Schema.Schema.Type<typeof ShopperNameSchema>

export const ThirdPartyTokenRedundancyInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    requestParameters: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
      }),
    ),
    requestTemplateCode: Schema.String.annotate({
      description:
        'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestParameters', 'requestTemplateCode'].includes(key)),
  ),
)

export type ThirdPartyTokenRedundancyInfo = Schema.Schema.Type<
  typeof ThirdPartyTokenRedundancyInfoSchema
>

export const CreateCheckoutSessionRequestSchema = Schema.StructWithRest(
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
    allowedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The amount of the payment.' }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    authenticationData: Schema.optionalKey(
      AuthenticationDataSchema.annotate({ description: 'Configuration data for 3DS payments.' }),
    ),
    billingAddress: Schema.optionalKey(
      BillingAddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    blockedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: Schema.optionalKey(
      Schema.Literals(['iOS', 'Android', 'Web']).annotate({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      }),
    ),
    company: Schema.optionalKey(
      CompanySchema.annotate({ description: 'Information regarding the company.' }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's two-letter country code." }),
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
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      DeliveryAddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    enableOneClick: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      }),
    ),
    fundOrigin: Schema.optionalKey(
      FundOriginSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundRecipient: Schema.optionalKey(
      FundRecipientSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    installmentOptions: Schema.optionalKey(
      Schema.Record(Schema.String, CheckoutSessionInstallmentOptionSchema).annotate({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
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
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: Schema.Literals(['embedded', 'hosted'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('embedded')))
      .annotate({
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    redirectFromIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Schema.String.annotate({
      description: 'The reference to uniquely identify a payment.',
    }),
    returnUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8000, {
        expected: 'a string of at most 8000 characters',
      }),
    ).annotate({
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n\nWe strongly recommend that you use a maximum of 1024 characters.\n\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Schema.optionalKey(
      RiskDataSchema.annotate({
        description: 'Any risk-related settings to apply to the payment.',
      }),
    ),
    shopperConversionId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's email address." }),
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
      ShopperNameSchema.annotate({
        description:
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true to show the payment amount per installment.',
      }),
    ),
    showRemovePaymentMethodButton: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
    }),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: Schema.optionalKey(
      Schema.Literals(['exclusive', 'inclusive', 'skipFilter']).annotate({
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
      }),
    ),
    storePaymentMethod: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: Schema.optionalKey(
      Schema.Literals(['askForConsent', 'disabled', 'enabled']).annotate({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: Schema.optionalKey(
      ThirdPartyTokenRedundancyInfoSchema.annotate({
        description:
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      CheckoutSessionThreeDS2RequestDataSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      jsonSchemaDeprecated: true,
    }),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountInfo',
        'additionalAmount',
        'additionalData',
        'allowedPaymentMethods',
        'amount',
        'applicationInfo',
        'authenticationData',
        'billingAddress',
        'blockedPaymentMethods',
        'captureDelayHours',
        'channel',
        'company',
        'countryCode',
        'dateOfBirth',
        'deliverAt',
        'deliveryAddress',
        'enableOneClick',
        'enablePayOut',
        'enableRecurring',
        'expiresAt',
        'fundOrigin',
        'fundRecipient',
        'installmentOptions',
        'lineItems',
        'mandate',
        'mcc',
        'merchantAccount',
        'merchantOrderReference',
        'metadata',
        'mode',
        'mpiData',
        'platformChargebackLogic',
        'recurringExpiry',
        'recurringFrequency',
        'recurringProcessingModel',
        'redirectFromIssuerMethod',
        'redirectToIssuerMethod',
        'reference',
        'returnUrl',
        'riskData',
        'shopperConversionId',
        'shopperEmail',
        'shopperIP',
        'shopperInteraction',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'shopperStatement',
        'showInstallmentAmount',
        'showRemovePaymentMethodButton',
        'socialSecurityNumber',
        'splitCardFundingSources',
        'splits',
        'store',
        'storeFiltrationMode',
        'storePaymentMethod',
        'storePaymentMethodMode',
        'telephoneNumber',
        'themeId',
        'thirdPartyTokenRedundancyInfo',
        'threeDS2RequestData',
        'threeDSAuthenticationOnly',
        'trustedShopper',
      ].includes(key),
    ),
  ),
)

export type CreateCheckoutSessionRequest = Schema.Schema.Type<
  typeof CreateCheckoutSessionRequestSchema
>

export const CreateCheckoutSessionResponseSchema = Schema.StructWithRest(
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
    allowedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The amount of the payment.' }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    authenticationData: Schema.optionalKey(
      AuthenticationDataSchema.annotate({ description: 'Configuration data for 3DS payments.' }),
    ),
    billingAddress: Schema.optionalKey(
      BillingAddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    blockedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: Schema.optionalKey(
      Schema.Literals(['iOS', 'Android', 'Web']).annotate({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      }),
    ),
    company: Schema.optionalKey(
      CompanySchema.annotate({ description: 'Information regarding the company.' }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
      }),
    ),
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      DeliveryAddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    enableOneClick: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
    }),
    fundOrigin: Schema.optionalKey(
      FundOriginSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundRecipient: Schema.optionalKey(
      FundRecipientSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    id: Schema.String.annotate({
      description: 'A unique identifier of the session.',
      readOnly: true,
    }),
    installmentOptions: Schema.optionalKey(
      Schema.Record(Schema.String, CheckoutSessionInstallmentOptionSchema).annotate({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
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
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: Schema.Literals(['embedded', 'hosted'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('embedded')))
      .annotate({
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      }),
    mpiData: Schema.optionalKey(
      ThreeDSecureDataSchema.annotate({
        description:
          'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    redirectFromIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Schema.String.annotate({
      description: 'The reference to uniquely identify a payment.',
    }),
    returnUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8000, {
        expected: 'a string of at most 8000 characters',
      }),
    ).annotate({
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n\nWe strongly recommend that you use a maximum of 1024 characters.\n\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Schema.optionalKey(
      RiskDataSchema.annotate({
        description: 'Any risk-related settings to apply to the payment.',
      }),
    ),
    sessionData: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The payment session data you need to pass to your front end.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's email address." }),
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
      ShopperNameSchema.annotate({
        description:
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true to show the payment amount per installment.',
      }),
    ),
    showRemovePaymentMethodButton: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
    }),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: Schema.optionalKey(
      Schema.Literals(['exclusive', 'inclusive', 'skipFilter']).annotate({
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
      }),
    ),
    storePaymentMethod: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: Schema.optionalKey(
      Schema.Literals(['askForConsent', 'disabled', 'enabled']).annotate({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: Schema.optionalKey(
      ThirdPartyTokenRedundancyInfoSchema.annotate({
        description:
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      CheckoutSessionThreeDS2RequestDataSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      jsonSchemaDeprecated: true,
    }),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountInfo',
        'additionalAmount',
        'additionalData',
        'allowedPaymentMethods',
        'amount',
        'applicationInfo',
        'authenticationData',
        'billingAddress',
        'blockedPaymentMethods',
        'captureDelayHours',
        'channel',
        'company',
        'countryCode',
        'dateOfBirth',
        'deliverAt',
        'deliveryAddress',
        'enableOneClick',
        'enablePayOut',
        'enableRecurring',
        'expiresAt',
        'fundOrigin',
        'fundRecipient',
        'id',
        'installmentOptions',
        'lineItems',
        'mandate',
        'mcc',
        'merchantAccount',
        'merchantOrderReference',
        'metadata',
        'mode',
        'mpiData',
        'platformChargebackLogic',
        'recurringExpiry',
        'recurringFrequency',
        'recurringProcessingModel',
        'redirectFromIssuerMethod',
        'redirectToIssuerMethod',
        'reference',
        'returnUrl',
        'riskData',
        'sessionData',
        'shopperEmail',
        'shopperIP',
        'shopperInteraction',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'shopperStatement',
        'showInstallmentAmount',
        'showRemovePaymentMethodButton',
        'socialSecurityNumber',
        'splitCardFundingSources',
        'splits',
        'store',
        'storeFiltrationMode',
        'storePaymentMethod',
        'storePaymentMethodMode',
        'telephoneNumber',
        'themeId',
        'thirdPartyTokenRedundancyInfo',
        'threeDS2RequestData',
        'threeDSAuthenticationOnly',
        'trustedShopper',
        'url',
      ].includes(key),
    ),
  ),
)

export type CreateCheckoutSessionResponse = Schema.Schema.Type<
  typeof CreateCheckoutSessionResponseSchema
>

export const CreateOrderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The total amount of the order.' }),
    expiresAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account identifier, with which you want to process the order.',
    }),
    reference: Schema.String.annotate({ description: 'A custom reference identifying the order.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'expiresAt', 'merchantAccount', 'reference'].includes(key),
    ),
  ),
)

export type CreateOrderRequest = Schema.Schema.Type<typeof CreateOrderRequestSchema>

export const CreateOrderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The initial amount of the order.' }),
    expiresAt: Schema.String.annotate({ description: 'The date that the order will expire.' }),
    fraudResult: Schema.optionalKey(
      FraudResultSchema.annotate({ description: 'The fraud result properties of the payment.' }),
    ),
    orderData: Schema.String.annotate({
      description:
        'The encrypted data that will be used by merchant for adding payments to the order.',
    }),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference provided by merchant for creating the order.',
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    remainingAmount: AmountSchema.annotate({ description: 'The remaining amount in the order.' }),
    resultCode: Schema.Literal('Success').annotate({
      description: 'The result of the order creation request.\n The value is always **Success**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additionalData',
        'amount',
        'expiresAt',
        'fraudResult',
        'orderData',
        'pspReference',
        'reference',
        'refusalReason',
        'remainingAmount',
        'resultCode',
      ].includes(key),
    ),
  ),
)

export type CreateOrderResponse = Schema.Schema.Type<typeof CreateOrderResponseSchema>

export const DBaraiDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('dbarai')
      .pipe(Schema.withDecodingDefault(Effect.succeed('dbarai')))
      .annotate({ description: '**dbarai**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type DBaraiDetails = Schema.Schema.Type<typeof DBaraiDetailsSchema>

export const DeliveryMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The cost of this delivery method.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the delivery method as shown to the shopper.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference of the delivery method.' }),
    ),
    selected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('Shipping').annotate({ description: 'The type of the delivery method.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'description', 'reference', 'selected', 'type'].includes(key),
    ),
  ),
)

export type DeliveryMethod = Schema.Schema.Type<typeof DeliveryMethodSchema>

export const DestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
      }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['countryCode', 'postalCode', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const DetailsRequestAuthenticationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['authenticationOnly'].includes(key)),
  ),
)

export type DetailsRequestAuthenticationData = Schema.Schema.Type<
  typeof DetailsRequestAuthenticationDataSchema
>

export const DirectDebitAuDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: "The shopper's banking account number used to complete payment.",
      }),
    ),
    bankBranchCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's BSB (their bank's branch code) number used to complete payment.",
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account holder.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('directdebit_AU')
      .pipe(Schema.withDecodingDefault(Effect.succeed('directdebit_AU')))
      .annotate({ description: '**directdebit_AU**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bankAccountNumber',
        'bankBranchCode',
        'checkoutAttemptId',
        'holderName',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type DirectDebitAuDetails = Schema.Schema.Type<typeof DirectDebitAuDetailsSchema>

export const DokuDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    firstName: Schema.String.annotate({ description: "The shopper's first name." }),
    lastName: Schema.String.annotate({ description: "The shopper's last name." }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Schema.String.annotate({ description: "The shopper's email." }),
    type: Schema.Literals([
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
    ]).annotate({ description: '**doku**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'firstName', 'lastName', 'sdkData', 'shopperEmail', 'type'].includes(
        key,
      ),
    ),
  ),
)

export type DokuDetails = Schema.Schema.Type<typeof DokuDetailsSchema>

export const DonationSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    donationType: Schema.String.annotate({
      description:
        'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
    }),
    maxRoundupAmount: Schema.optionalKey(
      Schema.Union([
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
            'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
        }),
    ),
    type: Schema.String.annotate({
      description:
        'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
    }),
    values: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description:
          'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currency', 'donationType', 'maxRoundupAmount', 'type', 'values'].includes(key),
    ),
  ),
)

export type Donation = Schema.Schema.Type<typeof DonationSchema>

export const DonationCampaignSchema = Schema.StructWithRest(
  Schema.Struct({
    amounts: Schema.optionalKey(
      AmountsSchema.annotate({
        description:
          'The object that contains the fixed donation amounts that the shopper can select from.',
      }),
    ),
    bannerUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL for the banner of the nonprofit or campaign.',
      }),
    ),
    campaignName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the donation campaign..' }),
    ),
    causeName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The cause of the nonprofit.' }),
    ),
    donation: Schema.optionalKey(
      DonationSchema.annotate({
        description: 'The object that contains the details of the donation.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique campaign ID of the donation campaign.' }),
    ),
    logoUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL for the logo of the nonprofit.' }),
    ),
    nonprofitDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the nonprofit.' }),
    ),
    nonprofitName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the nonprofit organization that receives the donation.',
      }),
    ),
    nonprofitUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'The website URL of the nonprofit.' }),
    ),
    termsAndConditionsUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the terms and conditions page of the nonprofit and the campaign.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amounts',
        'bannerUrl',
        'campaignName',
        'causeName',
        'donation',
        'id',
        'logoUrl',
        'nonprofitDescription',
        'nonprofitName',
        'nonprofitUrl',
        'termsAndConditionsUrl',
      ].includes(key),
    ),
  ),
)

export type DonationCampaign = Schema.Schema.Type<typeof DonationCampaignSchema>

export const DonationCampaignsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    label: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({ description: 'The label that is assigned to the donation campaign.' }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({ description: 'Locale on the shopper interaction device.' }),
    ),
    merchantAccount: Schema.String.annotate({ description: 'Your merchant account identifier.' }),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['currency', 'label', 'locale', 'merchantAccount', 'store'].includes(key),
    ),
  ),
)

export type DonationCampaignsRequest = Schema.Schema.Type<typeof DonationCampaignsRequestSchema>

export const DonationCampaignsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    donationCampaigns: Schema.optionalKey(
      Schema.Array(DonationCampaignSchema).annotate({
        description: 'List of active donation campaigns for your merchant account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['donationCampaigns'].includes(key)),
  ),
)

export type DonationCampaignsResponse = Schema.Schema.Type<typeof DonationCampaignsResponseSchema>

export const GooglePayDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayCardNetwork: Schema.optionalKey(
      Schema.String.annotate({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literal('googlepay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('googlepay')))
      .annotate({ description: '**googlepay**, **paywithgoogle**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fundingSource',
        'googlePayCardNetwork',
        'googlePayToken',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type GooglePayDonations = Schema.Schema.Type<typeof GooglePayDonationsSchema>

export const IdealDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('ideal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ideal')))
      .annotate({ description: '**ideal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'issuer',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type IdealDonations = Schema.Schema.Type<typeof IdealDonationsSchema>

export const PayWithGoogleDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literal('paywithgoogle')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paywithgoogle')))
      .annotate({ description: '**paywithgoogle**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fundingSource',
        'googlePayToken',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayWithGoogleDonations = Schema.Schema.Type<typeof PayWithGoogleDonationsSchema>

export const SepaDirectDebitDonationsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('sepadirectdebit')
      .pipe(Schema.withDecodingDefault(Effect.succeed('sepadirectdebit')))
      .annotate({ description: '**sepadirectdebit**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type SepaDirectDebitDonations = Schema.Schema.Type<typeof SepaDirectDebitDonationsSchema>

export const ThreeDS2RequestFieldsSchema = Schema.StructWithRest(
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
          'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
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
        description: 'The `sdkAppID` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    sdkEphemPubKey: Schema.optionalKey(
      SDKEphemPubKeySchema.annotate({
        description: 'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.',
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
        description: 'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    sdkTransID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `sdkTransID` value as received from the 3D Secure 2 SDK.',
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
).check(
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
        'sdkEphemPubKey',
        'sdkMaxTimeout',
        'sdkReferenceNumber',
        'sdkTransID',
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

export type ThreeDS2RequestFields = Schema.Schema.Type<typeof ThreeDS2RequestFieldsSchema>

export const DonationPaymentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountInfo: Schema.optionalKey(
      AccountInfoSchema.annotate({
        description:
          'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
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
    authenticationData: Schema.optionalKey(
      AuthenticationDataSchema.annotate({ description: 'Data for 3DS authentication.' }),
    ),
    billingAddress: Schema.optionalKey(
      BillingAddressSchema.annotate({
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
    channel: Schema.optionalKey(
      Schema.Literals(['iOS', 'Android', 'Web']).annotate({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    conversionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Conversion ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
        jsonSchemaDeprecated: true,
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      DeliveryAddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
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
    donationAccount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Donation account to which the transaction is credited.',
      }),
    ),
    donationCampaignId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The donation campaign ID received in the `/donationCampaigns` call.',
      }),
    ),
    donationOriginalPspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
      }),
    ),
    donationToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Donation token received in the `/payments` call.' }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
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
    origin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = ApplePayDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('applepay') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CardDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literals(['scheme', 'networkToken', 'card']) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = GooglePayDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('googlepay') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = IdealDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ideal') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = PayWithGoogleDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('paywithgoogle') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = SepaDirectDebitDonationsSchema
          const M1 = Schema.Struct({ type: Schema.Literal('sepadirectdebit') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({
        description:
          'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    redirectFromIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    returnUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8000, {
        expected: 'a string of at most 8000 characters',
      }),
    ).annotate({
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n\nWe strongly recommend that you use a maximum of 1024 characters.\n\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    sessionValidity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'ContAuth', 'Moto', 'POS']).annotate({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Schema.optionalKey(
      ShopperNameSchema.annotate({ description: "The shopper's full name." }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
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
      ThreeDS2RequestFieldsSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      jsonSchemaDeprecated: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountInfo',
        'additionalData',
        'amount',
        'applicationInfo',
        'authenticationData',
        'billingAddress',
        'browserInfo',
        'channel',
        'checkoutAttemptId',
        'conversionId',
        'countryCode',
        'dateOfBirth',
        'deliverAt',
        'deliveryAddress',
        'deviceFingerprint',
        'donationAccount',
        'donationCampaignId',
        'donationOriginalPspReference',
        'donationToken',
        'lineItems',
        'merchantAccount',
        'merchantRiskIndicator',
        'metadata',
        'mpiData',
        'origin',
        'paymentMethod',
        'recurringProcessingModel',
        'redirectFromIssuerMethod',
        'redirectToIssuerMethod',
        'reference',
        'returnUrl',
        'sessionValidity',
        'shopperEmail',
        'shopperIP',
        'shopperInteraction',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'socialSecurityNumber',
        'store',
        'telephoneNumber',
        'threeDS2RequestData',
        'threeDSAuthenticationOnly',
      ].includes(key),
    ),
  ),
)

export type DonationPaymentRequest = Schema.Schema.Type<typeof DonationPaymentRequestSchema>

export const OpiResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    issuerId: Schema.optionalKey(Schema.String.annotate({ description: 'The OPI issuer id.' })),
    transToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'The OPI transaction token.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['issuerId', 'transToken'].includes(key)),
  ),
)

export type OpiResponse = Schema.Schema.Type<typeof OpiResponseSchema>

export const ResponsePaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `paymentMethod.type` value used in the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['brand', 'type'].includes(key))),
)

export type ResponsePaymentMethod = Schema.Schema.Type<typeof ResponsePaymentMethodSchema>

export const PaymentValidationsNameResultRawResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
      }),
    ),
    fullName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
      }),
    ),
    middleName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['firstName', 'fullName', 'lastName', 'middleName', 'status'].includes(key),
    ),
  ),
)

export type PaymentValidationsNameResultRawResponse = Schema.Schema.Type<
  typeof PaymentValidationsNameResultRawResponseSchema
>

export const PaymentValidationsNameResultResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    fullName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    middleName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['firstName', 'fullName', 'lastName', 'middleName'].includes(key),
    ),
  ),
)

export type PaymentValidationsNameResultResponse = Schema.Schema.Type<
  typeof PaymentValidationsNameResultResponseSchema
>

export const PaymentValidationsNameResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    rawResponse: Schema.optionalKey(
      PaymentValidationsNameResultRawResponseSchema.annotate({
        description: 'Contains the raw response(s) returned by the scheme for the name validation.',
      }),
    ),
    result: Schema.optionalKey(
      PaymentValidationsNameResultResponseSchema.annotate({
        description: 'Contains the scheme-agnostic match values returned by Adyen.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['notPerformed', 'notSupported', 'performed']).annotate({
        description:
          'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['rawResponse', 'result', 'status'].includes(key)),
  ),
)

export type PaymentValidationsNameResponse = Schema.Schema.Type<
  typeof PaymentValidationsNameResponseSchema
>

export const PaymentValidationsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      PaymentValidationsNameResponseSchema.annotate({
        description:
          'Object that contains the status and outcomes of the [name validation](https://docs.adyen.com/payment-methods/cards/name-validation).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type PaymentValidationsResponse = Schema.Schema.Type<typeof PaymentValidationsResponseSchema>

export const ThreeDS2ResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    acsChallengeMandated: Schema.optionalKey(Schema.String),
    acsOperatorID: Schema.optionalKey(Schema.String),
    acsReferenceNumber: Schema.optionalKey(Schema.String),
    acsSignedContent: Schema.optionalKey(Schema.String),
    acsTransID: Schema.optionalKey(Schema.String),
    acsURL: Schema.optionalKey(Schema.String),
    authenticationType: Schema.optionalKey(Schema.String),
    cardHolderInfo: Schema.optionalKey(Schema.String),
    cavvAlgorithm: Schema.optionalKey(Schema.String),
    challengeIndicator: Schema.optionalKey(Schema.String),
    dsReferenceNumber: Schema.optionalKey(Schema.String),
    dsTransID: Schema.optionalKey(Schema.String),
    exemptionIndicator: Schema.optionalKey(Schema.String),
    messageVersion: Schema.optionalKey(Schema.String),
    riskScore: Schema.optionalKey(Schema.String),
    sdkEphemPubKey: Schema.optionalKey(Schema.String),
    threeDSServerTransID: Schema.optionalKey(Schema.String),
    transStatus: Schema.optionalKey(Schema.String),
    transStatusReason: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acsChallengeMandated',
        'acsOperatorID',
        'acsReferenceNumber',
        'acsSignedContent',
        'acsTransID',
        'acsURL',
        'authenticationType',
        'cardHolderInfo',
        'cavvAlgorithm',
        'challengeIndicator',
        'dsReferenceNumber',
        'dsTransID',
        'exemptionIndicator',
        'messageVersion',
        'riskScore',
        'sdkEphemPubKey',
        'threeDSServerTransID',
        'transStatus',
        'transStatusReason',
      ].includes(key),
    ),
  ),
)

export type ThreeDS2ResponseData = Schema.Schema.Type<typeof ThreeDS2ResponseDataSchema>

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
).check(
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

export type ThreeDS2Result = Schema.Schema.Type<typeof ThreeDS2ResultSchema>

export const PaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = CheckoutAwaitActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('await') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutBankTransferActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('bankTransfer') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutDelegatedAuthenticationActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('delegatedAuthentication') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutNativeRedirectActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('nativeRedirect') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutQrCodeActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('qrCode') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutRedirectActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('redirect') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutSDKActionSchema
          const M1 = Schema.Struct({ type: Schema.Literals(['sdk', 'wechatpaySDK']) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutThreeDS2ActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('threeDS2') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = CheckoutVoucherActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('voucher') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({ description: 'Action to be taken for completing the payment.' }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'Authorised amount in the transaction.' }),
    ),
    donationToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Donation Token containing payment details for Adyen Giving.',
      }),
    ),
    fraudResult: Schema.optionalKey(
      FraudResultSchema.annotate({ description: 'The fraud result properties of the payment.' }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    opi: Schema.optionalKey(
      OpiResponseSchema.annotate({
        description:
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
      }),
    ),
    order: Schema.optionalKey(
      CheckoutOrderResponseSchema.annotate({
        description:
          'Contains updated information regarding the order in case order information was provided in the request.',
      }),
    ),
    paymentMethod: Schema.optionalKey(
      ResponsePaymentMethodSchema.annotate({
        description:
          'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
      }),
    ),
    paymentValidations: Schema.optionalKey(
      PaymentValidationsResponseSchema.annotate({
        description:
          'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
    threeDS2ResponseData: Schema.optionalKey(
      ThreeDS2ResponseDataSchema.annotate({
        description: 'Response of the 3D Secure 2 authentication.',
      }),
    ),
    threeDS2Result: Schema.optionalKey(
      ThreeDS2ResultSchema.annotate({ description: 'Result of the 3D Secure 2 authentication.' }),
    ),
    threeDSPaymentData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action',
        'additionalData',
        'amount',
        'donationToken',
        'fraudResult',
        'merchantReference',
        'opi',
        'order',
        'paymentMethod',
        'paymentValidations',
        'pspReference',
        'refusalReason',
        'refusalReasonCode',
        'resultCode',
        'threeDS2ResponseData',
        'threeDS2Result',
        'threeDSPaymentData',
      ].includes(key),
    ),
  ),
)

export type PaymentResponse = Schema.Schema.Type<typeof PaymentResponseSchema>

export const DonationPaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'Authorised amount in the transaction.' }),
    ),
    donationAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your unique resource identifier.' }),
    ),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    ),
    payment: Schema.optionalKey(
      PaymentResponseSchema.annotate({
        description: 'Action to be taken for completing the payment.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['completed', 'pending', 'refused']).annotate({
        description:
          'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'donationAccount',
        'id',
        'merchantAccount',
        'payment',
        'reference',
        'status',
      ].includes(key),
    ),
  ),
)

export type DonationPaymentResponse = Schema.Schema.Type<typeof DonationPaymentResponseSchema>

export const DragonpayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.String.annotate({
      description:
        "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
    }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper’s email address.' }),
    ),
    type: Schema.Literals([
      'dragonpay_ebanking',
      'dragonpay_otc_banking',
      'dragonpay_otc_non_banking',
      'dragonpay_otc_philippines',
    ]).annotate({ description: '**dragonpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'shopperEmail', 'type'].includes(key),
    ),
  ),
)

export type DragonpayDetails = Schema.Schema.Type<typeof DragonpayDetailsSchema>

export const EBankingFinlandDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Ebanking Finland issuer value of the shopper's selected bank.",
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('ebanking_FI')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ebanking_FI')))
      .annotate({ description: '**ebanking_FI**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type EBankingFinlandDetails = Schema.Schema.Type<typeof EBankingFinlandDetailsSchema>

export const EcontextVoucherDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    firstName: Schema.String.annotate({ description: "The shopper's first name." }),
    lastName: Schema.String.annotate({ description: "The shopper's last name." }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Schema.String.annotate({ description: "The shopper's email." }),
    telephoneNumber: Schema.String.annotate({
      description:
        "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
    }),
    type: Schema.Literals([
      'econtext_seven_eleven',
      'econtext_online',
      'econtext',
      'econtext_stores',
      'econtext_atm',
    ]).annotate({ description: '**econtextvoucher**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'firstName',
        'lastName',
        'sdkData',
        'shopperEmail',
        'telephoneNumber',
        'type',
      ].includes(key),
    ),
  ),
)

export type EcontextVoucherDetails = Schema.Schema.Type<typeof EcontextVoucherDetailsSchema>

export const EftDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The financial institution code.' }),
    ),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('eft_directdebit_CA')
      .pipe(Schema.withDecodingDefault(Effect.succeed('eft_directdebit_CA')))
      .annotate({ description: '**eft**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bankAccountNumber',
        'bankCode',
        'bankLocationId',
        'checkoutAttemptId',
        'ownerName',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type EftDetails = Schema.Schema.Type<typeof EftDetailsSchema>

export const ItemDetailLineSchema = Schema.StructWithRest(
  Schema.Struct({
    commodityCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
      }),
    ),
    discountAmount: Schema.optionalKey(
      Schema.Union([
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
            'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
        }),
    ),
    productCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Union([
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
            'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
        }),
    ),
    totalAmount: Schema.optionalKey(
      Schema.Union([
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
            'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
        }),
    ),
    unitOfMeasure: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
      }),
    ),
    unitPrice: Schema.optionalKey(
      Schema.Union([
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
            'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'commodityCode',
        'description',
        'discountAmount',
        'productCode',
        'quantity',
        'totalAmount',
        'unitOfMeasure',
        'unitPrice',
      ].includes(key),
    ),
  ),
)

export type ItemDetailLine = Schema.Schema.Type<typeof ItemDetailLineSchema>

export const LevelTwoThreeSchema = Schema.StructWithRest(
  Schema.Struct({
    customerReferenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
      }),
    ),
    destination: Schema.optionalKey(
      DestinationSchema.annotate({ description: 'The destination address information.' }),
    ),
    dutyAmount: Schema.optionalKey(
      Schema.Union([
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
            'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
        }),
    ),
    freightAmount: Schema.optionalKey(
      Schema.Union([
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
            'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
        }),
    ),
    itemDetailLines: Schema.optionalKey(
      Schema.Array(ItemDetailLineSchema).annotate({
        description: 'The list of item detail lines.',
      }),
    ),
    orderDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
      }),
    ),
    shipFromPostalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
      }),
    ),
    totalTaxAmount: Schema.optionalKey(
      Schema.Union([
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
            'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'customerReferenceNumber',
        'destination',
        'dutyAmount',
        'freightAmount',
        'itemDetailLines',
        'orderDate',
        'shipFromPostalCode',
        'totalTaxAmount',
      ].includes(key),
    ),
  ),
)

export type LevelTwoThree = Schema.Schema.Type<typeof LevelTwoThreeSchema>

export const FolioSchema = Schema.StructWithRest(
  Schema.Struct({
    cashAdvances: Schema.optionalKey(
      Schema.Union([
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
            'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
        }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cashAdvances', 'number'].includes(key)),
  ),
)

export type Folio = Schema.Schema.Type<typeof FolioSchema>

export const RoomSchema = Schema.StructWithRest(
  Schema.Struct({
    numberOfNights: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
      }),
    ),
    rate: Schema.optionalKey(
      Schema.Union([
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
            'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['numberOfNights', 'rate'].includes(key)),
  ),
)

export type Room = Schema.Schema.Type<typeof RoomSchema>

export const LodgingSchema = Schema.StructWithRest(
  Schema.Struct({
    checkInDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
      }),
    ),
    checkOutDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
      }),
    ),
    customerServicePhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
      }),
    ),
    fireSafetyCompliance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
      }),
    ),
    folio: Schema.optionalKey(
      FolioSchema.annotate({ description: 'The folio information for the booking.' }),
    ),
    foodBeverageCharges: Schema.optionalKey(
      Schema.Union([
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
            'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
        }),
    ),
    lodgingChargeType: Schema.optionalKey(
      Schema.Literals(['advanceDeposit', 'noShow', 'stay']).annotate({
        description:
          'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
      }),
    ),
    noShow: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
      }),
    ),
    prepaidExpenses: Schema.optionalKey(
      Schema.Union([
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
            'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
        }),
    ),
    propertyPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
      }),
    ),
    renterName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
      }),
    ),
    rooms: Schema.optionalKey(
      Schema.Array(RoomSchema).annotate({ description: 'The list of rooms booked.' }),
    ),
    totalRoomTax: Schema.optionalKey(
      Schema.Union([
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
            'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
        }),
    ),
    totalTax: Schema.optionalKey(
      Schema.Union([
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
            'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkInDate',
        'checkOutDate',
        'customerServicePhoneNumber',
        'fireSafetyCompliance',
        'folio',
        'foodBeverageCharges',
        'lodgingChargeType',
        'noShow',
        'prepaidExpenses',
        'propertyPhoneNumber',
        'renterName',
        'rooms',
        'totalRoomTax',
        'totalTax',
      ].includes(key),
    ),
  ),
)

export type Lodging = Schema.Schema.Type<typeof LodgingSchema>

export const TemporaryServicesSchema = Schema.StructWithRest(
  Schema.Struct({
    employeeName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
      }),
    ),
    hourRate: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
      }),
    ),
    hoursWorked: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
      }),
    ),
    jobDescription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
      }),
    ),
    serviceRequestor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'employeeName',
        'endDate',
        'hourRate',
        'hoursWorked',
        'jobDescription',
        'serviceRequestor',
        'startDate',
      ].includes(key),
    ),
  ),
)

export type TemporaryServices = Schema.Schema.Type<typeof TemporaryServicesSchema>

export const EnhancedSchemeDataSchema = Schema.StructWithRest(
  Schema.Struct({
    airline: Schema.optionalKey(
      AirlineSchema.annotate({
        description:
          '[Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings.',
      }),
    ),
    carRental: Schema.optionalKey(
      CarRentalSchema.annotate({
        description:
          '[Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings.',
      }),
    ),
    levelTwoThree: Schema.optionalKey(
      LevelTwoThreeSchema.annotate({
        description:
          '[Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings.',
      }),
    ),
    lodging: Schema.optionalKey(
      LodgingSchema.annotate({
        description:
          '[Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings.',
      }),
    ),
    temporaryServices: Schema.optionalKey(
      TemporaryServicesSchema.annotate({
        description:
          '[Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['airline', 'carRental', 'levelTwoThree', 'lodging', 'temporaryServices'].includes(key),
    ),
  ),
)

export type EnhancedSchemeData = Schema.Schema.Type<typeof EnhancedSchemeDataSchema>

export const ExternalTokenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The name of the card holder.' }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    storedPaymentMethodId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Identifier used to fetch the token from the external service' }),
    subtype: Schema.Literal('hilton').annotate({
      description:
        'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
    }),
    type: Schema.Literal('externalToken')
      .pipe(Schema.withDecodingDefault(Effect.succeed('externalToken')))
      .annotate({ description: 'The type of token. Allowed value: **externalToken**.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'expiryMonth',
        'expiryYear',
        'holderName',
        'number',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type ExternalTokenDetails = Schema.Schema.Type<typeof ExternalTokenDetailsSchema>

export const FastlaneDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fastlaneData: Schema.String.annotate({ description: 'The encoded fastlane data blob' }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('fastlane')
      .pipe(Schema.withDecodingDefault(Effect.succeed('fastlane')))
      .annotate({ description: '**fastlane**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fastlaneData',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type FastlaneDetails = Schema.Schema.Type<typeof FastlaneDetailsSchema>

export const GenericIssuerPaymentMethodDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.String.annotate({
      description: "The issuer id of the shopper's selected bank.",
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literals([
      'onlineBanking_PL',
      'eps',
      'onlineBanking_SK',
      'onlineBanking_CZ',
      'onlinebanking_IN',
    ]).annotate({ description: '**genericissuer**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'issuer',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type GenericIssuerPaymentMethodDetails = Schema.Schema.Type<
  typeof GenericIssuerPaymentMethodDetailsSchema
>

export const GooglePayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayCardNetwork: Schema.optionalKey(
      Schema.String.annotate({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literal('googlepay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('googlepay')))
      .annotate({ description: '**googlepay**, **paywithgoogle**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fundingSource',
        'googlePayCardNetwork',
        'googlePayToken',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type GooglePayDetails = Schema.Schema.Type<typeof GooglePayDetailsSchema>

export const IdealDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('ideal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ideal')))
      .annotate({ description: '**ideal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'issuer',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type IdealDetails = Schema.Schema.Type<typeof IdealDetailsSchema>

export const ItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value to provide in the result.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The display name.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const SubInputDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Configuration parameters for the required input.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(ItemSchema).annotate({
        description: 'In case of a select, the items to choose from.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value to provide in the result.' }),
    ),
    optional: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'True if this input is optional to provide.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the required input.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value can be pre-filled, if available.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['configuration', 'items', 'key', 'optional', 'type', 'value'].includes(key),
    ),
  ),
)

export type SubInputDetail = Schema.Schema.Type<typeof SubInputDetailSchema>

export const InputDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Configuration parameters for the required input.',
      }),
    ),
    details: Schema.optionalKey(
      Schema.Array(SubInputDetailSchema).annotate({
        description: 'Input details can also be provided recursively.',
      }),
    ),
    inputDetails: Schema.optionalKey(
      Schema.Array(SubInputDetailSchema).annotate({
        description: 'Input details can also be provided recursively (deprecated).',
        jsonSchemaDeprecated: true,
      }),
    ),
    itemSearchUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'In case of a select, the URL from which to query the items.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(ItemSchema).annotate({
        description: 'In case of a select, the items to choose from.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value to provide in the result.' }),
    ),
    optional: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'True if this input value is optional.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the required input.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value can be pre-filled, if available.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'configuration',
        'details',
        'inputDetails',
        'itemSearchUrl',
        'items',
        'key',
        'optional',
        'type',
        'value',
      ].includes(key),
    ),
  ),
)

export type InputDetail = Schema.Schema.Type<typeof InputDetailSchema>

export const InstallmentOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    maxValue: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of installments offered for this payment method.',
      }),
    ),
    plans: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ).annotate({
        description:
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
      }),
    ),
    preselectedValue: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['maxValue', 'plans', 'preselectedValue', 'values'].includes(key),
    ),
  ),
)

export type InstallmentOption = Schema.Schema.Type<typeof InstallmentOptionSchema>

export const KlarnaDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shopper name, date of birth, phone number, and email address.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of flow to initiate.' }),
    ),
    type: Schema.Literals([
      'klarna',
      'klarnapayments',
      'klarnapayments_account',
      'klarnapayments_b2b',
      'klarna_paynow',
      'klarna_account',
      'klarna_b2b',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('klarna')))
      .annotate({ description: '**klarna**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'checkoutAttemptId',
        'deliveryAddress',
        'personalDetails',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type KlarnaDetails = Schema.Schema.Type<typeof KlarnaDetailsSchema>

export const KlarnaNetworkDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    klarnaNetworkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10240, {
          expected: 'a string of at most 10240 characters',
        }),
      ).annotate({
        description:
          'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
      }),
    ),
    klarnaNetworkPaymentAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
      }),
    ),
    klarnaNetworkSessionToken: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10240, {
          expected: 'a string of at most 10240 characters',
        }),
      ).annotate({
        description: 'The token obtained from the Klarna SDK during an Express Checkout flow.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.Literals(['redirect', 'sdk']).annotate({
        description: 'The type of flow to initiate. Defaults to redirect when omitted.',
      }),
    ),
    type: Schema.Literal('klarna_network')
      .pipe(Schema.withDecodingDefault(Effect.succeed('klarna_network')))
      .annotate({ description: '**klarna_network**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'klarnaNetworkData',
        'klarnaNetworkPaymentAccountId',
        'klarnaNetworkSessionToken',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type KlarnaNetworkDetails = Schema.Schema.Type<typeof KlarnaNetworkDetailsSchema>

export const TokenMandateSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIdType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of account identifier for the masked account number.',
      }),
    ),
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
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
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
        'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
    }),
    mandateId: Schema.String.annotate({ description: 'The unique identifier of the mandate.' }),
    maskedAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The masked account number associated with the mandate.',
      }),
    ),
    minAmount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
      }),
    ),
    previousMandateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
      }),
    ),
    providerId: Schema.String.annotate({
      description: 'The provider-specific identifier for this mandate.',
    }),
    purposeCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
      }),
    ),
    recurringAmount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
      }),
    ),
    recurringStatement: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    remarks: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional remarks or notes about the mandate.' }),
    ),
    retryPolicy: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      }),
    ),
    startsAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
    status: Schema.String.annotate({
      description: 'The status of the mandate. Examples : active, revoked, completed, expired',
    }),
    txVariant: Schema.String.annotate({
      description: 'The transaction variant used for this mandate.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountIdType',
        'amount',
        'amountRule',
        'billingAttemptsRule',
        'billingDay',
        'count',
        'currency',
        'endsAt',
        'frequency',
        'mandateId',
        'maskedAccountId',
        'minAmount',
        'previousMandateId',
        'providerId',
        'purposeCode',
        'recurringAmount',
        'recurringStatement',
        'remarks',
        'retryPolicy',
        'startsAt',
        'status',
        'txVariant',
      ].includes(key),
    ),
  ),
)

export type TokenMandate = Schema.Schema.Type<typeof TokenMandateSchema>

export const StoredPaymentMethodResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    alias: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    brand: Schema.optionalKey(Schema.String.annotate({ description: 'The brand of the card.' })),
    cardBin: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank identification number (BIN) of the card.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({ description: 'The month the card expires.' }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    externalResponseCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The response code returned by an external system (for example after a provisioning operation).',
      }),
    ),
    externalTokenReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The token reference of a linked token in an external system (for example a network token reference).',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique payment method code.' }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({ description: 'The IBAN of the bank account.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'A unique identifier of this stored payment method.' }),
    ),
    issuerName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the issuer of token or card.' }),
    ),
    lastFour: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last four digits of the PAN.' }),
    ),
    mandate: Schema.optionalKey(
      TokenMandateSchema.annotate({
        description: 'Mandate details for the stored payment method.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the stored payment method.' }),
    ),
    networkTxReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    opi: Schema.optionalKey(
      OpiResponseSchema.annotate({
        description:
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account holder.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper’s email address.' }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    supportedRecurringProcessingModels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of payment method.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alias',
        'aliasType',
        'brand',
        'cardBin',
        'expiryMonth',
        'expiryYear',
        'externalResponseCode',
        'externalTokenReference',
        'holderName',
        'iban',
        'id',
        'issuerName',
        'lastFour',
        'mandate',
        'name',
        'networkTxReference',
        'opi',
        'ownerName',
        'shopperEmail',
        'shopperReference',
        'supportedRecurringProcessingModels',
        'type',
      ].includes(key),
    ),
  ),
)

export type StoredPaymentMethodResource = Schema.Schema.Type<
  typeof StoredPaymentMethodResourceSchema
>

export const ListStoredPaymentMethodsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your merchant account.' }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    storedPaymentMethods: Schema.optionalKey(
      Schema.Array(StoredPaymentMethodResourceSchema).annotate({
        description: 'List of all stored payment methods.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantAccount', 'shopperReference', 'storedPaymentMethods'].includes(key),
    ),
  ),
)

export type ListStoredPaymentMethodsResponse = Schema.Schema.Type<
  typeof ListStoredPaymentMethodsResponseSchema
>

export const MasterpassDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    masterpassTransactionId: Schema.String.annotate({
      description: 'The Masterpass transaction ID.',
    }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('masterpass')
      .pipe(Schema.withDecodingDefault(Effect.succeed('masterpass')))
      .annotate({ description: '**masterpass**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'fundingSource', 'masterpassTransactionId', 'sdkData', 'type'].includes(
        key,
      ),
    ),
  ),
)

export type MasterpassDetails = Schema.Schema.Type<typeof MasterpassDetailsSchema>

export const MbwayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Schema.String.annotate({ description: '' }),
    telephoneNumber: Schema.String.annotate({ description: '' }),
    type: Schema.Literal('mbway')
      .pipe(Schema.withDecodingDefault(Effect.succeed('mbway')))
      .annotate({ description: '**mbway**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'sdkData', 'shopperEmail', 'telephoneNumber', 'type'].includes(key),
    ),
  ),
)

export type MbwayDetails = Schema.Schema.Type<typeof MbwayDetailsSchema>

export const MobilePayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('mobilepay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('mobilepay')))
      .annotate({ description: '**mobilepay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['checkoutAttemptId', 'sdkData', 'type'].includes(key)),
  ),
)

export type MobilePayDetails = Schema.Schema.Type<typeof MobilePayDetailsSchema>

export const MolPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.String.annotate({
      description:
        "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
    }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literals(['molpay_ebanking_fpx_MY', 'molpay_ebanking_TH']).annotate({
      description: '**molpay**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type MolPayDetails = Schema.Schema.Type<typeof MolPayDetailsSchema>

export const OpenInvoiceDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shopper name, date of birth, phone number, and email address.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literals(['openinvoice', 'afterpay_directdebit', 'atome_pos'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('openinvoice')))
      .annotate({ description: '**openinvoice**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'checkoutAttemptId',
        'deliveryAddress',
        'personalDetails',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type OpenInvoiceDetails = Schema.Schema.Type<typeof OpenInvoiceDetailsSchema>

export const OpiRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    includeIssuerId: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'When set to true, includes the OPI issuer ID in the response.',
      }),
    ),
    includeTransToken: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['includeIssuerId', 'includeTransToken'].includes(key)),
  ),
)

export type OpiRequest = Schema.Schema.Type<typeof OpiRequestSchema>

export const PayByBankAISDirectDebitDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('paybybank_AIS_DD')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paybybank_AIS_DD')))
      .annotate({ description: '**paybybank_AIS_DD**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayByBankAISDirectDebitDetails = Schema.Schema.Type<
  typeof PayByBankAISDirectDebitDetailsSchema
>

export const PayByBankCADirectDebitDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('paybybank_ca')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paybybank_ca')))
      .annotate({ description: 'The type of payment method' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayByBankCADirectDebitDetails = Schema.Schema.Type<
  typeof PayByBankCADirectDebitDetailsSchema
>

export const PayByBankDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The PayByBank issuer value of the shopper's selected bank.",
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('paybybank')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paybybank')))
      .annotate({ description: '**paybybank**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'issuer', 'sdkData', 'type'].includes(key),
    ),
  ),
)

export type PayByBankDetails = Schema.Schema.Type<typeof PayByBankDetailsSchema>

export const PayPalDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    orderID: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique ID associated with the order.' }),
    ),
    payeePreferred: Schema.optionalKey(
      Schema.String.annotate({ description: 'IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED' }),
    ),
    payerID: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique ID associated with the payer.' }),
    ),
    payerSelected: Schema.optionalKey(
      Schema.String.annotate({ description: 'PAYPAL or PAYPAL_CREDIT' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.Literals(['express', 'redirect', 'sdk']).annotate({
        description: 'The type of flow to initiate.',
      }),
    ),
    type: Schema.Literal('paypal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paypal')))
      .annotate({ description: '**paypal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'orderID',
        'payeePreferred',
        'payerID',
        'payerSelected',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayPalDetails = Schema.Schema.Type<typeof PayPalDetailsSchema>

export const PayPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('paypay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paypay')))
      .annotate({ description: '**paypay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayPayDetails = Schema.Schema.Type<typeof PayPayDetailsSchema>

export const PayToDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperAccountIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description: "The shopper's banking details or payId reference, used to complete payment.",
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('payto')
      .pipe(Schema.withDecodingDefault(Effect.succeed('payto')))
      .annotate({ description: '**payto**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'shopperAccountIdentifier',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayToDetails = Schema.Schema.Type<typeof PayToDetailsSchema>

export const PayUUpiDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('payu_IN_upi')
      .pipe(Schema.withDecodingDefault(Effect.succeed('payu_IN_upi')))
      .annotate({ description: '**payu_IN_upi**' }),
    virtualPaymentAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The virtual payment address for UPI.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'storedPaymentMethodId',
        'type',
        'virtualPaymentAddress',
      ].includes(key),
    ),
  ),
)

export type PayUUpiDetails = Schema.Schema.Type<typeof PayUUpiDetailsSchema>

export const PayWithGoogleDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Schema.Literal('paywithgoogle')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paywithgoogle')))
      .annotate({ description: '**paywithgoogle**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fundingSource',
        'googlePayToken',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'threeDS2SdkVersion',
        'type',
      ].includes(key),
    ),
  ),
)

export type PayWithGoogleDetails = Schema.Schema.Type<typeof PayWithGoogleDetailsSchema>

export const PaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'Authorised amount in the transaction.' }),
    ),
    paymentMethod: Schema.optionalKey(
      ResponsePaymentMethodSchema.annotate({
        description:
          'Only returned for `resultCode`: **Authorised**. \nDetails about the payment method used in the transaction.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.Literals(['Authorised', 'Received', 'Pending']).annotate({
        description:
          'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'paymentMethod', 'pspReference', 'resultCode'].includes(key),
    ),
  ),
)

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const PaymentAmountUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description:
        'The updated amount. The `currency` must match the currency used in authorisation.',
    }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    industryUsage: Schema.optionalKey(
      Schema.Literals(['delayedCharge', 'installment', 'noShow']).annotate({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the amount update request. Maximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'applicationInfo',
        'enhancedSchemeData',
        'industryUsage',
        'lineItems',
        'merchantAccount',
        'reference',
        'splits',
      ].includes(key),
    ),
  ),
)

export type PaymentAmountUpdateRequest = Schema.Schema.Type<typeof PaymentAmountUpdateRequestSchema>

export const PaymentAmountUpdateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The updated amount.' }),
    industryUsage: Schema.optionalKey(
      Schema.Literals(['delayedCharge', 'installment', 'noShow']).annotate({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Schema.String.annotate({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
    }),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the amount update request.",
    }),
    reference: Schema.String.annotate({
      description: 'Your reference for the amount update request. Maximum length: 80 characters.',
    }),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'industryUsage',
        'lineItems',
        'merchantAccount',
        'paymentPspReference',
        'pspReference',
        'reference',
        'splits',
        'status',
      ].includes(key),
    ),
  ),
)

export type PaymentAmountUpdateResponse = Schema.Schema.Type<
  typeof PaymentAmountUpdateResponseSchema
>

export const PaymentCancelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['applicationInfo', 'enhancedSchemeData', 'merchantAccount', 'reference'].includes(key),
    ),
  ),
)

export type PaymentCancelRequest = Schema.Schema.Type<typeof PaymentCancelRequestSchema>

export const PaymentCancelResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Schema.String.annotate({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
    }),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the cancel request.' }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantAccount', 'paymentPspReference', 'pspReference', 'reference', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type PaymentCancelResponse = Schema.Schema.Type<typeof PaymentCancelResponseSchema>

export const SubMerchantInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      BillingAddressSchema.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's address.\n",
      }),
    ),
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops.",
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 320, {
          expected: 'a string of at most 320 characters',
        }),
      ).annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
      }),
    ),
    registeredSince: Schema.optionalKey(Schema.String),
    taxId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 320, {
          expected: 'a string of at most 320 characters',
        }),
      ).annotate({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'amount',
        'email',
        'id',
        'mcc',
        'name',
        'phoneNumber',
        'registeredSince',
        'taxId',
        'url',
      ].includes(key),
    ),
  ),
)

export type SubMerchantInfo = Schema.Schema.Type<typeof SubMerchantInfoSchema>

export const PaymentCaptureRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description:
        'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the capture request. Maximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    subMerchants: Schema.optionalKey(
      Schema.Array(SubMerchantInfoSchema).annotate({ description: 'A List of sub-merchants.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'applicationInfo',
        'enhancedSchemeData',
        'lineItems',
        'merchantAccount',
        'platformChargebackLogic',
        'reference',
        'splits',
        'subMerchants',
      ].includes(key),
    ),
  ),
)

export type PaymentCaptureRequest = Schema.Schema.Type<typeof PaymentCaptureRequestSchema>

export const PaymentCaptureResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The captured amount.' }),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Schema.String.annotate({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
    }),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the capture request.",
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the capture request.' }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
    subMerchants: Schema.optionalKey(
      Schema.Array(SubMerchantInfoSchema).annotate({ description: 'List of sub-merchants.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'lineItems',
        'merchantAccount',
        'paymentPspReference',
        'platformChargebackLogic',
        'pspReference',
        'reference',
        'splits',
        'status',
        'subMerchants',
      ].includes(key),
    ),
  ),
)

export type PaymentCaptureResponse = Schema.Schema.Type<typeof PaymentCaptureResponseSchema>

export const PaymentCompletionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    MD: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({ description: 'A payment session identifier returned by the card issuer.' }),
    ),
    PaReq: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({ description: '(3D) Payment Authentication Request data for the card issuer.' }),
    ),
    PaRes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({ description: '(3D) Payment Authentication Response data by the card issuer.' }),
    ),
    authorization_token: Schema.optionalKey(Schema.String),
    billingToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPal-generated token for recurring payments.' }),
    ),
    'cupsecureplus.smscode': Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SMS verification code collected from the shopper.',
      }),
    ),
    facilitatorAccessToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPal-generated third party access token.' }),
    ),
    oneTimePasscode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A random number sent to the mobile phone number of the shopper to verify the payment.',
      }),
    ),
    orderID: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPal-assigned ID for the order.' }),
    ),
    payerID: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPal-assigned ID for the payer (shopper).' }),
    ),
    payload: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({
        description: 'Payload appended to the `returnURL` as a result of the redirect.',
      }),
    ),
    paymentID: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPal-generated ID for the payment.' }),
    ),
    paymentStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
      }),
    ),
    redirectResult: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({ description: 'The result of the redirect as appended to the `returnURL`.' }),
    ),
    resultCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Value you received from the WeChat Pay SDK.' }),
    ),
    returnUrlQueryString: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({
        description:
          'The query string as appended to the `returnURL` when using direct issuer links .',
      }),
    ),
    threeDSResult: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
      }),
    ),
    'threeds2.challengeResult': Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
      }),
    ),
    'threeds2.fingerprint': Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
      }),
    ),
    vaultToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'PayPalv2-generated token for recurring payments.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'MD',
        'PaReq',
        'PaRes',
        'authorization_token',
        'billingToken',
        'cupsecureplus.smscode',
        'facilitatorAccessToken',
        'oneTimePasscode',
        'orderID',
        'payerID',
        'payload',
        'paymentID',
        'paymentStatus',
        'redirectResult',
        'resultCode',
        'returnUrlQueryString',
        'threeDSResult',
        'threeds2.challengeResult',
        'threeds2.fingerprint',
        'vaultToken',
      ].includes(key),
    ),
  ),
)

export type PaymentCompletionDetails = Schema.Schema.Type<typeof PaymentCompletionDetailsSchema>

export const PaymentDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['checkoutAttemptId', 'sdkData', 'type'].includes(key)),
  ),
)

export type PaymentDetails = Schema.Schema.Type<typeof PaymentDetailsSchema>

export const PaymentDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationData: Schema.optionalKey(
      DetailsRequestAuthenticationDataSchema.annotate({
        description: 'Data for 3DS authentication.',
      }),
    ),
    details: PaymentCompletionDetailsSchema.annotate({
      description:
        'Use this collection to submit the details that were returned as a result of the `/payments` call.',
    }),
    paymentData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200000, {
          expected: 'a string of at most 200000 characters',
        }),
      ).annotate({
        description:
          'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authenticationData', 'details', 'paymentData', 'threeDSAuthenticationOnly'].includes(key),
    ),
  ),
)

export type PaymentDetailsRequest = Schema.Schema.Type<typeof PaymentDetailsRequestSchema>

export const PaymentDetailsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = CheckoutThreeDS2ActionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('threeDS2') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({
        description:
          'Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases.',
      }),
    ),
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'Authorised amount in the transaction.' }),
    ),
    donationToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Donation Token containing payment details for Adyen Giving.',
      }),
    ),
    fraudResult: Schema.optionalKey(
      FraudResultSchema.annotate({ description: 'The fraud result properties of the payment.' }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference used during the /payments request.' }),
    ),
    opi: Schema.optionalKey(
      OpiResponseSchema.annotate({
        description:
          'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
      }),
    ),
    order: Schema.optionalKey(
      CheckoutOrderResponseSchema.annotate({
        description:
          'Contains updated information regarding the order in case order information was provided in the request.',
      }),
    ),
    paymentMethod: Schema.optionalKey(
      ResponsePaymentMethodSchema.annotate({
        description:
          'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
      }),
    ),
    paymentValidations: Schema.optionalKey(
      PaymentValidationsResponseSchema.annotate({
        description:
          'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopperLocale.' }),
    ),
    threeDS2ResponseData: Schema.optionalKey(
      ThreeDS2ResponseDataSchema.annotate({
        description: 'Response of the 3D Secure 2 authentication.',
      }),
    ),
    threeDS2Result: Schema.optionalKey(
      ThreeDS2ResultSchema.annotate({ description: 'Result of the 3D Secure 2 authentication.' }),
    ),
    threeDSPaymentData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action',
        'additionalData',
        'amount',
        'donationToken',
        'fraudResult',
        'merchantReference',
        'opi',
        'order',
        'paymentMethod',
        'paymentValidations',
        'pspReference',
        'refusalReason',
        'refusalReasonCode',
        'resultCode',
        'shopperLocale',
        'threeDS2ResponseData',
        'threeDS2Result',
        'threeDSPaymentData',
      ].includes(key),
    ),
  ),
)

export type PaymentDetailsResponse = Schema.Schema.Type<typeof PaymentDetailsResponseSchema>

export const PaymentLinkRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The payment amount and currency.' }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    blockedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: "The shopper's two-letter country code." }),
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
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: Schema.optionalKey(
      FundOriginSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundRecipient: Schema.optionalKey(
      FundRecipientSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    installmentOptions: Schema.optionalKey(
      Schema.Record(Schema.String, InstallmentOptionSchema).annotate({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'billingAddress',
          'deliveryAddress',
          'shopperEmail',
          'shopperName',
          'telephoneNumber',
        ]),
      ).annotate({
        description:
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
      }),
    ),
    returnUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 8000, {
          expected: 'a string of at most 8000 characters',
        }),
      ).annotate({
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: Schema.optionalKey(
      RiskDataSchema.annotate({
        description: 'Any risk-related settings to apply to the payment.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({ description: "The shopper's email address." }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({
        description:
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
    }),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
    }),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
    storePaymentMethodMode: Schema.optionalKey(
      Schema.Literals(['askForConsent', 'disabled', 'enabled']).annotate({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      CheckoutSessionThreeDS2RequestDataSchema.annotate({
        description:
          'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowedPaymentMethods',
        'amount',
        'applicationInfo',
        'billingAddress',
        'blockedPaymentMethods',
        'captureDelayHours',
        'countryCode',
        'dateOfBirth',
        'deliverAt',
        'deliveryAddress',
        'description',
        'expiresAt',
        'fundOrigin',
        'fundRecipient',
        'installmentOptions',
        'lineItems',
        'manualCapture',
        'mcc',
        'merchantAccount',
        'merchantOrderReference',
        'metadata',
        'platformChargebackLogic',
        'recurringProcessingModel',
        'reference',
        'requiredShopperFields',
        'returnUrl',
        'reusable',
        'riskData',
        'shopperEmail',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'shopperStatement',
        'showRemovePaymentMethodButton',
        'socialSecurityNumber',
        'splitCardFundingSources',
        'splits',
        'store',
        'storePaymentMethodMode',
        'telephoneNumber',
        'themeId',
        'threeDS2RequestData',
      ].includes(key),
    ),
  ),
)

export type PaymentLinkRequest = Schema.Schema.Type<typeof PaymentLinkRequestSchema>

export const PaymentLinkResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The payment amount and currency.' }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address where to send the invoice.' }),
    ),
    blockedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: "The shopper's two-letter country code." }),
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
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      AddressSchema.annotate({
        description: 'The address where the purchased goods should be delivered.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: Schema.optionalKey(
      FundOriginSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundRecipient: Schema.optionalKey(
      FundRecipientSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    id: Schema.String.annotate({
      description: 'A unique identifier of the payment link.',
      readOnly: true,
    }),
    installmentOptions: Schema.optionalKey(
      Schema.Record(Schema.String, InstallmentOptionSchema).annotate({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ).annotate({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'billingAddress',
          'deliveryAddress',
          'shopperEmail',
          'shopperName',
          'telephoneNumber',
        ]),
      ).annotate({
        description:
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
      }),
    ),
    returnUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 8000, {
          expected: 'a string of at most 8000 characters',
        }),
      ).annotate({
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: Schema.optionalKey(
      RiskDataSchema.annotate({
        description: 'Any risk-related settings to apply to the payment.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({ description: "The shopper's email address." }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({
        description:
          "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
    }),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
    }),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    status: Schema.Literals(['active', 'completed', 'expired', 'paid', 'paymentPending']).annotate({
      description:
        'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
    }),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The physical store, for which this payment is processed.',
      }),
    ),
    storePaymentMethodMode: Schema.optionalKey(
      Schema.Literals(['askForConsent', 'disabled', 'enabled']).annotate({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      CheckoutSessionThreeDS2RequestDataSchema.annotate({
        description:
          'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    url: Schema.String.annotate({
      description: 'The URL at which the shopper can complete the payment.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowedPaymentMethods',
        'amount',
        'applicationInfo',
        'billingAddress',
        'blockedPaymentMethods',
        'captureDelayHours',
        'countryCode',
        'dateOfBirth',
        'deliverAt',
        'deliveryAddress',
        'description',
        'expiresAt',
        'fundOrigin',
        'fundRecipient',
        'id',
        'installmentOptions',
        'lineItems',
        'manualCapture',
        'mcc',
        'merchantAccount',
        'merchantOrderReference',
        'metadata',
        'platformChargebackLogic',
        'recurringProcessingModel',
        'reference',
        'requiredShopperFields',
        'returnUrl',
        'reusable',
        'riskData',
        'shopperEmail',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'shopperStatement',
        'showRemovePaymentMethodButton',
        'socialSecurityNumber',
        'splitCardFundingSources',
        'splits',
        'status',
        'store',
        'storePaymentMethodMode',
        'telephoneNumber',
        'themeId',
        'threeDS2RequestData',
        'updatedAt',
        'url',
      ].includes(key),
    ),
  ),
)

export type PaymentLinkResponse = Schema.Schema.Type<typeof PaymentLinkResponseSchema>

export const PaymentMethodUPIAppsSchema = Schema.StructWithRest(
  Schema.Struct({
    appIdentifierInfo: Schema.optionalKey(
      AppIdentifierInfoSchema.annotate({
        description: 'The app identifier information containing iOS scheme and Android package ID.',
      }),
    ),
    id: Schema.String.annotate({
      description: 'The unique identifier of this app, to submit in requests to /payments.',
    }),
    name: Schema.String.annotate({ description: 'A localized name of the app.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['appIdentifierInfo', 'id', 'name'].includes(key)),
  ),
)

export type PaymentMethodUPIApps = Schema.Schema.Type<typeof PaymentMethodUPIAppsSchema>

export const PaymentMethodGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the group.' })),
    paymentMethodData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Echo data to be used if the payment method is displayed as part of this group.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique code of the group.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'paymentMethodData', 'type'].includes(key)),
  ),
)

export type PaymentMethodGroup = Schema.Schema.Type<typeof PaymentMethodGroupSchema>

export const PaymentMethodIssuerSchema = Schema.StructWithRest(
  Schema.Struct({
    disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
    }),
    id: Schema.String.annotate({
      description: 'The unique identifier of this issuer, to submit in requests to /payments.',
    }),
    name: Schema.String.annotate({ description: 'A localized name of the issuer.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['disabled', 'id', 'name'].includes(key)),
  ),
)

export type PaymentMethodIssuer = Schema.Schema.Type<typeof PaymentMethodIssuerSchema>

export const PaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    apps: Schema.optionalKey(
      Schema.Array(PaymentMethodUPIAppsSchema).annotate({
        description: 'A list of apps for this payment method.',
      }),
    ),
    brand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Brand for the selected gift card. For example: plastix, hmclub.',
      }),
    ),
    brands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of possible brands. For example: visa, mc.',
      }),
    ),
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The configuration of the payment method.',
      }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description: 'The funding source of the payment method.',
      }),
    ),
    group: Schema.optionalKey(
      PaymentMethodGroupSchema.annotate({
        description: 'The group where this payment method belongs to.',
      }),
    ),
    inputDetails: Schema.optionalKey(
      Schema.Array(InputDetailSchema).annotate({
        description:
          'All input details to be provided to complete the payment with this payment method.',
        jsonSchemaDeprecated: true,
      }),
    ),
    issuers: Schema.optionalKey(
      Schema.Array(PaymentMethodIssuerSchema).annotate({
        description: 'A list of issuers for this payment method.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The displayable name of this payment method.' }),
    ),
    promoted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this payment method should be promoted or not.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique payment method code.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'apps',
        'brand',
        'brands',
        'configuration',
        'fundingSource',
        'group',
        'inputDetails',
        'issuers',
        'name',
        'promoted',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentMethodToStoreSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    cvc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40000, {
          expected: 'a string of at most 40000 characters',
        }),
      ).annotate({ description: 'The encrypted card.' }),
    ),
    encryptedCardNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card expiry year.' }),
    ),
    encryptedSecurityCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15000, {
          expected: 'a string of at most 15000 characters',
        }),
      ).annotate({ description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the card holder.' }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Set to **scheme**.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'brand',
        'cvc',
        'encryptedCard',
        'encryptedCardNumber',
        'encryptedExpiryMonth',
        'encryptedExpiryYear',
        'encryptedSecurityCode',
        'expiryMonth',
        'expiryYear',
        'holderName',
        'number',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentMethodToStore = Schema.Schema.Type<typeof PaymentMethodToStoreSchema>

export const PaymentMethodsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
      }),
    ),
    blockedPaymentMethods: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    browserInfo: Schema.optionalKey(
      BrowserInfoSchema.annotate({
        description:
          "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> If you proceed with a 3D Secure 2 payment, the following requirements apply to `browserInfo` in the `/payments` request. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`. If the `/payments` request of a browser-based payment has missing or incomplete `browserInfo`, the transaction is treated as ineligible for 3D Secure 2 and can be authorized without liability shift. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
      }),
    ),
    channel: Schema.optionalKey(
      Schema.Literals(['iOS', 'Android', 'Web']).annotate({
        description:
          'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's country code." }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    order: Schema.optionalKey(
      EncryptedOrderDataSchema.annotate({
        description: 'The order information required for partial payments.',
      }),
    ),
    shopperConversionId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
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
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    splitCardFundingSources: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
    }),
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
    storeFiltrationMode: Schema.optionalKey(
      Schema.Literals(['exclusive', 'inclusive', 'skipFilter']).annotate({
        description:
          'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additionalData',
        'allowedPaymentMethods',
        'amount',
        'blockedPaymentMethods',
        'browserInfo',
        'channel',
        'countryCode',
        'merchantAccount',
        'order',
        'shopperConversionId',
        'shopperEmail',
        'shopperIP',
        'shopperLocale',
        'shopperReference',
        'splitCardFundingSources',
        'store',
        'storeFiltrationMode',
        'telephoneNumber',
      ].includes(key),
    ),
  ),
)

export type PaymentMethodsRequest = Schema.Schema.Type<typeof PaymentMethodsRequestSchema>

export const StoredPaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    brand: Schema.optionalKey(Schema.String.annotate({ description: 'The brand of the card.' })),
    cashtag: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper’s Cash App Pay Cashtag.' }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.annotate({ description: 'The two-digit month when the card expires' }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the payment method holder.' }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({ description: 'The IBAN of the bank account.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'A unique identifier of this stored payment method.' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper’s issuer account label' }),
    ),
    lastFour: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last four digits of the PAN.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the stored payment method.' }),
    ),
    networkTxReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account holder.' }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({ description: 'The shopper’s email address.' }),
    ),
    supportedRecurringProcessingModels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The supported recurring processing models for this stored payment method.',
      }),
    ),
    supportedShopperInteractions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The supported shopper interactions for this stored payment method.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of payment method.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bankAccountNumber',
        'bankLocationId',
        'brand',
        'cashtag',
        'expiryMonth',
        'expiryYear',
        'holderName',
        'iban',
        'id',
        'label',
        'lastFour',
        'name',
        'networkTxReference',
        'ownerName',
        'shopperEmail',
        'supportedRecurringProcessingModels',
        'supportedShopperInteractions',
        'type',
      ].includes(key),
    ),
  ),
)

export type StoredPaymentMethod = Schema.Schema.Type<typeof StoredPaymentMethodSchema>

export const PaymentMethodsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMethods: Schema.optionalKey(
      Schema.Array(PaymentMethodSchema).annotate({
        description: 'Detailed list of payment methods required to generate payment forms.',
      }),
    ),
    storedPaymentMethods: Schema.optionalKey(
      Schema.Array(StoredPaymentMethodSchema).annotate({
        description: 'List of all stored payment methods.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['paymentMethods', 'storedPaymentMethods'].includes(key)),
  ),
)

export type PaymentMethodsResponse = Schema.Schema.Type<typeof PaymentMethodsResponseSchema>

export const PaymentRefundRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description:
        'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    capturePspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER']),
      ).annotate({
        description:
          'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the refund request. Maximum length: 80 characters.',
      }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'applicationInfo',
        'capturePspReference',
        'enhancedSchemeData',
        'lineItems',
        'merchantAccount',
        'merchantRefundReason',
        'reference',
        'splits',
        'store',
      ].includes(key),
    ),
  ),
)

export type PaymentRefundRequest = Schema.Schema.Type<typeof PaymentRefundRequestSchema>

export const PaymentRefundResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The refund amount.' }),
    capturePspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER']),
      ).annotate({ description: 'Your reason for the refund request.' }),
    ),
    paymentPspReference: Schema.String.annotate({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
    }),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the refund request.",
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the refund request.' }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'capturePspReference',
        'lineItems',
        'merchantAccount',
        'merchantRefundReason',
        'paymentPspReference',
        'pspReference',
        'reference',
        'splits',
        'status',
        'store',
      ].includes(key),
    ),
  ),
)

export type PaymentRefundResponse = Schema.Schema.Type<typeof PaymentRefundResponseSchema>

export const PixRecurringSchema = Schema.StructWithRest(
  Schema.Struct({
    billingDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
      }),
    ),
    businessDayOnly: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag used to define whether liquidation can happen only on business days',
      }),
    ),
    endsAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
      }),
    ),
    frequency: Schema.optionalKey(
      Schema.Literals(['weekly', 'monthly', 'quarterly', 'half-yearly', 'yearly']).annotate({
        description: 'The frequency at which the shopper will be charged.',
      }),
    ),
    minAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
      }),
    ),
    originalPspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
      }),
    ),
    recurringAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
      }),
    ),
    recurringStatement: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    retryPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      }),
    ),
    startsAt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingDate',
        'businessDayOnly',
        'endsAt',
        'frequency',
        'minAmount',
        'originalPspReference',
        'recurringAmount',
        'recurringStatement',
        'retryPolicy',
        'startsAt',
      ].includes(key),
    ),
  ),
)

export type PixRecurring = Schema.Schema.Type<typeof PixRecurringSchema>

export const PixDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    pixRecurring: Schema.optionalKey(PixRecurringSchema),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('pix').annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'pixRecurring',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PixDetails = Schema.Schema.Type<typeof PixDetailsSchema>

export const ScreenDimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['height', 'width'].includes(key)),
  ),
)

export type ScreenDimensions = Schema.Schema.Type<typeof ScreenDimensionsSchema>

export const PixPayByBankRiskSignalsSchema = Schema.StructWithRest(
  Schema.Struct({
    confidenceScore: Schema.optionalKey(ConfidenceScoreSchema),
    elapsedTimeSinceBoot: Schema.optionalKey(
      Schema.Union([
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
        ),
    ),
    isRootedDevice: Schema.optionalKey(Schema.Boolean),
    language: Schema.optionalKey(Schema.String),
    osVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
    screenBrightness: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    screenDimensions: Schema.optionalKey(ScreenDimensionsSchema),
    userTimeZoneOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'confidenceScore',
        'elapsedTimeSinceBoot',
        'isRootedDevice',
        'language',
        'osVersion',
        'screenBrightness',
        'screenDimensions',
        'userTimeZoneOffset',
      ].includes(key),
    ),
  ),
)

export type PixPayByBankRiskSignals = Schema.Schema.Type<typeof PixPayByBankRiskSignalsSchema>

export const PixPayByBankDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deviceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
    issuer: Schema.optionalKey(Schema.String),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    riskSignals: Schema.optionalKey(PixPayByBankRiskSignalsSchema),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('paybybank_pix')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paybybank_pix')))
      .annotate({ description: '**paybybank_pix**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'deviceId',
        'issuer',
        'recurringDetailReference',
        'riskSignals',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type PixPayByBankDetails = Schema.Schema.Type<typeof PixPayByBankDetailsSchema>

export const PseDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    bank: Schema.String.annotate({ description: "The shopper's bank." }),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    clientType: Schema.String.annotate({ description: 'The client type.' }),
    identification: Schema.String.annotate({ description: 'The identification code.' }),
    identificationType: Schema.String.annotate({ description: 'The identification type.' }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('pse_payulatam').annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bank',
        'checkoutAttemptId',
        'clientType',
        'identification',
        'identificationType',
        'sdkData',
        'type',
      ].includes(key),
    ),
  ),
)

export type PseDetails = Schema.Schema.Type<typeof PseDetailsSchema>

export const RakutenPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('rakutenpay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('rakutenpay')))
      .annotate({ description: '**rakutenpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type RakutenPayDetails = Schema.Schema.Type<typeof RakutenPayDetailsSchema>

export const RatepayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shopper name, date of birth, phone number, and email address.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literals(['ratepay', 'ratepay_directdebit'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('ratepay')))
      .annotate({ description: '**ratepay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'checkoutAttemptId',
        'deliveryAddress',
        'personalDetails',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type RatepayDetails = Schema.Schema.Type<typeof RatepayDetailsSchema>

export const RivertyDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The address where the goods should be delivered.' }),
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
    iban: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 34, {
          expected: 'a string of at most 34 characters',
        }),
      ).annotate({ description: 'The iban number of the customer ' }),
    ),
    personalDetails: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shopper name, date of birth, phone number, and email address.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The payment method subtype.' }),
    ),
    type: Schema.Literals([
      'riverty',
      'riverty_account',
      'riverty_installments',
      'sepadirectdebit_riverty',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('riverty')))
      .annotate({ description: '**riverty**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingAddress',
        'checkoutAttemptId',
        'deliveryAddress',
        'deviceFingerprint',
        'iban',
        'personalDetails',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type RivertyDetails = Schema.Schema.Type<typeof RivertyDetailsSchema>

export const SamsungPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    samsungPayToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({ description: 'The payload you received from the Samsung Pay SDK response.' }),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('samsungpay')
      .pipe(Schema.withDecodingDefault(Effect.succeed('samsungpay')))
      .annotate({ description: '**samsungpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'fundingSource',
        'recurringDetailReference',
        'samsungPayToken',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type SamsungPayDetails = Schema.Schema.Type<typeof SamsungPayDetailsSchema>

export const SepaDirectDebitDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    dueDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "The date that the the shopper's bank account is charged.",
      }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({ description: 'The International Bank Account Number (IBAN).' }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account holder.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Schema.Literals(['sepadirectdebit', 'sepadirectdebit_amazonpay'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('sepadirectdebit')))
      .annotate({ description: '**sepadirectdebit**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'dueDate',
        'iban',
        'ownerName',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'transferInstrumentId',
        'type',
      ].includes(key),
    ),
  ),
)

export type SepaDirectDebitDetails = Schema.Schema.Type<typeof SepaDirectDebitDetailsSchema>

export const StoredPaymentMethodDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type StoredPaymentMethodDetails = Schema.Schema.Type<typeof StoredPaymentMethodDetailsSchema>

export const TwintDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of flow to initiate.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('twint').annotate({ description: 'The payment method type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'subtype',
        'type',
      ].includes(key),
    ),
  ),
)

export type TwintDetails = Schema.Schema.Type<typeof TwintDetailsSchema>

export const UpiCollectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('upi_collect')
      .pipe(Schema.withDecodingDefault(Effect.succeed('upi_collect')))
      .annotate({ description: '**upi_collect**' }),
    virtualPaymentAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The virtual payment address for UPI.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingSequenceNumber',
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'storedPaymentMethodId',
        'type',
        'virtualPaymentAddress',
      ].includes(key),
    ),
  ),
)

export type UpiCollectDetails = Schema.Schema.Type<typeof UpiCollectDetailsSchema>

export const UpiIntentDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'TPAP (Third Party Application) Id that is being used to make the UPI payment',
      }),
    ),
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('upi_intent')
      .pipe(Schema.withDecodingDefault(Effect.succeed('upi_intent')))
      .annotate({ description: '**upi_intent**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appId',
        'billingSequenceNumber',
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type UpiIntentDetails = Schema.Schema.Type<typeof UpiIntentDetailsSchema>

export const UpiQrDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('upi_qr')
      .pipe(Schema.withDecodingDefault(Effect.succeed('upi_qr')))
      .annotate({ description: '**upi_qr**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billingSequenceNumber',
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'shopperNotificationReference',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type UpiQrDetails = Schema.Schema.Type<typeof UpiQrDetailsSchema>

export const VippsDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    telephoneNumber: Schema.String.annotate({ description: '' }),
    type: Schema.Literal('vipps')
      .pipe(Schema.withDecodingDefault(Effect.succeed('vipps')))
      .annotate({ description: '**vipps**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'telephoneNumber',
        'type',
      ].includes(key),
    ),
  ),
)

export type VippsDetails = Schema.Schema.Type<typeof VippsDetailsSchema>

export const VisaCheckoutDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literal('visacheckout')
      .pipe(Schema.withDecodingDefault(Effect.succeed('visacheckout')))
      .annotate({ description: '**visacheckout**' }),
    visaCheckoutCallId: Schema.String.annotate({
      description:
        'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['checkoutAttemptId', 'fundingSource', 'sdkData', 'type', 'visaCheckoutCallId'].includes(key),
    ),
  ),
)

export type VisaCheckoutDetails = Schema.Schema.Type<typeof VisaCheckoutDetailsSchema>

export const WeChatPayDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Schema.Literals(['wechatpay', 'wechatpay_pos'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('wechatpay')))
      .annotate({ description: '**wechatpay**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['checkoutAttemptId', 'sdkData', 'type'].includes(key)),
  ),
)

export type WeChatPayDetails = Schema.Schema.Type<typeof WeChatPayDetailsSchema>

export const WeChatPayMiniProgramDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(Schema.String),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    openid: Schema.optionalKey(Schema.String),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literal('wechatpayMiniProgram')
      .pipe(Schema.withDecodingDefault(Effect.succeed('wechatpayMiniProgram')))
      .annotate({ description: '**wechatpayMiniProgram**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appId',
        'checkoutAttemptId',
        'openid',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type WeChatPayMiniProgramDetails = Schema.Schema.Type<
  typeof WeChatPayMiniProgramDetailsSchema
>

export const ZipDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The checkout attempt identifier.' }),
    ),
    clickAndCollect: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
      }),
    ),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        jsonSchemaDeprecated: true,
      }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50000, {
          expected: 'a string of at most 50000 characters',
        }),
      ).annotate({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Schema.Literals(['zip', 'zip_pos'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('zip')))
      .annotate({ description: '**zip**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'checkoutAttemptId',
        'clickAndCollect',
        'recurringDetailReference',
        'sdkData',
        'storedPaymentMethodId',
        'type',
      ].includes(key),
    ),
  ),
)

export type ZipDetails = Schema.Schema.Type<typeof ZipDetailsSchema>

export const PaymentValidationsNameRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.String.annotate({
      description:
        'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type PaymentValidationsNameRequest = Schema.Schema.Type<
  typeof PaymentValidationsNameRequestSchema
>

export const PaymentValidationsSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(PaymentValidationsNameRequestSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type PaymentValidations = Schema.Schema.Type<typeof PaymentValidationsSchema>

export const ShopperTaxInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    taxCountryCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
    }),
    taxIdentificationNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The shopper’s tax identification number.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['taxCountryCode', 'taxIdentificationNumber'].includes(key)),
  ),
)

export type ShopperTaxInfo = Schema.Schema.Type<typeof ShopperTaxInfoSchema>

export const SurchargeSchema = Schema.StructWithRest(
  Schema.Struct({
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
          'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type Surcharge = Schema.Schema.Type<typeof SurchargeSchema>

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
    authenticationData: Schema.optionalKey(
      AuthenticationDataSchema.annotate({ description: 'Data for 3DS authentication.' }),
    ),
    bankAccount: Schema.optionalKey(
      CheckoutBankAccountSchema.annotate({
        description:
          'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
      }),
    ),
    billingAddress: Schema.optionalKey(
      BillingAddressSchema.annotate({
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
          'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
      }),
    ),
    channel: Schema.optionalKey(
      Schema.Literals(['iOS', 'Android', 'Web']).annotate({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    checkoutAttemptId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    company: Schema.optionalKey(
      CompanySchema.annotate({ description: 'Information regarding the company.' }),
    ),
    conversionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Conversion ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
        jsonSchemaDeprecated: true,
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    deliverAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      DeliveryAddressSchema.annotate({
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
        jsonSchemaDeprecated: true,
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
    enableOneClick: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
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
    fundOrigin: Schema.optionalKey(
      FundOriginSchema.annotate({ description: 'The person or entity funding the money.' }),
    ),
    fundRecipient: Schema.optionalKey(
      FundRecipientSchema.annotate({ description: 'the person or entity receiving the money' }),
    ),
    industryUsage: Schema.optionalKey(
      Schema.Literals(['delayedCharge', 'installment', 'noShow']).annotate({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      }),
    ),
    installments: Schema.optionalKey(
      InstallmentsSchema.annotate({
        description:
          'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemSchema).annotate({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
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
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description:
          'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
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
    opi: Schema.optionalKey(
      OpiRequestSchema.annotate({
        description: 'Configuration for Oracle Payment Interface (OPI) integrations.',
      }),
    ),
    order: Schema.optionalKey(
      EncryptedOrderDataSchema.annotate({
        description: 'The order information required for partial payments.',
      }),
    ),
    orderReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    origin: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: Schema.Union([
      (() => {
        const M0 = AchDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literals(['ach', 'ach_plaid']) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AffirmDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('affirm') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AfterpayDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'afterpay_default',
            'afterpaytouch',
            'afterpaytouch_US',
            'afterpaytouch_pos',
            'clearpay',
            'afterpay_b2b',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AlmaDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('alma') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AmazonPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('amazonpay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AncvDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('ancv') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AndroidPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('androidpay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = ApplePayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('applepay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = AuPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('aupay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = BacsDirectDebitDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('directdebit_GB') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = BillDeskDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literals(['billdesk_online', 'billdesk_wallet']) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = BlikDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('blik') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CardDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'bcmc',
            'scheme',
            'networkToken',
            'altId',
            'giftcard',
            'alliancedata',
            'card',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CashAppDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('cashapp') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CellulantDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('cellulant') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DBaraiDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('dbarai') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DirectDebitAuDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('directdebit_AU') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DokuDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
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
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DragonpayDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'dragonpay_ebanking',
            'dragonpay_otc_banking',
            'dragonpay_otc_non_banking',
            'dragonpay_otc_philippines',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EBankingFinlandDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('ebanking_FI') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EcontextVoucherDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'econtext_seven_eleven',
            'econtext_online',
            'econtext',
            'econtext_stores',
            'econtext_atm',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EftDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('eft_directdebit_CA') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = ExternalTokenDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('externalToken') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = FastlaneDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('fastlane') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = GenericIssuerPaymentMethodDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'onlineBanking_PL',
            'eps',
            'onlineBanking_SK',
            'onlineBanking_CZ',
            'onlinebanking_IN',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = GooglePayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('googlepay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = IdealDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('ideal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = KlarnaDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'klarna',
            'klarnapayments',
            'klarnapayments_account',
            'klarnapayments_b2b',
            'klarna_paynow',
            'klarna_account',
            'klarna_b2b',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = KlarnaNetworkDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('klarna_network') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = MasterpassDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('masterpass') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = MbwayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('mbway') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = MobilePayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('mobilepay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = MolPayDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'molpay_ebanking_fpx_MY',
            'molpay_ebanking_TH',
            'molpay_krungsribank',
            'molpay_krungthaibank',
            'molpay_siamcommercialbank',
            'molpay_bangkokbank',
            'molpay_kbank',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = OpenInvoiceDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals(['openinvoice', 'afterpay_directdebit', 'atome_pos']),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayByBankAISDirectDebitDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paybybank_AIS_DD') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayByBankCADirectDebitDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paybybank_ca') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayByBankDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paybybank') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayPalDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paypal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paypay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayToDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('payto') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayUUpiDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('payu_IN_upi') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayWithGoogleDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paywithgoogle') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PaymentDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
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
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PixDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('pix') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PixPayByBankDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('paybybank_pix') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PseDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('pse_payulatam') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = RakutenPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('rakutenpay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = RatepayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literals(['ratepay', 'ratepay_directdebit']) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = RivertyDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
            'riverty_account',
            'riverty',
            'riverty_installments',
            'sepadirectdebit_riverty',
          ]),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SamsungPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('samsungpay') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SepaDirectDebitDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals(['sepadirectdebit', 'sepadirectdebit_amazonpay']),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = StoredPaymentMethodDetailsSchema
        const M1 = Schema.Struct({
          type: Schema.Literals([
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
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = TwintDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('twint') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpiCollectDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('upi_collect') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpiIntentDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('upi_intent') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpiQrDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('upi_qr') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = VippsDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('vipps') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = VisaCheckoutDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('visacheckout') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = WeChatPayDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literals(['wechatpay', 'wechatpay_pos']) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = WeChatPayMiniProgramDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literal('wechatpayMiniProgram') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = ZipDetailsSchema
        const M1 = Schema.Struct({ type: Schema.Literals(['zip', 'zip_pos']) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'The type and required details of a payment method to use.' }),
    paymentValidations: Schema.optionalKey(
      PaymentValidationsSchema.annotate({
        description: 'The object that you can use to enable payment validations for a transaction.',
      }),
    ),
    platformChargebackLogic: Schema.optionalKey(
      PlatformChargebackLogicSchema.annotate({
        description:
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
      }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Schema.optionalKey(
      Schema.Literals(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile']).annotate({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    ),
    redirectFromIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
    }),
    returnUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8000, {
        expected: 'a string of at most 8000 characters',
      }),
    ).annotate({
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n\nWe strongly recommend that you use a maximum of 1024 characters.\n\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Schema.optionalKey(
      RiskDataSchema.annotate({
        description:
          'Contains risk data, such as client-side data, used to identify risk for a transaction.',
      }),
    ),
    sessionValidity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperConversionId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
    ),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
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
      ShopperNameSchema.annotate({ description: "The shopper's full name." }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    shopperStatement: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    shopperTaxInfo: Schema.optionalKey(
      ShopperTaxInfoSchema.annotate({
        description: 'The tax info of the shopper',
        jsonSchemaDeprecated: true,
      }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The shopper's social security number." }),
    ),
    splits: Schema.optionalKey(
      Schema.Array(SplitSchema).annotate({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storePaymentMethod: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    subMerchants: Schema.optionalKey(
      Schema.Array(SubMerchantInfoSchema).annotate({
        description:
          'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
      }),
    ),
    surcharge: Schema.optionalKey(
      SurchargeSchema.annotate({
        description:
          'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
      }),
    ),
    telephoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    thirdPartyTokenRedundancyInfo: Schema.optionalKey(
      ThirdPartyTokenRedundancyInfoSchema.annotate({
        description:
          'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
      }),
    ),
    threeDS2RequestData: Schema.optionalKey(
      ThreeDS2RequestFieldsSchema.annotate({
        description:
          'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
      }),
    ),
    threeDSAuthenticationOnly: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      jsonSchemaDeprecated: true,
    }),
    trustedShopper: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountInfo',
        'additionalAmount',
        'additionalData',
        'amount',
        'applicationInfo',
        'authenticationData',
        'bankAccount',
        'billingAddress',
        'browserInfo',
        'captureDelayHours',
        'channel',
        'checkoutAttemptId',
        'company',
        'conversionId',
        'countryCode',
        'dateOfBirth',
        'dccQuote',
        'deliverAt',
        'deliveryAddress',
        'deliveryDate',
        'deviceFingerprint',
        'enableOneClick',
        'enablePayOut',
        'enableRecurring',
        'enhancedSchemeData',
        'entityType',
        'fraudOffset',
        'fundOrigin',
        'fundRecipient',
        'industryUsage',
        'installments',
        'lineItems',
        'localizedShopperStatement',
        'mandate',
        'mcc',
        'merchantAccount',
        'merchantOrderReference',
        'merchantRiskIndicator',
        'metadata',
        'mpiData',
        'opi',
        'order',
        'orderReference',
        'origin',
        'paymentMethod',
        'paymentValidations',
        'platformChargebackLogic',
        'recurringExpiry',
        'recurringFrequency',
        'recurringProcessingModel',
        'redirectFromIssuerMethod',
        'redirectToIssuerMethod',
        'reference',
        'returnUrl',
        'riskData',
        'sessionValidity',
        'shopperConversionId',
        'shopperEmail',
        'shopperIP',
        'shopperInteraction',
        'shopperLocale',
        'shopperName',
        'shopperReference',
        'shopperStatement',
        'shopperTaxInfo',
        'socialSecurityNumber',
        'splits',
        'store',
        'storePaymentMethod',
        'subMerchants',
        'surcharge',
        'telephoneNumber',
        'thirdPartyTokenRedundancyInfo',
        'threeDS2RequestData',
        'threeDSAuthenticationOnly',
        'trustedShopper',
      ].includes(key),
    ),
  ),
)

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const PaymentReversalRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the reversal request. Maximum length: 80 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['applicationInfo', 'enhancedSchemeData', 'merchantAccount', 'reference'].includes(key),
    ),
  ),
)

export type PaymentReversalRequest = Schema.Schema.Type<typeof PaymentReversalRequestSchema>

export const PaymentReversalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Schema.String.annotate({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
    }),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the reversal request.",
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the reversal request.' }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantAccount', 'paymentPspReference', 'pspReference', 'reference', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type PaymentReversalResponse = Schema.Schema.Type<typeof PaymentReversalResponseSchema>

export const TaxTotalSchema = Schema.StructWithRest(
  Schema.Struct({ amount: Schema.optionalKey(AmountSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['amount'].includes(key))))

export type TaxTotal = Schema.Schema.Type<typeof TaxTotalSchema>

export const PaypalUpdateOrderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The updated final payment amount. This amount is the item total plus the shipping costs of the selected `deliveryMethod`.',
      }),
    ),
    deliveryAddress: Schema.optionalKey(
      DeliveryAddressSchema.annotate({ description: 'The delivery address for this order.' }),
    ),
    deliveryMethods: Schema.optionalKey(
      Schema.Array(DeliveryMethodSchema).annotate({
        description: 'The list of new delivery methods and the cost of each.',
      }),
    ),
    discountAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The discount amount for this order.' }),
    ),
    paymentData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The original `pspReference` from the `/payments` response.',
      }),
    ),
    sessionId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The original `sessionId` from the `/sessions` response.',
      }),
    ),
    shippingAmount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The shipping amount for this order.' }),
    ),
    taxTotal: Schema.optionalKey(
      TaxTotalSchema.annotate({ description: 'Total tax amount from the order. ' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'deliveryAddress',
        'deliveryMethods',
        'discountAmount',
        'paymentData',
        'pspReference',
        'sessionId',
        'shippingAmount',
        'taxTotal',
      ].includes(key),
    ),
  ),
)

export type PaypalUpdateOrderRequest = Schema.Schema.Type<typeof PaypalUpdateOrderRequestSchema>

export const PaypalUpdateOrderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentData: Schema.String.annotate({ description: 'The updated paymentData.' }),
    status: Schema.Literals(['error', 'success']).annotate({
      description:
        'The status of the request. This indicates whether the order was successfully updated with PayPal.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['paymentData', 'status'].includes(key)),
  ),
)

export type PaypalUpdateOrderResponse = Schema.Schema.Type<typeof PaypalUpdateOrderResponseSchema>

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additionalData', 'errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SessionResultResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'A unique identifier of the session.' }),
    ),
    payments: Schema.optionalKey(
      Schema.Array(PaymentSchema).annotate({
        description: 'A list of all authorised payments done for this session.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'active',
        'canceled',
        'completed',
        'expired',
        'paymentPending',
        'refused',
      ]).annotate({
        description:
          "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additionalData', 'id', 'payments', 'reference', 'status'].includes(key),
    ),
  ),
)

export type SessionResultResponse = Schema.Schema.Type<typeof SessionResultResponseSchema>

export const StandalonePaymentCancelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicationInfo: Schema.optionalKey(
      ApplicationInfoSchema.annotate({
        description:
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
      }),
    ),
    enhancedSchemeData: Schema.optionalKey(
      EnhancedSchemeDataSchema.annotate({
        description:
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: Schema.String.annotate({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'applicationInfo',
        'enhancedSchemeData',
        'merchantAccount',
        'paymentReference',
        'reference',
      ].includes(key),
    ),
  ),
)

export type StandalonePaymentCancelRequest = Schema.Schema.Type<
  typeof StandalonePaymentCancelRequestSchema
>

export const StandalonePaymentCancelResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: Schema.String.annotate({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
    }),
    pspReference: Schema.String.annotate({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the cancel request.' }),
    ),
    status: Schema.Literal('received').annotate({
      description: 'The status of your request. This will always have the value **received**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['merchantAccount', 'paymentReference', 'pspReference', 'reference', 'status'].includes(key),
    ),
  ),
)

export type StandalonePaymentCancelResponse = Schema.Schema.Type<
  typeof StandalonePaymentCancelResponseSchema
>

export const StoredPaymentMethodRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    opi: Schema.optionalKey(
      OpiRequestSchema.annotate({
        description: 'Configuration for Oracle Payment Interface (OPI) integrations.',
      }),
    ),
    paymentMethod: PaymentMethodToStoreSchema.annotate({
      description: 'Contains the information required to store a payment method.',
    }),
    recurringProcessingModel: Schema.Literals([
      'CardOnFile',
      'Subscription',
      'UnscheduledCardOnFile',
    ]).annotate({
      description:
        "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
    }),
    shopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
      }),
    ),
    shopperIP: Schema.optionalKey(
      Schema.String.annotate({ description: 'The IP address of a shopper.' }),
    ),
    shopperReference: Schema.String.annotate({
      description: 'A unique identifier for the shopper (for example, user ID or account ID).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'merchantAccount',
        'opi',
        'paymentMethod',
        'recurringProcessingModel',
        'shopperEmail',
        'shopperIP',
        'shopperReference',
      ].includes(key),
    ),
  ),
)

export type StoredPaymentMethodRequest = Schema.Schema.Type<typeof StoredPaymentMethodRequestSchema>

export const UpdatePaymentLinkRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literal('expired').annotate({
      description: 'Status of the payment link. Possible values:\n* **expired**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type UpdatePaymentLinkRequest = Schema.Schema.Type<typeof UpdatePaymentLinkRequestSchema>

export const UtilityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    originDomains: Schema.Array(Schema.String).annotate({
      description: 'The list of origin domains, for which origin keys are requested.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['originDomains'].includes(key))),
)

export type UtilityRequest = Schema.Schema.Type<typeof UtilityRequestSchema>

export const UtilityResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    originKeys: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['originKeys'].includes(key))),
)

export type UtilityResponse = Schema.Schema.Type<typeof UtilityResponseSchema>

export const CheckoutErrorResponseEntitySchema = Schema.Struct({
  errorCode: Schema.String,
  errorType: Schema.String,
  message: Schema.String,
  pspReference: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type CheckoutErrorResponseEntity = Schema.Schema.Type<
  typeof CheckoutErrorResponseEntitySchema
>

export const ShopperIdPaymentMethodSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.isPattern(/payTo|upi_collect/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type ShopperIdPaymentMethod = Schema.Schema.Type<typeof ShopperIdPaymentMethodSchema>

export const PayToPaymentMethodSchema = (() => {
  const M0 = ShopperIdPaymentMethodSchema
  const M1 = Schema.Struct({
    shopperReference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PayToPaymentMethod = Schema.Schema.Type<typeof PayToPaymentMethodSchema>

export const ResultSchema = Schema.Literals(['VALID', 'INVALID', 'UNKNOWN', 'NOT_REQUIRED'])

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const UPIPaymentMethodSchema = (() => {
  const M0 = ShopperIdPaymentMethodSchema
  const M1 = Schema.Struct({
    virtualPaymentAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UPIPaymentMethod = Schema.Schema.Type<typeof UPIPaymentMethodSchema>

export const ValidateShopperIdRequestSchema = Schema.Struct({
  merchantAccount: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({
    description: 'The merchant account identifier, with which you want to process the transaction.',
  }),
  paymentMethod: ShopperIdPaymentMethodSchema.annotate({ description: 'paymentMethod' }),
  shopperEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ),
  ),
  shopperIP: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  shopperReference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
})

export type ValidateShopperIdRequest = Schema.Schema.Type<typeof ValidateShopperIdRequestSchema>

export const ValidateShopperIdResponseSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for the result.' })),
  result: Schema.optionalKey(
    ResultSchema.annotate({ description: 'Result of the validation. Ex: valid, invalid, unknown' }),
  ),
})

export type ValidateShopperIdResponse = Schema.Schema.Type<typeof ValidateShopperIdResponseSchema>

export const IdempotencyKeyParamsSchema = Schema.String

export const IdempotencyKeyHeaderSchema = Schema.String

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

export const postApplePaySessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ApplePaySessionRequestSchema),
  response: Schema.toStandardSchemaV1(ApplePaySessionResponseSchema),
})

export const postCancelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(StandalonePaymentCancelRequestSchema),
  response: Schema.toStandardSchemaV1(StandalonePaymentCancelResponseSchema),
})

export const postCardDetailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CardDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(CardDetailsResponseSchema),
})

export const postDonationCampaignsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DonationCampaignsRequestSchema),
  response: Schema.toStandardSchemaV1(DonationCampaignsResponseSchema),
})

export const postDonationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DonationPaymentRequestSchema),
  response: Schema.toStandardSchemaV1(DonationPaymentResponseSchema),
})

export const postForwardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CheckoutForwardRequestSchema),
  response: Schema.toStandardSchemaV1(CheckoutForwardResponseSchema),
})

export const postOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(CreateOrderResponseSchema),
})

export const postOrdersCancelHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CancelOrderRequestSchema),
  response: Schema.toStandardSchemaV1(CancelOrderResponseSchema),
})

export const postOriginKeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UtilityRequestSchema),
  response: Schema.toStandardSchemaV1(UtilityResponseSchema),
})

export const postPaymentLinksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentLinkRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const getPaymentLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const patchPaymentLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdatePaymentLinkRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const postPaymentMethodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentMethodsRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodsResponseSchema),
})

export const postPaymentMethodsBalanceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BalanceCheckRequestSchema),
  response: Schema.toStandardSchemaV1(BalanceCheckResponseSchema),
})

export const postPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const postPaymentsDetailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentDetailsResponseSchema),
})

export const postPaymentsPaymentPspReferenceAmountUpdatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentAmountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentAmountUpdateResponseSchema),
})

export const postPaymentsPaymentPspReferenceCancelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentCancelRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentCancelResponseSchema),
})

export const postPaymentsPaymentPspReferenceCapturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentCaptureRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentCaptureResponseSchema),
})

export const postPaymentsPaymentPspReferenceRefundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRefundRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentRefundResponseSchema),
})

export const postPaymentsPaymentPspReferenceReversalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentReversalRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentReversalResponseSchema),
})

export const postPaypalUpdateOrderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaypalUpdateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(PaypalUpdateOrderResponseSchema),
})

export const postSessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateCheckoutSessionRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCheckoutSessionResponseSchema),
})

export const getSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionResult: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionResultResponseSchema),
})

export const getStoredPaymentMethodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      shopperReference: Schema.optionalKey(Schema.String),
      merchantAccount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStoredPaymentMethodsResponseSchema),
})

export const postStoredPaymentMethodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(StoredPaymentMethodRequestSchema),
  response: Schema.toStandardSchemaV1(StoredPaymentMethodResourceSchema),
})

export const deleteStoredPaymentMethodsStoredPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ storedPaymentMethodId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ shopperReference: Schema.String, merchantAccount: Schema.String }),
  ),
})

export const postValidateShopperIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidateShopperIdRequestSchema),
  response: Schema.toStandardSchemaV1(ValidateShopperIdResponseSchema),
})
