import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountInfoSchema = Type.Object(
  {
    accountAgeIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('notApplicable'),
          Type.Literal('thisTransaction'),
          Type.Literal('lessThan30Days'),
          Type.Literal('from30To60Days'),
          Type.Literal('moreThan60Days'),
        ],
        {
          description:
            "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        },
      ),
    ),
    accountChangeDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Date when the shopper's account was last changed.",
      }),
    ),
    accountChangeIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('thisTransaction'),
          Type.Literal('lessThan30Days'),
          Type.Literal('from30To60Days'),
          Type.Literal('moreThan60Days'),
        ],
        {
          description:
            "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        },
      ),
    ),
    accountCreationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Date when the shopper's account was created.",
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('notApplicable'), Type.Literal('credit'), Type.Literal('debit')], {
        description:
          'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
      }),
    ),
    addCardAttemptsDay: Type.Optional(
      Type.Integer({
        description:
          'Number of attempts the shopper tried to add a card to their account in the last day.',
      }),
    ),
    deliveryAddressUsageDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the selected delivery address was first used.',
      }),
    ),
    deliveryAddressUsageIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('thisTransaction'),
          Type.Literal('lessThan30Days'),
          Type.Literal('from30To60Days'),
          Type.Literal('moreThan60Days'),
        ],
        {
          description:
            'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
        },
      ),
    ),
    homePhone: Type.Optional(
      Type.String({
        description: "Shopper's home phone number (including the country code).",
        deprecated: true,
      }),
    ),
    mobilePhone: Type.Optional(
      Type.String({
        description: "Shopper's mobile phone number (including the country code).",
        deprecated: true,
      }),
    ),
    passwordChangeDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the shopper last changed their password.',
      }),
    ),
    passwordChangeIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('notApplicable'),
          Type.Literal('thisTransaction'),
          Type.Literal('lessThan30Days'),
          Type.Literal('from30To60Days'),
          Type.Literal('moreThan60Days'),
        ],
        {
          description:
            'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
        },
      ),
    ),
    pastTransactionsDay: Type.Optional(
      Type.Integer({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
      }),
    ),
    pastTransactionsYear: Type.Optional(
      Type.Integer({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past year.',
      }),
    ),
    paymentAccountAge: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Date this payment method was added to the shopper's account.",
      }),
    ),
    paymentAccountIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('notApplicable'),
          Type.Literal('thisTransaction'),
          Type.Literal('lessThan30Days'),
          Type.Literal('from30To60Days'),
          Type.Literal('moreThan60Days'),
        ],
        {
          description:
            "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        },
      ),
    ),
    purchasesLast6Months: Type.Optional(
      Type.Integer({ description: 'Number of successful purchases in the last six months.' }),
    ),
    suspiciousActivity: Type.Optional(
      Type.Boolean({ description: 'Whether suspicious activity was recorded on this account.' }),
    ),
    workPhone: Type.Optional(
      Type.String({
        description: "Shopper's work phone number (including the country code).",
        deprecated: true,
      }),
    ),
  },
  { ref: 'AccountInfo', additionalProperties: false },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const AcctInfoSchema = Type.Object(
  {
    chAccAgeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
        ],
        {
          description:
            'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        },
      ),
    ),
    chAccChange: Type.Optional(
      Type.String({
        description:
          'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccChangeInd: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02'), Type.Literal('03'), Type.Literal('04')], {
        description:
          'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      }),
    ),
    chAccPwChange: Type.Optional(
      Type.String({
        description:
          'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccPwChangeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
        ],
        {
          description:
            'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        },
      ),
    ),
    chAccString: Type.Optional(
      Type.String({
        description:
          'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    nbPurchaseAccount: Type.Optional(
      Type.String({
        description:
          'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
      }),
    ),
    paymentAccAge: Type.Optional(
      Type.String({
        description:
          'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    paymentAccInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
        ],
        {
          description:
            'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        },
      ),
    ),
    provisionAttemptsDay: Type.Optional(
      Type.String({
        description: 'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
      }),
    ),
    shipAddressUsage: Type.Optional(
      Type.String({
        description:
          'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    shipAddressUsageInd: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02'), Type.Literal('03'), Type.Literal('04')], {
        description:
          'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      }),
    ),
    shipNameIndicator: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02')], {
        description:
          'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
      }),
    ),
    suspiciousAccActivity: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02')], {
        description:
          'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
      }),
    ),
    txnActivityDay: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
      }),
    ),
    txnActivityYear: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
      }),
    ),
  },
  { ref: 'AcctInfo', additionalProperties: false },
)

export type AcctInfo = Static<typeof AcctInfoSchema>

export const AchDetailsSchema = Type.Object(
  {
    accountHolderType: Type.Optional(
      Type.Union([Type.Literal('business'), Type.Literal('personal')], {
        description: 'The account holder type (personal or business).',
      }),
    ),
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankAccountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('balance'),
          Type.Literal('checking'),
          Type.Literal('deposit'),
          Type.Literal('general'),
          Type.Literal('other'),
          Type.Literal('payment'),
          Type.Literal('savings'),
        ],
        { description: 'The bank account type (checking, savings...).' },
      ),
    ),
    bankLocationId: Type.Optional(
      Type.String({
        description:
          'The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    encryptedBankAccountNumber: Type.Optional(
      Type.String({
        description: 'Encrypted bank account number. The bank account number (without separators).',
      }),
    ),
    encryptedBankLocationId: Type.Optional(
      Type.String({
        description:
          'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('ach'), Type.Literal('ach_plaid')], {
        description: '**ach**',
        default: 'ach',
      }),
    ),
  },
  { ref: 'AchDetails', additionalProperties: false },
)

export type AchDetails = Static<typeof AchDetailsSchema>

export const AdditionalData3DSecureSchema = Type.Object(
  {
    allow3DS2: Type.Optional(
      Type.String({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
        deprecated: true,
      }),
    ),
    challengeWindowSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
        ],
        {
          description:
            'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        },
      ),
    ),
    executeThreeD: Type.Optional(
      Type.String({
        description:
          "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
        deprecated: true,
      }),
    ),
    mpiImplementationType: Type.Optional(
      Type.String({
        description: 'In case of Secure+, this field must be set to **CUPSecurePlus**.',
      }),
    ),
    scaExemption: Type.Optional(
      Type.String({
        description:
          'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    threeDSVersion: Type.Optional(
      Type.String({
        description:
          "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
      }),
    ),
  },
  { ref: 'AdditionalData3DSecure', additionalProperties: false },
)

export type AdditionalData3DSecure = Static<typeof AdditionalData3DSecureSchema>

export const AdditionalDataAirlineSchema = Type.Object(
  {
    'airline.agency_invoice_number': Type.Optional(
      Type.String({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
      }),
    ),
    'airline.agency_plan_name': Type.Optional(
      Type.String({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.airline_code': Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.airline_designator_code': Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.boarding_fee': Type.Optional(
      Type.String({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
      }),
    ),
    'airline.computerized_reservation_system': Type.Optional(
      Type.String({
        description:
          'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
      }),
    ),
    'airline.customer_reference_number': Type.Optional(
      Type.String({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
      }),
    ),
    'airline.document_type': Type.Optional(
      Type.String({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.flight_date': Type.Optional(
      Type.String({
        description:
          'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.issue_date': Type.Optional(
      Type.String({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
      }),
    ),
    'airline.leg.carrier_code': Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.class_of_travel': Type.Optional(
      Type.String({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.date_of_travel': Type.Optional(
      Type.String({
        description:
          '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.leg.depart_airport': Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.depart_tax': Type.Optional(
      Type.String({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.destination_code': Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.fare_base_code': Type.Optional(
      Type.String({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.flight_number': Type.Optional(
      Type.String({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.stop_over_code': Type.Optional(
      Type.String({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
      }),
    ),
    'airline.passenger.date_of_birth': Type.Optional(
      Type.String({
        description:
          "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
      }),
    ),
    'airline.passenger.first_name': Type.Optional(
      Type.String({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.last_name': Type.Optional(
      Type.String({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.phone_number': Type.Optional(
      Type.String({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
      }),
    ),
    'airline.passenger.traveller_type': Type.Optional(
      Type.String({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
      }),
    ),
    'airline.passenger_name': Type.String({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
    }),
    'airline.ticket_issue_address': Type.Optional(
      Type.String({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.ticket_number': Type.Optional(
      Type.String({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
      }),
    ),
    'airline.travel_agency_code': Type.Optional(
      Type.String({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.travel_agency_name': Type.Optional(
      Type.String({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
  },
  { ref: 'AdditionalDataAirline', additionalProperties: false },
)

export type AdditionalDataAirline = Static<typeof AdditionalDataAirlineSchema>

export const AdditionalDataCarRentalSchema = Type.Object(
  {
    'carRental.checkOutDate': Type.Optional(
      Type.String({ description: 'The pick-up date.\n* Date format: `yyyyMMdd`' }),
    ),
    'carRental.customerServiceTollFreeNumber': Type.Optional(
      Type.String({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
      }),
    ),
    'carRental.daysRented': Type.Optional(
      Type.String({
        description:
          'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
      }),
    ),
    'carRental.fuelCharges': Type.Optional(
      Type.String({
        description:
          'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
      }),
    ),
    'carRental.insuranceCharges': Type.Optional(
      Type.String({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCity': Type.Optional(
      Type.String({
        description:
          'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCountry': Type.Optional(
      Type.String({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.locationStateProvince': Type.Optional(
      Type.String({
        description:
          'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.noShowIndicator': Type.Optional(
      Type.String({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
      }),
    ),
    'carRental.oneWayDropOffCharges': Type.Optional(
      Type.String({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
      }),
    ),
    'carRental.rate': Type.Optional(
      Type.String({
        description:
          'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
      }),
    ),
    'carRental.rateIndicator': Type.Optional(
      Type.String({
        description:
          'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
      }),
    ),
    'carRental.rentalAgreementNumber': Type.Optional(
      Type.String({
        description:
          'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.rentalClassId': Type.Optional(
      Type.String({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.renterName': Type.Optional(
      Type.String({
        description:
          'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCity': Type.Optional(
      Type.String({
        description:
          'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCountry': Type.Optional(
      Type.String({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.returnDate': Type.Optional(
      Type.String({
        description:
          'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
      }),
    ),
    'carRental.returnLocationId': Type.Optional(
      Type.String({
        description:
          'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnStateProvince': Type.Optional(
      Type.String({
        description:
          'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.taxExemptIndicator': Type.Optional(
      Type.String({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
      }),
    ),
    'travelEntertainmentAuthData.duration': Type.Optional(
      Type.String({
        description:
          'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
      }),
    ),
    'travelEntertainmentAuthData.market': Type.Optional(
      Type.String({
        description:
          "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
      }),
    ),
  },
  { ref: 'AdditionalDataCarRental', additionalProperties: false },
)

export type AdditionalDataCarRental = Static<typeof AdditionalDataCarRentalSchema>

export const AdditionalDataCommonSchema = Type.Object(
  {
    RequestedTestAcquirerResponseCode: Type.Optional(
      Type.String({
        description:
          'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
      }),
    ),
    RequestedTestErrorResponseCode: Type.Optional(
      Type.String({
        description:
          "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
      }),
    ),
    allowPartialAuth: Type.Optional(
      Type.String({
        description:
          'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
      }),
    ),
    authorisationType: Type.Optional(
      Type.String({
        description:
          'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
      }),
    ),
    autoRescue: Type.Optional(
      Type.String({
        description:
          'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
      }),
    ),
    customRoutingFlag: Type.Optional(
      Type.String({
        description:
          "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    industryUsage: Type.Optional(
      Type.Union([Type.Literal('NoShow'), Type.Literal('DelayedCharge')], {
        description:
          'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
      }),
    ),
    manualCapture: Type.Optional(
      Type.String({
        description:
          'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
      }),
    ),
    maxDaysToRescue: Type.Optional(
      Type.String({
        description:
          'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
      }),
    ),
    networkTxReference: Type.Optional(
      Type.String({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
    overwriteBrand: Type.Optional(
      Type.String({
        description:
          'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
      }),
    ),
    subMerchantCity: Type.Optional(
      Type.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
      }),
    ),
    subMerchantCountry: Type.Optional(
      Type.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
      }),
    ),
    subMerchantEmail: Type.Optional(
      Type.String({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    subMerchantID: Type.Optional(
      Type.String({
        description:
          'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
      }),
    ),
    subMerchantName: Type.Optional(
      Type.String({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
      }),
    ),
    subMerchantPhoneNumber: Type.Optional(
      Type.String({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
      }),
    ),
    subMerchantPostalCode: Type.Optional(
      Type.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
      }),
    ),
    subMerchantState: Type.Optional(
      Type.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
      }),
    ),
    subMerchantStreet: Type.Optional(
      Type.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
      }),
    ),
    subMerchantTaxId: Type.Optional(
      Type.String({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
      }),
    ),
    transactionLinkId: Type.Optional(
      Type.String({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
  },
  { ref: 'AdditionalDataCommon', additionalProperties: false },
)

export type AdditionalDataCommon = Static<typeof AdditionalDataCommonSchema>

export const AdditionalDataLodgingSchema = Type.Object(
  {
    'lodging.SpecialProgramCode': Type.Optional(
      Type.String({
        description:
          'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
      }),
    ),
    'lodging.checkInDate': Type.Optional(
      Type.String({
        description:
          'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.checkOutDate': Type.Optional(
      Type.String({
        description:
          'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.customerServiceTollFreeNumber': Type.Optional(
      Type.String({
        description:
          'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
      }),
    ),
    'lodging.fireSafetyActIndicator': Type.Optional(
      Type.String({
        description:
          "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
      }),
    ),
    'lodging.folioCashAdvances': Type.Optional(
      Type.String({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.folioNumber': Type.Optional(
      Type.String({
        description:
          'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
      }),
    ),
    'lodging.foodBeverageCharges': Type.Optional(
      Type.String({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.noShowIndicator': Type.Optional(
      Type.String({
        description:
          "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
      }),
    ),
    'lodging.prepaidExpenses': Type.Optional(
      Type.String({
        description:
          'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.propertyPhoneNumber': Type.Optional(
      Type.String({
        description:
          "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
      }),
    ),
    'lodging.room1.numberOfNights': Type.Optional(
      Type.String({
        description:
          'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
      }),
    ),
    'lodging.room1.rate': Type.Optional(
      Type.String({
        description:
          'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalRoomTax': Type.Optional(
      Type.String({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalTax': Type.Optional(
      Type.String({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'travelEntertainmentAuthData.duration': Type.Optional(
      Type.String({
        description:
          'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
      }),
    ),
    'travelEntertainmentAuthData.market': Type.Optional(
      Type.String({
        description:
          "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
      }),
    ),
  },
  { ref: 'AdditionalDataLodging', additionalProperties: false },
)

export type AdditionalDataLodging = Static<typeof AdditionalDataLodgingSchema>

export const AdditionalDataOpenInvoiceSchema = Type.Object(
  {
    'openinvoicedata.merchantData': Type.Optional(
      Type.String({
        description:
          "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
      }),
    ),
    'openinvoicedata.numberOfLines': Type.Optional(
      Type.String({
        description:
          'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
      }),
    ),
    'openinvoicedata.recipientFirstName': Type.Optional(
      Type.String({
        description:
          'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedata.recipientLastName': Type.Optional(
      Type.String({
        description:
          'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedataLine[itemNr].currencyCode': Type.Optional(
      Type.String({ description: 'The three-character ISO currency code.' }),
    ),
    'openinvoicedataLine[itemNr].description': Type.Optional(
      Type.String({ description: 'A text description of the product the invoice line refers to.' }),
    ),
    'openinvoicedataLine[itemNr].itemAmount': Type.Optional(
      Type.String({
        description:
          'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemId': Type.Optional(
      Type.String({
        description:
          'A unique id for this item. Required for RatePay if the description of each item is not unique.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatAmount': Type.Optional(
      Type.String({
        description: 'The VAT due for one item in the invoice line, represented in minor units.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatPercentage': Type.Optional(
      Type.String({
        description:
          'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
      }),
    ),
    'openinvoicedataLine[itemNr].numberOfItems': Type.Optional(
      Type.String({ description: 'The number of units purchased of a specific product.' }),
    ),
    'openinvoicedataLine[itemNr].returnShippingCompany': Type.Optional(
      Type.String({
        description: 'Name of the shipping company handling the the return shipment.',
      }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingNumber': Type.Optional(
      Type.String({ description: 'The tracking number for the return of the shipment.' }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingUri': Type.Optional(
      Type.String({
        description: 'URI where the customer can track the return of their shipment.',
      }),
    ),
    'openinvoicedataLine[itemNr].shippingCompany': Type.Optional(
      Type.String({ description: 'Name of the shipping company handling the delivery.' }),
    ),
    'openinvoicedataLine[itemNr].shippingMethod': Type.Optional(
      Type.String({ description: 'Shipping method.' }),
    ),
    'openinvoicedataLine[itemNr].trackingNumber': Type.Optional(
      Type.String({ description: 'The tracking number for the shipment.' }),
    ),
    'openinvoicedataLine[itemNr].trackingUri': Type.Optional(
      Type.String({ description: 'URI where the customer can track their shipment.' }),
    ),
  },
  { ref: 'AdditionalDataOpenInvoice', additionalProperties: false },
)

export type AdditionalDataOpenInvoice = Static<typeof AdditionalDataOpenInvoiceSchema>

export const AdditionalDataOpiSchema = Type.Object(
  {
    'opi.includeTransToken': Type.Optional(
      Type.String({
        description:
          'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  },
  { ref: 'AdditionalDataOpi', additionalProperties: false },
)

export type AdditionalDataOpi = Static<typeof AdditionalDataOpiSchema>

export const AdditionalDataRatepaySchema = Type.Object(
  {
    'ratepay.installmentAmount': Type.Optional(
      Type.String({ description: 'Amount the customer has to pay each month.' }),
    ),
    'ratepay.interestRate': Type.Optional(
      Type.String({ description: 'Interest rate of this installment.' }),
    ),
    'ratepay.lastInstallmentAmount': Type.Optional(
      Type.String({ description: 'Amount of the last installment.' }),
    ),
    'ratepay.paymentFirstday': Type.Optional(
      Type.String({ description: 'Calendar day of the first payment.' }),
    ),
    'ratepaydata.deliveryDate': Type.Optional(
      Type.String({ description: 'Date the merchant delivered the goods to the customer.' }),
    ),
    'ratepaydata.dueDate': Type.Optional(
      Type.String({ description: 'Date by which the customer must settle the payment.' }),
    ),
    'ratepaydata.invoiceDate': Type.Optional(
      Type.String({
        description:
          'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
      }),
    ),
    'ratepaydata.invoiceId': Type.Optional(
      Type.String({
        description: 'Identification name or number for the invoice, defined by the merchant.',
      }),
    ),
  },
  { ref: 'AdditionalDataRatepay', additionalProperties: false },
)

export type AdditionalDataRatepay = Static<typeof AdditionalDataRatepaySchema>

export const AdditionalDataRetrySchema = Type.Object(
  {
    'retry.chainAttemptNumber': Type.Optional(
      Type.String({
        description:
          'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.orderAttemptNumber': Type.Optional(
      Type.String({
        description:
          'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.skipRetry': Type.Optional(
      Type.String({
        description:
          'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
  },
  { ref: 'AdditionalDataRetry', additionalProperties: false },
)

export type AdditionalDataRetry = Static<typeof AdditionalDataRetrySchema>

export const AdditionalDataRiskSchema = Type.Object(
  {
    'riskdata.[customFieldName]': Type.Optional(
      Type.String({
        description:
          'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
      }),
    ),
    'riskdata.basket.item[itemNr].amountPerItem': Type.Optional(
      Type.String({
        description:
          'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.basket.item[itemNr].brand': Type.Optional(
      Type.String({ description: 'Brand of the item.' }),
    ),
    'riskdata.basket.item[itemNr].category': Type.Optional(
      Type.String({ description: 'Category of the item.' }),
    ),
    'riskdata.basket.item[itemNr].color': Type.Optional(
      Type.String({ description: 'Color of the item.' }),
    ),
    'riskdata.basket.item[itemNr].currency': Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.basket.item[itemNr].itemID': Type.Optional(
      Type.String({ description: 'ID of the item.' }),
    ),
    'riskdata.basket.item[itemNr].manufacturer': Type.Optional(
      Type.String({ description: 'Manufacturer of the item.' }),
    ),
    'riskdata.basket.item[itemNr].productTitle': Type.Optional(
      Type.String({ description: 'A text description of the product the invoice line refers to.' }),
    ),
    'riskdata.basket.item[itemNr].quantity': Type.Optional(
      Type.String({ description: 'Quantity of the item purchased.' }),
    ),
    'riskdata.basket.item[itemNr].receiverEmail': Type.Optional(
      Type.String({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    'riskdata.basket.item[itemNr].size': Type.Optional(
      Type.String({ description: 'Size of the item.' }),
    ),
    'riskdata.basket.item[itemNr].sku': Type.Optional(
      Type.String({
        description: '[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).',
      }),
    ),
    'riskdata.basket.item[itemNr].upc': Type.Optional(
      Type.String({
        description:
          '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionCode': Type.Optional(
      Type.String({ description: 'Code of the promotion.' }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountAmount': Type.Optional(
      Type.String({
        description:
          'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency': Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage': Type.Optional(
      Type.String({
        description:
          "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionName': Type.Optional(
      Type.String({ description: 'Name of the promotion.' }),
    ),
    'riskdata.riskProfileReference': Type.Optional(
      Type.String({
        description:
          "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
      }),
    ),
    'riskdata.skipRisk': Type.Optional(
      Type.String({
        description:
          'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
      }),
    ),
  },
  { ref: 'AdditionalDataRisk', additionalProperties: false },
)

export type AdditionalDataRisk = Static<typeof AdditionalDataRiskSchema>

export const AdditionalDataRiskStandaloneSchema = Type.Object(
  {
    'PayPal.CountryCode': Type.Optional(
      Type.String({
        description:
          "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
      }),
    ),
    'PayPal.EmailId': Type.Optional(Type.String({ description: "Shopper's email." })),
    'PayPal.FirstName': Type.Optional(Type.String({ description: "Shopper's first name." })),
    'PayPal.LastName': Type.Optional(Type.String({ description: "Shopper's last name." })),
    'PayPal.PayerId': Type.Optional(
      Type.String({
        description:
          'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    'PayPal.Phone': Type.Optional(Type.String({ description: "Shopper's phone number." })),
    'PayPal.ProtectionEligibility': Type.Optional(
      Type.String({
        description:
          "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
      }),
    ),
    'PayPal.TransactionId': Type.Optional(
      Type.String({ description: 'Unique transaction ID of the payment.' }),
    ),
    avsResultRaw: Type.Optional(
      Type.String({
        description: 'Raw AVS result received from the acquirer, where available. Example: D',
      }),
    ),
    bin: Type.Optional(
      Type.String({
        description:
          'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
      }),
    ),
    cvcResultRaw: Type.Optional(
      Type.String({
        description: 'Raw CVC result received from the acquirer, where available. Example: 1',
      }),
    ),
    riskToken: Type.Optional(
      Type.String({ description: "Unique identifier or token for the shopper's card details." }),
    ),
    threeDAuthenticated: Type.Optional(
      Type.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
      }),
    ),
    threeDOffered: Type.Optional(
      Type.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
      }),
    ),
    tokenDataType: Type.Optional(
      Type.String({
        description: 'Required for PayPal payments only. The only supported value is: **paypal**.',
      }),
    ),
  },
  { ref: 'AdditionalDataRiskStandalone', additionalProperties: false },
)

export type AdditionalDataRiskStandalone = Static<typeof AdditionalDataRiskStandaloneSchema>

export const AdditionalDataSubMerchantSchema = Type.Object(
  {
    'subMerchant.numberOfSubSellers': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].city': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].country': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].email': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].id': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].mcc': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].name': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].phoneNumber': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].postalCode': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].state': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].street': Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].taxId': Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  },
  { ref: 'AdditionalDataSubMerchant', additionalProperties: false },
)

export type AdditionalDataSubMerchant = Static<typeof AdditionalDataSubMerchantSchema>

export const AdditionalDataWalletsSchema = Type.Object(
  {
    'androidpay.token': Type.Optional(
      Type.String({ description: 'The Android Pay token retrieved from the SDK.' }),
    ),
    'masterpass.transactionId': Type.Optional(
      Type.String({
        description: 'The Mastercard Masterpass Transaction ID retrieved from the SDK.',
      }),
    ),
    'payment.token': Type.Optional(
      Type.String({ description: 'The Apple Pay token retrieved from the SDK.' }),
    ),
    'paywithgoogle.token': Type.Optional(
      Type.String({ description: 'The Google Pay token retrieved from the SDK.' }),
    ),
    'samsungpay.token': Type.Optional(
      Type.String({ description: 'The Samsung Pay token retrieved from the SDK.' }),
    ),
    'visacheckout.callId': Type.Optional(
      Type.String({ description: 'The Visa Checkout Call ID retrieved from the SDK.' }),
    ),
  },
  { ref: 'AdditionalDataWallets', additionalProperties: false },
)

export type AdditionalDataWallets = Static<typeof AdditionalDataWalletsSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: Type.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Type.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Type.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Type.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const AffirmDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    financingProgram: Type.Optional(
      Type.String({ description: 'The Affirm financing program to apply to this transaction.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(Type.Literal('affirm', { description: '**affirm**', default: 'affirm' })),
  },
  { ref: 'AffirmDetails', additionalProperties: false },
)

export type AffirmDetails = Static<typeof AffirmDetailsSchema>

export const AfterpayDetailsSchema = Type.Object(
  {
    billingAddress: Type.Optional(
      Type.String({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Type.Optional(
      Type.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Type.Optional(
      Type.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('afterpay_default'),
          Type.Literal('afterpaytouch'),
          Type.Literal('afterpaytouch_US'),
          Type.Literal('afterpay_b2b'),
          Type.Literal('clearpay'),
        ],
        { description: '**afterpay_default**', default: 'afterpay_default' },
      ),
    ),
  },
  { ref: 'AfterpayDetails', additionalProperties: false },
)

export type AfterpayDetails = Static<typeof AfterpayDetailsSchema>

export const AgencySchema = Type.Object(
  {
    invoiceNumber: Type.Optional(
      Type.String({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
      }),
    ),
    planName: Type.Optional(
      Type.String({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
      }),
    ),
  },
  { ref: 'Agency', additionalProperties: false },
)

export type Agency = Static<typeof AgencySchema>

export const LegSchema = Type.Object(
  {
    carrierCode: Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
      }),
    ),
    classOfTravel: Type.Optional(
      Type.String({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
      }),
    ),
    dateOfTravel: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
      }),
    ),
    departureAirportCode: Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
      }),
    ),
    departureTax: Type.Optional(
      Type.Integer({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
      }),
    ),
    destinationAirportCode: Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
      }),
    ),
    fareBasisCode: Type.Optional(
      Type.String({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
      }),
    ),
    flightNumber: Type.Optional(
      Type.String({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
      }),
    ),
    stopOverCode: Type.Optional(
      Type.String({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
      }),
    ),
  },
  { ref: 'Leg', additionalProperties: false },
)

export type Leg = Static<typeof LegSchema>

export const PassengerSchema = Type.Object(
  {
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
      }),
    ),
    travellerType: Type.Optional(
      Type.String({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
      }),
    ),
  },
  { ref: 'Passenger', additionalProperties: false },
)

export type Passenger = Static<typeof PassengerSchema>

export const TicketSchema = Type.Object(
  {
    issueAddress: Type.Optional(
      Type.String({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
      }),
    ),
    issueDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
      }),
    ),
  },
  { ref: 'Ticket', additionalProperties: false },
)

export type Ticket = Static<typeof TicketSchema>

export const TravelAgencySchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
      }),
    ),
  },
  { ref: 'TravelAgency', additionalProperties: false },
)

export type TravelAgency = Static<typeof TravelAgencySchema>

export const AirlineSchema = Type.Object(
  {
    agency: Type.Optional(AgencySchema),
    boardingFee: Type.Optional(
      Type.Integer({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
      }),
    ),
    computerizedReservationSystem: Type.Optional(
      Type.String({
        description:
          ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
      }),
    ),
    customerReferenceNumber: Type.Optional(
      Type.String({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
      }),
    ),
    designatorCode: Type.Optional(
      Type.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
      }),
    ),
    documentType: Type.Optional(
      Type.String({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
      }),
    ),
    flightDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
      }),
    ),
    legs: Type.Optional(Type.Array(LegSchema)),
    passengerName: Type.String({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
    }),
    passengers: Type.Optional(Type.Array(PassengerSchema)),
    ticket: Type.Optional(TicketSchema),
    travelAgency: Type.Optional(TravelAgencySchema),
  },
  { ref: 'Airline', additionalProperties: false },
)

export type Airline = Static<typeof AirlineSchema>

export const AlmaDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    feeType: Type.Optional(
      Type.Union([Type.Literal('merchantPays'), Type.Literal('shopperPays')], {
        description: '**Alma payment request fee type**',
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(Type.Literal('alma', { description: 'The payment method type.' })),
  },
  { ref: 'AlmaDetails', additionalProperties: false },
)

export type AlmaDetails = Static<typeof AlmaDetailsSchema>

export const AmazonPayDetailsSchema = Type.Object(
  {
    amazonPayToken: Type.Optional(
      Type.String({
        description:
          'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    checkoutSessionId: Type.Optional(
      Type.String({
        description:
          'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('amazonpay', { description: '**amazonpay**', default: 'amazonpay' }),
    ),
  },
  { ref: 'AmazonPayDetails', additionalProperties: false },
)

export type AmazonPayDetails = Static<typeof AmazonPayDetailsSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const AmountsSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    values: Type.Array(Type.Integer(), {
      description:
        'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
    }),
  },
  { ref: 'Amounts', additionalProperties: false },
)

export type Amounts = Static<typeof AmountsSchema>

export const AncvDetailsSchema = Type.Object(
  {
    beneficiaryId: Type.Optional(
      Type.String({ description: 'ANCV account identification (email or account number)' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('ancv', { description: '**ancv**' })),
  },
  { ref: 'AncvDetails', additionalProperties: false },
)

export type AncvDetails = Static<typeof AncvDetailsSchema>

export const AndroidPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('androidpay', { description: '**androidpay**', default: 'androidpay' }),
    ),
  },
  { ref: 'AndroidPayDetails', additionalProperties: false },
)

export type AndroidPayDetails = Static<typeof AndroidPayDetailsSchema>

export const AppIdentifierInfoSchema = Type.Object(
  {
    androidPackageId: Type.Optional(
      Type.String({ description: 'The Android package identifier for this app.' }),
    ),
    iosScheme: Type.Optional(Type.String({ description: 'The iOS URL scheme for this app.' })),
  },
  { ref: 'AppIdentifierInfo', additionalProperties: false },
)

export type AppIdentifierInfo = Static<typeof AppIdentifierInfoSchema>

export const ApplePayDetailsSchema = Type.Object(
  {
    applePayToken: Type.String({
      maxLength: 10000,
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('applepay', { description: '**applepay**', default: 'applepay' }),
    ),
  },
  { ref: 'ApplePayDetails', additionalProperties: false },
)

export type ApplePayDetails = Static<typeof ApplePayDetailsSchema>

export const ApplePayDonationsSchema = Type.Object(
  {
    applePayToken: Type.String({
      maxLength: 10000,
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('applepay', { description: '**applepay**', default: 'applepay' }),
    ),
  },
  { ref: 'ApplePayDonations', additionalProperties: false },
)

export type ApplePayDonations = Static<typeof ApplePayDonationsSchema>

export const ApplePaySessionRequestSchema = Type.Object(
  {
    displayName: Type.String({
      maxLength: 64,
      description:
        'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
    domainName: Type.String({
      description:
        'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
    }),
    merchantIdentifier: Type.String({
      description:
        'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
  },
  { ref: 'ApplePaySessionRequest', additionalProperties: false },
)

export type ApplePaySessionRequest = Static<typeof ApplePaySessionRequestSchema>

export const ApplePaySessionResponseSchema = Type.Object(
  {
    data: Type.String({
      description:
        'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
    }),
  },
  { ref: 'ApplePaySessionResponse', additionalProperties: false },
)

export type ApplePaySessionResponse = Static<typeof ApplePaySessionResponseSchema>

export const CommonFieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the field. For example, Name of External Platform.' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Version of the field. For example, Version of External Platform.',
      }),
    ),
  },
  { ref: 'CommonField', additionalProperties: false },
)

export type CommonField = Static<typeof CommonFieldSchema>

export const ExternalPlatformSchema = Type.Object(
  {
    integrator: Type.Optional(Type.String({ description: 'External platform integrator.' })),
    name: Type.Optional(
      Type.String({ description: 'Name of the field. For example, Name of External Platform.' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Version of the field. For example, Version of External Platform.',
      }),
    ),
  },
  { ref: 'ExternalPlatform', additionalProperties: false },
)

export type ExternalPlatform = Static<typeof ExternalPlatformSchema>

export const MerchantDeviceSchema = Type.Object(
  {
    os: Type.Optional(
      Type.String({ description: 'Operating system running on the merchant device.' }),
    ),
    osVersion: Type.Optional(
      Type.String({ description: 'Version of the operating system on the merchant device.' }),
    ),
    reference: Type.Optional(Type.String({ description: 'Merchant device reference.' })),
  },
  { ref: 'MerchantDevice', additionalProperties: false },
)

export type MerchantDevice = Static<typeof MerchantDeviceSchema>

export const ShopperInteractionDeviceSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({ description: 'Locale on the shopper interaction device.' }),
    ),
    os: Type.Optional(
      Type.String({ description: 'Operating system running on the shopper interaction device.' }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description: 'Version of the operating system on the shopper interaction device.',
      }),
    ),
  },
  { ref: 'ShopperInteractionDevice', additionalProperties: false },
)

export type ShopperInteractionDevice = Static<typeof ShopperInteractionDeviceSchema>

export const ApplicationInfoSchema = Type.Object(
  {
    adyenLibrary: Type.Optional(CommonFieldSchema),
    adyenPaymentSource: Type.Optional(CommonFieldSchema),
    externalPlatform: Type.Optional(ExternalPlatformSchema),
    merchantApplication: Type.Optional(CommonFieldSchema),
    merchantDevice: Type.Optional(MerchantDeviceSchema),
    shopperInteractionDevice: Type.Optional(ShopperInteractionDeviceSchema),
  },
  { ref: 'ApplicationInfo', additionalProperties: false },
)

export type ApplicationInfo = Static<typeof ApplicationInfoSchema>

export const AuPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('aupay', { description: '**aupay**', default: 'aupay' })),
  },
  { ref: 'AuPayDetails', additionalProperties: false },
)

export type AuPayDetails = Static<typeof AuPayDetailsSchema>

export const ThreeDSRequestDataSchema = Type.Object(
  {
    challengeWindowSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
        ],
        {
          description:
            'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        },
      ),
    ),
    dataOnly: Type.Optional(
      Type.Union([Type.Literal('false'), Type.Literal('true')], {
        description:
          'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
      }),
    ),
    nativeThreeDS: Type.Optional(
      Type.Union([Type.Literal('preferred'), Type.Literal('disabled')], {
        description:
          "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
      }),
    ),
    threeDSVersion: Type.Optional(
      Type.Union([Type.Literal('2.1.0'), Type.Literal('2.2.0')], {
        description:
          'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
      }),
    ),
  },
  { ref: 'ThreeDSRequestData', additionalProperties: false },
)

export type ThreeDSRequestData = Static<typeof ThreeDSRequestDataSchema>

export const AuthenticationDataSchema = Type.Object(
  {
    attemptAuthentication: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('never')], {
        description:
          "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
      }),
    ),
    authenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
        default: false,
      }),
    ),
    threeDSRequestData: Type.Optional(ThreeDSRequestDataSchema),
  },
  { ref: 'AuthenticationData', additionalProperties: false },
)

export type AuthenticationData = Static<typeof AuthenticationDataSchema>

export const BacsDirectDebitDetailsSchema = Type.Object(
  {
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: Type.Optional(
      Type.String({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    holderName: Type.Optional(Type.String({ description: 'The name of the bank account holder.' })),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Type.Optional(
      Type.Literal('directdebit_GB', {
        description: '**directdebit_GB**',
        default: 'directdebit_GB',
      }),
    ),
  },
  { ref: 'BacsDirectDebitDetails', additionalProperties: false },
)

export type BacsDirectDebitDetails = Static<typeof BacsDirectDebitDetailsSchema>

export const BrowserInfoSchema = Type.Object(
  {
    acceptHeader: Type.String({ description: "The accept header value of the shopper's browser." }),
    colorDepth: Type.Integer({
      description:
        "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
    }),
    javaEnabled: Type.Boolean({
      description: "Boolean value indicating if the shopper's browser is able to execute Java.",
    }),
    javaScriptEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
        default: true,
      }),
    ),
    language: Type.String({
      description:
        "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
    }),
    screenHeight: Type.Integer({
      description: "The total height of the shopper's device screen in pixels.",
    }),
    screenWidth: Type.Integer({
      description: "The total width of the shopper's device screen in pixels.",
    }),
    timeZoneOffset: Type.Integer({
      description:
        "Time difference between UTC time and the shopper's browser local time, in minutes.",
    }),
    userAgent: Type.String({ description: "The user agent value of the shopper's browser." }),
  },
  { ref: 'BrowserInfo', additionalProperties: false },
)

export type BrowserInfo = Static<typeof BrowserInfoSchema>

export const ForexQuoteSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ description: 'The account name.' })),
    accountType: Type.Optional(Type.String({ description: 'The account type.' })),
    baseAmount: Type.Optional(AmountSchema),
    basePoints: Type.Integer({ description: 'The base points.' }),
    buy: Type.Optional(AmountSchema),
    interbank: Type.Optional(AmountSchema),
    reference: Type.Optional(
      Type.String({ description: 'The reference assigned to the forex quote request.' }),
    ),
    sell: Type.Optional(AmountSchema),
    signature: Type.Optional(
      Type.String({ description: 'The signature to validate the integrity.' }),
    ),
    source: Type.Optional(Type.String({ description: 'The source of the forex quote.' })),
    type: Type.Optional(Type.String({ description: 'The type of forex.' })),
    validTill: Type.String({
      format: 'date-time',
      description: 'The date until which the forex quote is valid.',
    }),
  },
  { ref: 'ForexQuote', additionalProperties: false },
)

export type ForexQuote = Static<typeof ForexQuoteSchema>

export const InstallmentsSchema = Type.Object(
  {
    extra: Type.Optional(
      Type.Integer({
        description:
          'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
      }),
    ),
    plan: Type.Optional(
      Type.Union(
        [
          Type.Literal('bonus'),
          Type.Literal('buynow_paylater'),
          Type.Literal('interes_refund_prctg'),
          Type.Literal('interest_bonus'),
          Type.Literal('nointeres_refund_prctg'),
          Type.Literal('nointerest_bonus'),
          Type.Literal('refund_prctg'),
          Type.Literal('regular'),
          Type.Literal('revolving'),
          Type.Literal('with_interest'),
        ],
        {
          description:
            'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
        },
      ),
    ),
    value: Type.Integer({
      description:
        'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
    }),
  },
  { ref: 'Installments', additionalProperties: false },
)

export type Installments = Static<typeof InstallmentsSchema>

export const MerchantRiskIndicatorSchema = Type.Object(
  {
    addressMatch: Type.Optional(
      Type.Boolean({
        description: 'Whether the chosen delivery address is identical to the billing address.',
      }),
    ),
    deliveryAddressIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('shipToBillingAddress'),
          Type.Literal('shipToVerifiedAddress'),
          Type.Literal('shipToNewAddress'),
          Type.Literal('shipToStore'),
          Type.Literal('digitalGoods'),
          Type.Literal('goodsNotShipped'),
          Type.Literal('other'),
        ],
        {
          description:
            'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
        },
      ),
    ),
    deliveryEmail: Type.Optional(
      Type.String({
        description: 'The delivery email address (for digital goods).',
        deprecated: true,
      }),
    ),
    deliveryEmailAddress: Type.Optional(
      Type.String({
        maxLength: 254,
        description:
          'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
      }),
    ),
    deliveryTimeframe: Type.Optional(
      Type.Union(
        [
          Type.Literal('electronicDelivery'),
          Type.Literal('sameDayShipping'),
          Type.Literal('overnightShipping'),
          Type.Literal('twoOrMoreDaysShipping'),
        ],
        {
          description:
            'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
        },
      ),
    ),
    giftCardAmount: Type.Optional(AmountSchema),
    giftCardCount: Type.Optional(
      Type.Integer({
        description:
          'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
      }),
    ),
    giftCardCurr: Type.Optional(
      Type.String({
        description:
          'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
      }),
    ),
    preOrderDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'For pre-order purchases, the expected date this product will be available to the shopper.',
      }),
    ),
    preOrderPurchase: Type.Optional(
      Type.Boolean({
        description: 'Indicator for whether this transaction is for pre-ordering a product.',
      }),
    ),
    preOrderPurchaseInd: Type.Optional(
      Type.String({
        description:
          'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
      }),
    ),
    reorderItems: Type.Optional(
      Type.Boolean({
        description:
          'Indicator for whether the shopper has already purchased the same items in the past.',
      }),
    ),
    reorderItemsInd: Type.Optional(
      Type.String({
        description:
          'Indicates whether the cardholder is reordering previously purchased merchandise.',
      }),
    ),
    shipIndicator: Type.Optional(
      Type.String({ description: 'Indicates shipping method chosen for the transaction.' }),
    ),
  },
  { ref: 'MerchantRiskIndicator', additionalProperties: false },
)

export type MerchantRiskIndicator = Static<typeof MerchantRiskIndicatorSchema>

export const RecurringSchema = Type.Object(
  {
    contract: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONECLICK'),
          Type.Literal('ONECLICK,RECURRING'),
          Type.Literal('RECURRING'),
          Type.Literal('PAYOUT'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description:
            'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        },
      ),
    ),
    recurringDetailName: Type.Optional(
      Type.String({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISATOKENSERVICE'),
          Type.Literal('MCTOKENSERVICE'),
          Type.Literal('AMEXTOKENSERVICE'),
          Type.Literal('TOKEN_SHARING'),
        ],
        { description: 'The name of the token service.' },
      ),
    ),
  },
  { ref: 'Recurring', additionalProperties: false },
)

export type Recurring = Static<typeof RecurringSchema>

export const NameSchema = Type.Object(
  {
    firstName: Type.String({ maxLength: 80, description: 'The first name.' }),
    lastName: Type.String({ maxLength: 80, description: 'The last name.' }),
  },
  { ref: 'Name', additionalProperties: false },
)

export type Name = Static<typeof NameSchema>

export const SplitAmountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: Type.Integer({
      description:
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { ref: 'SplitAmount', additionalProperties: false },
)

export type SplitAmount = Static<typeof SplitAmountSchema>

export const SplitSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: Type.Optional(SplitAmountSchema),
    description: Type.Optional(
      Type.String({ description: 'Your description for the split item.' }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('AcquiringFees'),
        Type.Literal('AdyenCommission'),
        Type.Literal('AdyenFees'),
        Type.Literal('AdyenMarkup'),
        Type.Literal('BalanceAccount'),
        Type.Literal('Commission'),
        Type.Literal('Default'),
        Type.Literal('Interchange'),
        Type.Literal('MarketPlace'),
        Type.Literal('PaymentFee'),
        Type.Literal('Remainder'),
        Type.Literal('SchemeFee'),
        Type.Literal('Surcharge'),
        Type.Literal('Tip'),
        Type.Literal('TopUp'),
        Type.Literal('VAT'),
      ],
      {
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
      },
    ),
  },
  { ref: 'Split', additionalProperties: false },
)

export type Split = Static<typeof SplitSchema>

export const DeviceRenderOptionsSchema = Type.Object(
  {
    sdkInterface: Type.Optional(
      Type.Union([Type.Literal('native'), Type.Literal('html'), Type.Literal('both')], {
        description: 'Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both',
        default: 'both',
      }),
    ),
    sdkUiType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('multiSelect'),
          Type.Literal('otherHtml'),
          Type.Literal('outOfBand'),
          Type.Literal('singleSelect'),
          Type.Literal('text'),
        ]),
        {
          description:
            'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
        },
      ),
    ),
  },
  { ref: 'DeviceRenderOptions', additionalProperties: false },
)

export type DeviceRenderOptions = Static<typeof DeviceRenderOptionsSchema>

export const PhoneSchema = Type.Object(
  {
    cc: Type.Optional(
      Type.String({ minLength: 1, maxLength: 3, description: 'Country code. Length: 1–3 digits.' }),
    ),
    subscriber: Type.Optional(
      Type.String({ maxLength: 15, description: 'Subscriber number. Length: 4-15  digits.' }),
    ),
  },
  { ref: 'Phone', additionalProperties: false },
)

export type Phone = Static<typeof PhoneSchema>

export const SDKEphemPubKeySchema = Type.Object(
  {
    crv: Type.Optional(
      Type.String({ description: 'The `crv` value as received from the 3D Secure 2 SDK.' }),
    ),
    kty: Type.Optional(
      Type.String({ description: 'The `kty` value as received from the 3D Secure 2 SDK.' }),
    ),
    x: Type.Optional(
      Type.String({ description: 'The `x` value as received from the 3D Secure 2 SDK.' }),
    ),
    y: Type.Optional(
      Type.String({ description: 'The `y` value as received from the 3D Secure 2 SDK.' }),
    ),
  },
  { ref: 'SDKEphemPubKey', additionalProperties: false },
)

export type SDKEphemPubKey = Static<typeof SDKEphemPubKeySchema>

export const ThreeDSRequestorAuthenticationInfoSchema = Type.Object(
  {
    threeDSReqAuthData: Type.Optional(
      Type.String({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqAuthMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
        ],
        {
          description:
            'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
        },
      ),
    ),
    threeDSReqAuthTimestamp: Type.Optional(
      Type.String({
        minLength: 12,
        maxLength: 12,
        description: 'Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
  },
  { ref: 'ThreeDSRequestorAuthenticationInfo', additionalProperties: false },
)

export type ThreeDSRequestorAuthenticationInfo = Static<
  typeof ThreeDSRequestorAuthenticationInfoSchema
>

export const ThreeDSRequestorPriorAuthenticationInfoSchema = Type.Object(
  {
    threeDSReqPriorAuthData: Type.Optional(
      Type.String({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqPriorAuthMethod: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02'), Type.Literal('03'), Type.Literal('04')], {
        description:
          'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
      }),
    ),
    threeDSReqPriorAuthTimestamp: Type.Optional(
      Type.String({
        minLength: 12,
        maxLength: 12,
        description:
          'Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
    threeDSReqPriorRef: Type.Optional(
      Type.String({
        minLength: 36,
        maxLength: 36,
        description:
          'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
      }),
    ),
  },
  { ref: 'ThreeDSRequestorPriorAuthenticationInfo', additionalProperties: false },
)

export type ThreeDSRequestorPriorAuthenticationInfo = Static<
  typeof ThreeDSRequestorPriorAuthenticationInfoSchema
>

export const ThreeDS2RequestDataSchema = Type.Object(
  {
    acctInfo: Type.Optional(AcctInfoSchema),
    acctType: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02'), Type.Literal('03')], {
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
      }),
    ),
    acquirerBIN: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      }),
    ),
    acquirerMerchantID: Type.Optional(
      Type.String({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      }),
    ),
    addrMatch: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N')], {
        description:
          'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
      }),
    ),
    authenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        deprecated: true,
        default: false,
      }),
    ),
    challengeIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('noPreference'),
          Type.Literal('requestNoChallenge'),
          Type.Literal('requestChallenge'),
          Type.Literal('requestChallengeAsMandate'),
        ],
        {
          description:
            'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
          deprecated: true,
        },
      ),
    ),
    deviceChannel: Type.String({
      description: 'The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`',
    }),
    deviceRenderOptions: Type.Optional(DeviceRenderOptionsSchema),
    homePhone: Type.Optional(PhoneSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      }),
    ),
    merchantName: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      }),
    ),
    messageVersion: Type.Optional(
      Type.String({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      }),
    ),
    mobilePhone: Type.Optional(PhoneSchema),
    notificationURL: Type.Optional(
      Type.String({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      }),
    ),
    payTokenInd: Type.Optional(
      Type.Boolean({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      }),
    ),
    paymentAuthenticationUseCase: Type.Optional(
      Type.String({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      }),
    ),
    purchaseInstalData: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 3,
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      }),
    ),
    recurringExpiry: Type.Optional(
      Type.String({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        maxLength: 4,
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      }),
    ),
    sdkAppID: Type.Optional(
      Type.String({
        description:
          'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEncData: Type.Optional(
      Type.String({
        description:
          'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEphemPubKey: Type.Optional(SDKEphemPubKeySchema),
    sdkMaxTimeout: Type.Optional(
      Type.Integer({
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
        default: 60,
      }),
    ),
    sdkReferenceNumber: Type.Optional(
      Type.String({
        description:
          'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkTransID: Type.Optional(
      Type.String({
        description:
          'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description:
          'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    threeDSCompInd: Type.Optional(
      Type.String({ description: 'Completion indicator for the device fingerprinting.' }),
    ),
    threeDSRequestorAuthenticationInd: Type.Optional(
      Type.String({ description: 'Indicates the type of Authentication request.' }),
    ),
    threeDSRequestorAuthenticationInfo: Type.Optional(ThreeDSRequestorAuthenticationInfoSchema),
    threeDSRequestorChallengeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
        ],
        {
          description:
            'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        },
      ),
    ),
    threeDSRequestorID: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorName: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorPriorAuthenticationInfo: Type.Optional(
      ThreeDSRequestorPriorAuthenticationInfoSchema,
    ),
    threeDSRequestorURL: Type.Optional(
      Type.String({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      }),
    ),
    transType: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('03'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('28'),
        ],
        {
          description:
            'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        },
      ),
    ),
    transactionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('goodsOrServicePurchase'),
          Type.Literal('checkAcceptance'),
          Type.Literal('accountFunding'),
          Type.Literal('quasiCashTransaction'),
          Type.Literal('prepaidActivationAndLoad'),
        ],
        { description: 'Identify the type of the transaction being authenticated.' },
      ),
    ),
    whiteListStatus: Type.Optional(
      Type.String({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      }),
    ),
    workPhone: Type.Optional(PhoneSchema),
  },
  { ref: 'ThreeDS2RequestData', additionalProperties: false },
)

export type ThreeDS2RequestData = Static<typeof ThreeDS2RequestDataSchema>

export const BalanceCheckRequestSchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    additionalAmount: Type.Optional(AmountSchema),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    billingAddress: Type.Optional(AddressSchema),
    browserInfo: Type.Optional(BrowserInfoSchema),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: Type.Optional(ForexQuoteSchema),
    deliveryAddress: Type.Optional(AddressSchema),
    deliveryDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deviceFingerprint: Type.Optional(
      Type.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    fraudOffset: Type.Optional(
      Type.Integer({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    installments: Type.Optional(InstallmentsSchema),
    localizedShopperStatement: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    merchantRiskIndicator: Type.Optional(MerchantRiskIndicatorSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    orderReference: Type.Optional(
      Type.String({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    paymentMethod: Type.Record(Type.String(), Type.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information.',
    }),
    recurring: Type.Optional(RecurringSchema),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    selectedBrand: Type.Optional(
      Type.String({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      }),
    ),
    selectedRecurringDetailReference: Type.Optional(
      Type.String({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    sessionId: Type.Optional(
      Type.String({ description: 'A session ID used to identify a payment session.' }),
    ),
    shopperEmail: Type.Optional(
      Type.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Type.Optional(
      Type.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Type.Optional(NameSchema),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ description: "The shopper's social security number." }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      }),
    ),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: Type.Optional(ThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
        default: false,
      }),
    ),
    totalsGroup: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      }),
    ),
    trustedShopper: Type.Optional(
      Type.Boolean({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  },
  { ref: 'BalanceCheckRequest', additionalProperties: false },
)

export type BalanceCheckRequest = Static<typeof BalanceCheckRequestSchema>

export const ResponseAdditionalData3DSecureSchema = Type.Object(
  {
    cardHolderInfo: Type.Optional(
      Type.String({
        description:
          'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
      }),
    ),
    cavv: Type.Optional(
      Type.String({
        description:
          'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
      }),
    ),
    cavvAlgorithm: Type.Optional(Type.String({ description: 'The CAVV algorithm used.' })),
    scaExemptionRequested: Type.Optional(
      Type.String({
        description:
          'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    'threeds2.cardEnrolled': Type.Optional(
      Type.Boolean({ description: 'Indicates whether a card is enrolled for 3D Secure 2.' }),
    ),
  },
  { ref: 'ResponseAdditionalData3DSecure', additionalProperties: false },
)

export type ResponseAdditionalData3DSecure = Static<typeof ResponseAdditionalData3DSecureSchema>

export const ResponseAdditionalDataBillingAddressSchema = Type.Object(
  {
    'billingAddress.city': Type.Optional(
      Type.String({ description: 'The billing address city passed in the payment request.' }),
    ),
    'billingAddress.country': Type.Optional(
      Type.String({
        description: 'The billing address country passed in the payment request.\n\nExample: NL',
      }),
    ),
    'billingAddress.houseNumberOrName': Type.Optional(
      Type.String({
        description: 'The billing address house number or name passed in the payment request.',
      }),
    ),
    'billingAddress.postalCode': Type.Optional(
      Type.String({
        description:
          'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
      }),
    ),
    'billingAddress.stateOrProvince': Type.Optional(
      Type.String({
        description:
          'The billing address state or province passed in the payment request.\n\nExample: NH',
      }),
    ),
    'billingAddress.street': Type.Optional(
      Type.String({ description: 'The billing address street passed in the payment request.' }),
    ),
  },
  { ref: 'ResponseAdditionalDataBillingAddress', additionalProperties: false },
)

export type ResponseAdditionalDataBillingAddress = Static<
  typeof ResponseAdditionalDataBillingAddressSchema
>

export const ResponseAdditionalDataCardSchema = Type.Object(
  {
    cardAltID: Type.Optional(
      Type.String({
        description:
          'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
      }),
    ),
    cardBin: Type.Optional(
      Type.String({
        description:
          'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
      }),
    ),
    cardHolderName: Type.Optional(
      Type.String({ description: 'The cardholder name passed in the payment request.' }),
    ),
    cardIssuingBank: Type.Optional(
      Type.String({
        description:
          'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
      }),
    ),
    cardIssuingCountry: Type.Optional(
      Type.String({ description: 'The country where the card was issued.\n\nExample: US' }),
    ),
    cardIssuingCurrency: Type.Optional(
      Type.String({
        description:
          'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
      }),
    ),
    cardPaymentMethod: Type.Optional(
      Type.String({
        description: 'The card payment method used for the transaction.\n\nExample: amex',
      }),
    ),
    cardProductId: Type.Optional(
      Type.String({
        description:
          'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
      }),
    ),
    cardSummary: Type.Optional(
      Type.String({
        description:
          'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
      }),
    ),
    issuerBin: Type.Optional(
      Type.String({
        description:
          'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataCard', additionalProperties: false },
)

export type ResponseAdditionalDataCard = Static<typeof ResponseAdditionalDataCardSchema>

export const ResponseAdditionalDataCommonSchema = Type.Object(
  {
    acquirerAccountCode: Type.Optional(
      Type.String({
        description:
          'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
      }),
    ),
    acquirerCode: Type.Optional(
      Type.String({
        description:
          'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
      }),
    ),
    acquirerReference: Type.Optional(
      Type.String({
        description:
          'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
      }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'The Adyen alias of the card.\n\nExample: H167852639363479' }),
    ),
    aliasType: Type.Optional(
      Type.String({ description: 'The type of the card alias.\n\nExample: Default' }),
    ),
    authCode: Type.Optional(
      Type.String({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
      }),
    ),
    authorisationMid: Type.Optional(
      Type.String({ description: 'Merchant ID known by the acquirer.' }),
    ),
    authorisedAmountCurrency: Type.Optional(
      Type.String({
        description:
          'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    authorisedAmountValue: Type.Optional(
      Type.String({
        description:
          'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    avsResult: Type.Optional(
      Type.String({
        description:
          'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
      }),
    ),
    avsResultRaw: Type.Optional(
      Type.String({
        description: 'Raw AVS result received from the acquirer, where available.\n\nExample: D',
      }),
    ),
    bic: Type.Optional(
      Type.String({
        description:
          'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
      }),
    ),
    coBrandedWith: Type.Optional(
      Type.String({ description: 'Includes the co-branded card information.' }),
    ),
    cvcResult: Type.Optional(
      Type.String({ description: 'The result of CVC verification.', examples: ['1 Matches'] }),
    ),
    cvcResultRaw: Type.Optional(
      Type.String({ description: 'The raw result of CVC verification.', examples: ['M'] }),
    ),
    dsTransID: Type.Optional(
      Type.String({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
      }),
    ),
    eci: Type.Optional(
      Type.String({
        description:
          'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
      }),
    ),
    expiryDate: Type.Optional(
      Type.String({
        description:
          'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
      }),
    ),
    extraCostsCurrency: Type.Optional(
      Type.String({
        description:
          'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
      }),
    ),
    extraCostsValue: Type.Optional(
      Type.String({
        description:
          'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
      }),
    ),
    'fraudCheck-[itemNr]-[FraudCheckname]': Type.Optional(
      Type.String({
        description:
          'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
      }),
    ),
    fraudManualReview: Type.Optional(
      Type.String({ description: 'Indicates if the payment is sent to manual review.' }),
    ),
    fraudResultType: Type.Optional(
      Type.Union([Type.Literal('AMBER'), Type.Literal('GREEN'), Type.Literal('RED')], {
        description:
          'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
      }),
    ),
    fraudRiskLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('veryLow'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('high'),
          Type.Literal('veryHigh'),
        ],
        {
          description:
            'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        },
      ),
    ),
    fundingSource: Type.Optional(
      Type.String({
        description:
          "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
      }),
    ),
    fundsAvailability: Type.Optional(
      Type.String({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
      }),
    ),
    inferredRefusalReason: Type.Optional(
      Type.String({
        description:
          'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
      }),
    ),
    isCardCommercial: Type.Optional(
      Type.String({ description: 'Indicates if the card is used for business purposes only.' }),
    ),
    issuerCountry: Type.Optional(
      Type.String({
        description:
          'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
      }),
    ),
    liabilityShift: Type.Optional(
      Type.String({
        description:
          'A Boolean value indicating whether a liability shift was offered for this payment.',
      }),
    ),
    mcBankNetReferenceNumber: Type.Optional(
      Type.String({
        description:
          'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    merchantAdviceCode: Type.Optional(
      Type.String({
        description:
          'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({ description: 'The reference provided for the transaction.' }),
    ),
    networkProcessingMode: Type.Optional(
      Type.String({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    networkTxReference: Type.Optional(
      Type.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
      }),
    ),
    paymentAccountReference: Type.Optional(
      Type.String({
        description:
          'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
      }),
    ),
    paymentMethod: Type.Optional(
      Type.String({ description: 'The payment method used in the transaction.' }),
    ),
    paymentMethodVariant: Type.Optional(
      Type.String({
        description:
          'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
      }),
    ),
    payoutEligible: Type.Optional(
      Type.String({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
      }),
    ),
    realtimeAccountUpdaterStatus: Type.Optional(
      Type.String({
        description:
          'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
      }),
    ),
    receiptFreeText: Type.Optional(
      Type.String({ description: 'Message to be displayed on the terminal.' }),
    ),
    'recurring.contractTypes': Type.Optional(
      Type.String({ description: 'The recurring contract types applicable to the transaction.' }),
    ),
    'recurring.firstPspReference': Type.Optional(
      Type.String({
        description:
          "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
      }),
    ),
    'recurring.recurringDetailReference': Type.Optional(
      Type.String({
        description: 'The reference that uniquely identifies the recurring transaction.',
        deprecated: true,
      }),
    ),
    'recurring.shopperReference': Type.Optional(
      Type.String({
        description: 'The provided reference of the shopper for a recurring transaction.',
        deprecated: true,
      }),
    ),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        { description: 'The processing model used for the recurring transaction.' },
      ),
    ),
    referred: Type.Optional(
      Type.String({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: Type.Optional(
      Type.String({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    requestAmount: Type.Optional(
      Type.String({ description: 'The amount of the payment request.' }),
    ),
    requestCurrencyCode: Type.Optional(
      Type.String({ description: 'The currency of the payment request.' }),
    ),
    shopperInteraction: Type.Optional(
      Type.String({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
      }),
    ),
    terminalId: Type.Optional(
      Type.String({
        description: 'The terminal ID used in a point-of-sale payment.\n\nExample: 06022622',
      }),
    ),
    threeDAuthenticated: Type.Optional(
      Type.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: Type.Optional(
      Type.String({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: Type.Optional(
      Type.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: Type.Optional(
      Type.String({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: Type.Optional(Type.String({ description: 'The 3D Secure 2 version.' })),
    'tokenization.shopperReference': Type.Optional(
      Type.String({
        description:
          'The reference for the shopper that you sent when tokenizing the payment details.',
      }),
    ),
    'tokenization.store.operationType': Type.Optional(
      Type.Union(
        [Type.Literal('created'), Type.Literal('updated'), Type.Literal('alreadyExisting')],
        {
          description:
            'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
        },
      ),
    ),
    'tokenization.storedPaymentMethodId': Type.Optional(
      Type.String({
        description: 'The reference that uniquely identifies tokenized payment details.',
      }),
    ),
    transactionLinkId: Type.Optional(
      Type.String({
        description:
          'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
      }),
    ),
    visaTransactionId: Type.Optional(
      Type.String({
        description:
          'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
      }),
    ),
    xid: Type.Optional(
      Type.String({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataCommon', additionalProperties: false },
)

export type ResponseAdditionalDataCommon = Static<typeof ResponseAdditionalDataCommonSchema>

export const ResponseAdditionalDataDomesticErrorSchema = Type.Object(
  {
    domesticRefusalReasonRaw: Type.Optional(
      Type.String({
        description:
          'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
      }),
    ),
    domesticShopperAdvice: Type.Optional(
      Type.String({
        description:
          'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataDomesticError', additionalProperties: false },
)

export type ResponseAdditionalDataDomesticError = Static<
  typeof ResponseAdditionalDataDomesticErrorSchema
>

export const ResponseAdditionalDataInstallmentsSchema = Type.Object(
  {
    'installmentPaymentData.installmentType': Type.Optional(
      Type.String({
        description:
          'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
      }),
    ),
    'installmentPaymentData.option[itemNr].annualPercentageRate': Type.Optional(
      Type.String({ description: 'Annual interest rate.' }),
    ),
    'installmentPaymentData.option[itemNr].firstInstallmentAmount': Type.Optional(
      Type.String({ description: 'First Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].installmentFee': Type.Optional(
      Type.String({ description: 'Installment fee amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].interestRate': Type.Optional(
      Type.String({ description: 'Interest rate for the installment period.' }),
    ),
    'installmentPaymentData.option[itemNr].maximumNumberOfInstallments': Type.Optional(
      Type.String({ description: 'Maximum number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].minimumNumberOfInstallments': Type.Optional(
      Type.String({ description: 'Minimum number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].numberOfInstallments': Type.Optional(
      Type.String({ description: 'Total number of installments possible for this payment.' }),
    ),
    'installmentPaymentData.option[itemNr].subsequentInstallmentAmount': Type.Optional(
      Type.String({ description: 'Subsequent Installment Amount in minor units.' }),
    ),
    'installmentPaymentData.option[itemNr].totalAmountDue': Type.Optional(
      Type.String({ description: 'Total amount in minor units.' }),
    ),
    'installmentPaymentData.paymentOptions': Type.Optional(
      Type.String({
        description:
          'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
      }),
    ),
    'installments.value': Type.Optional(
      Type.String({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataInstallments', additionalProperties: false },
)

export type ResponseAdditionalDataInstallments = Static<
  typeof ResponseAdditionalDataInstallmentsSchema
>

export const ResponseAdditionalDataNetworkTokensSchema = Type.Object(
  {
    'networkToken.available': Type.Optional(
      Type.String({
        description: 'Indicates whether a network token is available for the specified card.',
      }),
    ),
    'networkToken.bin': Type.Optional(
      Type.String({
        description:
          'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
      }),
    ),
    'networkToken.tokenSummary': Type.Optional(
      Type.String({ description: 'The last four digits of a network token.' }),
    ),
  },
  { ref: 'ResponseAdditionalDataNetworkTokens', additionalProperties: false },
)

export type ResponseAdditionalDataNetworkTokens = Static<
  typeof ResponseAdditionalDataNetworkTokensSchema
>

export const ResponseAdditionalDataOpiSchema = Type.Object(
  {
    'opi.transToken': Type.Optional(
      Type.String({
        description:
          'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataOpi', additionalProperties: false },
)

export type ResponseAdditionalDataOpi = Static<typeof ResponseAdditionalDataOpiSchema>

export const ResponseAdditionalDataSepaSchema = Type.Object(
  {
    'sepadirectdebit.dateOfSignature': Type.Optional(
      Type.String({ description: 'The transaction signature date.\n\nFormat: yyyy-MM-dd' }),
    ),
    'sepadirectdebit.mandateId': Type.Optional(
      Type.String({
        description: 'Its value corresponds to the pspReference value of the transaction.',
      }),
    ),
    'sepadirectdebit.sepadirectdebit.dueDate': Type.Optional(
      Type.String({ description: "The date that the the shopper's bank account is charged." }),
    ),
    'sepadirectdebit.sequenceType': Type.Optional(
      Type.String({
        description:
          'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
      }),
    ),
  },
  { ref: 'ResponseAdditionalDataSepa', additionalProperties: false },
)

export type ResponseAdditionalDataSepa = Static<typeof ResponseAdditionalDataSepaSchema>

export const ResponseAdditionalDataSwishSchema = Type.Object(
  {
    'swish.payerAlias': Type.Optional(
      Type.String({ description: "A Swish shopper's telephone number." }),
    ),
  },
  { ref: 'ResponseAdditionalDataSwish', additionalProperties: false },
)

export type ResponseAdditionalDataSwish = Static<typeof ResponseAdditionalDataSwishSchema>

export const FraudCheckResultSchema = Type.Object(
  {
    accountScore: Type.Integer({ description: 'The fraud score generated by the risk check.' }),
    checkId: Type.Integer({ description: 'The ID of the risk check.' }),
    name: Type.String({ description: 'The name of the risk check.' }),
  },
  { ref: 'FraudCheckResult', additionalProperties: false },
)

export type FraudCheckResult = Static<typeof FraudCheckResultSchema>

export const FraudResultSchema = Type.Object(
  {
    accountScore: Type.Integer({
      description: 'The total fraud score generated by the risk checks.',
    }),
    results: Type.Optional(
      Type.Array(FraudCheckResultSchema, {
        description: 'The result of the individual risk checks.',
      }),
    ),
  },
  { ref: 'FraudResult', additionalProperties: false },
)

export type FraudResult = Static<typeof FraudResultSchema>

export const BalanceCheckResponseSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    balance: AmountSchema,
    fraudResult: Type.Optional(FraudResultSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    resultCode: Type.Union(
      [Type.Literal('Success'), Type.Literal('NotEnoughBalance'), Type.Literal('Failed')],
      {
        description:
          'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
      },
    ),
    transactionLimit: Type.Optional(AmountSchema),
  },
  { ref: 'BalanceCheckResponse', additionalProperties: false },
)

export type BalanceCheckResponse = Static<typeof BalanceCheckResponseSchema>

export const BillDeskDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.String({ description: "The issuer id of the shopper's selected bank." }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Union([Type.Literal('billdesk_online'), Type.Literal('billdesk_wallet')], {
      description: '**billdesk**',
    }),
  },
  { ref: 'BillDeskDetails', additionalProperties: false },
)

export type BillDeskDetails = Static<typeof BillDeskDetailsSchema>

export const BillingAddressSchema = Type.Object(
  {
    city: Type.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: Type.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Type.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Type.String({
      maxLength: 10,
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Type.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { ref: 'BillingAddress', additionalProperties: false },
)

export type BillingAddress = Static<typeof BillingAddressSchema>

export const BlikDetailsSchema = Type.Object(
  {
    blikCode: Type.Optional(Type.String({ description: 'BLIK code consisting of 6 digits.' })),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('blik', { description: '**blik**' })),
  },
  { ref: 'BlikDetails', additionalProperties: false },
)

export type BlikDetails = Static<typeof BlikDetailsSchema>

export const EncryptedOrderDataSchema = Type.Object(
  {
    orderData: Type.String({ maxLength: 5000, description: 'The encrypted order data.' }),
    pspReference: Type.String({ description: 'The `pspReference` that belongs to the order.' }),
  },
  { ref: 'EncryptedOrderData', additionalProperties: false },
)

export type EncryptedOrderData = Static<typeof EncryptedOrderDataSchema>

export const CancelOrderRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The merchant account identifier that orderData belongs to.',
    }),
    order: EncryptedOrderDataSchema,
  },
  { ref: 'CancelOrderRequest', additionalProperties: false },
)

export type CancelOrderRequest = Static<typeof CancelOrderRequestSchema>

export const CancelOrderResponseSchema = Type.Object(
  {
    pspReference: Type.String({ description: 'A unique reference of the cancellation request.' }),
    resultCode: Type.Literal('Received', {
      description:
        'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
    }),
  },
  { ref: 'CancelOrderResponse', additionalProperties: false },
)

export type CancelOrderResponse = Static<typeof CancelOrderResponseSchema>

export const PickupInfoSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
      }),
    ),
  },
  { ref: 'PickupInfo', additionalProperties: false },
)

export type PickupInfo = Static<typeof PickupInfoSchema>

export const RentalSurchargesSchema = Type.Object(
  {
    fuel: Type.Optional(
      Type.Integer({
        description:
          'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
      }),
    ),
    insurance: Type.Optional(
      Type.Integer({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
      }),
    ),
    oneWayDropOff: Type.Optional(
      Type.Integer({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
      }),
    ),
  },
  { ref: 'RentalSurcharges', additionalProperties: false },
)

export type RentalSurcharges = Static<typeof RentalSurchargesSchema>

export const ReturnInfoSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
      }),
    ),
  },
  { ref: 'ReturnInfo', additionalProperties: false },
)

export type ReturnInfo = Static<typeof ReturnInfoSchema>

export const CarRentalSchema = Type.Object(
  {
    customerServicePhoneNumber: Type.Optional(
      Type.String({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
      }),
    ),
    noShow: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
      }),
    ),
    pickupInfo: Type.Optional(PickupInfoSchema),
    rateType: Type.Optional(
      Type.Union([Type.Literal('daily'), Type.Literal('weekly')], {
        description:
          'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
      }),
    ),
    rentalAgreementNumber: Type.Optional(
      Type.String({
        description:
          'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
      }),
    ),
    rentalClassId: Type.Optional(
      Type.String({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
      }),
    ),
    rentalDays: Type.Optional(
      Type.Integer({
        description:
          'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
      }),
    ),
    rentalRate: Type.Optional(
      Type.Integer({
        description:
          'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
      }),
    ),
    rentalSurcharges: Type.Optional(RentalSurchargesSchema),
    renterName: Type.String({
      description:
        'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
    }),
    returnInfo: Type.Optional(ReturnInfoSchema),
    taxExempt: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
      }),
    ),
  },
  { ref: 'CarRental', additionalProperties: false },
)

export type CarRental = Static<typeof CarRentalSchema>

export const CardBrandDetailsSchema = Type.Object(
  {
    healthcare: Type.Optional(
      Type.Boolean({ description: 'Indicates if the card supports FSA/HSA healthcare payments.' }),
    ),
    supported: Type.Optional(
      Type.Boolean({ description: 'Indicates if you support the card brand.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The name of the card brand.' })),
  },
  { ref: 'CardBrandDetails', additionalProperties: false },
)

export type CardBrandDetails = Static<typeof CardBrandDetailsSchema>

export const CardDetailsSchema = Type.Object(
  {
    billingSequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: Type.Optional(
      Type.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    'cupsecureplus.smscode': Type.Optional(Type.String({ deprecated: true })),
    cvc: Type.Optional(
      Type.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Type.Optional(
      Type.String({
        maxLength: 40000,
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: Type.Optional(
      Type.String({
        maxLength: 15000,
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: Type.Optional(Type.String({ description: 'The encoded fastlane data blob' })),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    holderName: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: Type.Optional(
      Type.String({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: Type.Optional(
      Type.String({ description: 'An identifier used for the Click to Pay transaction.' }),
    ),
    srcDigitalCardId: Type.Optional(
      Type.String({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: Type.Optional(
      Type.String({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: Type.Optional(
      Type.String({ description: 'The reference for the Click to Pay token.' }),
    ),
    storeClickToPayProfile: Type.Optional(
      Type.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bcmc'),
          Type.Literal('scheme'),
          Type.Literal('networkToken'),
          Type.Literal('giftcard'),
          Type.Literal('card'),
          Type.Literal('clicktopay'),
        ],
        {
          description:
            'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
          default: 'scheme',
        },
      ),
    ),
  },
  { ref: 'CardDetails', additionalProperties: false },
)

export type CardDetails = Static<typeof CardDetailsSchema>

export const CardDetailsRequestSchema = Type.Object(
  {
    cardNumber: Type.Optional(
      Type.String({
        description:
          'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    encryptedCardNumber: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    shopperReference: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
      }),
    ),
    supportedBrands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
      }),
    ),
  },
  { ref: 'CardDetailsRequest', additionalProperties: false },
)

export type CardDetailsRequest = Static<typeof CardDetailsRequestSchema>

export const CardDetailsResponseSchema = Type.Object(
  {
    brands: Type.Optional(
      Type.Array(CardBrandDetailsSchema, {
        description: 'The list of brands identified for the card.',
      }),
    ),
    fundingSource: Type.Optional(
      Type.String({
        description:
          'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
      }),
    ),
    isCardCommercial: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
      }),
    ),
    issuingCountryCode: Type.Optional(
      Type.String({
        description: 'The two-letter country code  of the country where the card was issued.',
      }),
    ),
  },
  { ref: 'CardDetailsResponse', additionalProperties: false },
)

export type CardDetailsResponse = Static<typeof CardDetailsResponseSchema>

export const CardDonationsSchema = Type.Object(
  {
    billingSequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: Type.Optional(
      Type.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    'cupsecureplus.smscode': Type.Optional(Type.String({ deprecated: true })),
    cvc: Type.Optional(
      Type.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Type.Optional(
      Type.String({
        maxLength: 40000,
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: Type.Optional(
      Type.String({
        maxLength: 15000,
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: Type.Optional(Type.String({ description: 'The encoded fastlane data blob' })),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    holderName: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: Type.Optional(
      Type.String({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: Type.Optional(
      Type.String({ description: 'An identifier used for the Click to Pay transaction.' }),
    ),
    srcDigitalCardId: Type.Optional(
      Type.String({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: Type.Optional(
      Type.String({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: Type.Optional(
      Type.String({ description: 'The reference for the Click to Pay token.' }),
    ),
    storeClickToPayProfile: Type.Optional(
      Type.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bcmc'),
          Type.Literal('scheme'),
          Type.Literal('networkToken'),
          Type.Literal('giftcard'),
          Type.Literal('card'),
          Type.Literal('clicktopay'),
        ],
        {
          description:
            'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
          default: 'scheme',
        },
      ),
    ),
  },
  { ref: 'CardDonations', additionalProperties: false },
)

export type CardDonations = Static<typeof CardDonationsSchema>

export const CashAppDetailsSchema = Type.Object(
  {
    cashtag: Type.Optional(
      Type.String({ description: 'Cash App issued cashtag for recurring payment' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    customerId: Type.Optional(
      Type.String({ description: 'Cash App issued customerId for recurring payment' }),
    ),
    grantId: Type.Optional(
      Type.String({ description: 'Cash App issued grantId for one time payment' }),
    ),
    onFileGrantId: Type.Optional(
      Type.String({ description: 'Cash App issued onFileGrantId for recurring payment' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Cash App request id' })),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(Type.String({ description: 'The payment method subtype.' })),
    type: Type.Optional(Type.Literal('cashapp', { description: 'cashapp', default: 'cashapp' })),
  },
  { ref: 'CashAppDetails', additionalProperties: false },
)

export type CashAppDetails = Static<typeof CashAppDetailsSchema>

export const CellulantDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.Optional(Type.String({ description: 'The Cellulant issuer.' })),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('cellulant', { description: '**Cellulant**', default: 'cellulant' }),
    ),
  },
  { ref: 'CellulantDetails', additionalProperties: false },
)

export type CellulantDetails = Static<typeof CellulantDetailsSchema>

export const CheckoutAwaitActionSchema = Type.Object(
  {
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    type: Type.Literal('await', { description: '**await**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutAwaitAction', additionalProperties: false },
)

export type CheckoutAwaitAction = Static<typeof CheckoutAwaitActionSchema>

export const CheckoutBankAccountSchema = Type.Object(
  {
    accountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('balance'),
          Type.Literal('checking'),
          Type.Literal('deposit'),
          Type.Literal('general'),
          Type.Literal('other'),
          Type.Literal('payment'),
          Type.Literal('savings'),
        ],
        { description: 'The type of the bank account.' },
      ),
    ),
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: Type.Optional(Type.String({ description: 'The bank city.' })),
    bankLocationId: Type.Optional(
      Type.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: Type.Optional(Type.String({ description: 'The name of the bank.' })),
    bic: Type.Optional(
      Type.String({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: Type.Optional(Type.String({ description: "The bank account holder's tax ID." })),
  },
  { ref: 'CheckoutBankAccount', additionalProperties: false },
)

export type CheckoutBankAccount = Static<typeof CheckoutBankAccountSchema>

export const CheckoutBankTransferActionSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.String({ description: 'The account number of the bank transfer.' }),
    ),
    bankCode: Type.Optional(Type.String({ description: 'The bank code of the bank transfer.' })),
    beneficiary: Type.Optional(Type.String({ description: 'The name of the account holder.' })),
    bic: Type.Optional(Type.String({ description: 'The BIC of the IBAN.' })),
    branchCode: Type.Optional(
      Type.String({ description: 'The branch code of the bank transfer.' }),
    ),
    downloadUrl: Type.Optional(
      Type.String({ description: 'The url to download payment details with.' }),
    ),
    iban: Type.Optional(Type.String({ description: 'The IBAN of the bank transfer.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    reference: Type.Optional(Type.String({ description: 'The transfer reference.' })),
    routingNumber: Type.Optional(
      Type.String({ description: 'The routing number of the bank transfer.' }),
    ),
    shopperEmail: Type.Optional(
      Type.String({
        description: 'The e-mail of the shopper, included if an e-mail was sent to the shopper.',
      }),
    ),
    sortCode: Type.Optional(Type.String({ description: 'The sort code of the bank transfer.' })),
    totalAmount: Type.Optional(AmountSchema),
    type: Type.Literal('bankTransfer', { description: 'The type of the action.' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutBankTransferAction', additionalProperties: false },
)

export type CheckoutBankTransferAction = Static<typeof CheckoutBankTransferActionSchema>

export const CheckoutDelegatedAuthenticationActionSchema = Type.Object(
  {
    authorisationToken: Type.Optional(
      Type.String({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    token: Type.Optional(
      Type.String({ description: 'A token to pass to the delegatedAuthentication component.' }),
    ),
    type: Type.Literal('delegatedAuthentication', { description: '**delegatedAuthentication**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutDelegatedAuthenticationAction', additionalProperties: false },
)

export type CheckoutDelegatedAuthenticationAction = Static<
  typeof CheckoutDelegatedAuthenticationActionSchema
>

export const CheckoutForwardAccountUpdateResultSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardChanged'),
          Type.Literal('CardExpiryChanged'),
          Type.Literal('CloseAccount'),
          Type.Literal('ContactCardAccountHolder'),
          Type.Literal('Error'),
          Type.Literal('NoChange'),
        ],
        {
          description:
            'The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nPossible values:\n* NoChange\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n* ContactCardAccountHolder\n* Error',
        },
      ),
    ),
  },
  { ref: 'CheckoutForwardAccountUpdateResult', additionalProperties: false },
)

export type CheckoutForwardAccountUpdateResult = Static<
  typeof CheckoutForwardAccountUpdateResultSchema
>

export const CheckoutForwardNetworkTokenResultSchema = Type.Object(
  {
    swapped: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN.',
      }),
    ),
  },
  { ref: 'CheckoutForwardNetworkTokenResult', additionalProperties: false },
)

export type CheckoutForwardNetworkTokenResult = Static<
  typeof CheckoutForwardNetworkTokenResultSchema
>

export const CheckoutNetworkTokenOptionSchema = Type.Object(
  {
    includeCryptogram: Type.Optional(
      Type.Boolean({
        description: 'Set to **true** to enable forwarding network token cryptograms.',
      }),
    ),
    useNetworkToken: Type.Optional(
      Type.Boolean({ description: 'Set to **true** to forward the network token for a card.' }),
    ),
  },
  { ref: 'CheckoutNetworkTokenOption', additionalProperties: false },
)

export type CheckoutNetworkTokenOption = Static<typeof CheckoutNetworkTokenOptionSchema>

export const CheckoutForwardRequestOptionsSchema = Type.Object(
  {
    accountUpdate: Type.Optional(
      Type.Boolean({
        description: 'Set to **true** to check if the account tied to the card has been updated.',
      }),
    ),
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
      }),
    ),
    networkToken: Type.Optional(CheckoutNetworkTokenOptionSchema),
    networkTxReferencePaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
      }),
    ),
    tokenize: Type.Optional(
      Type.Boolean({
        description:
          'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
      }),
    ),
    transactionLinkIdPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
      }),
    ),
  },
  { ref: 'CheckoutForwardRequestOptions', additionalProperties: false },
)

export type CheckoutForwardRequestOptions = Static<typeof CheckoutForwardRequestOptionsSchema>

export const CheckoutForwardRequestCardSchema = Type.Object(
  {
    cvc: Type.Optional(
      Type.String({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
      }),
    ),
    encryptedCardNumber: Type.Optional(Type.String({ description: 'The encrypted card number.' })),
    encryptedExpiryMonth: Type.Optional(Type.String({ description: 'The encrypted expiryMonth' })),
    encryptedExpiryYear: Type.Optional(
      Type.String({ description: 'The encrypted card expiry year.' }),
    ),
    encryptedSecurityCode: Type.Optional(
      Type.String({ description: 'The encrypted security code.' }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Type.Optional(Type.String({ description: 'The card expiry year.' })),
    holderName: Type.Optional(Type.String({ description: 'The name of the cardholder.' })),
    number: Type.Optional(
      Type.String({
        description:
          'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('scheme', {
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
        default: 'scheme',
      }),
    ),
  },
  { ref: 'CheckoutForwardRequestCard', additionalProperties: false },
)

export type CheckoutForwardRequestCard = Static<typeof CheckoutForwardRequestCardSchema>

export const CheckoutOutgoingForwardRequestSchema = Type.Object(
  {
    body: Type.String({
      maxLength: 20000,
      description:
        'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
    }),
    credentials: Type.Optional(
      Type.String({
        description: 'Your credentials that are needed to authenticate with the third party.',
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
      }),
    ),
    httpMethod: Type.Union([Type.Literal('post'), Type.Literal('put'), Type.Literal('patch')], {
      description:
        'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
    }),
    urlSuffix: Type.Optional(
      Type.String({
        description:
          'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
      }),
    ),
  },
  { ref: 'CheckoutOutgoingForwardRequest', additionalProperties: false },
)

export type CheckoutOutgoingForwardRequest = Static<typeof CheckoutOutgoingForwardRequestSchema>

export const CheckoutForwardRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    baseUrl: Type.String({
      description:
        'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
    }),
    merchantAccount: Type.String({ description: 'Your merchant account.' }),
    merchantReference: Type.Optional(
      Type.String({ description: 'Merchant defined payment reference.' }),
    ),
    options: Type.Optional(CheckoutForwardRequestOptionsSchema),
    paymentMethod: Type.Optional(CheckoutForwardRequestCardSchema),
    request: CheckoutOutgoingForwardRequestSchema,
    shopperReference: Type.Optional(
      Type.String({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
      }),
    ),
  },
  { ref: 'CheckoutForwardRequest', additionalProperties: false },
)

export type CheckoutForwardRequest = Static<typeof CheckoutForwardRequestSchema>

export const CheckoutForwardResponseFromUrlSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description:
          'The body of the response Adyen received from the third party, in string format.',
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The HTTP headers of the response Adyen received from the third party.',
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        description: 'The HTTP status of the response Adyen received from the third party.',
      }),
    ),
  },
  { ref: 'CheckoutForwardResponseFromUrl', additionalProperties: false },
)

export type CheckoutForwardResponseFromUrl = Static<typeof CheckoutForwardResponseFromUrlSchema>

export const CheckoutForwardResponseSchema = Type.Object(
  {
    accountUpdate: Type.Optional(CheckoutForwardAccountUpdateResultSchema),
    merchantReference: Type.Optional(
      Type.String({ description: 'Merchant defined payment reference.' }),
    ),
    networkToken: Type.Optional(CheckoutForwardNetworkTokenResultSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    response: CheckoutForwardResponseFromUrlSchema,
    storedPaymentMethodId: Type.Optional(
      Type.String({ description: 'The unique identifier of the token.' }),
    ),
  },
  { ref: 'CheckoutForwardResponse', additionalProperties: false },
)

export type CheckoutForwardResponse = Static<typeof CheckoutForwardResponseSchema>

export const CheckoutNativeRedirectActionSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: Type.Optional(
      Type.String({ description: 'Specifies the HTTP method, for example GET or POST.' }),
    ),
    nativeRedirectData: Type.Optional(
      Type.String({
        description:
          "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
      }),
    ),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    type: Type.Literal('nativeRedirect', { description: '**nativeRedirect**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutNativeRedirectAction', additionalProperties: false },
)

export type CheckoutNativeRedirectAction = Static<typeof CheckoutNativeRedirectActionSchema>

export const CheckoutOrderResponseSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    expiresAt: Type.Optional(Type.String({ description: 'The expiry date for the order.' })),
    orderData: Type.Optional(Type.String({ description: 'The encrypted order data.' })),
    pspReference: Type.String({ description: 'The `pspReference` that belongs to the order.' }),
    reference: Type.Optional(Type.String({ description: 'The merchant reference for the order.' })),
    remainingAmount: Type.Optional(AmountSchema),
  },
  { ref: 'CheckoutOrderResponse', additionalProperties: false },
)

export type CheckoutOrderResponse = Static<typeof CheckoutOrderResponseSchema>

export const CheckoutQrCodeActionSchema = Type.Object(
  {
    expiresAt: Type.Optional(Type.String({ description: 'Expiry time of the QR code.' })),
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    qrCodeData: Type.Optional(
      Type.String({ description: 'The contents of the QR code as a UTF8 string.' }),
    ),
    type: Type.Literal('qrCode', { description: '**qrCode**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutQrCodeAction', additionalProperties: false },
)

export type CheckoutQrCodeAction = Static<typeof CheckoutQrCodeActionSchema>

export const CheckoutRedirectActionSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: Type.Optional(
      Type.String({ description: 'Specifies the HTTP method, for example GET or POST.' }),
    ),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    type: Type.Literal('redirect', { description: '**redirect**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutRedirectAction', additionalProperties: false },
)

export type CheckoutRedirectAction = Static<typeof CheckoutRedirectActionSchema>

export const CheckoutSDKActionSchema = Type.Object(
  {
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    sdkData: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The data to pass to the SDK.' }),
    ),
    type: Type.Union([Type.Literal('sdk'), Type.Literal('wechatpaySDK')], {
      description: 'The type of the action.',
    }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutSDKAction', additionalProperties: false },
)

export type CheckoutSDKAction = Static<typeof CheckoutSDKActionSchema>

export const CheckoutSessionInstallmentOptionSchema = Type.Object(
  {
    plans: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('bonus'),
          Type.Literal('buynow_paylater'),
          Type.Literal('interes_refund_prctg'),
          Type.Literal('interest_bonus'),
          Type.Literal('nointeres_refund_prctg'),
          Type.Literal('nointerest_bonus'),
          Type.Literal('refund_prctg'),
          Type.Literal('regular'),
          Type.Literal('revolving'),
          Type.Literal('with_interest'),
        ]),
        {
          description:
            'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
        },
      ),
    ),
    preselectedValue: Type.Optional(
      Type.Integer({
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
      }),
    ),
  },
  { ref: 'CheckoutSessionInstallmentOption', additionalProperties: false },
)

export type CheckoutSessionInstallmentOption = Static<typeof CheckoutSessionInstallmentOptionSchema>

export const CheckoutSessionThreeDS2RequestDataSchema = Type.Object(
  {
    homePhone: Type.Optional(PhoneSchema),
    mobilePhone: Type.Optional(PhoneSchema),
    threeDSRequestorChallengeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
        ],
        {
          description:
            'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        },
      ),
    ),
    workPhone: Type.Optional(PhoneSchema),
  },
  { ref: 'CheckoutSessionThreeDS2RequestData', additionalProperties: false },
)

export type CheckoutSessionThreeDS2RequestData = Static<
  typeof CheckoutSessionThreeDS2RequestDataSchema
>

export const CheckoutThreeDS2ActionSchema = Type.Object(
  {
    authorisationToken: Type.Optional(
      Type.String({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    subtype: Type.Optional(Type.String({ description: 'A subtype of the token.' })),
    token: Type.Optional(
      Type.String({ description: 'A token to pass to the 3DS2 Component to get the fingerprint.' }),
    ),
    type: Type.Literal('threeDS2', { description: '**threeDS2**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutThreeDS2Action', additionalProperties: false },
)

export type CheckoutThreeDS2Action = Static<typeof CheckoutThreeDS2ActionSchema>

export const CheckoutVoucherActionSchema = Type.Object(
  {
    alternativeReference: Type.Optional(
      Type.String({ description: 'The voucher alternative reference code.' }),
    ),
    collectionInstitutionNumber: Type.Optional(
      Type.String({
        description: 'A collection institution number (store number) for Econtext Pay-Easy ATM.',
      }),
    ),
    downloadUrl: Type.Optional(Type.String({ description: 'The URL to download the voucher.' })),
    entity: Type.Optional(Type.String({ description: 'An entity number of Multibanco.' })),
    expiresAt: Type.Optional(Type.String({ description: 'The date time of the voucher expiry.' })),
    initialAmount: Type.Optional(AmountSchema),
    instructionsUrl: Type.Optional(
      Type.String({
        description: 'The URL to the detailed instructions to make payment using the voucher.',
      }),
    ),
    issuer: Type.Optional(Type.String({ description: 'The issuer of the voucher.' })),
    maskedTelephoneNumber: Type.Optional(
      Type.String({ description: 'The shopper telephone number (partially masked).' }),
    ),
    merchantName: Type.Optional(Type.String({ description: 'The merchant name.' })),
    merchantReference: Type.Optional(Type.String({ description: 'The merchant reference.' })),
    passCreationToken: Type.Optional(
      Type.String({
        description:
          'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
      }),
    ),
    paymentData: Type.Optional(Type.String({ description: 'Encoded payment data.' })),
    paymentMethodType: Type.Optional(Type.String({ description: 'Specifies the payment method.' })),
    reference: Type.Optional(Type.String({ description: 'The voucher reference code.' })),
    shopperEmail: Type.Optional(Type.String({ description: 'The shopper email.' })),
    shopperName: Type.Optional(Type.String({ description: 'The shopper name.' })),
    surcharge: Type.Optional(AmountSchema),
    totalAmount: Type.Optional(AmountSchema),
    type: Type.Literal('voucher', { description: '**voucher**' }),
    url: Type.Optional(Type.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { ref: 'CheckoutVoucherAction', additionalProperties: false },
)

export type CheckoutVoucherAction = Static<typeof CheckoutVoucherActionSchema>

export const CompanySchema = Type.Object(
  {
    homepage: Type.Optional(Type.String({ description: "The company website's home page." })),
    name: Type.Optional(Type.String({ description: 'The company name.' })),
    registrationNumber: Type.Optional(
      Type.String({ description: 'Registration number of the company.' }),
    ),
    registryLocation: Type.Optional(
      Type.String({ description: 'Registry location of the company.' }),
    ),
    taxId: Type.Optional(Type.String({ description: 'Tax ID of the company.' })),
    type: Type.Optional(Type.String({ description: 'The company type.' })),
  },
  { ref: 'Company', additionalProperties: false },
)

export type Company = Static<typeof CompanySchema>

export const ConfidenceScoreSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())), score: Type.Optional(Type.Number()) },
  { ref: 'ConfidenceScore', additionalProperties: false },
)

export type ConfidenceScore = Static<typeof ConfidenceScoreSchema>

export const DeliveryAddressSchema = Type.Object(
  {
    city: Type.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: Type.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    firstName: Type.Optional(Type.String()),
    houseNumberOrName: Type.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    lastName: Type.Optional(Type.String()),
    postalCode: Type.String({
      maxLength: 10,
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Type.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { ref: 'DeliveryAddress', additionalProperties: false },
)

export type DeliveryAddress = Static<typeof DeliveryAddressSchema>

export const HealthcareSchema = Type.Object(
  {
    dentalValue: Type.Optional(
      Type.Integer({
        description:
          'The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    otherMedicalValue: Type.Optional(
      Type.Integer({
        description:
          'The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    prescriptionValue: Type.Optional(
      Type.Integer({
        description:
          'The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    totalHealthcareValue: Type.Integer({
      description:
        'The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    }),
    visionPrescriptionValue: Type.Optional(
      Type.Integer({
        description:
          'The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
  },
  { ref: 'Healthcare', additionalProperties: false },
)

export type Healthcare = Static<typeof HealthcareSchema>

export const DestinationSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
      }),
    ),
  },
  { ref: 'Destination', additionalProperties: false },
)

export type Destination = Static<typeof DestinationSchema>

export const ItemDetailLineSchema = Type.Object(
  {
    commodityCode: Type.Optional(
      Type.String({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
      }),
    ),
    discountAmount: Type.Optional(
      Type.Integer({
        description:
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
      }),
    ),
    productCode: Type.Optional(
      Type.String({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
      }),
    ),
    totalAmount: Type.Optional(
      Type.Integer({
        description:
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
      }),
    ),
    unitOfMeasure: Type.Optional(
      Type.String({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
      }),
    ),
    unitPrice: Type.Optional(
      Type.Integer({
        description:
          'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
      }),
    ),
  },
  { ref: 'ItemDetailLine', additionalProperties: false },
)

export type ItemDetailLine = Static<typeof ItemDetailLineSchema>

export const LevelTwoThreeSchema = Type.Object(
  {
    customerReferenceNumber: Type.Optional(
      Type.String({
        description:
          'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
      }),
    ),
    destination: Type.Optional(DestinationSchema),
    dutyAmount: Type.Optional(
      Type.Integer({
        description:
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
      }),
    ),
    freightAmount: Type.Optional(
      Type.Integer({
        description:
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
      }),
    ),
    itemDetailLines: Type.Optional(
      Type.Array(ItemDetailLineSchema, { description: 'The list of item detail lines.' }),
    ),
    orderDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
      }),
    ),
    shipFromPostalCode: Type.Optional(
      Type.String({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
      }),
    ),
    totalTaxAmount: Type.Optional(
      Type.Integer({
        description:
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
      }),
    ),
  },
  { ref: 'LevelTwoThree', additionalProperties: false },
)

export type LevelTwoThree = Static<typeof LevelTwoThreeSchema>

export const FolioSchema = Type.Object(
  {
    cashAdvances: Type.Optional(
      Type.Integer({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
      }),
    ),
  },
  { ref: 'Folio', additionalProperties: false },
)

export type Folio = Static<typeof FolioSchema>

export const RoomSchema = Type.Object(
  {
    numberOfNights: Type.Optional(
      Type.Integer({
        description:
          'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
      }),
    ),
    rate: Type.Optional(
      Type.Integer({
        description:
          'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
      }),
    ),
  },
  { ref: 'Room', additionalProperties: false },
)

export type Room = Static<typeof RoomSchema>

export const LodgingSchema = Type.Object(
  {
    checkInDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
      }),
    ),
    checkOutDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
      }),
    ),
    customerServicePhoneNumber: Type.Optional(
      Type.String({
        description:
          'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
      }),
    ),
    fireSafetyCompliance: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
      }),
    ),
    folio: Type.Optional(FolioSchema),
    foodBeverageCharges: Type.Optional(
      Type.Integer({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
      }),
    ),
    lodgingChargeType: Type.Optional(
      Type.Union([Type.Literal('advanceDeposit'), Type.Literal('noShow'), Type.Literal('stay')], {
        description:
          'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
      }),
    ),
    noShow: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
      }),
    ),
    prepaidExpenses: Type.Optional(
      Type.Integer({
        description:
          'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
      }),
    ),
    propertyPhoneNumber: Type.Optional(
      Type.String({
        description:
          "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
      }),
    ),
    renterName: Type.Optional(
      Type.String({
        description:
          'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
      }),
    ),
    rooms: Type.Optional(Type.Array(RoomSchema, { description: 'The list of rooms booked.' })),
    totalRoomTax: Type.Optional(
      Type.Integer({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
      }),
    ),
    totalTax: Type.Optional(
      Type.Integer({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
      }),
    ),
  },
  { ref: 'Lodging', additionalProperties: false },
)

export type Lodging = Static<typeof LodgingSchema>

export const TemporaryServicesSchema = Type.Object(
  {
    employeeName: Type.Optional(
      Type.String({
        description:
          'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
      }),
    ),
    hourRate: Type.Optional(
      Type.Integer({
        description:
          'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
      }),
    ),
    hoursWorked: Type.Optional(
      Type.Integer({
        description:
          'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
      }),
    ),
    jobDescription: Type.Optional(
      Type.String({
        description:
          'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
      }),
    ),
    serviceRequestor: Type.Optional(
      Type.String({
        description:
          'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
      }),
    ),
  },
  { ref: 'TemporaryServices', additionalProperties: false },
)

export type TemporaryServices = Static<typeof TemporaryServicesSchema>

export const EnhancedSchemeDataSchema = Type.Object(
  {
    airline: Type.Optional(AirlineSchema),
    carRental: Type.Optional(CarRentalSchema),
    healthcare: Type.Optional(HealthcareSchema),
    levelTwoThree: Type.Optional(LevelTwoThreeSchema),
    lodging: Type.Optional(LodgingSchema),
    temporaryServices: Type.Optional(TemporaryServicesSchema),
  },
  { ref: 'EnhancedSchemeData', additionalProperties: false },
)

export type EnhancedSchemeData = Static<typeof EnhancedSchemeDataSchema>

export const FundOriginSchema = Type.Object(
  {
    billingAddress: Type.Optional(AddressSchema),
    shopperEmail: Type.Optional(
      Type.String({ description: 'The email address of the person funding the money.' }),
    ),
    shopperName: Type.Optional(NameSchema),
    telephoneNumber: Type.Optional(
      Type.String({ description: 'The phone number of the person funding the money.' }),
    ),
    walletIdentifier: Type.Optional(
      Type.String({
        description: 'The unique identifier of the wallet where the funds are coming from.',
      }),
    ),
  },
  { ref: 'FundOrigin', additionalProperties: false },
)

export type FundOrigin = Static<typeof FundOriginSchema>

export const SubMerchantSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    taxId: Type.Optional(
      Type.String({
        description:
          'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  },
  { ref: 'SubMerchant', additionalProperties: false },
)

export type SubMerchant = Static<typeof SubMerchantSchema>

export const FundRecipientSchema = Type.Object(
  {
    IBAN: Type.Optional(
      Type.String({
        description: 'The IBAN of the bank account where the funds are being transferred to.',
      }),
    ),
    billingAddress: Type.Optional(AddressSchema),
    paymentMethod: Type.Optional(CardDetailsSchema),
    shopperEmail: Type.Optional(Type.String({ description: 'The email address of the shopper.' })),
    shopperName: Type.Optional(NameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subMerchant: Type.Optional(SubMerchantSchema),
    telephoneNumber: Type.Optional(
      Type.String({ description: 'The telephone number of the shopper.' }),
    ),
    walletIdentifier: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
      }),
    ),
    walletOwnerTaxId: Type.Optional(
      Type.String({ description: 'The tax identifier of the person receiving the funds.' }),
    ),
    walletPurpose: Type.Optional(
      Type.Union(
        [
          Type.Literal('identifiedBoleto'),
          Type.Literal('transferDifferentWallet'),
          Type.Literal('transferOwnWallet'),
          Type.Literal('transferSameWallet'),
          Type.Literal('unidentifiedBoleto'),
        ],
        { description: 'The purpose of a digital wallet transaction.' },
      ),
    ),
  },
  { ref: 'FundRecipient', additionalProperties: false },
)

export type FundRecipient = Static<typeof FundRecipientSchema>

export const LineItemSchema = Type.Object(
  {
    amountExcludingTax: Type.Optional(
      Type.Integer({
        description:
          'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    amountIncludingTax: Type.Optional(
      Type.Integer({
        description:
          'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    brand: Type.Optional(Type.String({ description: 'Brand of the item.' })),
    color: Type.Optional(Type.String({ description: 'Color of the item.' })),
    description: Type.Optional(
      Type.String({ maxLength: 10000, description: 'Description of the line item.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the line item.' })),
    imageUrl: Type.Optional(
      Type.String({ description: 'Link to the picture of the purchased item.' }),
    ),
    itemCategory: Type.Optional(
      Type.String({
        description: 'Item category, used by the payment methods PayPal and Ratepay.',
      }),
    ),
    manufacturer: Type.Optional(Type.String({ description: 'Manufacturer of the item.' })),
    marketplaceSellerId: Type.Optional(Type.String({ description: 'Marketplace seller id.' })),
    productUrl: Type.Optional(Type.String({ description: 'Link to the purchased item.' })),
    quantity: Type.Optional(Type.Integer({ description: 'Number of items.' })),
    receiverEmail: Type.Optional(
      Type.String({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    returnShippingCompany: Type.Optional(
      Type.String({ description: 'Shipping company handling the return of the item.' }),
    ),
    returnTrackingNumber: Type.Optional(
      Type.String({ description: 'Tracking number for the return of the item.' }),
    ),
    returnTrackingUri: Type.Optional(
      Type.String({ description: 'Tracking URI for the return of the item.' }),
    ),
    riskCategory: Type.Optional(
      Type.String({
        description:
          'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
      }),
    ),
    shippingCompany: Type.Optional(
      Type.String({ description: 'Shipping company handling the delivery of the item.' }),
    ),
    shippingMethod: Type.Optional(
      Type.String({ description: 'Shipping method used to deliver the item.' }),
    ),
    size: Type.Optional(Type.String({ description: 'Size of the item.' })),
    sku: Type.Optional(Type.String({ description: 'Stock keeping unit.' })),
    taxAmount: Type.Optional(
      Type.Integer({
        description:
          'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    taxPercentage: Type.Optional(
      Type.Integer({
        description:
          'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
      }),
    ),
    trackingNumber: Type.Optional(
      Type.String({ description: 'Tracking number for the delivery of the item.' }),
    ),
    trackingUri: Type.Optional(
      Type.String({ description: 'Tracking URI for the delivery of the item.' }),
    ),
    upc: Type.Optional(Type.String({ description: 'Universal Product Code.' })),
  },
  { ref: 'LineItem', additionalProperties: false },
)

export type LineItem = Static<typeof LineItemSchema>

export const MandateSchema = Type.Object(
  {
    amount: Type.String({
      description: 'The billing amount (in minor units) of the recurring transactions.',
    }),
    amountRule: Type.Optional(
      Type.Union([Type.Literal('max'), Type.Literal('exact')], {
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
      }),
    ),
    billingAttemptsRule: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('before'), Type.Literal('after')], {
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
      }),
    ),
    billingDay: Type.Optional(
      Type.String({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      }),
    ),
    count: Type.Optional(
      Type.String({
        description: 'The number of transactions that can be performed within the given frequency.',
      }),
    ),
    endsAt: Type.String({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: Type.Union(
      [
        Type.Literal('adhoc'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('biWeekly'),
        Type.Literal('monthly'),
        Type.Literal('quarterly'),
        Type.Literal('halfYearly'),
        Type.Literal('yearly'),
      ],
      {
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      },
    ),
    remarks: Type.Optional(
      Type.String({
        description: 'The message shown by UPI to the shopper on the approval screen.',
      }),
    ),
    startsAt: Type.Optional(
      Type.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
  },
  { ref: 'Mandate', additionalProperties: false },
)

export type Mandate = Static<typeof MandateSchema>

export const ThreeDSecureDataSchema = Type.Object(
  {
    authenticationResponse: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('U'), Type.Literal('A')], {
        description:
          'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
      }),
    ),
    cavv: Type.Optional(
      Type.String({
        description:
          'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
      }),
    ),
    cavvAlgorithm: Type.Optional(
      Type.String({ description: 'The CAVV algorithm used. Include this only for 3D Secure 1.' }),
    ),
    challengeCancel: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
          Type.Literal('07'),
        ],
        {
          description:
            'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        },
      ),
    ),
    directoryResponse: Type.Optional(
      Type.Union(
        [
          Type.Literal('A'),
          Type.Literal('C'),
          Type.Literal('D'),
          Type.Literal('I'),
          Type.Literal('N'),
          Type.Literal('R'),
          Type.Literal('U'),
          Type.Literal('Y'),
        ],
        { description: 'In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n' },
      ),
    ),
    dsTransID: Type.Optional(
      Type.String({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
      }),
    ),
    eci: Type.Optional(Type.String({ description: 'The electronic commerce indicator.' })),
    riskScore: Type.Optional(
      Type.String({
        description:
          'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
      }),
    ),
    threeDSVersion: Type.Optional(
      Type.String({ description: 'The version of the 3D Secure protocol.' }),
    ),
    tokenAuthenticationVerificationValue: Type.Optional(
      Type.String({
        description:
          'Network token authentication verification value (TAVV). The network token cryptogram.',
      }),
    ),
    transStatusReason: Type.Optional(
      Type.String({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    xid: Type.Optional(
      Type.String({
        description:
          'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
      }),
    ),
  },
  { ref: 'ThreeDSecureData', additionalProperties: false },
)

export type ThreeDSecureData = Static<typeof ThreeDSecureDataSchema>

export const PlatformChargebackLogicSchema = Type.Object(
  {
    behavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('deductFromOneBalanceAccount'),
          Type.Literal('deductAccordingToSplitRatio'),
          Type.Literal('deductFromLiableAccount'),
        ],
        {
          description:
            'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
        },
      ),
    ),
    costAllocationAccount: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
      }),
    ),
    targetAccount: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
      }),
    ),
  },
  { ref: 'PlatformChargebackLogic', additionalProperties: false },
)

export type PlatformChargebackLogic = Static<typeof PlatformChargebackLogicSchema>

export const RiskDataSchema = Type.Object(
  {
    clientData: Type.Optional(
      Type.String({
        maxLength: 5000,
        description:
          'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
      }),
    ),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Any custom fields used as part of the input to configured risk rules.',
      }),
    ),
    fraudOffset: Type.Optional(
      Type.Integer({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    profileReference: Type.Optional(
      Type.String({
        description:
          "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
      }),
    ),
  },
  { ref: 'RiskData', additionalProperties: false },
)

export type RiskData = Static<typeof RiskDataSchema>

export const ShopperNameSchema = Type.Object(
  {
    firstName: Type.String({ maxLength: 80, description: 'The first name.' }),
    lastName: Type.String({ maxLength: 80, description: 'The last name.' }),
  },
  { ref: 'ShopperName', additionalProperties: false },
)

export type ShopperName = Static<typeof ShopperNameSchema>

export const ThirdPartyTokenRedundancyInfoSchema = Type.Object(
  {
    requestParameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
      }),
    ),
    requestTemplateCode: Type.String({
      description:
        'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
    }),
  },
  { ref: 'ThirdPartyTokenRedundancyInfo', additionalProperties: false },
)

export type ThirdPartyTokenRedundancyInfo = Static<typeof ThirdPartyTokenRedundancyInfoSchema>

export const CreateCheckoutSessionRequestSchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    additionalAmount: Type.Optional(AmountSchema),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    authenticationData: Type.Optional(AuthenticationDataSchema),
    billingAddress: Type.Optional(BillingAddressSchema),
    blockedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: Type.Optional(
      Type.Union([Type.Literal('iOS'), Type.Literal('Android'), Type.Literal('Web')], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      }),
    ),
    company: Type.Optional(CompanySchema),
    countryCode: Type.Optional(
      Type.String({ description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Type.Optional(DeliveryAddressSchema),
    enableOneClick: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: Type.Optional(EnhancedSchemeDataSchema),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      }),
    ),
    fundOrigin: Type.Optional(FundOriginSchema),
    fundRecipient: Type.Optional(FundRecipientSchema),
    installmentOptions: Type.Optional(
      Type.Record(Type.String(), CheckoutSessionInstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    mandate: Type.Optional(MandateSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('embedded'), Type.Literal('hosted')], {
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
        default: 'embedded',
      }),
    ),
    mpiData: Type.Optional(ThreeDSecureDataSchema),
    payable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      }),
    ),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: Type.Optional(
      Type.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    redirectFromIssuerMethod: Type.Optional(
      Type.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Type.Optional(
      Type.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Type.String({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: Type.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Type.Optional(RiskDataSchema),
    shopperConversionId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
      }),
    ),
    shopperEmail: Type.Optional(Type.String({ description: "The shopper's email address." })),
    shopperIP: Type.Optional(
      Type.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Type.Optional(ShopperNameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: Type.Optional(
      Type.Boolean({ description: 'Set to true to show the payment amount per installment.' }),
    ),
    showRemovePaymentMethodButton: Type.Optional(
      Type.Boolean({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: Type.Optional(
      Type.Union(
        [Type.Literal('exclusive'), Type.Literal('inclusive'), Type.Literal('skipFilter')],
        {
          description:
            "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        },
      ),
    ),
    storePaymentMethod: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: Type.Optional(
      Type.Union(
        [Type.Literal('askForConsent'), Type.Literal('disabled'), Type.Literal('enabled')],
        {
          description:
            'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
        },
      ),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Type.Optional(
      Type.String({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: Type.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: Type.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
        default: false,
      }),
    ),
    trustedShopper: Type.Optional(
      Type.Boolean({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  },
  { ref: 'CreateCheckoutSessionRequest', additionalProperties: false },
)

export type CreateCheckoutSessionRequest = Static<typeof CreateCheckoutSessionRequestSchema>

export const CreateCheckoutSessionResponseSchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    additionalAmount: Type.Optional(AmountSchema),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    authenticationData: Type.Optional(AuthenticationDataSchema),
    billingAddress: Type.Optional(BillingAddressSchema),
    blockedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: Type.Optional(
      Type.Union([Type.Literal('iOS'), Type.Literal('Android'), Type.Literal('Web')], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      }),
    ),
    company: Type.Optional(CompanySchema),
    countryCode: Type.Optional(
      Type.String({ description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
      }),
    ),
    deliverAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Type.Optional(DeliveryAddressSchema),
    enableOneClick: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: Type.Optional(EnhancedSchemeDataSchema),
    expiresAt: Type.String({
      format: 'date-time',
      description:
        'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
    }),
    fundOrigin: Type.Optional(FundOriginSchema),
    fundRecipient: Type.Optional(FundRecipientSchema),
    id: Type.String({ description: 'A unique identifier of the session.', readOnly: true }),
    installmentOptions: Type.Optional(
      Type.Record(Type.String(), CheckoutSessionInstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    mandate: Type.Optional(MandateSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('embedded'), Type.Literal('hosted')], {
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
        default: 'embedded',
      }),
    ),
    mpiData: Type.Optional(ThreeDSecureDataSchema),
    payable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      }),
    ),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: Type.Optional(
      Type.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    redirectFromIssuerMethod: Type.Optional(
      Type.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Type.Optional(
      Type.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Type.String({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: Type.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Type.Optional(RiskDataSchema),
    sessionData: Type.Optional(
      Type.String({ description: 'The payment session data you need to pass to your front end.' }),
    ),
    shopperEmail: Type.Optional(Type.String({ description: "The shopper's email address." })),
    shopperIP: Type.Optional(
      Type.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Type.Optional(ShopperNameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: Type.Optional(
      Type.Boolean({ description: 'Set to true to show the payment amount per installment.' }),
    ),
    showRemovePaymentMethodButton: Type.Optional(
      Type.Boolean({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: Type.Optional(
      Type.Union(
        [Type.Literal('exclusive'), Type.Literal('inclusive'), Type.Literal('skipFilter')],
        {
          description:
            "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        },
      ),
    ),
    storePaymentMethod: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: Type.Optional(
      Type.Union(
        [Type.Literal('askForConsent'), Type.Literal('disabled'), Type.Literal('enabled')],
        {
          description:
            'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
        },
      ),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Type.Optional(
      Type.String({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: Type.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: Type.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
        default: false,
      }),
    ),
    trustedShopper: Type.Optional(
      Type.Boolean({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
      }),
    ),
  },
  { ref: 'CreateCheckoutSessionResponse', additionalProperties: false },
)

export type CreateCheckoutSessionResponse = Static<typeof CreateCheckoutSessionResponseSchema>

export const CreateOrderRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    expiresAt: Type.Optional(
      Type.String({
        description:
          'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account identifier, with which you want to process the order.',
    }),
    reference: Type.String({ description: 'A custom reference identifying the order.' }),
  },
  { ref: 'CreateOrderRequest', additionalProperties: false },
)

export type CreateOrderRequest = Static<typeof CreateOrderRequestSchema>

export const CreateOrderResponseSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: AmountSchema,
    expiresAt: Type.String({ description: 'The date that the order will expire.' }),
    fraudResult: Type.Optional(FraudResultSchema),
    orderData: Type.String({
      description:
        'The encrypted data that will be used by merchant for adding payments to the order.',
    }),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    reference: Type.Optional(
      Type.String({ description: 'The reference provided by merchant for creating the order.' }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    remainingAmount: AmountSchema,
    resultCode: Type.Literal('Success', {
      description: 'The result of the order creation request.\n The value is always **Success**.',
    }),
  },
  { ref: 'CreateOrderResponse', additionalProperties: false },
)

export type CreateOrderResponse = Static<typeof CreateOrderResponseSchema>

export const DBaraiDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('dbarai', { description: '**dbarai**', default: 'dbarai' })),
  },
  { ref: 'DBaraiDetails', additionalProperties: false },
)

export type DBaraiDetails = Static<typeof DBaraiDetailsSchema>

export const DeliveryMethodSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({ description: 'The name of the delivery method as shown to the shopper.' }),
    ),
    reference: Type.Optional(Type.String({ description: 'The reference of the delivery method.' })),
    selected: Type.Optional(
      Type.Boolean({
        description:
          'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('Shipping', { description: 'The type of the delivery method.' }),
    ),
  },
  { ref: 'DeliveryMethod', additionalProperties: false },
)

export type DeliveryMethod = Static<typeof DeliveryMethodSchema>

export const DetailsRequestAuthenticationDataSchema = Type.Object(
  {
    authenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
      }),
    ),
  },
  { ref: 'DetailsRequestAuthenticationData', additionalProperties: false },
)

export type DetailsRequestAuthenticationData = Static<typeof DetailsRequestAuthenticationDataSchema>

export const DirectDebitAuDetailsSchema = Type.Object(
  {
    bankAccountNumber: Type.Optional(
      Type.String({
        description: "The shopper's banking account number used to complete payment.",
      }),
    ),
    bankBranchCode: Type.Optional(
      Type.String({
        description:
          "The shopper's BSB (their bank's branch code) number used to complete payment.",
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    holderName: Type.String({ description: 'The name of the bank account holder.' }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('directdebit_AU', {
        description: '**directdebit_AU**',
        default: 'directdebit_AU',
      }),
    ),
  },
  { ref: 'DirectDebitAuDetails', additionalProperties: false },
)

export type DirectDebitAuDetails = Static<typeof DirectDebitAuDetailsSchema>

export const DokuDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    firstName: Type.String({ description: "The shopper's first name." }),
    lastName: Type.String({ description: "The shopper's last name." }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Type.String({ description: "The shopper's email." }),
    type: Type.Union(
      [
        Type.Literal('doku_mandiri_va'),
        Type.Literal('doku_cimb_va'),
        Type.Literal('doku_danamon_va'),
        Type.Literal('doku_bni_va'),
        Type.Literal('doku_permata_lite_atm'),
        Type.Literal('doku_bri_va'),
        Type.Literal('doku_bca_va'),
        Type.Literal('doku_alfamart'),
        Type.Literal('doku_indomaret'),
        Type.Literal('doku_wallet'),
        Type.Literal('doku_ovo'),
      ],
      { description: '**doku**' },
    ),
  },
  { ref: 'DokuDetails', additionalProperties: false },
)

export type DokuDetails = Static<typeof DokuDetailsSchema>

export const DonationSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    donationType: Type.Optional(
      Type.String({
        description:
          'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
        deprecated: true,
      }),
    ),
    maxRoundupAmount: Type.Optional(
      Type.Integer({
        description:
          'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
      }),
    ),
    type: Type.String({
      description:
        'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
    }),
    values: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
      }),
    ),
  },
  { ref: 'Donation', additionalProperties: false },
)

export type Donation = Static<typeof DonationSchema>

export const DonationCampaignSchema = Type.Object(
  {
    amounts: Type.Optional(AmountsSchema),
    bannerUrl: Type.Optional(
      Type.String({ description: 'The URL for the banner of the nonprofit or campaign.' }),
    ),
    campaignName: Type.Optional(
      Type.String({ description: 'The name of the donation campaign..' }),
    ),
    causeName: Type.Optional(Type.String({ description: 'The cause of the nonprofit.' })),
    donation: Type.Optional(DonationSchema),
    id: Type.Optional(
      Type.String({ description: 'The unique campaign ID of the donation campaign.' }),
    ),
    logoUrl: Type.Optional(Type.String({ description: 'The URL for the logo of the nonprofit.' })),
    nonprofitDescription: Type.Optional(
      Type.String({ description: 'The description of the nonprofit.' }),
    ),
    nonprofitName: Type.Optional(
      Type.String({
        description: 'The name of the nonprofit organization that receives the donation.',
      }),
    ),
    nonprofitUrl: Type.Optional(Type.String({ description: 'The website URL of the nonprofit.' })),
    termsAndConditionsUrl: Type.Optional(
      Type.String({
        description: 'The URL of the terms and conditions page of the nonprofit and the campaign.',
      }),
    ),
  },
  { ref: 'DonationCampaign', additionalProperties: false },
)

export type DonationCampaign = Static<typeof DonationCampaignSchema>

export const DonationCampaignsRequestSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    label: Type.Optional(
      Type.String({
        maxLength: 32,
        description: 'The label that is assigned to the donation campaign.',
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'Locale on the shopper interaction device.' }),
    ),
    merchantAccount: Type.String({ description: 'Your merchant account identifier.' }),
    store: Type.Optional(
      Type.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
  },
  { ref: 'DonationCampaignsRequest', additionalProperties: false },
)

export type DonationCampaignsRequest = Static<typeof DonationCampaignsRequestSchema>

export const DonationCampaignsResponseSchema = Type.Object(
  {
    donationCampaigns: Type.Optional(
      Type.Array(DonationCampaignSchema, {
        description: 'List of active donation campaigns for your merchant account.',
      }),
    ),
  },
  { ref: 'DonationCampaignsResponse', additionalProperties: false },
)

export type DonationCampaignsResponse = Static<typeof DonationCampaignsResponseSchema>

export const GooglePayDonationsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayCardNetwork: Type.Optional(
      Type.String({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: Type.String({
      maxLength: 10000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('googlepay', {
        description: '**googlepay**, **paywithgoogle**',
        default: 'googlepay',
      }),
    ),
  },
  { ref: 'GooglePayDonations', additionalProperties: false },
)

export type GooglePayDonations = Static<typeof GooglePayDonationsSchema>

export const IdealDonationsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.Optional(
      Type.String({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('ideal', { description: '**ideal**', default: 'ideal' })),
  },
  { ref: 'IdealDonations', additionalProperties: false },
)

export type IdealDonations = Static<typeof IdealDonationsSchema>

export const PayWithGoogleDonationsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayToken: Type.String({
      maxLength: 5000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paywithgoogle', { description: '**paywithgoogle**', default: 'paywithgoogle' }),
    ),
  },
  { ref: 'PayWithGoogleDonations', additionalProperties: false },
)

export type PayWithGoogleDonations = Static<typeof PayWithGoogleDonationsSchema>

export const SepaDirectDebitDonationsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('sepadirectdebit', {
        description: '**sepadirectdebit**',
        default: 'sepadirectdebit',
      }),
    ),
  },
  { ref: 'SepaDirectDebitDonations', additionalProperties: false },
)

export type SepaDirectDebitDonations = Static<typeof SepaDirectDebitDonationsSchema>

export const ThreeDS2RequestFieldsSchema = Type.Object(
  {
    acctInfo: Type.Optional(AcctInfoSchema),
    acctType: Type.Optional(
      Type.Union([Type.Literal('01'), Type.Literal('02'), Type.Literal('03')], {
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
      }),
    ),
    acquirerBIN: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      }),
    ),
    acquirerMerchantID: Type.Optional(
      Type.String({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      }),
    ),
    addrMatch: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N')], {
        description:
          'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
      }),
    ),
    authenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        deprecated: true,
        default: false,
      }),
    ),
    challengeIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('noPreference'),
          Type.Literal('requestNoChallenge'),
          Type.Literal('requestChallenge'),
          Type.Literal('requestChallengeAsMandate'),
        ],
        {
          description:
            'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
          deprecated: true,
        },
      ),
    ),
    deviceRenderOptions: Type.Optional(DeviceRenderOptionsSchema),
    homePhone: Type.Optional(PhoneSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      }),
    ),
    merchantName: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      }),
    ),
    messageVersion: Type.Optional(
      Type.String({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      }),
    ),
    mobilePhone: Type.Optional(PhoneSchema),
    notificationURL: Type.Optional(
      Type.String({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      }),
    ),
    payTokenInd: Type.Optional(
      Type.Boolean({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      }),
    ),
    paymentAuthenticationUseCase: Type.Optional(
      Type.String({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      }),
    ),
    purchaseInstalData: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 3,
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      }),
    ),
    recurringExpiry: Type.Optional(
      Type.String({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        maxLength: 4,
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      }),
    ),
    sdkAppID: Type.Optional(
      Type.String({ description: 'The `sdkAppID` value as received from the 3D Secure 2 SDK.' }),
    ),
    sdkEphemPubKey: Type.Optional(SDKEphemPubKeySchema),
    sdkMaxTimeout: Type.Optional(
      Type.Integer({
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
        default: 60,
      }),
    ),
    sdkReferenceNumber: Type.Optional(
      Type.String({
        description: 'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    sdkTransID: Type.Optional(
      Type.String({ description: 'The `sdkTransID` value as received from the 3D Secure 2 SDK.' }),
    ),
    threeDSCompInd: Type.Optional(
      Type.String({ description: 'Completion indicator for the device fingerprinting.' }),
    ),
    threeDSRequestorAuthenticationInd: Type.Optional(
      Type.String({ description: 'Indicates the type of Authentication request.' }),
    ),
    threeDSRequestorAuthenticationInfo: Type.Optional(ThreeDSRequestorAuthenticationInfoSchema),
    threeDSRequestorChallengeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
        ],
        {
          description:
            'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        },
      ),
    ),
    threeDSRequestorID: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorName: Type.Optional(
      Type.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorPriorAuthenticationInfo: Type.Optional(
      ThreeDSRequestorPriorAuthenticationInfoSchema,
    ),
    threeDSRequestorURL: Type.Optional(
      Type.String({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      }),
    ),
    transType: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('03'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('28'),
        ],
        {
          description:
            'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        },
      ),
    ),
    transactionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('goodsOrServicePurchase'),
          Type.Literal('checkAcceptance'),
          Type.Literal('accountFunding'),
          Type.Literal('quasiCashTransaction'),
          Type.Literal('prepaidActivationAndLoad'),
        ],
        { description: 'Identify the type of the transaction being authenticated.' },
      ),
    ),
    whiteListStatus: Type.Optional(
      Type.String({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      }),
    ),
    workPhone: Type.Optional(PhoneSchema),
  },
  { ref: 'ThreeDS2RequestFields', additionalProperties: false },
)

export type ThreeDS2RequestFields = Static<typeof ThreeDS2RequestFieldsSchema>

export const DonationPaymentRequestSchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    authenticationData: Type.Optional(AuthenticationDataSchema),
    billingAddress: Type.Optional(BillingAddressSchema),
    browserInfo: Type.Optional(BrowserInfoSchema),
    channel: Type.Optional(
      Type.Union([Type.Literal('iOS'), Type.Literal('Android'), Type.Literal('Web')], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliveryAddress: Type.Optional(DeliveryAddressSchema),
    deviceFingerprint: Type.Optional(
      Type.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    donationAccount: Type.Optional(
      Type.String({ description: 'Donation account to which the transaction is credited.' }),
    ),
    donationCampaignId: Type.Optional(
      Type.String({
        description: 'The donation campaign ID received in the `/donationCampaigns` call.',
      }),
    ),
    donationOriginalPspReference: Type.Optional(
      Type.String({
        description:
          'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
      }),
    ),
    donationToken: Type.Optional(
      Type.String({ description: 'Donation token received in the `/payments` call.' }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantRiskIndicator: Type.Optional(MerchantRiskIndicatorSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mpiData: Type.Optional(ThreeDSecureDataSchema),
    origin: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            ApplePayDonationsSchema,
            Type.Object({ type: Type.Literal('applepay') }),
          ]),
          Type.Intersect([
            CardDonationsSchema,
            Type.Object({
              type: Type.Union([
                Type.Literal('scheme'),
                Type.Literal('networkToken'),
                Type.Literal('card'),
              ]),
            }),
          ]),
          Type.Intersect([
            GooglePayDonationsSchema,
            Type.Object({ type: Type.Literal('googlepay') }),
          ]),
          Type.Intersect([IdealDonationsSchema, Type.Object({ type: Type.Literal('ideal') })]),
          Type.Intersect([
            PayWithGoogleDonationsSchema,
            Type.Object({ type: Type.Literal('paywithgoogle') }),
          ]),
          Type.Intersect([
            SepaDirectDebitDonationsSchema,
            Type.Object({ type: Type.Literal('sepadirectdebit') }),
          ]),
        ],
        {
          description:
            'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
        },
      ),
    ),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    redirectFromIssuerMethod: Type.Optional(
      Type.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Type.Optional(
      Type.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Type.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    returnUrl: Type.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    sessionValidity: Type.Optional(
      Type.String({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperEmail: Type.Optional(
      Type.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Type.Optional(ShopperNameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ description: "The shopper's social security number." }),
    ),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: Type.Optional(ThreeDS2RequestFieldsSchema),
  },
  { ref: 'DonationPaymentRequest', additionalProperties: false },
)

export type DonationPaymentRequest = Static<typeof DonationPaymentRequestSchema>

export const OpiResponseSchema = Type.Object(
  {
    issuerId: Type.Optional(Type.String({ description: 'The OPI issuer id.' })),
    transToken: Type.Optional(Type.String({ description: 'The OPI transaction token.' })),
  },
  { ref: 'OpiResponse', additionalProperties: false },
)

export type OpiResponse = Static<typeof OpiResponseSchema>

export const ResponsePaymentMethodSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        description:
          'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The `paymentMethod.type` value used in the request.' }),
    ),
  },
  { ref: 'ResponsePaymentMethod', additionalProperties: false },
)

export type ResponsePaymentMethod = Static<typeof ResponsePaymentMethodSchema>

export const PaymentValidationsNameResultRawResponseSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        description:
          'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description:
          'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
      }),
    ),
    middleName: Type.Optional(
      Type.String({
        description:
          'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
      }),
    ),
  },
  { ref: 'PaymentValidationsNameResultRawResponse', additionalProperties: false },
)

export type PaymentValidationsNameResultRawResponse = Static<
  typeof PaymentValidationsNameResultRawResponseSchema
>

export const PaymentValidationsNameResultResponseSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        description:
          'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description:
          'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    middleName: Type.Optional(
      Type.String({
        description:
          'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
  },
  { ref: 'PaymentValidationsNameResultResponse', additionalProperties: false },
)

export type PaymentValidationsNameResultResponse = Static<
  typeof PaymentValidationsNameResultResponseSchema
>

export const PaymentValidationsNameResponseSchema = Type.Object(
  {
    rawResponse: Type.Optional(PaymentValidationsNameResultRawResponseSchema),
    result: Type.Optional(PaymentValidationsNameResultResponseSchema),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('notPerformed'), Type.Literal('notSupported'), Type.Literal('performed')],
        {
          description:
            'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
        },
      ),
    ),
  },
  { ref: 'PaymentValidationsNameResponse', additionalProperties: false },
)

export type PaymentValidationsNameResponse = Static<typeof PaymentValidationsNameResponseSchema>

export const PaymentValidationsResponseSchema = Type.Object(
  { name: Type.Optional(PaymentValidationsNameResponseSchema) },
  { ref: 'PaymentValidationsResponse', additionalProperties: false },
)

export type PaymentValidationsResponse = Static<typeof PaymentValidationsResponseSchema>

export const ThreeDS2ResponseDataSchema = Type.Object(
  {
    acsChallengeMandated: Type.Optional(Type.String()),
    acsOperatorID: Type.Optional(Type.String()),
    acsReferenceNumber: Type.Optional(Type.String()),
    acsSignedContent: Type.Optional(Type.String()),
    acsTransID: Type.Optional(Type.String()),
    acsURL: Type.Optional(Type.String()),
    authenticationType: Type.Optional(Type.String()),
    cardHolderInfo: Type.Optional(Type.String()),
    cavvAlgorithm: Type.Optional(Type.String()),
    challengeIndicator: Type.Optional(Type.String()),
    dsReferenceNumber: Type.Optional(Type.String()),
    dsTransID: Type.Optional(Type.String()),
    exemptionIndicator: Type.Optional(Type.String()),
    messageVersion: Type.Optional(Type.String()),
    riskScore: Type.Optional(Type.String()),
    sdkEphemPubKey: Type.Optional(Type.String()),
    threeDSServerTransID: Type.Optional(Type.String()),
    transStatus: Type.Optional(Type.String()),
    transStatusReason: Type.Optional(Type.String()),
  },
  { ref: 'ThreeDS2ResponseData', additionalProperties: false },
)

export type ThreeDS2ResponseData = Static<typeof ThreeDS2ResponseDataSchema>

export const ThreeDS2ResultSchema = Type.Object(
  {
    authenticationValue: Type.Optional(
      Type.String({
        description: 'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    cavvAlgorithm: Type.Optional(
      Type.String({
        description:
          'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
      }),
    ),
    challengeCancel: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
          Type.Literal('07'),
        ],
        {
          description:
            'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        },
      ),
    ),
    dsTransID: Type.Optional(
      Type.String({
        description: 'The `dsTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    eci: Type.Optional(
      Type.String({ description: 'The `eci` value as defined in the 3D Secure 2 specification.' }),
    ),
    exemptionIndicator: Type.Optional(
      Type.Union(
        [
          Type.Literal('lowValue'),
          Type.Literal('secureCorporate'),
          Type.Literal('trustedBeneficiary'),
          Type.Literal('transactionRiskAnalysis'),
        ],
        {
          description:
            'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
        },
      ),
    ),
    messageVersion: Type.Optional(
      Type.String({
        description: 'The `messageVersion` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    riskScore: Type.Optional(
      Type.String({
        description: 'Risk score calculated by Cartes Bancaires Directory Server (DS).',
      }),
    ),
    threeDSRequestorChallengeInd: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('05'),
          Type.Literal('06'),
        ],
        {
          description:
            'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        },
      ),
    ),
    threeDSServerTransID: Type.Optional(
      Type.String({
        description:
          'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'The `timestamp` value of the 3D Secure 2 authentication.' }),
    ),
    transStatus: Type.Optional(
      Type.String({
        description: 'The `transStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    transStatusReason: Type.Optional(
      Type.String({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    whiteListStatus: Type.Optional(
      Type.String({
        description: 'The `whiteListStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
  },
  { ref: 'ThreeDS2Result', additionalProperties: false },
)

export type ThreeDS2Result = Static<typeof ThreeDS2ResultSchema>

export const PaymentResponseSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Intersect([CheckoutAwaitActionSchema, Type.Object({ type: Type.Literal('await') })]),
          Type.Intersect([
            CheckoutBankTransferActionSchema,
            Type.Object({ type: Type.Literal('bankTransfer') }),
          ]),
          Type.Intersect([
            CheckoutDelegatedAuthenticationActionSchema,
            Type.Object({ type: Type.Literal('delegatedAuthentication') }),
          ]),
          Type.Intersect([
            CheckoutNativeRedirectActionSchema,
            Type.Object({ type: Type.Literal('nativeRedirect') }),
          ]),
          Type.Intersect([
            CheckoutQrCodeActionSchema,
            Type.Object({ type: Type.Literal('qrCode') }),
          ]),
          Type.Intersect([
            CheckoutRedirectActionSchema,
            Type.Object({ type: Type.Literal('redirect') }),
          ]),
          Type.Intersect([
            CheckoutSDKActionSchema,
            Type.Object({ type: Type.Union([Type.Literal('sdk'), Type.Literal('wechatpaySDK')]) }),
          ]),
          Type.Intersect([
            CheckoutThreeDS2ActionSchema,
            Type.Object({ type: Type.Literal('threeDS2') }),
          ]),
          Type.Intersect([
            CheckoutVoucherActionSchema,
            Type.Object({ type: Type.Literal('voucher') }),
          ]),
        ],
        { description: 'Action to be taken for completing the payment.' },
      ),
    ),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: Type.Optional(AmountSchema),
    donationToken: Type.Optional(
      Type.String({ description: 'Donation Token containing payment details for Adyen Giving.' }),
    ),
    fraudResult: Type.Optional(FraudResultSchema),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    opi: Type.Optional(OpiResponseSchema),
    order: Type.Optional(CheckoutOrderResponseSchema),
    paymentMethod: Type.Optional(ResponsePaymentMethodSchema),
    paymentValidations: Type.Optional(PaymentValidationsResponseSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: Type.Optional(
      Type.String({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AuthenticationFinished'),
          Type.Literal('AuthenticationNotRequired'),
          Type.Literal('Authorised'),
          Type.Literal('Cancelled'),
          Type.Literal('ChallengeShopper'),
          Type.Literal('Error'),
          Type.Literal('IdentifyShopper'),
          Type.Literal('PartiallyAuthorised'),
          Type.Literal('Pending'),
          Type.Literal('PresentToShopper'),
          Type.Literal('Received'),
          Type.Literal('RedirectShopper'),
          Type.Literal('Refused'),
          Type.Literal('Success'),
        ],
        {
          description:
            "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
        },
      ),
    ),
    threeDS2ResponseData: Type.Optional(ThreeDS2ResponseDataSchema),
    threeDS2Result: Type.Optional(ThreeDS2ResultSchema),
    threeDSPaymentData: Type.Optional(
      Type.String({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  },
  { ref: 'PaymentResponse', additionalProperties: false },
)

export type PaymentResponse = Static<typeof PaymentResponseSchema>

export const DonationPaymentResponseSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    donationAccount: Type.Optional(
      Type.String({
        description:
          'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Your unique resource identifier.' })),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    ),
    payment: Type.Optional(PaymentResponseSchema),
    reference: Type.Optional(
      Type.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('completed'), Type.Literal('pending'), Type.Literal('refused')], {
        description:
          'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
      }),
    ),
  },
  { ref: 'DonationPaymentResponse', additionalProperties: false },
)

export type DonationPaymentResponse = Static<typeof DonationPaymentResponseSchema>

export const DragonpayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.String({
      description:
        "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
    }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Type.Optional(Type.String({ description: 'The shopper’s email address.' })),
    type: Type.Union(
      [
        Type.Literal('dragonpay_ebanking'),
        Type.Literal('dragonpay_otc_banking'),
        Type.Literal('dragonpay_otc_non_banking'),
        Type.Literal('dragonpay_otc_philippines'),
      ],
      { description: '**dragonpay**' },
    ),
  },
  { ref: 'DragonpayDetails', additionalProperties: false },
)

export type DragonpayDetails = Static<typeof DragonpayDetailsSchema>

export const EBankingFinlandDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.Optional(
      Type.String({
        description: "The Ebanking Finland issuer value of the shopper's selected bank.",
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('ebanking_FI', { description: '**ebanking_FI**', default: 'ebanking_FI' }),
    ),
  },
  { ref: 'EBankingFinlandDetails', additionalProperties: false },
)

export type EBankingFinlandDetails = Static<typeof EBankingFinlandDetailsSchema>

export const EcontextVoucherDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    firstName: Type.String({ description: "The shopper's first name." }),
    lastName: Type.String({ description: "The shopper's last name." }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Type.String({ description: "The shopper's email." }),
    telephoneNumber: Type.String({
      description:
        "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
    }),
    type: Type.Union(
      [
        Type.Literal('econtext_seven_eleven'),
        Type.Literal('econtext_online'),
        Type.Literal('econtext'),
        Type.Literal('econtext_stores'),
        Type.Literal('econtext_atm'),
      ],
      { description: '**econtextvoucher**' },
    ),
  },
  { ref: 'EcontextVoucherDetails', additionalProperties: false },
)

export type EcontextVoucherDetails = Static<typeof EcontextVoucherDetailsSchema>

export const EftDetailsSchema = Type.Object(
  {
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCode: Type.Optional(Type.String({ description: 'The financial institution code.' })),
    bankLocationId: Type.Optional(
      Type.String({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('eft_directdebit_CA', { description: '**eft**', default: 'eft_directdebit_CA' }),
    ),
  },
  { ref: 'EftDetails', additionalProperties: false },
)

export type EftDetails = Static<typeof EftDetailsSchema>

export const ExternalTokenDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    storeClickToPayProfile: Type.Optional(
      Type.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: Type.String({
      maxLength: 64,
      description: 'Identifier used to fetch the token from the external service',
    }),
    subtype: Type.Literal('hilton', {
      description:
        'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
    }),
    type: Type.Optional(
      Type.Literal('externalToken', {
        description: 'The type of token. Allowed value: **externalToken**.',
        default: 'externalToken',
      }),
    ),
  },
  { ref: 'ExternalTokenDetails', additionalProperties: false },
)

export type ExternalTokenDetails = Static<typeof ExternalTokenDetailsSchema>

export const FastlaneDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fastlaneData: Type.String({ description: 'The encoded fastlane data blob' }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('fastlane', { description: '**fastlane**', default: 'fastlane' }),
    ),
  },
  { ref: 'FastlaneDetails', additionalProperties: false },
)

export type FastlaneDetails = Static<typeof FastlaneDetailsSchema>

export const GenericIssuerPaymentMethodDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.String({ description: "The issuer id of the shopper's selected bank." }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('onlineBanking_PL'),
        Type.Literal('eps'),
        Type.Literal('onlineBanking_SK'),
        Type.Literal('onlineBanking_CZ'),
        Type.Literal('onlinebanking_IN'),
      ],
      { description: '**genericissuer**' },
    ),
  },
  { ref: 'GenericIssuerPaymentMethodDetails', additionalProperties: false },
)

export type GenericIssuerPaymentMethodDetails = Static<
  typeof GenericIssuerPaymentMethodDetailsSchema
>

export const GooglePayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayCardNetwork: Type.Optional(
      Type.String({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: Type.String({
      maxLength: 10000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('googlepay', {
        description: '**googlepay**, **paywithgoogle**',
        default: 'googlepay',
      }),
    ),
  },
  { ref: 'GooglePayDetails', additionalProperties: false },
)

export type GooglePayDetails = Static<typeof GooglePayDetailsSchema>

export const IdealDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.Optional(
      Type.String({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('ideal', { description: '**ideal**', default: 'ideal' })),
  },
  { ref: 'IdealDetails', additionalProperties: false },
)

export type IdealDetails = Static<typeof IdealDetailsSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The value to provide in the result.' })),
    name: Type.Optional(Type.String({ description: 'The display name.' })),
  },
  { ref: 'Item', additionalProperties: false },
)

export type Item = Static<typeof ItemSchema>

export const SubInputDetailSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Configuration parameters for the required input.',
      }),
    ),
    items: Type.Optional(
      Type.Array(ItemSchema, { description: 'In case of a select, the items to choose from.' }),
    ),
    key: Type.Optional(Type.String({ description: 'The value to provide in the result.' })),
    optional: Type.Optional(
      Type.Boolean({ description: 'True if this input is optional to provide.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the required input.' })),
    value: Type.Optional(
      Type.String({ description: 'The value can be pre-filled, if available.' }),
    ),
  },
  { ref: 'SubInputDetail', additionalProperties: false },
)

export type SubInputDetail = Static<typeof SubInputDetailSchema>

export const InputDetailSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Configuration parameters for the required input.',
      }),
    ),
    details: Type.Optional(
      Type.Array(SubInputDetailSchema, {
        description: 'Input details can also be provided recursively.',
      }),
    ),
    inputDetails: Type.Optional(
      Type.Array(SubInputDetailSchema, {
        description: 'Input details can also be provided recursively (deprecated).',
        deprecated: true,
      }),
    ),
    itemSearchUrl: Type.Optional(
      Type.String({ description: 'In case of a select, the URL from which to query the items.' }),
    ),
    items: Type.Optional(
      Type.Array(ItemSchema, { description: 'In case of a select, the items to choose from.' }),
    ),
    key: Type.Optional(Type.String({ description: 'The value to provide in the result.' })),
    optional: Type.Optional(Type.Boolean({ description: 'True if this input value is optional.' })),
    type: Type.Optional(Type.String({ description: 'The type of the required input.' })),
    value: Type.Optional(
      Type.String({ description: 'The value can be pre-filled, if available.' }),
    ),
  },
  { ref: 'InputDetail', additionalProperties: false },
)

export type InputDetail = Static<typeof InputDetailSchema>

export const InstallmentOptionSchema = Type.Object(
  {
    maxValue: Type.Optional(
      Type.Integer({
        description: 'The maximum number of installments offered for this payment method.',
      }),
    ),
    plans: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('bonus'),
          Type.Literal('buynow_paylater'),
          Type.Literal('interes_refund_prctg'),
          Type.Literal('interest_bonus'),
          Type.Literal('nointeres_refund_prctg'),
          Type.Literal('nointerest_bonus'),
          Type.Literal('refund_prctg'),
          Type.Literal('regular'),
          Type.Literal('revolving'),
          Type.Literal('with_interest'),
        ]),
        {
          description:
            'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
        },
      ),
    ),
    preselectedValue: Type.Optional(
      Type.Integer({
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
      }),
    ),
  },
  { ref: 'InstallmentOption', additionalProperties: false },
)

export type InstallmentOption = Static<typeof InstallmentOptionSchema>

export const KlarnaDetailsSchema = Type.Object(
  {
    billingAddress: Type.Optional(
      Type.String({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Type.Optional(
      Type.String({ description: 'The address where the goods should be delivered.' }),
    ),
    merchantData: Type.Optional(
      Type.String({
        maxLength: 10240,
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization.',
      }),
    ),
    personalDetails: Type.Optional(
      Type.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(Type.String({ description: 'The type of flow to initiate.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('klarna'),
          Type.Literal('klarnapayments'),
          Type.Literal('klarnapayments_account'),
          Type.Literal('klarnapayments_b2b'),
          Type.Literal('klarna_paynow'),
          Type.Literal('klarna_account'),
          Type.Literal('klarna_b2b'),
        ],
        { description: '**klarna**', default: 'klarna' },
      ),
    ),
  },
  { ref: 'KlarnaDetails', additionalProperties: false },
)

export type KlarnaDetails = Static<typeof KlarnaDetailsSchema>

export const KlarnaNetworkDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    klarnaNetworkData: Type.Optional(
      Type.String({
        maxLength: 10240,
        description:
          'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
      }),
    ),
    klarnaNetworkPaymentAccountId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
      }),
    ),
    klarnaNetworkSessionToken: Type.Optional(
      Type.String({
        maxLength: 10240,
        description: 'The token obtained from the Klarna SDK during an Express Checkout flow.',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(
      Type.Union([Type.Literal('redirect'), Type.Literal('sdk')], {
        description: 'The type of flow to initiate. Defaults to redirect when omitted.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('klarna_network', {
        description: '**klarna_network**',
        default: 'klarna_network',
      }),
    ),
  },
  { ref: 'KlarnaNetworkDetails', additionalProperties: false },
)

export type KlarnaNetworkDetails = Static<typeof KlarnaNetworkDetailsSchema>

export const TokenMandateSchema = Type.Object(
  {
    accountIdType: Type.Optional(
      Type.String({ description: 'The type of account identifier for the masked account number.' }),
    ),
    amount: Type.String({
      description: 'The billing amount (in minor units) of the recurring transactions.',
    }),
    amountRule: Type.Optional(
      Type.Union([Type.Literal('max'), Type.Literal('exact')], {
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
      }),
    ),
    billingAttemptsRule: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('before'), Type.Literal('after')], {
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
      }),
    ),
    billingDay: Type.Optional(
      Type.String({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      }),
    ),
    count: Type.Optional(
      Type.String({
        description: 'The number of transactions that can be performed within the given frequency.',
      }),
    ),
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    endsAt: Type.String({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: Type.Union(
      [
        Type.Literal('adhoc'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('biWeekly'),
        Type.Literal('monthly'),
        Type.Literal('quarterly'),
        Type.Literal('halfYearly'),
        Type.Literal('yearly'),
      ],
      {
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      },
    ),
    mandateId: Type.String({ description: 'The unique identifier of the mandate.' }),
    maskedAccountId: Type.Optional(
      Type.String({ description: 'The masked account number associated with the mandate.' }),
    ),
    minAmount: Type.Optional(
      Type.String({
        description:
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
      }),
    ),
    previousMandateId: Type.Optional(
      Type.String({
        description:
          'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
      }),
    ),
    providerId: Type.String({ description: 'The provider-specific identifier for this mandate.' }),
    purposeCode: Type.Optional(
      Type.String({
        description:
          'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
      }),
    ),
    recurringAmount: Type.Optional(
      Type.String({
        description:
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
      }),
    ),
    recurringStatement: Type.Optional(
      Type.String({
        maxLength: 35,
        description:
          "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    remarks: Type.Optional(
      Type.String({ description: 'Additional remarks or notes about the mandate.' }),
    ),
    retryPolicy: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      }),
    ),
    startsAt: Type.Optional(
      Type.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
    status: Type.String({
      description: 'The status of the mandate. Examples : active, revoked, completed, expired',
    }),
    txVariant: Type.String({ description: 'The transaction variant used for this mandate.' }),
  },
  { ref: 'TokenMandate', additionalProperties: false },
)

export type TokenMandate = Static<typeof TokenMandateSchema>

export const StoredPaymentMethodResourceSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: Type.Optional(
      Type.String({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    billingAddress: Type.Optional(AddressSchema),
    brand: Type.Optional(Type.String({ description: 'The brand of the card.' })),
    cardBin: Type.Optional(
      Type.String({ description: 'The bank identification number (BIN) of the card.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the recurring details were created.',
      }),
    ),
    expiryMonth: Type.Optional(Type.String({ description: 'The month the card expires.' })),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    externalResponseCode: Type.Optional(
      Type.String({
        description:
          'The response code returned by an external system (for example after a provisioning operation).',
      }),
    ),
    externalTokenReference: Type.Optional(
      Type.String({
        description:
          'The token reference of a linked token in an external system (for example a network token reference).',
      }),
    ),
    firstPspReference: Type.Optional(
      Type.String({
        description: 'The PSP reference of the first payment that created this recurring detail.',
      }),
    ),
    holderName: Type.Optional(Type.String({ description: 'The unique payment method code.' })),
    iban: Type.Optional(Type.String({ description: 'The IBAN of the bank account.' })),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier of this stored payment method.' }),
    ),
    issuerName: Type.Optional(
      Type.String({ description: 'The name of the issuer of token or card.' }),
    ),
    lastFour: Type.Optional(Type.String({ description: 'The last four digits of the PAN.' })),
    mandate: Type.Optional(TokenMandateSchema),
    name: Type.Optional(
      Type.String({ description: 'The display name of the stored payment method.' }),
    ),
    networkTxReference: Type.Optional(
      Type.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    opi: Type.Optional(OpiResponseSchema),
    ownerName: Type.Optional(Type.String({ description: 'The name of the bank account holder.' })),
    shopperEmail: Type.Optional(Type.String({ description: 'The shopper’s email address.' })),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    supportedRecurringProcessingModels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of payment method.' })),
  },
  { ref: 'StoredPaymentMethodResource', additionalProperties: false },
)

export type StoredPaymentMethodResource = Static<typeof StoredPaymentMethodResourceSchema>

export const ListStoredPaymentMethodsResponseSchema = Type.Object(
  {
    merchantAccount: Type.Optional(Type.String({ description: 'Your merchant account.' })),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    storedPaymentMethods: Type.Optional(
      Type.Array(StoredPaymentMethodResourceSchema, {
        description: 'List of all stored payment methods.',
      }),
    ),
  },
  { ref: 'ListStoredPaymentMethodsResponse', additionalProperties: false },
)

export type ListStoredPaymentMethodsResponse = Static<typeof ListStoredPaymentMethodsResponseSchema>

export const MasterpassDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    masterpassTransactionId: Type.String({ description: 'The Masterpass transaction ID.' }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('masterpass', { description: '**masterpass**', default: 'masterpass' }),
    ),
  },
  { ref: 'MasterpassDetails', additionalProperties: false },
)

export type MasterpassDetails = Static<typeof MasterpassDetailsSchema>

export const MbwayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: Type.String({ description: '' }),
    telephoneNumber: Type.String({ description: '' }),
    type: Type.Optional(Type.Literal('mbway', { description: '**mbway**', default: 'mbway' })),
  },
  { ref: 'MbwayDetails', additionalProperties: false },
)

export type MbwayDetails = Static<typeof MbwayDetailsSchema>

export const MobilePayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('mobilepay', { description: '**mobilepay**', default: 'mobilepay' }),
    ),
  },
  { ref: 'MobilePayDetails', additionalProperties: false },
)

export type MobilePayDetails = Static<typeof MobilePayDetailsSchema>

export const MolPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.String({
      description:
        "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
    }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Union([Type.Literal('molpay_ebanking_fpx_MY'), Type.Literal('molpay_ebanking_TH')], {
      description: '**molpay**',
    }),
  },
  { ref: 'MolPayDetails', additionalProperties: false },
)

export type MolPayDetails = Static<typeof MolPayDetailsSchema>

export const OpenInvoiceDetailsSchema = Type.Object(
  {
    billingAddress: Type.Optional(
      Type.String({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Type.Optional(
      Type.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Type.Optional(
      Type.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('openinvoice'),
          Type.Literal('afterpay_directdebit'),
          Type.Literal('atome_pos'),
        ],
        { description: '**openinvoice**', default: 'openinvoice' },
      ),
    ),
  },
  { ref: 'OpenInvoiceDetails', additionalProperties: false },
)

export type OpenInvoiceDetails = Static<typeof OpenInvoiceDetailsSchema>

export const OpiRequestSchema = Type.Object(
  {
    includeIssuerId: Type.Optional(
      Type.Boolean({
        description: 'When set to true, includes the OPI issuer ID in the response.',
      }),
    ),
    includeTransToken: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
      }),
    ),
  },
  { ref: 'OpiRequest', additionalProperties: false },
)

export type OpiRequest = Static<typeof OpiRequestSchema>

export const PayByBankAISDirectDebitDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paybybank_AIS_DD', {
        description: '**paybybank_AIS_DD**',
        default: 'paybybank_AIS_DD',
      }),
    ),
  },
  { ref: 'PayByBankAISDirectDebitDetails', additionalProperties: false },
)

export type PayByBankAISDirectDebitDetails = Static<typeof PayByBankAISDirectDebitDetailsSchema>

export const PayByBankCADirectDebitDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paybybank_ca', {
        description: 'The type of payment method',
        default: 'paybybank_ca',
      }),
    ),
  },
  { ref: 'PayByBankCADirectDebitDetails', additionalProperties: false },
)

export type PayByBankCADirectDebitDetails = Static<typeof PayByBankCADirectDebitDetailsSchema>

export const PayByBankDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    issuer: Type.Optional(
      Type.String({ description: "The PayByBank issuer value of the shopper's selected bank." }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paybybank', { description: '**paybybank**', default: 'paybybank' }),
    ),
  },
  { ref: 'PayByBankDetails', additionalProperties: false },
)

export type PayByBankDetails = Static<typeof PayByBankDetailsSchema>

export const PayPalDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    orderID: Type.Optional(
      Type.String({ description: 'The unique ID associated with the order.' }),
    ),
    payeePreferred: Type.Optional(
      Type.String({ description: 'IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED' }),
    ),
    payerID: Type.Optional(
      Type.String({ description: 'The unique ID associated with the payer.' }),
    ),
    payerSelected: Type.Optional(Type.String({ description: 'PAYPAL or PAYPAL_CREDIT' })),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(
      Type.Union([Type.Literal('express'), Type.Literal('redirect'), Type.Literal('sdk')], {
        description: 'The type of flow to initiate.',
      }),
    ),
    type: Type.Optional(Type.Literal('paypal', { description: '**paypal**', default: 'paypal' })),
  },
  { ref: 'PayPalDetails', additionalProperties: false },
)

export type PayPalDetails = Static<typeof PayPalDetailsSchema>

export const PayPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('paypay', { description: '**paypay**', default: 'paypay' })),
  },
  { ref: 'PayPayDetails', additionalProperties: false },
)

export type PayPayDetails = Static<typeof PayPayDetailsSchema>

export const PayToDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperAccountIdentifier: Type.Optional(
      Type.String({
        description: "The shopper's banking details or payId reference, used to complete payment.",
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('payto', { description: '**payto**', default: 'payto' })),
  },
  { ref: 'PayToDetails', additionalProperties: false },
)

export type PayToDetails = Static<typeof PayToDetailsSchema>

export const PayUUpiDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('payu_IN_upi', { description: '**payu_IN_upi**', default: 'payu_IN_upi' }),
    ),
    virtualPaymentAddress: Type.Optional(
      Type.String({ description: 'The virtual payment address for UPI.' }),
    ),
  },
  { ref: 'PayUUpiDetails', additionalProperties: false },
)

export type PayUUpiDetails = Static<typeof PayUUpiDetailsSchema>

export const PayWithGoogleDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    googlePayToken: Type.String({
      maxLength: 5000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: Type.Optional(
      Type.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paywithgoogle', { description: '**paywithgoogle**', default: 'paywithgoogle' }),
    ),
  },
  { ref: 'PayWithGoogleDetails', additionalProperties: false },
)

export type PayWithGoogleDetails = Static<typeof PayWithGoogleDetailsSchema>

export const PaymentSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    paymentMethod: Type.Optional(ResponsePaymentMethodSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    resultCode: Type.Optional(
      Type.Union([Type.Literal('Authorised'), Type.Literal('Received'), Type.Literal('Pending')], {
        description:
          'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
      }),
    ),
  },
  { ref: 'Payment', additionalProperties: false },
)

export type Payment = Static<typeof PaymentSchema>

export const PaymentAmountUpdateRequestSchema = Type.Object(
  {
    adjustAuthType: Type.Optional(
      Type.Union(
        [
          Type.Literal('cardholderInitiatedTransaction'),
          Type.Literal('merchantInitiatedTransaction'),
        ],
        {
          description:
            'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
        },
      ),
    ),
    adjustAuthorisationData: Type.Optional(
      Type.String({
        description:
          'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    industryUsage: Type.Optional(
      Type.Union(
        [Type.Literal('delayedCharge'), Type.Literal('installment'), Type.Literal('noShow')],
        {
          description:
            'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        },
      ),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    mpiData: Type.Optional(ThreeDSecureDataSchema),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the amount update request. Maximum length: 80 characters.',
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
  },
  { ref: 'PaymentAmountUpdateRequest', additionalProperties: false },
)

export type PaymentAmountUpdateRequest = Static<typeof PaymentAmountUpdateRequestSchema>

export const PaymentAmountUpdateResponseSchema = Type.Object(
  {
    adjustAuthorisationData: Type.Optional(
      Type.String({
        description:
          'The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used.',
      }),
    ),
    amount: AmountSchema,
    industryUsage: Type.Optional(
      Type.Union(
        [Type.Literal('delayedCharge'), Type.Literal('installment'), Type.Literal('noShow')],
        {
          description:
            'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        },
      ),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Type.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the amount update request.",
    }),
    reference: Type.String({
      description: 'Your reference for the amount update request. Maximum length: 80 characters.',
    }),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
    status: Type.Union(
      [Type.Literal('authorised'), Type.Literal('received'), Type.Literal('refused')],
      {
        description:
          'The status of your request. \n\nIf you included `adjustAuthorisationData` in your request, possible values are the following: \n\n* **authorised** \n\n* **refused** \n\nOtherwise, the value is **received**.',
      },
    ),
  },
  { ref: 'PaymentAmountUpdateResponse', additionalProperties: false },
)

export type PaymentAmountUpdateResponse = Static<typeof PaymentAmountUpdateResponseSchema>

export const PaymentCancelRequestSchema = Type.Object(
  {
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  },
  { ref: 'PaymentCancelRequest', additionalProperties: false },
)

export type PaymentCancelRequest = Static<typeof PaymentCancelRequestSchema>

export const PaymentCancelResponseSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Type.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the cancel request.' }),
    ),
    status: Type.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { ref: 'PaymentCancelResponse', additionalProperties: false },
)

export type PaymentCancelResponse = Static<typeof PaymentCancelResponseSchema>

export const SubMerchantInfoSchema = Type.Object(
  {
    address: Type.Optional(BillingAddressSchema),
    amount: Type.Optional(AmountSchema),
    email: Type.Optional(
      Type.String({
        maxLength: 320,
        description:
          "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
      }),
    ),
    registeredSince: Type.Optional(Type.String()),
    taxId: Type.Optional(
      Type.String({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
    url: Type.Optional(
      Type.String({
        maxLength: 320,
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
      }),
    ),
  },
  { ref: 'SubMerchantInfo', additionalProperties: false },
)

export type SubMerchantInfo = Static<typeof SubMerchantInfoSchema>

export const PaymentCaptureRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    enhancedSchemeData: Type.Optional(EnhancedSchemeDataSchema),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the capture request. Maximum length: 80 characters.',
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    subMerchants: Type.Optional(
      Type.Array(SubMerchantInfoSchema, { description: 'A List of sub-merchants.' }),
    ),
  },
  { ref: 'PaymentCaptureRequest', additionalProperties: false },
)

export type PaymentCaptureRequest = Static<typeof PaymentCaptureRequestSchema>

export const PaymentCaptureResponseSchema = Type.Object(
  {
    amount: AmountSchema,
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Type.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
    }),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the capture request.",
    }),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the capture request.' }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: Type.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
    subMerchants: Type.Optional(
      Type.Array(SubMerchantInfoSchema, { description: 'List of sub-merchants.' }),
    ),
  },
  { ref: 'PaymentCaptureResponse', additionalProperties: false },
)

export type PaymentCaptureResponse = Static<typeof PaymentCaptureResponseSchema>

export const PaymentCompletionDetailsSchema = Type.Object(
  {
    MD: Type.Optional(
      Type.String({
        maxLength: 20000,
        description: 'A payment session identifier returned by the card issuer.',
      }),
    ),
    PaReq: Type.Optional(
      Type.String({
        maxLength: 20000,
        description: '(3D) Payment Authentication Request data for the card issuer.',
      }),
    ),
    PaRes: Type.Optional(
      Type.String({
        maxLength: 20000,
        description: '(3D) Payment Authentication Response data by the card issuer.',
      }),
    ),
    authorization_token: Type.Optional(Type.String()),
    billingToken: Type.Optional(
      Type.String({ description: 'PayPal-generated token for recurring payments.' }),
    ),
    'cupsecureplus.smscode': Type.Optional(
      Type.String({ description: 'The SMS verification code collected from the shopper.' }),
    ),
    facilitatorAccessToken: Type.Optional(
      Type.String({ description: 'PayPal-generated third party access token.' }),
    ),
    oneTimePasscode: Type.Optional(
      Type.String({
        description:
          'A random number sent to the mobile phone number of the shopper to verify the payment.',
      }),
    ),
    orderID: Type.Optional(Type.String({ description: 'PayPal-assigned ID for the order.' })),
    payerID: Type.Optional(
      Type.String({ description: 'PayPal-assigned ID for the payer (shopper).' }),
    ),
    payload: Type.Optional(
      Type.String({
        maxLength: 20000,
        description: 'Payload appended to the `returnURL` as a result of the redirect.',
      }),
    ),
    paymentID: Type.Optional(Type.String({ description: 'PayPal-generated ID for the payment.' })),
    paymentStatus: Type.Optional(
      Type.String({
        description:
          'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
      }),
    ),
    redirectResult: Type.Optional(
      Type.String({
        maxLength: 20000,
        description: 'The result of the redirect as appended to the `returnURL`.',
      }),
    ),
    resultCode: Type.Optional(
      Type.String({ description: 'Value you received from the WeChat Pay SDK.' }),
    ),
    returnUrlQueryString: Type.Optional(
      Type.String({
        maxLength: 20000,
        description:
          'The query string as appended to the `returnURL` when using direct issuer links .',
      }),
    ),
    threeDSResult: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
      }),
    ),
    'threeds2.challengeResult': Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
      }),
    ),
    'threeds2.fingerprint': Type.Optional(
      Type.String({
        maxLength: 100000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
      }),
    ),
    vaultToken: Type.Optional(
      Type.String({ description: 'PayPalv2-generated token for recurring payments.' }),
    ),
  },
  { ref: 'PaymentCompletionDetails', additionalProperties: false },
)

export type PaymentCompletionDetails = Static<typeof PaymentCompletionDetailsSchema>

export const PaymentDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('alipay'),
          Type.Literal('multibanco'),
          Type.Literal('bankTransfer'),
          Type.Literal('bankTransfer_IBAN'),
          Type.Literal('paynow'),
          Type.Literal('affirm_pos'),
          Type.Literal('iris'),
          Type.Literal('wero'),
          Type.Literal('trustly'),
          Type.Literal('trustlyvector'),
          Type.Literal('oney'),
          Type.Literal('facilypay'),
          Type.Literal('facilypay_3x'),
          Type.Literal('facilypay_4x'),
          Type.Literal('facilypay_6x'),
          Type.Literal('facilypay_10x'),
          Type.Literal('facilypay_12x'),
          Type.Literal('unionpay'),
          Type.Literal('kcp_banktransfer'),
          Type.Literal('kcp_payco'),
          Type.Literal('kcp_creditcard'),
          Type.Literal('wechatpaySDK'),
          Type.Literal('wechatpayQR'),
          Type.Literal('wechatpayWeb'),
          Type.Literal('molpay_boost'),
          Type.Literal('wallet_IN'),
          Type.Literal('payu_IN_cashcard'),
          Type.Literal('payu_IN_nb'),
          Type.Literal('paytm'),
          Type.Literal('molpay_ebanking_VN'),
          Type.Literal('molpay_ebanking_MY'),
          Type.Literal('molpay_ebanking_direct_MY'),
          Type.Literal('swish'),
          Type.Literal('bizum'),
          Type.Literal('walley'),
          Type.Literal('walley_b2b'),
          Type.Literal('paypo'),
          Type.Literal('satispay'),
          Type.Literal('scalapay'),
          Type.Literal('scalapay_3x'),
          Type.Literal('scalapay_4x'),
          Type.Literal('molpay_fpx'),
          Type.Literal('payme'),
          Type.Literal('payme_pos'),
          Type.Literal('konbini'),
          Type.Literal('directEbanking'),
          Type.Literal('boletobancario'),
          Type.Literal('cashticket'),
          Type.Literal('ikano'),
          Type.Literal('karenmillen'),
          Type.Literal('oasis'),
          Type.Literal('warehouse'),
          Type.Literal('primeiropay_boleto'),
          Type.Literal('mada'),
          Type.Literal('benefit'),
          Type.Literal('knet'),
          Type.Literal('omannet'),
          Type.Literal('kcp_naverpay'),
          Type.Literal('fawry'),
          Type.Literal('atome'),
          Type.Literal('naps'),
          Type.Literal('nordea'),
          Type.Literal('boletobancario_bradesco'),
          Type.Literal('boletobancario_itau'),
          Type.Literal('boletobancario_santander'),
          Type.Literal('boletobancario_bancodobrasil'),
          Type.Literal('boletobancario_hsbc'),
          Type.Literal('molpay_maybank2u'),
          Type.Literal('molpay_cimb'),
          Type.Literal('molpay_rhb'),
          Type.Literal('molpay_amb'),
          Type.Literal('molpay_hlb'),
          Type.Literal('molpay_affin_epg'),
          Type.Literal('molpay_bankislam'),
          Type.Literal('molpay_publicbank'),
          Type.Literal('fpx_agrobank'),
          Type.Literal('touchngo'),
          Type.Literal('maybank2u_mae'),
          Type.Literal('duitnow'),
          Type.Literal('promptpay'),
          Type.Literal('twint_pos'),
          Type.Literal('alipay_hk'),
          Type.Literal('alipay_hk_web'),
          Type.Literal('alipay_hk_wap'),
          Type.Literal('alipay_wap'),
          Type.Literal('balanceplatform'),
        ],
        { description: 'The payment method type.' },
      ),
    ),
  },
  { ref: 'PaymentDetails', additionalProperties: false },
)

export type PaymentDetails = Static<typeof PaymentDetailsSchema>

export const PaymentDetailsRequestSchema = Type.Object(
  {
    authenticationData: Type.Optional(DetailsRequestAuthenticationDataSchema),
    details: PaymentCompletionDetailsSchema,
    paymentData: Type.Optional(
      Type.String({
        maxLength: 200000,
        description:
          'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
      }),
    ),
    threeDSAuthenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'PaymentDetailsRequest', additionalProperties: false },
)

export type PaymentDetailsRequest = Static<typeof PaymentDetailsRequestSchema>

export const PaymentDetailsResponseSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            CheckoutThreeDS2ActionSchema,
            Type.Object({ type: Type.Literal('threeDS2') }),
          ]),
        ],
        {
          description:
            'Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases.',
        },
      ),
    ),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: Type.Optional(AmountSchema),
    donationToken: Type.Optional(
      Type.String({ description: 'Donation Token containing payment details for Adyen Giving.' }),
    ),
    fraudResult: Type.Optional(FraudResultSchema),
    merchantReference: Type.Optional(
      Type.String({ description: 'The reference used during the /payments request.' }),
    ),
    opi: Type.Optional(OpiResponseSchema),
    order: Type.Optional(CheckoutOrderResponseSchema),
    paymentMethod: Type.Optional(ResponsePaymentMethodSchema),
    paymentValidations: Type.Optional(PaymentValidationsResponseSchema),
    pspReference: Type.Optional(
      Type.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: Type.Optional(
      Type.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: Type.Optional(
      Type.String({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
      }),
    ),
    resultCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AuthenticationFinished'),
          Type.Literal('AuthenticationNotRequired'),
          Type.Literal('Authorised'),
          Type.Literal('Cancelled'),
          Type.Literal('ChallengeShopper'),
          Type.Literal('Error'),
          Type.Literal('IdentifyShopper'),
          Type.Literal('PartiallyAuthorised'),
          Type.Literal('Pending'),
          Type.Literal('PresentToShopper'),
          Type.Literal('Received'),
          Type.Literal('RedirectShopper'),
          Type.Literal('Refused'),
          Type.Literal('Success'),
        ],
        {
          description:
            "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
        },
      ),
    ),
    shopperLocale: Type.Optional(Type.String({ description: 'The shopperLocale.' })),
    threeDS2ResponseData: Type.Optional(ThreeDS2ResponseDataSchema),
    threeDS2Result: Type.Optional(ThreeDS2ResultSchema),
    threeDSPaymentData: Type.Optional(
      Type.String({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  },
  { ref: 'PaymentDetailsResponse', additionalProperties: false },
)

export type PaymentDetailsResponse = Static<typeof PaymentDetailsResponseSchema>

export const PaymentLinkRequestSchema = Type.Object(
  {
    allowedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    billingAddress: Type.Optional(AddressSchema),
    blockedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ maxLength: 100, description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Type.Optional(AddressSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: Type.Optional(FundOriginSchema),
    fundRecipient: Type.Optional(FundRecipientSchema),
    installmentOptions: Type.Optional(
      Type.Record(Type.String(), InstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        maxLength: 16,
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    reference: Type.String({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('billingAddress'),
          Type.Literal('deliveryAddress'),
          Type.Literal('shopperEmail'),
          Type.Literal('shopperName'),
          Type.Literal('telephoneNumber'),
        ]),
        {
          description:
            "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        },
      ),
    ),
    returnUrl: Type.Optional(
      Type.String({
        maxLength: 8000,
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: Type.Optional(RiskDataSchema),
    shopperEmail: Type.Optional(
      Type.String({ maxLength: 500, description: "The shopper's email address." }),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: Type.Optional(NameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: Type.Optional(
      Type.Boolean({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
        default: true,
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ maxLength: 32, description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Type.Optional(
      Type.String({ description: 'The physical store, for which this payment is processed.' }),
    ),
    storePaymentMethodMode: Type.Optional(
      Type.Union(
        [Type.Literal('askForConsent'), Type.Literal('disabled'), Type.Literal('enabled')],
        {
          description:
            'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        },
      ),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Type.Optional(
      Type.String({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: Type.Optional(CheckoutSessionThreeDS2RequestDataSchema),
  },
  { ref: 'PaymentLinkRequest', additionalProperties: false },
)

export type PaymentLinkRequest = Static<typeof PaymentLinkRequestSchema>

export const PaymentLinkResponseSchema = Type.Object(
  {
    allowedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    billingAddress: Type.Optional(AddressSchema),
    blockedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ maxLength: 100, description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: Type.Optional(AddressSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: Type.Optional(FundOriginSchema),
    fundRecipient: Type.Optional(FundRecipientSchema),
    id: Type.String({ description: 'A unique identifier of the payment link.', readOnly: true }),
    installmentOptions: Type.Optional(
      Type.Record(Type.String(), InstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        maxLength: 16,
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    reference: Type.String({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('billingAddress'),
          Type.Literal('deliveryAddress'),
          Type.Literal('shopperEmail'),
          Type.Literal('shopperName'),
          Type.Literal('telephoneNumber'),
        ]),
        {
          description:
            "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        },
      ),
    ),
    returnUrl: Type.Optional(
      Type.String({
        maxLength: 8000,
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: Type.Optional(RiskDataSchema),
    shopperEmail: Type.Optional(
      Type.String({ maxLength: 500, description: "The shopper's email address." }),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: Type.Optional(NameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: Type.Optional(
      Type.Boolean({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
        default: true,
      }),
    ),
    socialSecurityNumber: Type.Optional(
      Type.String({ maxLength: 32, description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('completed'),
        Type.Literal('expired'),
        Type.Literal('paid'),
        Type.Literal('paymentPending'),
      ],
      {
        description:
          'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
      },
    ),
    store: Type.Optional(
      Type.String({ description: 'The physical store, for which this payment is processed.' }),
    ),
    storePaymentMethodMode: Type.Optional(
      Type.Union(
        [Type.Literal('askForConsent'), Type.Literal('disabled'), Type.Literal('enabled')],
        {
          description:
            'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        },
      ),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: Type.Optional(
      Type.String({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: Type.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    url: Type.String({
      description: 'The URL at which the shopper can complete the payment.',
      readOnly: true,
    }),
  },
  { ref: 'PaymentLinkResponse', additionalProperties: false },
)

export type PaymentLinkResponse = Static<typeof PaymentLinkResponseSchema>

export const PaymentMethodUPIAppsSchema = Type.Object(
  {
    appIdentifierInfo: Type.Optional(AppIdentifierInfoSchema),
    id: Type.String({
      description: 'The unique identifier of this app, to submit in requests to /payments.',
    }),
    name: Type.String({ description: 'A localized name of the app.' }),
  },
  { ref: 'PaymentMethodUPIApps', additionalProperties: false },
)

export type PaymentMethodUPIApps = Static<typeof PaymentMethodUPIAppsSchema>

export const PaymentMethodGroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the group.' })),
    paymentMethodData: Type.Optional(
      Type.String({
        description:
          'Echo data to be used if the payment method is displayed as part of this group.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The unique code of the group.' })),
  },
  { ref: 'PaymentMethodGroup', additionalProperties: false },
)

export type PaymentMethodGroup = Static<typeof PaymentMethodGroupSchema>

export const PaymentMethodIssuerSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
        default: false,
      }),
    ),
    id: Type.String({
      description: 'The unique identifier of this issuer, to submit in requests to /payments.',
    }),
    name: Type.String({ description: 'A localized name of the issuer.' }),
  },
  { ref: 'PaymentMethodIssuer', additionalProperties: false },
)

export type PaymentMethodIssuer = Static<typeof PaymentMethodIssuerSchema>

export const PaymentMethodSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(PaymentMethodUPIAppsSchema, {
        description: 'A list of apps for this payment method.',
      }),
    ),
    brand: Type.Optional(
      Type.String({
        description: 'Brand for the selected gift card. For example: plastix, hmclub.',
      }),
    ),
    brands: Type.Optional(
      Type.Array(Type.String(), { description: 'List of possible brands. For example: visa, mc.' }),
    ),
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The configuration of the payment method.',
      }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description: 'The funding source of the payment method.',
      }),
    ),
    group: Type.Optional(PaymentMethodGroupSchema),
    inputDetails: Type.Optional(
      Type.Array(InputDetailSchema, {
        description:
          'All input details to be provided to complete the payment with this payment method.',
        deprecated: true,
      }),
    ),
    issuers: Type.Optional(
      Type.Array(PaymentMethodIssuerSchema, {
        description: 'A list of issuers for this payment method.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The displayable name of this payment method.' }),
    ),
    promoted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this payment method should be promoted or not.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The unique payment method code.' })),
  },
  { ref: 'PaymentMethod', additionalProperties: false },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentMethodToStoreSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    cvc: Type.Optional(
      Type.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: Type.Optional(
      Type.String({ maxLength: 40000, description: 'The encrypted card.' }),
    ),
    encryptedCardNumber: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedSecurityCode: Type.Optional(
      Type.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: Type.Optional(Type.String({ description: 'The name of the card holder.' })),
    number: Type.Optional(
      Type.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Set to **scheme**.' })),
  },
  { ref: 'PaymentMethodToStore', additionalProperties: false },
)

export type PaymentMethodToStore = Static<typeof PaymentMethodToStoreSchema>

export const PaymentMethodsRequestSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: Type.Optional(AmountSchema),
    blockedPaymentMethods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    browserInfo: Type.Optional(BrowserInfoSchema),
    channel: Type.Optional(
      Type.Union([Type.Literal('iOS'), Type.Literal('Android'), Type.Literal('Web')], {
        description:
          'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    order: Type.Optional(EncryptedOrderDataSchema),
    shopperConversionId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
    ),
    shopperEmail: Type.Optional(
      Type.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Type.Optional(
      Type.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    splitCardFundingSources: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: Type.Optional(
      Type.Union(
        [Type.Literal('exclusive'), Type.Literal('inclusive'), Type.Literal('skipFilter')],
        {
          description:
            'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
        },
      ),
    ),
    telephoneNumber: Type.Optional(
      Type.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
  },
  { ref: 'PaymentMethodsRequest', additionalProperties: false },
)

export type PaymentMethodsRequest = Static<typeof PaymentMethodsRequestSchema>

export const StoredPaymentMethodSchema = Type.Object(
  {
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: Type.Optional(
      Type.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    brand: Type.Optional(Type.String({ description: 'The brand of the card.' })),
    cashtag: Type.Optional(Type.String({ description: 'The shopper’s Cash App Pay Cashtag.' })),
    expiryMonth: Type.Optional(
      Type.String({ description: 'The two-digit month when the card expires' }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    externalToken: Type.Optional(
      Type.String({
        description:
          "The token issued by an external tokenization service representing the shopper's payment method",
      }),
    ),
    holderName: Type.Optional(
      Type.String({ description: 'The name of the payment method holder.' }),
    ),
    iban: Type.Optional(Type.String({ description: 'The IBAN of the bank account.' })),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier of this stored payment method.' }),
    ),
    label: Type.Optional(Type.String({ description: 'The shopper’s issuer account label' })),
    lastFour: Type.Optional(Type.String({ description: 'The last four digits of the PAN.' })),
    name: Type.Optional(
      Type.String({ description: 'The display name of the stored payment method.' }),
    ),
    networkTxReference: Type.Optional(
      Type.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: Type.Optional(Type.String({ description: 'The name of the bank account holder.' })),
    shopperEmail: Type.Optional(Type.String({ description: 'The shopper’s email address.' })),
    supportedRecurringProcessingModels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The supported recurring processing models for this stored payment method.',
      }),
    ),
    supportedShopperInteractions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The supported shopper interactions for this stored payment method.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of payment method.' })),
  },
  { ref: 'StoredPaymentMethod', additionalProperties: false },
)

export type StoredPaymentMethod = Static<typeof StoredPaymentMethodSchema>

export const PaymentMethodsResponseSchema = Type.Object(
  {
    paymentMethods: Type.Optional(
      Type.Array(PaymentMethodSchema, {
        description: 'Detailed list of payment methods required to generate payment forms.',
      }),
    ),
    storedPaymentMethods: Type.Optional(
      Type.Array(StoredPaymentMethodSchema, { description: 'List of all stored payment methods.' }),
    ),
  },
  { ref: 'PaymentMethodsResponse', additionalProperties: false },
)

export type PaymentMethodsResponse = Static<typeof PaymentMethodsResponseSchema>

export const PaymentRefundRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    capturePspReference: Type.Optional(
      Type.String({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    enhancedSchemeData: Type.Optional(EnhancedSchemeDataSchema),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('FRAUD'),
            Type.Literal('CUSTOMER REQUEST'),
            Type.Literal('RETURN'),
            Type.Literal('DUPLICATE'),
            Type.Literal('OTHER'),
          ],
          {
            description:
              'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
          },
        ),
        Type.Null(),
      ]),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the refund request. Maximum length: 80 characters.',
      }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  },
  { ref: 'PaymentRefundRequest', additionalProperties: false },
)

export type PaymentRefundRequest = Static<typeof PaymentRefundRequestSchema>

export const PaymentRefundResponseSchema = Type.Object(
  {
    amount: AmountSchema,
    capturePspReference: Type.Optional(
      Type.String({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('FRAUD'),
            Type.Literal('CUSTOMER REQUEST'),
            Type.Literal('RETURN'),
            Type.Literal('DUPLICATE'),
            Type.Literal('OTHER'),
          ],
          { description: 'Your reason for the refund request.' },
        ),
        Type.Null(),
      ]),
    ),
    paymentPspReference: Type.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the refund request.",
    }),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the refund request.' }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: Type.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
    store: Type.Optional(
      Type.String({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  },
  { ref: 'PaymentRefundResponse', additionalProperties: false },
)

export type PaymentRefundResponse = Static<typeof PaymentRefundResponseSchema>

export const PixRecurringSchema = Type.Object(
  {
    billingDate: Type.Optional(
      Type.String({
        description:
          "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
      }),
    ),
    businessDayOnly: Type.Optional(
      Type.Boolean({
        description: 'Flag used to define whether liquidation can happen only on business days',
      }),
    ),
    endsAt: Type.Optional(
      Type.String({
        description:
          'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
      }),
    ),
    frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('half-yearly'),
          Type.Literal('yearly'),
        ],
        { description: 'The frequency at which the shopper will be charged.' },
      ),
    ),
    minAmount: Type.Optional(AmountSchema),
    originalPspReference: Type.Optional(
      Type.String({
        description:
          'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
      }),
    ),
    recurringAmount: Type.Optional(AmountSchema),
    recurringStatement: Type.Optional(
      Type.String({
        description:
          "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    retryPolicy: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      }),
    ),
    startsAt: Type.Optional(
      Type.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
      }),
    ),
  },
  { ref: 'PixRecurring', additionalProperties: false },
)

export type PixRecurring = Static<typeof PixRecurringSchema>

export const PixDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    pixRecurring: Type.Optional(PixRecurringSchema),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('pix', { description: 'The payment method type.' })),
  },
  { ref: 'PixDetails', additionalProperties: false },
)

export type PixDetails = Static<typeof PixDetailsSchema>

export const ScreenDimensionsSchema = Type.Object(
  { height: Type.Optional(Type.Integer()), width: Type.Optional(Type.Integer()) },
  { ref: 'ScreenDimensions', additionalProperties: false },
)

export type ScreenDimensions = Static<typeof ScreenDimensionsSchema>

export const PixPayByBankRiskSignalsSchema = Type.Object(
  {
    confidenceScore: Type.Optional(ConfidenceScoreSchema),
    elapsedTimeSinceBoot: Type.Optional(Type.Integer()),
    isRootedDevice: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String()),
    osVersion: Type.Optional(Type.String({ maxLength: 32 })),
    screenBrightness: Type.Optional(Type.Integer()),
    screenDimensions: Type.Optional(ScreenDimensionsSchema),
    userTimeZoneOffset: Type.Optional(Type.Integer()),
  },
  { ref: 'PixPayByBankRiskSignals', additionalProperties: false },
)

export type PixPayByBankRiskSignals = Static<typeof PixPayByBankRiskSignalsSchema>

export const PixPayByBankDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deviceId: Type.Optional(Type.String({ maxLength: 36 })),
    issuer: Type.Optional(Type.String()),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    riskSignals: Type.Optional(PixPayByBankRiskSignalsSchema),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('paybybank_pix', { description: '**paybybank_pix**', default: 'paybybank_pix' }),
    ),
  },
  { ref: 'PixPayByBankDetails', additionalProperties: false },
)

export type PixPayByBankDetails = Static<typeof PixPayByBankDetailsSchema>

export const PseDetailsSchema = Type.Object(
  {
    bank: Type.String({ description: "The shopper's bank." }),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    clientType: Type.String({ description: 'The client type.' }),
    identification: Type.String({ description: 'The identification code.' }),
    identificationType: Type.String({ description: 'The identification type.' }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(Type.Literal('pse_payulatam', { description: 'The payment method type.' })),
  },
  { ref: 'PseDetails', additionalProperties: false },
)

export type PseDetails = Static<typeof PseDetailsSchema>

export const RakutenPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('rakutenpay', { description: '**rakutenpay**', default: 'rakutenpay' }),
    ),
  },
  { ref: 'RakutenPayDetails', additionalProperties: false },
)

export type RakutenPayDetails = Static<typeof RakutenPayDetailsSchema>

export const RatepayDetailsSchema = Type.Object(
  {
    billingAddress: Type.Optional(
      Type.String({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Type.Optional(
      Type.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: Type.Optional(
      Type.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('ratepay'), Type.Literal('ratepay_directdebit')], {
        description: '**ratepay**',
        default: 'ratepay',
      }),
    ),
  },
  { ref: 'RatepayDetails', additionalProperties: false },
)

export type RatepayDetails = Static<typeof RatepayDetailsSchema>

export const RivertyDetailsSchema = Type.Object(
  {
    billingAddress: Type.Optional(
      Type.String({ description: 'The address where to send the invoice.' }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    deliveryAddress: Type.Optional(
      Type.String({ description: 'The address where the goods should be delivered.' }),
    ),
    deviceFingerprint: Type.Optional(
      Type.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    iban: Type.Optional(
      Type.String({ maxLength: 34, description: 'The iban number of the customer ' }),
    ),
    merchantData: Type.Optional(
      Type.String({
        maxLength: 10240,
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization.',
      }),
    ),
    personalDetails: Type.Optional(
      Type.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(Type.String({ description: 'The payment method subtype.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('riverty'),
          Type.Literal('riverty_account'),
          Type.Literal('riverty_installments'),
          Type.Literal('sepadirectdebit_riverty'),
        ],
        { description: '**riverty**', default: 'riverty' },
      ),
    ),
  },
  { ref: 'RivertyDetails', additionalProperties: false },
)

export type RivertyDetails = Static<typeof RivertyDetailsSchema>

export const SamsungPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    samsungPayToken: Type.String({
      maxLength: 10000,
      description: 'The payload you received from the Samsung Pay SDK response.',
    }),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('samsungpay', { description: '**samsungpay**', default: 'samsungpay' }),
    ),
  },
  { ref: 'SamsungPayDetails', additionalProperties: false },
)

export type SamsungPayDetails = Static<typeof SamsungPayDetailsSchema>

export const SepaDirectDebitDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    dueDate: Type.Optional(
      Type.String({ description: "The date that the the shopper's bank account is charged." }),
    ),
    iban: Type.Optional(
      Type.String({ description: 'The International Bank Account Number (IBAN).' }),
    ),
    ownerName: Type.Optional(Type.String({ description: 'The name of the bank account holder.' })),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('sepadirectdebit'), Type.Literal('sepadirectdebit_amazonpay')], {
        description: '**sepadirectdebit**',
        default: 'sepadirectdebit',
      }),
    ),
  },
  { ref: 'SepaDirectDebitDetails', additionalProperties: false },
)

export type SepaDirectDebitDetails = Static<typeof SepaDirectDebitDetailsSchema>

export const StoredPaymentMethodDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('alipay_plus'),
          Type.Literal('alipay_plus_alipay_cn'),
          Type.Literal('alipay_plus_alipay_hk'),
          Type.Literal('alipay_plus_dana'),
          Type.Literal('alipay_plus_gcash'),
          Type.Literal('alipay_plus_kakaopay'),
          Type.Literal('alipay_plus_kplus'),
          Type.Literal('alipay_plus_naverpay'),
          Type.Literal('alipay_plus_rabbitlinepay'),
          Type.Literal('alipay_plus_tosspay'),
          Type.Literal('alipay_plus_touchngo'),
          Type.Literal('alipay_plus_truemoney'),
          Type.Literal('bcmc_mobile'),
          Type.Literal('bcmc_mobile_QR'),
          Type.Literal('bcmc_mobile_app'),
          Type.Literal('momo_wallet'),
          Type.Literal('momo_wallet_app'),
          Type.Literal('revolutpay'),
          Type.Literal('paymaya_wallet'),
          Type.Literal('grabpay_SG'),
          Type.Literal('grabpay_MY'),
          Type.Literal('grabpay_TH'),
          Type.Literal('grabpay_ID'),
          Type.Literal('grabpay_VN'),
          Type.Literal('grabpay_PH'),
          Type.Literal('oxxo'),
          Type.Literal('gcash'),
          Type.Literal('dana'),
          Type.Literal('kakaopay'),
          Type.Literal('truemoney'),
          Type.Literal('paysafecard'),
          Type.Literal('gopay_wallet'),
        ],
        { description: 'The payment method type.' },
      ),
    ),
  },
  { ref: 'StoredPaymentMethodDetails', additionalProperties: false },
)

export type StoredPaymentMethodDetails = Static<typeof StoredPaymentMethodDetailsSchema>

export const TwintDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: Type.Optional(Type.String({ description: 'The type of flow to initiate.' })),
    type: Type.Optional(Type.Literal('twint', { description: 'The payment method type.' })),
  },
  { ref: 'TwintDetails', additionalProperties: false },
)

export type TwintDetails = Static<typeof TwintDetailsSchema>

export const UpiCollectDetailsSchema = Type.Object(
  {
    billingSequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('upi_collect', { description: '**upi_collect**', default: 'upi_collect' }),
    ),
    virtualPaymentAddress: Type.Optional(
      Type.String({ description: 'The virtual payment address for UPI.' }),
    ),
  },
  { ref: 'UpiCollectDetails', additionalProperties: false },
)

export type UpiCollectDetails = Static<typeof UpiCollectDetailsSchema>

export const UpiIntentDetailsSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description: 'TPAP (Third Party Application) Id that is being used to make the UPI payment',
      }),
    ),
    billingSequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('upi_intent', { description: '**upi_intent**', default: 'upi_intent' }),
    ),
  },
  { ref: 'UpiIntentDetails', additionalProperties: false },
)

export type UpiIntentDetails = Static<typeof UpiIntentDetailsSchema>

export const UpiQrDetailsSchema = Type.Object(
  {
    billingSequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(Type.Literal('upi_qr', { description: '**upi_qr**', default: 'upi_qr' })),
  },
  { ref: 'UpiQrDetails', additionalProperties: false },
)

export type UpiQrDetails = Static<typeof UpiQrDetailsSchema>

export const VippsDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    telephoneNumber: Type.String({ description: '' }),
    type: Type.Optional(Type.Literal('vipps', { description: '**vipps**', default: 'vipps' })),
  },
  { ref: 'VippsDetails', additionalProperties: false },
)

export type VippsDetails = Static<typeof VippsDetailsSchema>

export const VisaCheckoutDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    fundingSource: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Literal('visacheckout', { description: '**visacheckout**', default: 'visacheckout' }),
    ),
    visaCheckoutCallId: Type.String({
      description:
        'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
    }),
  },
  { ref: 'VisaCheckoutDetails', additionalProperties: false },
)

export type VisaCheckoutDetails = Static<typeof VisaCheckoutDetailsSchema>

export const WeChatPayDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('wechatpay'), Type.Literal('wechatpay_pos')], {
        description: '**wechatpay**',
        default: 'wechatpay',
      }),
    ),
  },
  { ref: 'WeChatPayDetails', additionalProperties: false },
)

export type WeChatPayDetails = Static<typeof WeChatPayDetailsSchema>

export const WeChatPayMiniProgramDetailsSchema = Type.Object(
  {
    appId: Type.Optional(Type.String()),
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    openid: Type.Optional(Type.String()),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('wechatpayMiniProgram', {
        description: '**wechatpayMiniProgram**',
        default: 'wechatpayMiniProgram',
      }),
    ),
  },
  { ref: 'WeChatPayMiniProgramDetails', additionalProperties: false },
)

export type WeChatPayMiniProgramDetails = Static<typeof WeChatPayMiniProgramDetailsSchema>

export const ZipDetailsSchema = Type.Object(
  {
    checkoutAttemptId: Type.Optional(
      Type.String({ description: 'The checkout attempt identifier.' }),
    ),
    clickAndCollect: Type.Optional(
      Type.String({
        description:
          'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
      }),
    ),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: Type.Optional(
      Type.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('zip'), Type.Literal('zip_pos')], {
        description: '**zip**',
        default: 'zip',
      }),
    ),
  },
  { ref: 'ZipDetails', additionalProperties: false },
)

export type ZipDetails = Static<typeof ZipDetailsSchema>

export const PaymentValidationsNameRequestSchema = Type.Object(
  {
    status: Type.String({
      description:
        'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
    }),
  },
  { ref: 'PaymentValidationsNameRequest', additionalProperties: false },
)

export type PaymentValidationsNameRequest = Static<typeof PaymentValidationsNameRequestSchema>

export const PaymentValidationsSchema = Type.Object(
  { name: Type.Optional(PaymentValidationsNameRequestSchema) },
  { ref: 'PaymentValidations', additionalProperties: false },
)

export type PaymentValidations = Static<typeof PaymentValidationsSchema>

export const TokenizedShopperTaxIdentificationSchema = Type.Object(
  {
    verifiedShopperTaxIdentificationToken: Type.String({
      maxLength: 5000,
      description:
        'The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it.',
    }),
  },
  { ref: 'TokenizedShopperTaxIdentification', additionalProperties: false },
)

export type TokenizedShopperTaxIdentification = Static<
  typeof TokenizedShopperTaxIdentificationSchema
>

export const ShopperTaxInfoSchema = Type.Object(
  {
    taxCountryCode: Type.String({
      maxLength: 2,
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
    }),
    taxIdentificationNumber: Type.String({
      maxLength: 20,
      description: 'The shopper’s tax identification number.',
    }),
  },
  { ref: 'ShopperTaxInfo', additionalProperties: false },
)

export type ShopperTaxInfo = Static<typeof ShopperTaxInfoSchema>

export const SurchargeSchema = Type.Object(
  {
    value: Type.Integer({
      description:
        'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
    }),
  },
  { ref: 'Surcharge', additionalProperties: false },
)

export type Surcharge = Static<typeof SurchargeSchema>

export const TokenizedTaxCalculationSchema = Type.Object(
  {
    taxCalculationToken: Type.String({
      maxLength: 5000,
      description:
        'The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it.',
    }),
  },
  { ref: 'TokenizedTaxCalculation', additionalProperties: false },
)

export type TokenizedTaxCalculation = Static<typeof TokenizedTaxCalculationSchema>

export const PaymentRequestSchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    additionalAmount: Type.Optional(AmountSchema),
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    authenticationData: Type.Optional(AuthenticationDataSchema),
    bankAccount: Type.Optional(CheckoutBankAccountSchema),
    billingAddress: Type.Optional(BillingAddressSchema),
    browserInfo: Type.Optional(BrowserInfoSchema),
    captureDelayHours: Type.Optional(
      Type.Integer({
        description:
          'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
      }),
    ),
    channel: Type.Optional(
      Type.Union([Type.Literal('iOS'), Type.Literal('Android'), Type.Literal('Web')], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      }),
    ),
    checkoutAttemptId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    company: Type.Optional(CompanySchema),
    countryCode: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: Type.Optional(ForexQuoteSchema),
    deliverAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deliveryAddress: Type.Optional(DeliveryAddressSchema),
    deliveryDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        deprecated: true,
      }),
    ),
    deviceFingerprint: Type.Optional(
      Type.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    enableOneClick: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: Type.Optional(EnhancedSchemeDataSchema),
    entityType: Type.Optional(
      Type.Union([Type.Literal('NaturalPerson'), Type.Literal('CompanyName')], {
        description: 'The type of the entity the payment is processed for.',
      }),
    ),
    fraudOffset: Type.Optional(
      Type.Integer({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      }),
    ),
    fundOrigin: Type.Optional(FundOriginSchema),
    fundRecipient: Type.Optional(FundRecipientSchema),
    industryUsage: Type.Optional(
      Type.Union(
        [Type.Literal('delayedCharge'), Type.Literal('installment'), Type.Literal('noShow')],
        {
          description:
            'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        },
      ),
    ),
    installments: Type.Optional(InstallmentsSchema),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    localizedShopperStatement: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mandate: Type.Optional(MandateSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
      }),
    ),
    merchantRiskIndicator: Type.Optional(MerchantRiskIndicatorSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mpiData: Type.Optional(ThreeDSecureDataSchema),
    opi: Type.Optional(OpiRequestSchema),
    order: Type.Optional(EncryptedOrderDataSchema),
    orderReference: Type.Optional(
      Type.String({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    origin: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: Type.Union(
      [
        Type.Intersect([
          AchDetailsSchema,
          Type.Object({ type: Type.Union([Type.Literal('ach'), Type.Literal('ach_plaid')]) }),
        ]),
        Type.Intersect([AffirmDetailsSchema, Type.Object({ type: Type.Literal('affirm') })]),
        Type.Intersect([
          AfterpayDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('afterpay_default'),
              Type.Literal('afterpaytouch'),
              Type.Literal('afterpaytouch_US'),
              Type.Literal('afterpaytouch_pos'),
              Type.Literal('clearpay'),
              Type.Literal('afterpay_b2b'),
            ]),
          }),
        ]),
        Type.Intersect([AlmaDetailsSchema, Type.Object({ type: Type.Literal('alma') })]),
        Type.Intersect([AmazonPayDetailsSchema, Type.Object({ type: Type.Literal('amazonpay') })]),
        Type.Intersect([AncvDetailsSchema, Type.Object({ type: Type.Literal('ancv') })]),
        Type.Intersect([
          AndroidPayDetailsSchema,
          Type.Object({ type: Type.Literal('androidpay') }),
        ]),
        Type.Intersect([ApplePayDetailsSchema, Type.Object({ type: Type.Literal('applepay') })]),
        Type.Intersect([AuPayDetailsSchema, Type.Object({ type: Type.Literal('aupay') })]),
        Type.Intersect([
          BacsDirectDebitDetailsSchema,
          Type.Object({ type: Type.Literal('directdebit_GB') }),
        ]),
        Type.Intersect([
          BillDeskDetailsSchema,
          Type.Object({
            type: Type.Union([Type.Literal('billdesk_online'), Type.Literal('billdesk_wallet')]),
          }),
        ]),
        Type.Intersect([BlikDetailsSchema, Type.Object({ type: Type.Literal('blik') })]),
        Type.Intersect([
          CardDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('bcmc'),
              Type.Literal('scheme'),
              Type.Literal('networkToken'),
              Type.Literal('altId'),
              Type.Literal('giftcard'),
              Type.Literal('alliancedata'),
              Type.Literal('card'),
            ]),
          }),
        ]),
        Type.Intersect([CashAppDetailsSchema, Type.Object({ type: Type.Literal('cashapp') })]),
        Type.Intersect([CellulantDetailsSchema, Type.Object({ type: Type.Literal('cellulant') })]),
        Type.Intersect([DBaraiDetailsSchema, Type.Object({ type: Type.Literal('dbarai') })]),
        Type.Intersect([
          DirectDebitAuDetailsSchema,
          Type.Object({ type: Type.Literal('directdebit_AU') }),
        ]),
        Type.Intersect([
          DokuDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('doku'),
              Type.Literal('doku_wallet'),
              Type.Literal('doku_ovo'),
              Type.Literal('doku_permata_lite_atm'),
              Type.Literal('doku_permata_atm'),
              Type.Literal('doku_alfamart'),
              Type.Literal('doku_indomaret'),
              Type.Literal('doku_sinarmas_va'),
              Type.Literal('doku_bca_va'),
              Type.Literal('doku_mandiri_va'),
              Type.Literal('doku_cimb_va'),
              Type.Literal('doku_danamon_va'),
              Type.Literal('doku_bri_va'),
              Type.Literal('doku_bni_va'),
              Type.Literal('doku_bni'),
              Type.Literal('doku_paymentmethods'),
              Type.Literal('doku_atm_mandiri_va'),
              Type.Literal('doku_briepay'),
              Type.Literal('doku_mandiri_multipayment_lite'),
              Type.Literal('doku_card'),
              Type.Literal('doku_atm_mandiri_va_lite'),
              Type.Literal('doku_bca_klikpay'),
              Type.Literal('doku_mandiri_multipayment'),
              Type.Literal('doku_mandiri_clickpay'),
            ]),
          }),
        ]),
        Type.Intersect([
          DragonpayDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('dragonpay_ebanking'),
              Type.Literal('dragonpay_otc_banking'),
              Type.Literal('dragonpay_otc_non_banking'),
              Type.Literal('dragonpay_otc_philippines'),
            ]),
          }),
        ]),
        Type.Intersect([
          EBankingFinlandDetailsSchema,
          Type.Object({ type: Type.Literal('ebanking_FI') }),
        ]),
        Type.Intersect([
          EcontextVoucherDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('econtext_seven_eleven'),
              Type.Literal('econtext_online'),
              Type.Literal('econtext'),
              Type.Literal('econtext_stores'),
              Type.Literal('econtext_atm'),
            ]),
          }),
        ]),
        Type.Intersect([
          EftDetailsSchema,
          Type.Object({ type: Type.Literal('eft_directdebit_CA') }),
        ]),
        Type.Intersect([
          ExternalTokenDetailsSchema,
          Type.Object({ type: Type.Literal('externalToken') }),
        ]),
        Type.Intersect([FastlaneDetailsSchema, Type.Object({ type: Type.Literal('fastlane') })]),
        Type.Intersect([
          GenericIssuerPaymentMethodDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('onlineBanking_PL'),
              Type.Literal('eps'),
              Type.Literal('onlineBanking_SK'),
              Type.Literal('onlineBanking_CZ'),
              Type.Literal('onlinebanking_IN'),
            ]),
          }),
        ]),
        Type.Intersect([GooglePayDetailsSchema, Type.Object({ type: Type.Literal('googlepay') })]),
        Type.Intersect([IdealDetailsSchema, Type.Object({ type: Type.Literal('ideal') })]),
        Type.Intersect([
          KlarnaDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('klarna'),
              Type.Literal('klarnapayments'),
              Type.Literal('klarnapayments_account'),
              Type.Literal('klarnapayments_b2b'),
              Type.Literal('klarna_paynow'),
              Type.Literal('klarna_account'),
              Type.Literal('klarna_b2b'),
            ]),
          }),
        ]),
        Type.Intersect([
          KlarnaNetworkDetailsSchema,
          Type.Object({ type: Type.Literal('klarna_network') }),
        ]),
        Type.Intersect([
          MasterpassDetailsSchema,
          Type.Object({ type: Type.Literal('masterpass') }),
        ]),
        Type.Intersect([MbwayDetailsSchema, Type.Object({ type: Type.Literal('mbway') })]),
        Type.Intersect([MobilePayDetailsSchema, Type.Object({ type: Type.Literal('mobilepay') })]),
        Type.Intersect([
          MolPayDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('molpay_ebanking_fpx_MY'),
              Type.Literal('molpay_ebanking_TH'),
              Type.Literal('molpay_krungsribank'),
              Type.Literal('molpay_krungthaibank'),
              Type.Literal('molpay_siamcommercialbank'),
              Type.Literal('molpay_bangkokbank'),
              Type.Literal('molpay_kbank'),
            ]),
          }),
        ]),
        Type.Intersect([
          OpenInvoiceDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('openinvoice'),
              Type.Literal('afterpay_directdebit'),
              Type.Literal('atome_pos'),
            ]),
          }),
        ]),
        Type.Intersect([
          PayByBankAISDirectDebitDetailsSchema,
          Type.Object({ type: Type.Literal('paybybank_AIS_DD') }),
        ]),
        Type.Intersect([
          PayByBankCADirectDebitDetailsSchema,
          Type.Object({ type: Type.Literal('paybybank_ca') }),
        ]),
        Type.Intersect([PayByBankDetailsSchema, Type.Object({ type: Type.Literal('paybybank') })]),
        Type.Intersect([PayPalDetailsSchema, Type.Object({ type: Type.Literal('paypal') })]),
        Type.Intersect([PayPayDetailsSchema, Type.Object({ type: Type.Literal('paypay') })]),
        Type.Intersect([PayToDetailsSchema, Type.Object({ type: Type.Literal('payto') })]),
        Type.Intersect([PayUUpiDetailsSchema, Type.Object({ type: Type.Literal('payu_IN_upi') })]),
        Type.Intersect([
          PayWithGoogleDetailsSchema,
          Type.Object({ type: Type.Literal('paywithgoogle') }),
        ]),
        Type.Intersect([
          PaymentDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('alipay'),
              Type.Literal('multibanco'),
              Type.Literal('bankTransfer'),
              Type.Literal('bankTransfer_IBAN'),
              Type.Literal('paynow'),
              Type.Literal('affirm_pos'),
              Type.Literal('iris'),
              Type.Literal('wero'),
              Type.Literal('trustly'),
              Type.Literal('trustlyvector'),
              Type.Literal('oney'),
              Type.Literal('facilypay'),
              Type.Literal('facilypay_3x'),
              Type.Literal('facilypay_4x'),
              Type.Literal('facilypay_6x'),
              Type.Literal('facilypay_10x'),
              Type.Literal('facilypay_12x'),
              Type.Literal('unionpay'),
              Type.Literal('kcp_banktransfer'),
              Type.Literal('kcp_payco'),
              Type.Literal('kcp_creditcard'),
              Type.Literal('wechatpaySDK'),
              Type.Literal('wechatpayQR'),
              Type.Literal('wechatpayWeb'),
              Type.Literal('molpay_boost'),
              Type.Literal('wallet_IN'),
              Type.Literal('payu_IN_cashcard'),
              Type.Literal('payu_IN_nb'),
              Type.Literal('paytm'),
              Type.Literal('molpay_ebanking_VN'),
              Type.Literal('molpay_ebanking_MY'),
              Type.Literal('molpay_ebanking_direct_MY'),
              Type.Literal('swish'),
              Type.Literal('bizum'),
              Type.Literal('walley'),
              Type.Literal('walley_b2b'),
              Type.Literal('paypo'),
              Type.Literal('satispay'),
              Type.Literal('scalapay'),
              Type.Literal('scalapay_3x'),
              Type.Literal('scalapay_4x'),
              Type.Literal('molpay_fpx'),
              Type.Literal('payme'),
              Type.Literal('payme_pos'),
              Type.Literal('konbini'),
              Type.Literal('directEbanking'),
              Type.Literal('boletobancario'),
              Type.Literal('cashticket'),
              Type.Literal('ikano'),
              Type.Literal('karenmillen'),
              Type.Literal('oasis'),
              Type.Literal('warehouse'),
              Type.Literal('primeiropay_boleto'),
              Type.Literal('mada'),
              Type.Literal('benefit'),
              Type.Literal('knet'),
              Type.Literal('omannet'),
              Type.Literal('kcp_naverpay'),
              Type.Literal('fawry'),
              Type.Literal('atome'),
              Type.Literal('naps'),
              Type.Literal('nordea'),
              Type.Literal('boletobancario_bradesco'),
              Type.Literal('boletobancario_itau'),
              Type.Literal('boletobancario_santander'),
              Type.Literal('boletobancario_bancodobrasil'),
              Type.Literal('boletobancario_hsbc'),
              Type.Literal('molpay_maybank2u'),
              Type.Literal('molpay_cimb'),
              Type.Literal('molpay_rhb'),
              Type.Literal('molpay_amb'),
              Type.Literal('molpay_hlb'),
              Type.Literal('molpay_affin_epg'),
              Type.Literal('molpay_bankislam'),
              Type.Literal('molpay_publicbank'),
              Type.Literal('fpx_agrobank'),
              Type.Literal('touchngo'),
              Type.Literal('maybank2u_mae'),
              Type.Literal('duitnow'),
              Type.Literal('promptpay'),
              Type.Literal('twint_pos'),
              Type.Literal('alipay_hk'),
              Type.Literal('alipay_hk_web'),
              Type.Literal('alipay_hk_wap'),
              Type.Literal('alipay_wap'),
              Type.Literal('balanceplatform'),
            ]),
          }),
        ]),
        Type.Intersect([PixDetailsSchema, Type.Object({ type: Type.Literal('pix') })]),
        Type.Intersect([
          PixPayByBankDetailsSchema,
          Type.Object({ type: Type.Literal('paybybank_pix') }),
        ]),
        Type.Intersect([PseDetailsSchema, Type.Object({ type: Type.Literal('pse_payulatam') })]),
        Type.Intersect([
          RakutenPayDetailsSchema,
          Type.Object({ type: Type.Literal('rakutenpay') }),
        ]),
        Type.Intersect([
          RatepayDetailsSchema,
          Type.Object({
            type: Type.Union([Type.Literal('ratepay'), Type.Literal('ratepay_directdebit')]),
          }),
        ]),
        Type.Intersect([
          RivertyDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('riverty_account'),
              Type.Literal('riverty'),
              Type.Literal('riverty_installments'),
              Type.Literal('sepadirectdebit_riverty'),
            ]),
          }),
        ]),
        Type.Intersect([
          SamsungPayDetailsSchema,
          Type.Object({ type: Type.Literal('samsungpay') }),
        ]),
        Type.Intersect([
          SepaDirectDebitDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('sepadirectdebit'),
              Type.Literal('sepadirectdebit_amazonpay'),
            ]),
          }),
        ]),
        Type.Intersect([
          StoredPaymentMethodDetailsSchema,
          Type.Object({
            type: Type.Union([
              Type.Literal('alipay_plus'),
              Type.Literal('alipay_plus_alipay_cn'),
              Type.Literal('alipay_plus_alipay_hk'),
              Type.Literal('alipay_plus_dana'),
              Type.Literal('alipay_plus_gcash'),
              Type.Literal('alipay_plus_kakaopay'),
              Type.Literal('alipay_plus_kplus'),
              Type.Literal('alipay_plus_naverpay'),
              Type.Literal('alipay_plus_rabbitlinepay'),
              Type.Literal('alipay_plus_tosspay'),
              Type.Literal('alipay_plus_touchngo'),
              Type.Literal('alipay_plus_truemoney'),
              Type.Literal('bcmc_mobile'),
              Type.Literal('bcmc_mobile_QR'),
              Type.Literal('bcmc_mobile_app'),
              Type.Literal('momo_wallet'),
              Type.Literal('momo_wallet_app'),
              Type.Literal('revolutpay'),
              Type.Literal('paymaya_wallet'),
              Type.Literal('grabpay_SG'),
              Type.Literal('grabpay_MY'),
              Type.Literal('grabpay_TH'),
              Type.Literal('grabpay_ID'),
              Type.Literal('grabpay_VN'),
              Type.Literal('grabpay_PH'),
              Type.Literal('oxxo'),
              Type.Literal('gcash'),
              Type.Literal('dana'),
              Type.Literal('kakaopay'),
              Type.Literal('truemoney'),
              Type.Literal('paysafecard'),
              Type.Literal('gopay_wallet'),
            ]),
          }),
        ]),
        Type.Intersect([TwintDetailsSchema, Type.Object({ type: Type.Literal('twint') })]),
        Type.Intersect([
          UpiCollectDetailsSchema,
          Type.Object({ type: Type.Literal('upi_collect') }),
        ]),
        Type.Intersect([UpiIntentDetailsSchema, Type.Object({ type: Type.Literal('upi_intent') })]),
        Type.Intersect([UpiQrDetailsSchema, Type.Object({ type: Type.Literal('upi_qr') })]),
        Type.Intersect([VippsDetailsSchema, Type.Object({ type: Type.Literal('vipps') })]),
        Type.Intersect([
          VisaCheckoutDetailsSchema,
          Type.Object({ type: Type.Literal('visacheckout') }),
        ]),
        Type.Intersect([
          WeChatPayDetailsSchema,
          Type.Object({
            type: Type.Union([Type.Literal('wechatpay'), Type.Literal('wechatpay_pos')]),
          }),
        ]),
        Type.Intersect([
          WeChatPayMiniProgramDetailsSchema,
          Type.Object({ type: Type.Literal('wechatpayMiniProgram') }),
        ]),
        Type.Intersect([
          ZipDetailsSchema,
          Type.Object({ type: Type.Union([Type.Literal('zip'), Type.Literal('zip_pos')]) }),
        ]),
      ],
      { description: 'The type and required details of a payment method to use.' },
    ),
    paymentValidations: Type.Optional(PaymentValidationsSchema),
    platformChargebackLogic: Type.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: Type.Optional(
      Type.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CardOnFile'),
          Type.Literal('Subscription'),
          Type.Literal('UnscheduledCardOnFile'),
        ],
        {
          description:
            "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        },
      ),
    ),
    redirectFromIssuerMethod: Type.Optional(
      Type.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: Type.Optional(
      Type.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: Type.String({
      maxLength: 80,
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
    }),
    returnUrl: Type.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: Type.Optional(RiskDataSchema),
    sessionValidity: Type.Optional(
      Type.String({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperConversionId: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
    ),
    shopperEmail: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          "The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Ecommerce'),
          Type.Literal('ContAuth'),
          Type.Literal('Moto'),
          Type.Literal('POS'),
        ],
        {
          description:
            'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        },
      ),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: Type.Optional(ShopperNameSchema),
    shopperReference: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    shopperStatement: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    shopperTaxIdentification: Type.Optional(TokenizedShopperTaxIdentificationSchema),
    shopperTaxInfo: Type.Optional(ShopperTaxInfoSchema),
    socialSecurityNumber: Type.Optional(
      Type.String({ maxLength: 50, description: "The shopper's social security number." }),
    ),
    splits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storePaymentMethod: Type.Optional(
      Type.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    subMerchants: Type.Optional(
      Type.Array(SubMerchantInfoSchema, {
        description:
          'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
      }),
    ),
    surcharge: Type.Optional(SurchargeSchema),
    taxCalculation: Type.Optional(TokenizedTaxCalculationSchema),
    telephoneNumber: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    thirdPartyTokenRedundancyInfo: Type.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: Type.Optional(ThreeDS2RequestFieldsSchema),
    threeDSAuthenticationOnly: Type.Optional(
      Type.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
        default: false,
      }),
    ),
    trustedShopper: Type.Optional(
      Type.Boolean({
        description: 'Set to true if the payment should be routed to a trusted MID.',
      }),
    ),
  },
  { ref: 'PaymentRequest', additionalProperties: false },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const PaymentReversalRequestSchema = Type.Object(
  {
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the reversal request. Maximum length: 80 characters.',
      }),
    ),
  },
  { ref: 'PaymentReversalRequest', additionalProperties: false },
)

export type PaymentReversalRequest = Static<typeof PaymentReversalRequestSchema>

export const PaymentReversalResponseSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: Type.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the reversal request.",
    }),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the reversal request.' }),
    ),
    status: Type.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { ref: 'PaymentReversalResponse', additionalProperties: false },
)

export type PaymentReversalResponse = Static<typeof PaymentReversalResponseSchema>

export const TaxTotalSchema = Type.Object(
  { amount: Type.Optional(AmountSchema) },
  { ref: 'TaxTotal', additionalProperties: false },
)

export type TaxTotal = Static<typeof TaxTotalSchema>

export const PaypalUpdateOrderRequestSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    deliveryAddress: Type.Optional(DeliveryAddressSchema),
    deliveryMethods: Type.Optional(
      Type.Array(DeliveryMethodSchema, {
        description: 'The list of new delivery methods and the cost of each.',
      }),
    ),
    discountAmount: Type.Optional(AmountSchema),
    paymentData: Type.Optional(
      Type.String({
        description:
          'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({ description: 'The original `pspReference` from the `/payments` response.' }),
    ),
    sessionId: Type.Optional(
      Type.String({ description: 'The original `sessionId` from the `/sessions` response.' }),
    ),
    shippingAmount: Type.Optional(AmountSchema),
    taxTotal: Type.Optional(TaxTotalSchema),
  },
  { ref: 'PaypalUpdateOrderRequest', additionalProperties: false },
)

export type PaypalUpdateOrderRequest = Static<typeof PaypalUpdateOrderRequestSchema>

export const PaypalUpdateOrderResponseSchema = Type.Object(
  {
    paymentData: Type.String({ description: 'The updated paymentData.' }),
    status: Type.Union([Type.Literal('error'), Type.Literal('success')], {
      description:
        'The status of the request. This indicates whether the order was successfully updated with PayPal.',
    }),
  },
  { ref: 'PaypalUpdateOrderResponse', additionalProperties: false },
)

export type PaypalUpdateOrderResponse = Static<typeof PaypalUpdateOrderResponseSchema>

export const ServiceErrorSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SessionResultResponseSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'A unique identifier of the session.' })),
    payments: Type.Optional(
      Type.Array(PaymentSchema, {
        description: 'A list of all authorised payments done for this session.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('canceled'),
          Type.Literal('completed'),
          Type.Literal('expired'),
          Type.Literal('paymentPending'),
          Type.Literal('refused'),
        ],
        {
          description:
            "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
        },
      ),
    ),
  },
  { ref: 'SessionResultResponse', additionalProperties: false },
)

export type SessionResultResponse = Static<typeof SessionResultResponseSchema>

export const StandalonePaymentCancelRequestSchema = Type.Object(
  {
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: Type.String({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
    }),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  },
  { ref: 'StandalonePaymentCancelRequest', additionalProperties: false },
)

export type StandalonePaymentCancelRequest = Static<typeof StandalonePaymentCancelRequestSchema>

export const StandalonePaymentCancelResponseSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: Type.String({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the cancel request.' }),
    ),
    status: Type.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { ref: 'StandalonePaymentCancelResponse', additionalProperties: false },
)

export type StandalonePaymentCancelResponse = Static<typeof StandalonePaymentCancelResponseSchema>

export const StoredPaymentMethodRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    opi: Type.Optional(OpiRequestSchema),
    paymentMethod: PaymentMethodToStoreSchema,
    recurringProcessingModel: Type.Union(
      [
        Type.Literal('CardOnFile'),
        Type.Literal('Subscription'),
        Type.Literal('UnscheduledCardOnFile'),
      ],
      {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      },
    ),
    shopperEmail: Type.Optional(
      Type.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
      }),
    ),
    shopperIP: Type.Optional(Type.String({ description: 'The IP address of a shopper.' })),
    shopperReference: Type.String({
      description: 'A unique identifier for the shopper (for example, user ID or account ID).',
    }),
  },
  { ref: 'StoredPaymentMethodRequest', additionalProperties: false },
)

export type StoredPaymentMethodRequest = Static<typeof StoredPaymentMethodRequestSchema>

export const UpdatePaymentLinkRequestSchema = Type.Object(
  {
    status: Type.Literal('expired', {
      description: 'Status of the payment link. Possible values:\n* **expired**',
    }),
  },
  { ref: 'UpdatePaymentLinkRequest', additionalProperties: false },
)

export type UpdatePaymentLinkRequest = Static<typeof UpdatePaymentLinkRequestSchema>

export const UtilityRequestSchema = Type.Object(
  {
    originDomains: Type.Array(Type.String(), {
      description: 'The list of origin domains, for which origin keys are requested.',
    }),
  },
  { ref: 'UtilityRequest', additionalProperties: false },
)

export type UtilityRequest = Static<typeof UtilityRequestSchema>

export const UtilityResponseSchema = Type.Object(
  {
    originKeys: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
      }),
    ),
  },
  { ref: 'UtilityResponse', additionalProperties: false },
)

export type UtilityResponse = Static<typeof UtilityResponseSchema>

export const CalculationTypeSchema = Type.Literal('lrsTcs', { ref: 'CalculationType' })

export type CalculationType = Static<typeof CalculationTypeSchema>

export const RemittancePurposeSchema = Type.Union(
  [
    Type.Literal('tourProgramme'),
    Type.Literal('travelNonTour'),
    Type.Literal('education'),
    Type.Literal('digital'),
  ],
  { ref: 'RemittancePurpose' },
)

export type RemittancePurpose = Static<typeof RemittancePurposeSchema>

export const SublimitStatusSchema = Type.Union(
  [Type.Literal('exceeded'), Type.Literal('notExceeded')],
  { ref: 'SublimitStatus' },
)

export type SublimitStatus = Static<typeof SublimitStatusSchema>

export const LrsContextSchema = Type.Object(
  { remittancePurpose: RemittancePurposeSchema, sublimitStatus: SublimitStatusSchema },
  { ref: 'LrsContext' },
)

export type LrsContext = Static<typeof LrsContextSchema>

export const TaxCalculationContextSchema = Type.Object(
  {
    calculationType: CalculationTypeSchema,
    lrs: LrsContextSchema,
    taxCountryCode: Type.String({
      pattern: '^[a-zA-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.',
    }),
  },
  { ref: 'TaxCalculationContext' },
)

export type TaxCalculationContext = Static<typeof TaxCalculationContextSchema>

export const TaxableAmountSchema = Type.Object(
  {
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      minimum: 1,
      maximum: 10000000000,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units)',
    }),
  },
  { ref: 'TaxableAmount' },
)

export type TaxableAmount = Static<typeof TaxableAmountSchema>

export const CalculateTaxRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    taxCalculationContext: TaxCalculationContextSchema,
    taxableAmount: TaxableAmountSchema,
  },
  { ref: 'CalculateTaxRequest' },
)

export type CalculateTaxRequest = Static<typeof CalculateTaxRequestSchema>

export const TaxAmountSchema = Type.Object(
  {
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      minimum: 0,
      maximum: 10000000000,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'TaxAmount' },
)

export type TaxAmount = Static<typeof TaxAmountSchema>

export const TaxCalculationComponentSchema = Type.Object(
  { taxAmount: Type.Optional(TaxAmountSchema), type: Type.Optional(CalculationTypeSchema) },
  { ref: 'TaxCalculationComponent' },
)

export type TaxCalculationComponent = Static<typeof TaxCalculationComponentSchema>

export const TaxCalculationSchema = Type.Object(
  {
    merchantAccount: Type.Optional(
      Type.String({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    ),
    taxCalculationContext: Type.Optional(TaxCalculationContextSchema),
    taxCalculations: Type.Optional(
      Type.Array(TaxCalculationComponentSchema, {
        description: 'The individual tax components calculated by Adyen.',
      }),
    ),
    taxableAmount: Type.Optional(TaxAmountSchema),
    totalAmount: Type.Optional(TaxAmountSchema),
    totalTaxAmount: Type.Optional(TaxAmountSchema),
  },
  { ref: 'TaxCalculation' },
)

export type TaxCalculation = Static<typeof TaxCalculationSchema>

export const CalculateTaxResponseSchema = Type.Object(
  {
    taxCalculation: Type.Optional(TaxCalculationSchema),
    taxCalculationReference: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 64,
        description: 'The unique reference for the tax calculation.',
      }),
    ),
    taxCalculationToken: Type.Optional(
      Type.String({
        description:
          'The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`.',
      }),
    ),
  },
  { ref: 'CalculateTaxResponse' },
)

export type CalculateTaxResponse = Static<typeof CalculateTaxResponseSchema>

export const CheckoutErrorResponseEntitySchema = Type.Object(
  {
    errorCode: Type.String(),
    errorType: Type.String(),
    message: Type.String(),
    pspReference: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
  },
  { ref: 'CheckoutErrorResponseEntity' },
)

export type CheckoutErrorResponseEntity = Static<typeof CheckoutErrorResponseEntitySchema>

export const SessionAmountUpdateSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: Type.Integer({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { ref: 'SessionAmountUpdate' },
)

export type SessionAmountUpdate = Static<typeof SessionAmountUpdateSchema>

export const CheckoutSessionPatchSessionRequestSchema = Type.Object(
  {
    amount: SessionAmountUpdateSchema,
    payable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
      }),
    ),
    sessionData: Type.String({
      minLength: 1,
      description:
        'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
    }),
  },
  { ref: 'CheckoutSessionPatchSessionRequest' },
)

export type CheckoutSessionPatchSessionRequest = Static<
  typeof CheckoutSessionPatchSessionRequestSchema
>

export const CheckoutSessionPatchSessionResponseSchema = Type.Object(
  { sessionData: Type.Optional(Type.String()) },
  { ref: 'CheckoutSessionPatchSessionResponse' },
)

export type CheckoutSessionPatchSessionResponse = Static<
  typeof CheckoutSessionPatchSessionResponseSchema
>

export const ShopperIdPaymentMethodSchema = Type.Object(
  { type: Type.String({ pattern: 'payTo|upi_collect', minLength: 0, maxLength: 50 }) },
  { ref: 'ShopperIdPaymentMethod' },
)

export type ShopperIdPaymentMethod = Static<typeof ShopperIdPaymentMethodSchema>

export const PayToPaymentMethodSchema = Type.Intersect(
  [
    ShopperIdPaymentMethodSchema,
    Type.Object({ shopperReference: Type.Optional(Type.String({ minLength: 0, maxLength: 256 })) }),
  ],
  { ref: 'PayToPaymentMethod' },
)

export type PayToPaymentMethod = Static<typeof PayToPaymentMethodSchema>

export const ResultSchema = Type.Union(
  [
    Type.Literal('VALID'),
    Type.Literal('INVALID'),
    Type.Literal('UNKNOWN'),
    Type.Literal('NOT_REQUIRED'),
  ],
  { ref: 'Result' },
)

export type Result = Static<typeof ResultSchema>

export const TaxIdentificationTypeSchema = Type.Literal('PAN', { ref: 'TaxIdentificationType' })

export type TaxIdentificationType = Static<typeof TaxIdentificationTypeSchema>

export const ShopperTaxIdentificationSchema = Type.Object(
  {
    taxCountryCode: Type.String({
      minLength: 1,
      description:
        "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
    }),
    taxIdentificationNumber: Type.String({
      minLength: 1,
      description: 'The tax identification number submitted for verification.',
    }),
    taxIdentificationType: TaxIdentificationTypeSchema,
  },
  { ref: 'ShopperTaxIdentification' },
)

export type ShopperTaxIdentification = Static<typeof ShopperTaxIdentificationSchema>

export const UPIPaymentMethodSchema = Type.Intersect(
  [
    ShopperIdPaymentMethodSchema,
    Type.Object({
      virtualPaymentAddress: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
    }),
  ],
  { ref: 'UPIPaymentMethod' },
)

export type UPIPaymentMethod = Static<typeof UPIPaymentMethodSchema>

export const ValidateShopperIdRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      minLength: 0,
      maxLength: 1000,
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    paymentMethod: ShopperIdPaymentMethodSchema,
    shopperEmail: Type.Optional(Type.String({ minLength: 0, maxLength: 300 })),
    shopperIP: Type.Optional(Type.String({ minLength: 0, maxLength: 15 })),
    shopperReference: Type.Optional(Type.String({ minLength: 0, maxLength: 256 })),
  },
  { ref: 'ValidateShopperIdRequest' },
)

export type ValidateShopperIdRequest = Static<typeof ValidateShopperIdRequestSchema>

export const ValidateShopperIdResponseSchema = Type.Object(
  {
    reason: Type.Optional(Type.String({ description: 'Reason for the result.' })),
    result: Type.Optional(ResultSchema),
  },
  { ref: 'ValidateShopperIdResponse' },
)

export type ValidateShopperIdResponse = Static<typeof ValidateShopperIdResponseSchema>

export const VerifiedShopperTaxIdentificationSchema = Type.Object(
  {
    maskedName: Type.Optional(
      Type.String({
        description:
          'The masked name of the tax identification holder. The full name is not returned.',
      }),
    ),
    taxCountryCode: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
      }),
    ),
    taxIdentificationType: Type.Optional(TaxIdentificationTypeSchema),
  },
  { ref: 'VerifiedShopperTaxIdentification' },
)

export type VerifiedShopperTaxIdentification = Static<typeof VerifiedShopperTaxIdentificationSchema>

export const VerifyShopperTaxIdentificationRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    shopperReference: Type.String({
      minLength: 3,
      maxLength: 256,
      description:
        'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`.\n\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
    }),
    shopperTaxIdentification: ShopperTaxIdentificationSchema,
  },
  { ref: 'VerifyShopperTaxIdentificationRequest' },
)

export type VerifyShopperTaxIdentificationRequest = Static<
  typeof VerifyShopperTaxIdentificationRequestSchema
>

export const VerifyShopperTaxIdentificationResponseSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          'The human-readable reason for an **INVALID** or **UNKNOWN** verification result.',
      }),
    ),
    reasonCode: Type.Optional(
      Type.String({ description: 'The code for an unsuccessful verification, if available.' }),
    ),
    result: Type.Optional(ResultSchema),
    taxVerificationReference: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 64,
        description:
          'The unique reference for the verification. Returned only when `result` is **VALID**.',
      }),
    ),
    verifiedShopperTaxIdentification: Type.Optional(VerifiedShopperTaxIdentificationSchema),
    verifiedShopperTaxIdentificationToken: Type.Optional(
      Type.String({
        description:
          'The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification.',
      }),
    ),
  },
  { ref: 'VerifyShopperTaxIdentificationResponse' },
)

export type VerifyShopperTaxIdentificationResponse = Static<
  typeof VerifyShopperTaxIdentificationResponseSchema
>

export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const IdempotencyKeyHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
