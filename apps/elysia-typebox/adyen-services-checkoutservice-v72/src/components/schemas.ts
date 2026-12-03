import { t } from 'elysia'

export const AccountInfoSchema = t.Object(
  {
    accountAgeIndicator: t.Optional(
      t.UnionEnum(
        ['notApplicable', 'thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'],
        {
          description:
            "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
          default: undefined,
        },
      ),
    ),
    accountChangeDate: t.Optional(
      t.Date({ description: "Date when the shopper's account was last changed." }),
    ),
    accountChangeIndicator: t.Optional(
      t.UnionEnum(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'], {
        description:
          "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
        default: undefined,
      }),
    ),
    accountCreationDate: t.Optional(
      t.Date({ description: "Date when the shopper's account was created." }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['notApplicable', 'credit', 'debit'], {
        description:
          'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
        default: undefined,
      }),
    ),
    addCardAttemptsDay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of attempts the shopper tried to add a card to their account in the last day.',
      }),
    ),
    deliveryAddressUsageDate: t.Optional(
      t.Date({ description: 'Date the selected delivery address was first used.' }),
    ),
    deliveryAddressUsageIndicator: t.Optional(
      t.UnionEnum(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'], {
        description:
          'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
        default: undefined,
      }),
    ),
    homePhone: t.Optional(
      t.String({
        description: "Shopper's home phone number (including the country code).",
        deprecated: true,
      }),
    ),
    mobilePhone: t.Optional(
      t.String({
        description: "Shopper's mobile phone number (including the country code).",
        deprecated: true,
      }),
    ),
    passwordChangeDate: t.Optional(
      t.Date({ description: 'Date when the shopper last changed their password.' }),
    ),
    passwordChangeIndicator: t.Optional(
      t.UnionEnum(
        ['notApplicable', 'thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'],
        {
          description:
            'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
          default: undefined,
        },
      ),
    ),
    pastTransactionsDay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
      }),
    ),
    pastTransactionsYear: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past year.',
      }),
    ),
    paymentAccountAge: t.Optional(
      t.Date({ description: "Date this payment method was added to the shopper's account." }),
    ),
    paymentAccountIndicator: t.Optional(
      t.UnionEnum(
        ['notApplicable', 'thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'],
        {
          description:
            "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
          default: undefined,
        },
      ),
    ),
    purchasesLast6Months: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of successful purchases in the last six months.',
      }),
    ),
    suspiciousActivity: t.Optional(
      t.Boolean({ description: 'Whether suspicious activity was recorded on this account.' }),
    ),
    workPhone: t.Optional(
      t.String({
        description: "Shopper's work phone number (including the country code).",
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AcctInfoSchema = t.Object(
  {
    chAccAgeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05'], {
        description:
          'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        default: undefined,
      }),
    ),
    chAccChange: t.Optional(
      t.String({
        description:
          'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccChangeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04'], {
        description:
          'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
        default: undefined,
      }),
    ),
    chAccPwChange: t.Optional(
      t.String({
        description:
          'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
      }),
    ),
    chAccPwChangeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05'], {
        description:
          'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        default: undefined,
      }),
    ),
    chAccString: t.Optional(
      t.String({
        description:
          'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    nbPurchaseAccount: t.Optional(
      t.String({
        description:
          'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
      }),
    ),
    paymentAccAge: t.Optional(
      t.String({
        description:
          'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    paymentAccInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05'], {
        description:
          'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
        default: undefined,
      }),
    ),
    provisionAttemptsDay: t.Optional(
      t.String({
        description: 'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
      }),
    ),
    shipAddressUsage: t.Optional(
      t.String({
        description:
          'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      }),
    ),
    shipAddressUsageInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04'], {
        description:
          'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
        default: undefined,
      }),
    ),
    shipNameIndicator: t.Optional(
      t.UnionEnum(['01', '02'], {
        description:
          'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
        default: undefined,
      }),
    ),
    suspiciousAccActivity: t.Optional(
      t.UnionEnum(['01', '02'], {
        description:
          'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
        default: undefined,
      }),
    ),
    txnActivityDay: t.Optional(
      t.String({
        maxLength: 3,
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
      }),
    ),
    txnActivityYear: t.Optional(
      t.String({
        maxLength: 3,
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AchDetailsSchema = t.Object(
  {
    accountHolderType: t.Optional(
      t.UnionEnum(['business', 'personal'], {
        description: 'The account holder type (personal or business).',
        default: undefined,
      }),
    ),
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankAccountType: t.Optional(
      t.UnionEnum(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings'], {
        description: 'The bank account type (checking, savings...).',
        default: undefined,
      }),
    ),
    bankLocationId: t.Optional(
      t.String({
        description:
          'The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    encryptedBankAccountNumber: t.Optional(
      t.String({
        description: 'Encrypted bank account number. The bank account number (without separators).',
      }),
    ),
    encryptedBankLocationId: t.Optional(
      t.String({
        description:
          'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: t.Optional(t.UnionEnum(['ach', 'ach_plaid'], { description: '**ach**', default: 'ach' })),
  },
  { additionalProperties: false, title: 'ACH Direct Debit' },
)

export const AdditionalData3DSecureSchema = t.Object(
  {
    allow3DS2: t.Optional(
      t.String({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
        deprecated: true,
      }),
    ),
    challengeWindowSize: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05'], {
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        default: undefined,
      }),
    ),
    executeThreeD: t.Optional(
      t.String({
        description:
          "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
        deprecated: true,
      }),
    ),
    mpiImplementationType: t.Optional(
      t.String({ description: 'In case of Secure+, this field must be set to **CUPSecurePlus**.' }),
    ),
    scaExemption: t.Optional(
      t.String({
        description:
          'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      }),
    ),
    threeDSVersion: t.Optional(
      t.String({
        description:
          "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataAirlineSchema = t.Object(
  {
    'airline.agency_invoice_number': t.Optional(
      t.String({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
      }),
    ),
    'airline.agency_plan_name': t.Optional(
      t.String({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.airline_code': t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.airline_designator_code': t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.boarding_fee': t.Optional(
      t.String({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
      }),
    ),
    'airline.computerized_reservation_system': t.Optional(
      t.String({
        description:
          'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
      }),
    ),
    'airline.customer_reference_number': t.Optional(
      t.String({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
      }),
    ),
    'airline.document_type': t.Optional(
      t.String({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
      }),
    ),
    'airline.flight_date': t.Optional(
      t.String({
        description:
          'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.issue_date': t.Optional(
      t.String({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
      }),
    ),
    'airline.leg.carrier_code': t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.class_of_travel': t.Optional(
      t.String({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.date_of_travel': t.Optional(
      t.String({
        description:
          '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.leg.depart_airport': t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.depart_tax': t.Optional(
      t.String({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.destination_code': t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.fare_base_code': t.Optional(
      t.String({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.flight_number': t.Optional(
      t.String({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.leg.stop_over_code': t.Optional(
      t.String({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
      }),
    ),
    'airline.passenger.date_of_birth': t.Optional(
      t.String({
        description:
          "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
      }),
    ),
    'airline.passenger.first_name': t.Optional(
      t.String({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.last_name': t.Optional(
      t.String({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      }),
    ),
    'airline.passenger.phone_number': t.Optional(
      t.String({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
      }),
    ),
    'airline.passenger.traveller_type': t.Optional(
      t.String({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
      }),
    ),
    'airline.passenger_name': t.String({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
    }),
    'airline.ticket_issue_address': t.Optional(
      t.String({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
      }),
    ),
    'airline.ticket_number': t.Optional(
      t.String({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
      }),
    ),
    'airline.travel_agency_code': t.Optional(
      t.String({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
    'airline.travel_agency_name': t.Optional(
      t.String({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataCarRentalSchema = t.Object(
  {
    'carRental.checkOutDate': t.Optional(
      t.String({ description: 'The pick-up date.\n* Date format: `yyyyMMdd`' }),
    ),
    'carRental.customerServiceTollFreeNumber': t.Optional(
      t.String({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
      }),
    ),
    'carRental.daysRented': t.Optional(
      t.String({
        description:
          'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
      }),
    ),
    'carRental.fuelCharges': t.Optional(
      t.String({
        description:
          'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
      }),
    ),
    'carRental.insuranceCharges': t.Optional(
      t.String({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCity': t.Optional(
      t.String({
        description:
          'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.locationCountry': t.Optional(
      t.String({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.locationStateProvince': t.Optional(
      t.String({
        description:
          'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.noShowIndicator': t.Optional(
      t.String({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
      }),
    ),
    'carRental.oneWayDropOffCharges': t.Optional(
      t.String({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
      }),
    ),
    'carRental.rate': t.Optional(
      t.String({
        description:
          'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
      }),
    ),
    'carRental.rateIndicator': t.Optional(
      t.String({
        description:
          'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
      }),
    ),
    'carRental.rentalAgreementNumber': t.Optional(
      t.String({
        description:
          'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.rentalClassId': t.Optional(
      t.String({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.renterName': t.Optional(
      t.String({
        description:
          'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCity': t.Optional(
      t.String({
        description:
          'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnCountry': t.Optional(
      t.String({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      }),
    ),
    'carRental.returnDate': t.Optional(
      t.String({
        description:
          'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
      }),
    ),
    'carRental.returnLocationId': t.Optional(
      t.String({
        description:
          'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.returnStateProvince': t.Optional(
      t.String({
        description:
          'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      }),
    ),
    'carRental.taxExemptIndicator': t.Optional(
      t.String({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
      }),
    ),
    'travelEntertainmentAuthData.duration': t.Optional(
      t.String({
        description:
          'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
      }),
    ),
    'travelEntertainmentAuthData.market': t.Optional(
      t.String({
        description:
          "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataCommonSchema = t.Object(
  {
    RequestedTestAcquirerResponseCode: t.Optional(
      t.String({
        description:
          'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
      }),
    ),
    RequestedTestErrorResponseCode: t.Optional(
      t.String({
        description:
          "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
      }),
    ),
    allowPartialAuth: t.Optional(
      t.String({
        description:
          'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
      }),
    ),
    authorisationType: t.Optional(
      t.String({
        description:
          'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
      }),
    ),
    autoRescue: t.Optional(
      t.String({
        description:
          'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
      }),
    ),
    customRoutingFlag: t.Optional(
      t.String({
        description:
          "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    industryUsage: t.Optional(
      t.UnionEnum(['NoShow', 'DelayedCharge'], {
        description:
          'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
        default: undefined,
      }),
    ),
    manualCapture: t.Optional(
      t.String({
        description:
          'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
      }),
    ),
    maxDaysToRescue: t.Optional(
      t.String({
        description:
          'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
    overwriteBrand: t.Optional(
      t.String({
        description:
          'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
      }),
    ),
    subMerchantCity: t.Optional(
      t.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
      }),
    ),
    subMerchantCountry: t.Optional(
      t.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
      }),
    ),
    subMerchantEmail: t.Optional(
      t.String({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    subMerchantID: t.Optional(
      t.String({
        description:
          'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
      }),
    ),
    subMerchantName: t.Optional(
      t.String({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
      }),
    ),
    subMerchantPhoneNumber: t.Optional(
      t.String({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
      }),
    ),
    subMerchantPostalCode: t.Optional(
      t.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
      }),
    ),
    subMerchantState: t.Optional(
      t.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
      }),
    ),
    subMerchantStreet: t.Optional(
      t.String({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
      }),
    ),
    subMerchantTaxId: t.Optional(
      t.String({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
      }),
    ),
    transactionLinkId: t.Optional(
      t.String({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataLodgingSchema = t.Object(
  {
    'lodging.SpecialProgramCode': t.Optional(
      t.String({
        description:
          'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
      }),
    ),
    'lodging.checkInDate': t.Optional(
      t.String({
        description:
          'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.checkOutDate': t.Optional(
      t.String({
        description:
          'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      }),
    ),
    'lodging.customerServiceTollFreeNumber': t.Optional(
      t.String({
        description:
          'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
      }),
    ),
    'lodging.fireSafetyActIndicator': t.Optional(
      t.String({
        description:
          "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
      }),
    ),
    'lodging.folioCashAdvances': t.Optional(
      t.String({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.folioNumber': t.Optional(
      t.String({
        description:
          'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
      }),
    ),
    'lodging.foodBeverageCharges': t.Optional(
      t.String({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.noShowIndicator': t.Optional(
      t.String({
        description:
          "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
      }),
    ),
    'lodging.prepaidExpenses': t.Optional(
      t.String({
        description:
          'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
      }),
    ),
    'lodging.propertyPhoneNumber': t.Optional(
      t.String({
        description:
          "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
      }),
    ),
    'lodging.room1.numberOfNights': t.Optional(
      t.String({
        description:
          'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
      }),
    ),
    'lodging.room1.rate': t.Optional(
      t.String({
        description:
          'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalRoomTax': t.Optional(
      t.String({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'lodging.totalTax': t.Optional(
      t.String({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      }),
    ),
    'travelEntertainmentAuthData.duration': t.Optional(
      t.String({
        description:
          'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
      }),
    ),
    'travelEntertainmentAuthData.market': t.Optional(
      t.String({
        description:
          "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataOpenInvoiceSchema = t.Object(
  {
    'openinvoicedata.merchantData': t.Optional(
      t.String({
        description:
          "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
      }),
    ),
    'openinvoicedata.numberOfLines': t.Optional(
      t.String({
        description:
          'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
      }),
    ),
    'openinvoicedata.recipientFirstName': t.Optional(
      t.String({
        description:
          'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedata.recipientLastName': t.Optional(
      t.String({
        description:
          'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      }),
    ),
    'openinvoicedataLine[itemNr].currencyCode': t.Optional(
      t.String({ description: 'The three-character ISO currency code.' }),
    ),
    'openinvoicedataLine[itemNr].description': t.Optional(
      t.String({ description: 'A text description of the product the invoice line refers to.' }),
    ),
    'openinvoicedataLine[itemNr].itemAmount': t.Optional(
      t.String({
        description:
          'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemId': t.Optional(
      t.String({
        description:
          'A unique id for this item. Required for RatePay if the description of each item is not unique.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatAmount': t.Optional(
      t.String({
        description: 'The VAT due for one item in the invoice line, represented in minor units.',
      }),
    ),
    'openinvoicedataLine[itemNr].itemVatPercentage': t.Optional(
      t.String({
        description:
          'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
      }),
    ),
    'openinvoicedataLine[itemNr].numberOfItems': t.Optional(
      t.String({ description: 'The number of units purchased of a specific product.' }),
    ),
    'openinvoicedataLine[itemNr].returnShippingCompany': t.Optional(
      t.String({ description: 'Name of the shipping company handling the the return shipment.' }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingNumber': t.Optional(
      t.String({ description: 'The tracking number for the return of the shipment.' }),
    ),
    'openinvoicedataLine[itemNr].returnTrackingUri': t.Optional(
      t.String({ description: 'URI where the customer can track the return of their shipment.' }),
    ),
    'openinvoicedataLine[itemNr].shippingCompany': t.Optional(
      t.String({ description: 'Name of the shipping company handling the delivery.' }),
    ),
    'openinvoicedataLine[itemNr].shippingMethod': t.Optional(
      t.String({ description: 'Shipping method.' }),
    ),
    'openinvoicedataLine[itemNr].trackingNumber': t.Optional(
      t.String({ description: 'The tracking number for the shipment.' }),
    ),
    'openinvoicedataLine[itemNr].trackingUri': t.Optional(
      t.String({ description: 'URI where the customer can track their shipment.' }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataOpiSchema = t.Object(
  {
    'opi.includeTransToken': t.Optional(
      t.String({
        description:
          'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataRatepaySchema = t.Object(
  {
    'ratepay.installmentAmount': t.Optional(
      t.String({ description: 'Amount the customer has to pay each month.' }),
    ),
    'ratepay.interestRate': t.Optional(
      t.String({ description: 'Interest rate of this installment.' }),
    ),
    'ratepay.lastInstallmentAmount': t.Optional(
      t.String({ description: 'Amount of the last installment.' }),
    ),
    'ratepay.paymentFirstday': t.Optional(
      t.String({ description: 'Calendar day of the first payment.' }),
    ),
    'ratepaydata.deliveryDate': t.Optional(
      t.String({ description: 'Date the merchant delivered the goods to the customer.' }),
    ),
    'ratepaydata.dueDate': t.Optional(
      t.String({ description: 'Date by which the customer must settle the payment.' }),
    ),
    'ratepaydata.invoiceDate': t.Optional(
      t.String({
        description:
          'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
      }),
    ),
    'ratepaydata.invoiceId': t.Optional(
      t.String({
        description: 'Identification name or number for the invoice, defined by the merchant.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataRetrySchema = t.Object(
  {
    'retry.chainAttemptNumber': t.Optional(
      t.String({
        description:
          'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.orderAttemptNumber': t.Optional(
      t.String({
        description:
          'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
    'retry.skipRetry': t.Optional(
      t.String({
        description:
          'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataRiskSchema = t.Object(
  {
    'riskdata.[customFieldName]': t.Optional(
      t.String({
        description:
          'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
      }),
    ),
    'riskdata.basket.item[itemNr].amountPerItem': t.Optional(
      t.String({
        description:
          'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.basket.item[itemNr].brand': t.Optional(
      t.String({ description: 'Brand of the item.' }),
    ),
    'riskdata.basket.item[itemNr].category': t.Optional(
      t.String({ description: 'Category of the item.' }),
    ),
    'riskdata.basket.item[itemNr].color': t.Optional(
      t.String({ description: 'Color of the item.' }),
    ),
    'riskdata.basket.item[itemNr].currency': t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.basket.item[itemNr].itemID': t.Optional(t.String({ description: 'ID of the item.' })),
    'riskdata.basket.item[itemNr].manufacturer': t.Optional(
      t.String({ description: 'Manufacturer of the item.' }),
    ),
    'riskdata.basket.item[itemNr].productTitle': t.Optional(
      t.String({ description: 'A text description of the product the invoice line refers to.' }),
    ),
    'riskdata.basket.item[itemNr].quantity': t.Optional(
      t.String({ description: 'Quantity of the item purchased.' }),
    ),
    'riskdata.basket.item[itemNr].receiverEmail': t.Optional(
      t.String({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    'riskdata.basket.item[itemNr].size': t.Optional(t.String({ description: 'Size of the item.' })),
    'riskdata.basket.item[itemNr].sku': t.Optional(
      t.String({
        description: '[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).',
      }),
    ),
    'riskdata.basket.item[itemNr].upc': t.Optional(
      t.String({
        description:
          '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionCode': t.Optional(
      t.String({ description: 'Code of the promotion.' }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountAmount': t.Optional(
      t.String({
        description:
          'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency': t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage': t.Optional(
      t.String({
        description:
          "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
      }),
    ),
    'riskdata.promotions.promotion[itemNr].promotionName': t.Optional(
      t.String({ description: 'Name of the promotion.' }),
    ),
    'riskdata.riskProfileReference': t.Optional(
      t.String({
        description:
          "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
      }),
    ),
    'riskdata.skipRisk': t.Optional(
      t.String({
        description:
          'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataRiskStandaloneSchema = t.Object(
  {
    'PayPal.CountryCode': t.Optional(
      t.String({
        description:
          "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
      }),
    ),
    'PayPal.EmailId': t.Optional(t.String({ description: "Shopper's email." })),
    'PayPal.FirstName': t.Optional(t.String({ description: "Shopper's first name." })),
    'PayPal.LastName': t.Optional(t.String({ description: "Shopper's last name." })),
    'PayPal.PayerId': t.Optional(
      t.String({
        description:
          'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
      }),
    ),
    'PayPal.Phone': t.Optional(t.String({ description: "Shopper's phone number." })),
    'PayPal.ProtectionEligibility': t.Optional(
      t.String({
        description:
          "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
      }),
    ),
    'PayPal.TransactionId': t.Optional(
      t.String({ description: 'Unique transaction ID of the payment.' }),
    ),
    avsResultRaw: t.Optional(
      t.String({
        description: 'Raw AVS result received from the acquirer, where available. Example: D',
      }),
    ),
    bin: t.Optional(
      t.String({
        description:
          'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
      }),
    ),
    cvcResultRaw: t.Optional(
      t.String({
        description: 'Raw CVC result received from the acquirer, where available. Example: 1',
      }),
    ),
    riskToken: t.Optional(
      t.String({ description: "Unique identifier or token for the shopper's card details." }),
    ),
    threeDAuthenticated: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
      }),
    ),
    threeDOffered: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
      }),
    ),
    tokenDataType: t.Optional(
      t.String({
        description: 'Required for PayPal payments only. The only supported value is: **paypal**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataSubMerchantSchema = t.Object(
  {
    'subMerchant.numberOfSubSellers': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].city': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].country': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].email': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].id': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].mcc': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].name': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].phoneNumber': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
      }),
    ),
    'subMerchant.subSeller[subSellerNr].postalCode': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].state': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].street': t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
      }),
    ),
    'subMerchant.subSeller[subSellerNr].taxId': t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalDataWalletsSchema = t.Object(
  {
    'androidpay.token': t.Optional(
      t.String({ description: 'The Android Pay token retrieved from the SDK.' }),
    ),
    'masterpass.transactionId': t.Optional(
      t.String({ description: 'The Mastercard Masterpass Transaction ID retrieved from the SDK.' }),
    ),
    'payment.token': t.Optional(
      t.String({ description: 'The Apple Pay token retrieved from the SDK.' }),
    ),
    'paywithgoogle.token': t.Optional(
      t.String({ description: 'The Google Pay token retrieved from the SDK.' }),
    ),
    'samsungpay.token': t.Optional(
      t.String({ description: 'The Samsung Pay token retrieved from the SDK.' }),
    ),
    'visacheckout.callId': t.Optional(
      t.String({ description: 'The Visa Checkout Call ID retrieved from the SDK.' }),
    ),
  },
  { additionalProperties: false },
)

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

export const AffirmDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    financingProgram: t.Optional(
      t.String({ description: 'The Affirm financing program to apply to this transaction.' }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(t.Literal('affirm', { description: '**affirm**', default: 'affirm' })),
  },
  { additionalProperties: false, title: 'Affirm' },
)

export const AfterpayDetailsSchema = t.Object(
  {
    billingAddress: t.Optional(t.String({ description: 'The address where to send the invoice.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deliveryAddress: t.Optional(
      t.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: t.Optional(
      t.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.UnionEnum(
      ['afterpay_default', 'afterpaytouch', 'afterpaytouch_US', 'afterpay_b2b', 'clearpay'],
      { description: '**afterpay_default**', default: 'afterpay_default' },
    ),
  },
  { additionalProperties: false, title: 'Afterpay' },
)

export const AgencySchema = t.Object(
  {
    invoiceNumber: t.Optional(
      t.String({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
      }),
    ),
    planName: t.Optional(
      t.String({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegSchema = t.Object(
  {
    carrierCode: t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
      }),
    ),
    classOfTravel: t.Optional(
      t.String({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
      }),
    ),
    dateOfTravel: t.Optional(
      t.Date({
        description:
          'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
      }),
    ),
    departureAirportCode: t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
      }),
    ),
    departureTax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
      }),
    ),
    destinationAirportCode: t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
      }),
    ),
    fareBasisCode: t.Optional(
      t.String({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
      }),
    ),
    flightNumber: t.Optional(
      t.String({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
      }),
    ),
    stopOverCode: t.Optional(
      t.String({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PassengerSchema = t.Object(
  {
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
      }),
    ),
    firstName: t.Optional(
      t.String({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
      }),
    ),
    lastName: t.Optional(
      t.String({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
      }),
    ),
    travellerType: t.Optional(
      t.String({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TicketSchema = t.Object(
  {
    issueAddress: t.Optional(
      t.String({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
      }),
    ),
    issueDate: t.Optional(
      t.Date({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
      }),
    ),
  },
  { additionalProperties: false },
)

export const TravelAgencySchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AirlineSchema = t.Object(
  {
    agency: t.Optional(AgencySchema),
    boardingFee: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
      }),
    ),
    code: t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
      }),
    ),
    computerizedReservationSystem: t.Optional(
      t.String({
        description:
          ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
      }),
    ),
    customerReferenceNumber: t.Optional(
      t.String({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
      }),
    ),
    designatorCode: t.Optional(
      t.String({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
      }),
    ),
    documentType: t.Optional(
      t.String({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
      }),
    ),
    flightDate: t.Optional(
      t.Date({
        description:
          'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
      }),
    ),
    legs: t.Optional(t.Array(LegSchema)),
    passengerName: t.String({
      description:
        "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
    }),
    passengers: t.Optional(t.Array(PassengerSchema)),
    ticket: t.Optional(TicketSchema),
    travelAgency: t.Optional(TravelAgencySchema),
  },
  { additionalProperties: false },
)

export const AlmaDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    feeType: t.Optional(
      t.UnionEnum(['merchantPays', 'shopperPays'], {
        description: '**Alma payment request fee type**',
        default: undefined,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(t.Literal('alma', { description: 'The payment method type.' })),
  },
  { additionalProperties: false, title: 'Alma' },
)

export const AmazonPayDetailsSchema = t.Object(
  {
    amazonPayToken: t.Optional(
      t.String({
        description:
          'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    checkoutSessionId: t.Optional(
      t.String({
        description:
          'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('amazonpay', { description: '**amazonpay**', default: 'amazonpay' }),
    ),
  },
  { additionalProperties: false, title: 'Amazon Pay' },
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

export const AmountsSchema = t.Object(
  {
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    values: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
    }),
  },
  { additionalProperties: false },
)

export const AncvDetailsSchema = t.Object(
  {
    beneficiaryId: t.Optional(
      t.String({ description: 'ANCV account identification (email or account number)' }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('ancv', { description: '**ancv**' })),
  },
  { additionalProperties: false, title: 'ANCV' },
)

export const AndroidPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('androidpay', { description: '**androidpay**', default: 'androidpay' }),
    ),
  },
  { additionalProperties: false, title: 'Android Pay' },
)

export const AppIdentifierInfoSchema = t.Object(
  {
    androidPackageId: t.Optional(
      t.String({ description: 'The Android package identifier for this app.' }),
    ),
    iosScheme: t.Optional(t.String({ description: 'The iOS URL scheme for this app.' })),
  },
  { additionalProperties: false },
)

export const ApplePayDetailsSchema = t.Object(
  {
    applePayToken: t.String({
      maxLength: 10000,
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('applepay', { description: '**applepay**', default: 'applepay' })),
  },
  { additionalProperties: false, title: 'Apple Pay' },
)

export const ApplePayDonationsSchema = t.Object(
  {
    applePayToken: t.String({
      maxLength: 10000,
      description:
        'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
    }),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('applepay', { description: '**applepay**', default: 'applepay' })),
  },
  { additionalProperties: false, title: 'Apple Pay' },
)

export const ApplePaySessionRequestSchema = t.Object(
  {
    displayName: t.String({
      maxLength: 64,
      description:
        'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
    domainName: t.String({
      description:
        'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
    }),
    merchantIdentifier: t.String({
      description:
        'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
    }),
  },
  { additionalProperties: false },
)

export const ApplePaySessionResponseSchema = t.Object(
  {
    data: t.String({
      description:
        'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
    }),
  },
  { additionalProperties: false },
)

export const CommonFieldSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Name of the field. For example, Name of External Platform.' }),
    ),
    version: t.Optional(
      t.String({ description: 'Version of the field. For example, Version of External Platform.' }),
    ),
  },
  { additionalProperties: false },
)

export const ExternalPlatformSchema = t.Object(
  {
    integrator: t.Optional(t.String({ description: 'External platform integrator.' })),
    name: t.Optional(
      t.String({ description: 'Name of the field. For example, Name of External Platform.' }),
    ),
    version: t.Optional(
      t.String({ description: 'Version of the field. For example, Version of External Platform.' }),
    ),
  },
  { additionalProperties: false },
)

export const MerchantDeviceSchema = t.Object(
  {
    os: t.Optional(t.String({ description: 'Operating system running on the merchant device.' })),
    osVersion: t.Optional(
      t.String({ description: 'Version of the operating system on the merchant device.' }),
    ),
    reference: t.Optional(t.String({ description: 'Merchant device reference.' })),
  },
  { additionalProperties: false },
)

export const ShopperInteractionDeviceSchema = t.Object(
  {
    locale: t.Optional(t.String({ description: 'Locale on the shopper interaction device.' })),
    os: t.Optional(
      t.String({ description: 'Operating system running on the shopper interaction device.' }),
    ),
    osVersion: t.Optional(
      t.String({
        description: 'Version of the operating system on the shopper interaction device.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApplicationInfoSchema = t.Object(
  {
    adyenLibrary: t.Optional(CommonFieldSchema),
    adyenPaymentSource: t.Optional(CommonFieldSchema),
    externalPlatform: t.Optional(ExternalPlatformSchema),
    merchantApplication: t.Optional(CommonFieldSchema),
    merchantDevice: t.Optional(MerchantDeviceSchema),
    shopperInteractionDevice: t.Optional(ShopperInteractionDeviceSchema),
  },
  { additionalProperties: false },
)

export const AuPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('aupay', { description: '**aupay**', default: 'aupay' })),
  },
  { additionalProperties: false, title: 'AuPay' },
)

export const ThreeDSRequestDataSchema = t.Object(
  {
    challengeWindowSize: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05'], {
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
        default: undefined,
      }),
    ),
    dataOnly: t.Optional(
      t.UnionEnum(['false', 'true'], {
        description:
          'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
        default: undefined,
      }),
    ),
    nativeThreeDS: t.Optional(
      t.UnionEnum(['preferred', 'disabled'], {
        description:
          "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
        default: undefined,
      }),
    ),
    threeDSVersion: t.Optional(
      t.UnionEnum(['2.1.0', '2.2.0'], {
        description:
          'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthenticationDataSchema = t.Object(
  {
    attemptAuthentication: t.Optional(
      t.UnionEnum(['always', 'never'], {
        description:
          "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
        default: undefined,
      }),
    ),
    authenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
        default: false,
      }),
    ),
    threeDSRequestData: t.Optional(ThreeDSRequestDataSchema),
  },
  { additionalProperties: false },
)

export const BacsDirectDebitDetailsSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: t.Optional(
      t.String({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    holderName: t.Optional(t.String({ description: 'The name of the bank account holder.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: t.Optional(
      t.Literal('directdebit_GB', { description: '**directdebit_GB**', default: 'directdebit_GB' }),
    ),
  },
  { additionalProperties: false, title: 'BACS Direct Debit' },
)

export const BrowserInfoSchema = t.Object(
  {
    acceptHeader: t.String({ description: "The accept header value of the shopper's browser." }),
    colorDepth: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
    }),
    javaEnabled: t.Boolean({
      description: "Boolean value indicating if the shopper's browser is able to execute Java.",
    }),
    javaScriptEnabled: t.Optional(
      t.Boolean({
        description:
          "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
        default: true,
      }),
    ),
    language: t.String({
      description:
        "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
    }),
    screenHeight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The total height of the shopper's device screen in pixels.",
    }),
    screenWidth: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The total width of the shopper's device screen in pixels.",
    }),
    timeZoneOffset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Time difference between UTC time and the shopper's browser local time, in minutes.",
    }),
    userAgent: t.String({ description: "The user agent value of the shopper's browser." }),
  },
  { additionalProperties: false },
)

export const ForexQuoteSchema = t.Object(
  {
    account: t.Optional(t.String({ description: 'The account name.' })),
    accountType: t.Optional(t.String({ description: 'The account type.' })),
    baseAmount: t.Optional(AmountSchema),
    basePoints: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The base points.',
    }),
    buy: t.Optional(AmountSchema),
    interbank: t.Optional(AmountSchema),
    reference: t.Optional(
      t.String({ description: 'The reference assigned to the forex quote request.' }),
    ),
    sell: t.Optional(AmountSchema),
    signature: t.Optional(t.String({ description: 'The signature to validate the integrity.' })),
    source: t.Optional(t.String({ description: 'The source of the forex quote.' })),
    type: t.Optional(t.String({ description: 'The type of forex.' })),
    validTill: t.Date({ description: 'The date until which the forex quote is valid.' }),
  },
  { additionalProperties: false },
)

export const InstallmentsSchema = t.Object(
  {
    extra: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
      }),
    ),
    plan: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
          default: undefined,
        },
      ),
    ),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
    }),
  },
  { additionalProperties: false },
)

export const MerchantRiskIndicatorSchema = t.Object(
  {
    addressMatch: t.Optional(
      t.Boolean({
        description: 'Whether the chosen delivery address is identical to the billing address.',
      }),
    ),
    deliveryAddressIndicator: t.Optional(
      t.UnionEnum(
        [
          'shipToBillingAddress',
          'shipToVerifiedAddress',
          'shipToNewAddress',
          'shipToStore',
          'digitalGoods',
          'goodsNotShipped',
          'other',
        ],
        {
          description:
            'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
          default: undefined,
        },
      ),
    ),
    deliveryEmail: t.Optional(
      t.String({
        description: 'The delivery email address (for digital goods).',
        deprecated: true,
      }),
    ),
    deliveryEmailAddress: t.Optional(
      t.String({
        maxLength: 254,
        description:
          'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
      }),
    ),
    deliveryTimeframe: t.Optional(
      t.UnionEnum(
        ['electronicDelivery', 'sameDayShipping', 'overnightShipping', 'twoOrMoreDaysShipping'],
        {
          description:
            'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
          default: undefined,
        },
      ),
    ),
    giftCardAmount: t.Optional(AmountSchema),
    giftCardCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
      }),
    ),
    giftCardCurr: t.Optional(
      t.String({
        description:
          'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
      }),
    ),
    preOrderDate: t.Optional(
      t.Date({
        description:
          'For pre-order purchases, the expected date this product will be available to the shopper.',
      }),
    ),
    preOrderPurchase: t.Optional(
      t.Boolean({
        description: 'Indicator for whether this transaction is for pre-ordering a product.',
      }),
    ),
    preOrderPurchaseInd: t.Optional(
      t.String({
        description:
          'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
      }),
    ),
    reorderItems: t.Optional(
      t.Boolean({
        description:
          'Indicator for whether the shopper has already purchased the same items in the past.',
      }),
    ),
    reorderItemsInd: t.Optional(
      t.String({
        description:
          'Indicates whether the cardholder is reordering previously purchased merchandise.',
      }),
    ),
    shipIndicator: t.Optional(
      t.String({ description: 'Indicates shipping method chosen for the transaction.' }),
    ),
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

export const NameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const SplitAmountSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { additionalProperties: false },
)

export const SplitSchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: t.Optional(SplitAmountSchema),
    description: t.Optional(t.String({ description: 'Your description for the split item.' })),
    reference: t.Optional(
      t.String({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const DeviceRenderOptionsSchema = t.Object(
  {
    sdkInterface: t.Optional(
      t.UnionEnum(['native', 'html', 'both'], {
        description: 'Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both',
        default: 'both',
      }),
    ),
    sdkUiType: t.Optional(
      t.Array(
        t.UnionEnum(['multiSelect', 'otherHtml', 'outOfBand', 'singleSelect', 'text'], {
          default: undefined,
        }),
        {
          description:
            'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PhoneSchema = t.Object(
  {
    cc: t.Optional(
      t.String({ minLength: 1, maxLength: 3, description: 'Country code. Length: 1–3 digits.' }),
    ),
    subscriber: t.Optional(
      t.String({ maxLength: 15, description: 'Subscriber number. Length: 4-15  digits.' }),
    ),
  },
  { additionalProperties: false },
)

export const SDKEphemPubKeySchema = t.Object(
  {
    crv: t.Optional(
      t.String({ description: 'The `crv` value as received from the 3D Secure 2 SDK.' }),
    ),
    kty: t.Optional(
      t.String({ description: 'The `kty` value as received from the 3D Secure 2 SDK.' }),
    ),
    x: t.Optional(t.String({ description: 'The `x` value as received from the 3D Secure 2 SDK.' })),
    y: t.Optional(t.String({ description: 'The `y` value as received from the 3D Secure 2 SDK.' })),
  },
  { additionalProperties: false },
)

export const ThreeDSRequestorAuthenticationInfoSchema = t.Object(
  {
    threeDSReqAuthData: t.Optional(
      t.String({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqAuthMethod: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06'], {
        description:
          'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
        default: undefined,
      }),
    ),
    threeDSReqAuthTimestamp: t.Optional(
      t.String({
        minLength: 12,
        maxLength: 12,
        description: 'Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSRequestorPriorAuthenticationInfoSchema = t.Object(
  {
    threeDSReqPriorAuthData: t.Optional(
      t.String({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      }),
    ),
    threeDSReqPriorAuthMethod: t.Optional(
      t.UnionEnum(['01', '02', '03', '04'], {
        description:
          'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
        default: undefined,
      }),
    ),
    threeDSReqPriorAuthTimestamp: t.Optional(
      t.String({
        minLength: 12,
        maxLength: 12,
        description:
          'Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM',
      }),
    ),
    threeDSReqPriorRef: t.Optional(
      t.String({
        minLength: 36,
        maxLength: 36,
        description:
          'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDS2RequestDataSchema = t.Object(
  {
    acctInfo: t.Optional(AcctInfoSchema),
    acctType: t.Optional(
      t.UnionEnum(['01', '02', '03'], {
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
        default: undefined,
      }),
    ),
    acquirerBIN: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      }),
    ),
    acquirerMerchantID: t.Optional(
      t.String({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      }),
    ),
    addrMatch: t.Optional(
      t.UnionEnum(['Y', 'N'], {
        description:
          'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
        default: undefined,
      }),
    ),
    authenticationOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        default: false,
        deprecated: true,
      }),
    ),
    challengeIndicator: t.Optional(
      t.UnionEnum(
        ['noPreference', 'requestNoChallenge', 'requestChallenge', 'requestChallengeAsMandate'],
        {
          description:
            'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    deviceChannel: t.String({
      description: 'The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`',
    }),
    deviceRenderOptions: t.Optional(DeviceRenderOptionsSchema),
    homePhone: t.Optional(PhoneSchema),
    mcc: t.Optional(
      t.String({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      }),
    ),
    merchantName: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      }),
    ),
    messageVersion: t.Optional(
      t.String({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      }),
    ),
    mobilePhone: t.Optional(PhoneSchema),
    notificationURL: t.Optional(
      t.String({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      }),
    ),
    payTokenInd: t.Optional(
      t.Boolean({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      }),
    ),
    paymentAuthenticationUseCase: t.Optional(
      t.String({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      }),
    ),
    purchaseInstalData: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 3,
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      }),
    ),
    recurringExpiry: t.Optional(
      t.String({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        maxLength: 4,
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      }),
    ),
    sdkAppID: t.Optional(
      t.String({
        description:
          'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEncData: t.Optional(
      t.String({
        description:
          'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      }),
    ),
    sdkEphemPubKey: t.Optional(SDKEphemPubKeySchema),
    sdkMaxTimeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
        default: 60,
      }),
    ),
    sdkReferenceNumber: t.Optional(
      t.String({
        description:
          'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkTransID: t.Optional(
      t.String({
        description:
          'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description:
          'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
      }),
    ),
    threeDSCompInd: t.Optional(
      t.String({ description: 'Completion indicator for the device fingerprinting.' }),
    ),
    threeDSRequestorAuthenticationInd: t.Optional(
      t.String({ description: 'Indicates the type of Authentication request.' }),
    ),
    threeDSRequestorAuthenticationInfo: t.Optional(ThreeDSRequestorAuthenticationInfoSchema),
    threeDSRequestorChallengeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06'], {
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        default: undefined,
      }),
    ),
    threeDSRequestorID: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorName: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorPriorAuthenticationInfo: t.Optional(
      ThreeDSRequestorPriorAuthenticationInfoSchema,
    ),
    threeDSRequestorURL: t.Optional(
      t.String({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      }),
    ),
    transType: t.Optional(
      t.UnionEnum(['01', '03', '10', '11', '28'], {
        description:
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        default: undefined,
      }),
    ),
    transactionType: t.Optional(
      t.UnionEnum(
        [
          'goodsOrServicePurchase',
          'checkAcceptance',
          'accountFunding',
          'quasiCashTransaction',
          'prepaidActivationAndLoad',
        ],
        {
          description: 'Identify the type of the transaction being authenticated.',
          default: undefined,
        },
      ),
    ),
    whiteListStatus: t.Optional(
      t.String({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      }),
    ),
    workPhone: t.Optional(PhoneSchema),
  },
  { additionalProperties: false },
)

export const BalanceCheckRequestSchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    additionalAmount: t.Optional(AmountSchema),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    billingAddress: t.Optional(AddressSchema),
    browserInfo: t.Optional(BrowserInfoSchema),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: t.Optional(ForexQuoteSchema),
    deliveryAddress: t.Optional(AddressSchema),
    deliveryDate: t.Optional(
      t.Date({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deviceFingerprint: t.Optional(
      t.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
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
    installments: t.Optional(InstallmentsSchema),
    localizedShopperStatement: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mcc: t.Optional(
      t.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    merchantRiskIndicator: t.Optional(MerchantRiskIndicatorSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    orderReference: t.Optional(
      t.String({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    paymentMethod: t.Record(t.String(), t.String(), {
      description:
        'The collection that contains the type of the payment method and its specific information.',
    }),
    recurring: t.Optional(RecurringSchema),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    selectedBrand: t.Optional(
      t.String({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      }),
    ),
    selectedRecurringDetailReference: t.Optional(
      t.String({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      }),
    ),
    sessionId: t.Optional(
      t.String({ description: 'A session ID used to identify a payment session.' }),
    ),
    shopperEmail: t.Optional(
      t.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: t.Optional(
      t.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.Optional(
      t.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      }),
    ),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: t.Optional(ThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
        deprecated: true,
      }),
    ),
    totalsGroup: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      }),
    ),
    trustedShopper: t.Optional(
      t.Boolean({ description: 'Set to true if the payment should be routed to a trusted MID.' }),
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

export const FraudResultSchema = t.Object(
  {
    accountScore: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total fraud score generated by the risk checks.',
    }),
    results: t.Optional(
      t.Array(FraudCheckResultSchema, { description: 'The result of the individual risk checks.' }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceCheckResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    balance: AmountSchema,
    fraudResult: t.Optional(FraudResultSchema),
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
    resultCode: t.UnionEnum(['Success', 'NotEnoughBalance', 'Failed'], {
      description:
        'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
      default: undefined,
    }),
    transactionLimit: t.Optional(AmountSchema),
  },
  { additionalProperties: false },
)

export const BillDeskDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.String({ description: "The issuer id of the shopper's selected bank." }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.UnionEnum(['billdesk_online', 'billdesk_wallet'], {
      description: '**billdesk**',
      default: undefined,
    }),
  },
  { additionalProperties: false, title: 'BillDesk' },
)

export const BillingAddressSchema = t.Object(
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
      maxLength: 10,
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        maxLength: 3,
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

export const BlikDetailsSchema = t.Object(
  {
    blikCode: t.Optional(t.String({ description: 'BLIK code consisting of 6 digits.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('blik', { description: '**blik**' })),
  },
  { additionalProperties: false, title: 'BLIK' },
)

export const EncryptedOrderDataSchema = t.Object(
  {
    orderData: t.String({ maxLength: 5000, description: 'The encrypted order data.' }),
    pspReference: t.String({ description: 'The `pspReference` that belongs to the order.' }),
  },
  { additionalProperties: false },
)

export const CancelOrderRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description: 'The merchant account identifier that orderData belongs to.',
    }),
    order: EncryptedOrderDataSchema,
  },
  { additionalProperties: false },
)

export const CancelOrderResponseSchema = t.Object(
  {
    pspReference: t.String({ description: 'A unique reference of the cancellation request.' }),
    resultCode: t.Literal('Received', {
      description:
        'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
    }),
  },
  { additionalProperties: false },
)

export const PickupInfoSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
      }),
    ),
    date: t.Optional(
      t.Date({
        description:
          'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RentalSurchargesSchema = t.Object(
  {
    fuel: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
      }),
    ),
    insurance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
      }),
    ),
    oneWayDropOff: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReturnInfoSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
      }),
    ),
    date: t.Optional(
      t.Date({
        description:
          'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
      }),
    ),
    locationId: t.Optional(
      t.String({
        description:
          'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CarRentalSchema = t.Object(
  {
    customerServicePhoneNumber: t.Optional(
      t.String({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
      }),
    ),
    noShow: t.Optional(
      t.Boolean({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
      }),
    ),
    pickupInfo: t.Optional(PickupInfoSchema),
    rateType: t.Optional(
      t.UnionEnum(['daily', 'weekly'], {
        description:
          'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
        default: undefined,
      }),
    ),
    rentalAgreementNumber: t.Optional(
      t.String({
        description:
          'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
      }),
    ),
    rentalClassId: t.Optional(
      t.String({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
      }),
    ),
    rentalDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
      }),
    ),
    rentalRate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
      }),
    ),
    rentalSurcharges: t.Optional(RentalSurchargesSchema),
    renterName: t.String({
      description:
        'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
    }),
    returnInfo: t.Optional(ReturnInfoSchema),
    taxExempt: t.Optional(
      t.Boolean({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardBrandDetailsSchema = t.Object(
  {
    healthcare: t.Optional(
      t.Boolean({ description: 'Indicates if the card supports FSA/HSA healthcare payments.' }),
    ),
    supported: t.Optional(t.Boolean({ description: 'Indicates if you support the card brand.' })),
    type: t.Optional(t.String({ description: 'The name of the card brand.' })),
  },
  { additionalProperties: false },
)

export const CardDetailsSchema = t.Object(
  {
    billingSequenceNumber: t.Optional(
      t.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: t.Optional(
      t.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    'cupsecureplus.smscode': t.Optional(t.String({ deprecated: true })),
    cvc: t.Optional(
      t.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: t.Optional(
      t.String({
        maxLength: 40000,
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: t.Optional(
      t.String({
        maxLength: 15000,
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: t.Optional(
      t.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: t.Optional(t.String({ description: 'The encoded fastlane data blob' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    holderName: t.Optional(
      t.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: t.Optional(
      t.String({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: t.Optional(
      t.String({ description: 'An identifier used for the Click to Pay transaction.' }),
    ),
    srcDigitalCardId: t.Optional(
      t.String({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: t.Optional(
      t.String({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: t.Optional(
      t.String({ description: 'The reference for the Click to Pay token.' }),
    ),
    storeClickToPayProfile: t.Optional(
      t.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'], {
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
        default: 'scheme',
      }),
    ),
  },
  { additionalProperties: false, title: 'Card' },
)

export const CardDetailsRequestSchema = t.Object(
  {
    cardNumber: t.Optional(
      t.String({
        description:
          'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    encryptedCardNumber: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    shopperReference: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
      }),
    ),
    supportedBrands: t.Optional(
      t.Array(t.String(), {
        description:
          'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardDetailsResponseSchema = t.Object(
  {
    brands: t.Optional(
      t.Array(CardBrandDetailsSchema, {
        description: 'The list of brands identified for the card.',
      }),
    ),
    fundingSource: t.Optional(
      t.String({
        description:
          'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
      }),
    ),
    isCardCommercial: t.Optional(
      t.Boolean({
        description:
          'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
      }),
    ),
    issuingCountryCode: t.Optional(
      t.String({
        description: 'The two-letter country code  of the country where the card was issued.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardDonationsSchema = t.Object(
  {
    billingSequenceNumber: t.Optional(
      t.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    brand: t.Optional(
      t.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    'cupsecureplus.smscode': t.Optional(t.String({ deprecated: true })),
    cvc: t.Optional(
      t.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: t.Optional(
      t.String({
        maxLength: 40000,
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      }),
    ),
    encryptedCardNumber: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedPassword: t.Optional(
      t.String({
        maxLength: 15000,
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      }),
    ),
    encryptedSecurityCode: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: t.Optional(
      t.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    fastlaneData: t.Optional(t.String({ description: 'The encoded fastlane data blob' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    holderName: t.Optional(
      t.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    networkPaymentReference: t.Optional(
      t.String({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      }),
    ),
    srcCorrelationId: t.Optional(
      t.String({ description: 'An identifier used for the Click to Pay transaction.' }),
    ),
    srcDigitalCardId: t.Optional(
      t.String({ description: 'The SRC reference for the Click to Pay token.' }),
    ),
    srcScheme: t.Optional(
      t.String({ description: 'The scheme that is being used for Click to Pay.' }),
    ),
    srcTokenReference: t.Optional(
      t.String({ description: 'The reference for the Click to Pay token.' }),
    ),
    storeClickToPayProfile: t.Optional(
      t.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'], {
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
        default: 'scheme',
      }),
    ),
  },
  { additionalProperties: false, title: 'Card' },
)

export const CashAppDetailsSchema = t.Object(
  {
    cashtag: t.Optional(t.String({ description: 'Cash App issued cashtag for recurring payment' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    customerId: t.Optional(
      t.String({ description: 'Cash App issued customerId for recurring payment' }),
    ),
    grantId: t.Optional(t.String({ description: 'Cash App issued grantId for one time payment' })),
    onFileGrantId: t.Optional(
      t.String({ description: 'Cash App issued onFileGrantId for recurring payment' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Cash App request id' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(t.String({ description: 'The payment method subtype.' })),
    type: t.Optional(t.Literal('cashapp', { description: 'cashapp', default: 'cashapp' })),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const CellulantDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.Optional(t.String({ description: 'The Cellulant issuer.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('cellulant', { description: '**Cellulant**', default: 'cellulant' }),
    ),
  },
  { additionalProperties: false, title: 'Cellulant' },
)

export const CheckoutAwaitActionSchema = t.Object(
  {
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    type: t.Literal('await', { description: '**await**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutBankAccountSchema = t.Object(
  {
    accountType: t.Optional(
      t.UnionEnum(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings'], {
        description: 'The type of the bank account.',
        default: undefined,
      }),
    ),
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

export const CheckoutBankTransferActionSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({ description: 'The account number of the bank transfer.' }),
    ),
    bankCode: t.Optional(t.String({ description: 'The bank code of the bank transfer.' })),
    beneficiary: t.Optional(t.String({ description: 'The name of the account holder.' })),
    bic: t.Optional(t.String({ description: 'The BIC of the IBAN.' })),
    branchCode: t.Optional(t.String({ description: 'The branch code of the bank transfer.' })),
    downloadUrl: t.Optional(t.String({ description: 'The url to download payment details with.' })),
    iban: t.Optional(t.String({ description: 'The IBAN of the bank transfer.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    reference: t.Optional(t.String({ description: 'The transfer reference.' })),
    routingNumber: t.Optional(
      t.String({ description: 'The routing number of the bank transfer.' }),
    ),
    shopperEmail: t.Optional(
      t.String({
        description: 'The e-mail of the shopper, included if an e-mail was sent to the shopper.',
      }),
    ),
    sortCode: t.Optional(t.String({ description: 'The sort code of the bank transfer.' })),
    totalAmount: t.Optional(AmountSchema),
    type: t.Literal('bankTransfer', { description: 'The type of the action.' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutDelegatedAuthenticationActionSchema = t.Object(
  {
    authorisationToken: t.Optional(
      t.String({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    token: t.Optional(
      t.String({ description: 'A token to pass to the delegatedAuthentication component.' }),
    ),
    type: t.Literal('delegatedAuthentication', { description: '**delegatedAuthentication**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutForwardAccountUpdateResultSchema = t.Object(
  {
    result: t.Optional(
      t.UnionEnum(
        [
          'CardChanged',
          'CardExpiryChanged',
          'CloseAccount',
          'ContactCardAccountHolder',
          'Error',
          'NoChange',
        ],
        {
          description:
            'The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nPossible values:\n* NoChange\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n* ContactCardAccountHolder\n* Error',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardNetworkTokenResultSchema = t.Object(
  {
    swapped: t.Optional(
      t.Boolean({
        description:
          'Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutNetworkTokenOptionSchema = t.Object(
  {
    includeCryptogram: t.Optional(
      t.Boolean({ description: 'Set to **true** to enable forwarding network token cryptograms.' }),
    ),
    useNetworkToken: t.Optional(
      t.Boolean({ description: 'Set to **true** to forward the network token for a card.' }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardRequestOptionsSchema = t.Object(
  {
    accountUpdate: t.Optional(
      t.Boolean({
        description: 'Set to **true** to check if the account tied to the card has been updated.',
      }),
    ),
    dryRun: t.Optional(
      t.Boolean({
        description:
          'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
      }),
    ),
    networkToken: t.Optional(CheckoutNetworkTokenOptionSchema),
    networkTxReferencePaths: t.Optional(
      t.Array(t.String(), {
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
      }),
    ),
    tokenize: t.Optional(
      t.Boolean({
        description:
          'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
      }),
    ),
    transactionLinkIdPaths: t.Optional(
      t.Array(t.String(), {
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardRequestCardSchema = t.Object(
  {
    cvc: t.Optional(
      t.String({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
      }),
    ),
    encryptedCardNumber: t.Optional(t.String({ description: 'The encrypted card number.' })),
    encryptedExpiryMonth: t.Optional(t.String({ description: 'The encrypted expiryMonth' })),
    encryptedExpiryYear: t.Optional(t.String({ description: 'The encrypted card expiry year.' })),
    encryptedSecurityCode: t.Optional(t.String({ description: 'The encrypted security code.' })),
    expiryMonth: t.Optional(
      t.String({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: t.Optional(t.String({ description: 'The card expiry year.' })),
    holderName: t.Optional(t.String({ description: 'The name of the cardholder.' })),
    number: t.Optional(
      t.String({
        description:
          'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
      }),
    ),
    type: t.Optional(
      t.Literal('scheme', {
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
        default: 'scheme',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutOutgoingForwardRequestSchema = t.Object(
  {
    body: t.String({
      maxLength: 20000,
      description:
        'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
    }),
    credentials: t.Optional(
      t.String({
        description: 'Your credentials that are needed to authenticate with the third party.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
      }),
    ),
    httpMethod: t.UnionEnum(['post', 'put', 'patch'], {
      description:
        'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
      default: undefined,
    }),
    urlSuffix: t.Optional(
      t.String({
        description:
          'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    baseUrl: t.String({
      description:
        'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
    }),
    merchantAccount: t.String({ description: 'Your merchant account.' }),
    merchantReference: t.Optional(t.String({ description: 'Merchant defined payment reference.' })),
    options: t.Optional(CheckoutForwardRequestOptionsSchema),
    paymentMethod: t.Optional(CheckoutForwardRequestCardSchema),
    request: CheckoutOutgoingForwardRequestSchema,
    shopperReference: t.Optional(
      t.String({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        description:
          'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardResponseFromUrlSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        description:
          'The body of the response Adyen received from the third party, in string format.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The HTTP headers of the response Adyen received from the third party.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status of the response Adyen received from the third party.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutForwardResponseSchema = t.Object(
  {
    accountUpdate: t.Optional(CheckoutForwardAccountUpdateResultSchema),
    merchantReference: t.Optional(t.String({ description: 'Merchant defined payment reference.' })),
    networkToken: t.Optional(CheckoutForwardNetworkTokenResultSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    response: CheckoutForwardResponseFromUrlSchema,
    storedPaymentMethodId: t.Optional(
      t.String({ description: 'The unique identifier of the token.' }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutNativeRedirectActionSchema = t.Object(
  {
    data: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: t.Optional(
      t.String({ description: 'Specifies the HTTP method, for example GET or POST.' }),
    ),
    nativeRedirectData: t.Optional(
      t.String({
        description:
          "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
      }),
    ),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    type: t.Literal('nativeRedirect', { description: '**nativeRedirect**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutOrderResponseSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    expiresAt: t.Optional(t.String({ description: 'The expiry date for the order.' })),
    orderData: t.Optional(t.String({ description: 'The encrypted order data.' })),
    pspReference: t.String({ description: 'The `pspReference` that belongs to the order.' }),
    reference: t.Optional(t.String({ description: 'The merchant reference for the order.' })),
    remainingAmount: t.Optional(AmountSchema),
  },
  { additionalProperties: false },
)

export const CheckoutQrCodeActionSchema = t.Object(
  {
    expiresAt: t.Optional(t.String({ description: 'Expiry time of the QR code.' })),
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    qrCodeData: t.Optional(
      t.String({ description: 'The contents of the QR code as a UTF8 string.' }),
    ),
    type: t.Literal('qrCode', { description: '**qrCode**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutRedirectActionSchema = t.Object(
  {
    data: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      }),
    ),
    method: t.Optional(
      t.String({ description: 'Specifies the HTTP method, for example GET or POST.' }),
    ),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    type: t.Literal('redirect', { description: '**redirect**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutSDKActionSchema = t.Object(
  {
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    sdkData: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The data to pass to the SDK.' }),
    ),
    type: t.UnionEnum(['sdk', 'wechatpaySDK'], {
      description: 'The type of the action.',
      default: undefined,
    }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutSessionInstallmentOptionSchema = t.Object(
  {
    plans: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
        },
      ),
    ),
    preselectedValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CheckoutSessionThreeDS2RequestDataSchema = t.Object(
  {
    homePhone: t.Optional(PhoneSchema),
    mobilePhone: t.Optional(PhoneSchema),
    threeDSRequestorChallengeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06'], {
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        default: undefined,
      }),
    ),
    workPhone: t.Optional(PhoneSchema),
  },
  { additionalProperties: false },
)

export const CheckoutThreeDS2ActionSchema = t.Object(
  {
    authorisationToken: t.Optional(
      t.String({ description: 'A token needed to authorise a payment.' }),
    ),
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    subtype: t.Optional(t.String({ description: 'A subtype of the token.' })),
    token: t.Optional(
      t.String({ description: 'A token to pass to the 3DS2 Component to get the fingerprint.' }),
    ),
    type: t.Literal('threeDS2', { description: '**threeDS2**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CheckoutVoucherActionSchema = t.Object(
  {
    alternativeReference: t.Optional(
      t.String({ description: 'The voucher alternative reference code.' }),
    ),
    collectionInstitutionNumber: t.Optional(
      t.String({
        description: 'A collection institution number (store number) for Econtext Pay-Easy ATM.',
      }),
    ),
    downloadUrl: t.Optional(t.String({ description: 'The URL to download the voucher.' })),
    entity: t.Optional(t.String({ description: 'An entity number of Multibanco.' })),
    expiresAt: t.Optional(t.String({ description: 'The date time of the voucher expiry.' })),
    initialAmount: t.Optional(AmountSchema),
    instructionsUrl: t.Optional(
      t.String({
        description: 'The URL to the detailed instructions to make payment using the voucher.',
      }),
    ),
    issuer: t.Optional(t.String({ description: 'The issuer of the voucher.' })),
    maskedTelephoneNumber: t.Optional(
      t.String({ description: 'The shopper telephone number (partially masked).' }),
    ),
    merchantName: t.Optional(t.String({ description: 'The merchant name.' })),
    merchantReference: t.Optional(t.String({ description: 'The merchant reference.' })),
    passCreationToken: t.Optional(
      t.String({
        description:
          'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
      }),
    ),
    paymentData: t.Optional(t.String({ description: 'Encoded payment data.' })),
    paymentMethodType: t.Optional(t.String({ description: 'Specifies the payment method.' })),
    reference: t.Optional(t.String({ description: 'The voucher reference code.' })),
    shopperEmail: t.Optional(t.String({ description: 'The shopper email.' })),
    shopperName: t.Optional(t.String({ description: 'The shopper name.' })),
    surcharge: t.Optional(AmountSchema),
    totalAmount: t.Optional(AmountSchema),
    type: t.Literal('voucher', { description: '**voucher**' }),
    url: t.Optional(t.String({ description: 'Specifies the URL to redirect to.' })),
  },
  { additionalProperties: false },
)

export const CompanySchema = t.Object(
  {
    homepage: t.Optional(t.String({ description: "The company website's home page." })),
    name: t.Optional(t.String({ description: 'The company name.' })),
    registrationNumber: t.Optional(
      t.String({ description: 'Registration number of the company.' }),
    ),
    registryLocation: t.Optional(t.String({ description: 'Registry location of the company.' })),
    taxId: t.Optional(t.String({ description: 'Tax ID of the company.' })),
    type: t.Optional(t.String({ description: 'The company type.' })),
  },
  { additionalProperties: false },
)

export const ConfidenceScoreSchema = t.Object(
  { errors: t.Optional(t.Array(t.String())), score: t.Optional(t.Number({ format: 'double' })) },
  { additionalProperties: false },
)

export const DeliveryAddressSchema = t.Object(
  {
    city: t.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    firstName: t.Optional(t.String()),
    houseNumberOrName: t.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    lastName: t.Optional(t.String()),
    postalCode: t.String({
      maxLength: 10,
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        maxLength: 3,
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

export const HealthcareSchema = t.Object(
  {
    dentalValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    otherMedicalValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    prescriptionValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
    totalHealthcareValue: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
    }),
    visionPrescriptionValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DestinationSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
      }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ItemDetailLineSchema = t.Object(
  {
    commodityCode: t.Optional(
      t.String({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
      }),
    ),
    discountAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
      }),
    ),
    productCode: t.Optional(
      t.String({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
      }),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
      }),
    ),
    totalAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
      }),
    ),
    unitOfMeasure: t.Optional(
      t.String({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
      }),
    ),
    unitPrice: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LevelTwoThreeSchema = t.Object(
  {
    customerReferenceNumber: t.Optional(
      t.String({
        description:
          'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
      }),
    ),
    destination: t.Optional(DestinationSchema),
    dutyAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
      }),
    ),
    freightAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
      }),
    ),
    itemDetailLines: t.Optional(
      t.Array(ItemDetailLineSchema, { description: 'The list of item detail lines.' }),
    ),
    orderDate: t.Optional(
      t.Date({
        description:
          'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
      }),
    ),
    shipFromPostalCode: t.Optional(
      t.String({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
      }),
    ),
    totalTaxAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FolioSchema = t.Object(
  {
    cashAdvances: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
      }),
    ),
  },
  { additionalProperties: false },
)

export const RoomSchema = t.Object(
  {
    numberOfNights: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
      }),
    ),
    rate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LodgingSchema = t.Object(
  {
    checkInDate: t.Optional(
      t.Date({
        description:
          'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
      }),
    ),
    checkOutDate: t.Optional(
      t.Date({
        description:
          'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
      }),
    ),
    customerServicePhoneNumber: t.Optional(
      t.String({
        description:
          'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
      }),
    ),
    fireSafetyCompliance: t.Optional(
      t.Boolean({
        description:
          'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
      }),
    ),
    folio: t.Optional(FolioSchema),
    foodBeverageCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
      }),
    ),
    lodgingChargeType: t.Optional(
      t.UnionEnum(['advanceDeposit', 'noShow', 'stay'], {
        description:
          'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
        default: undefined,
      }),
    ),
    noShow: t.Optional(
      t.Boolean({
        description:
          "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
      }),
    ),
    prepaidExpenses: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
      }),
    ),
    propertyPhoneNumber: t.Optional(
      t.String({
        description:
          "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
      }),
    ),
    renterName: t.Optional(
      t.String({
        description:
          'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
      }),
    ),
    rooms: t.Optional(t.Array(RoomSchema, { description: 'The list of rooms booked.' })),
    totalRoomTax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
      }),
    ),
    totalTax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TemporaryServicesSchema = t.Object(
  {
    employeeName: t.Optional(
      t.String({
        description:
          'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
      }),
    ),
    endDate: t.Optional(
      t.Date({
        description:
          'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
      }),
    ),
    hourRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
      }),
    ),
    hoursWorked: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
      }),
    ),
    jobDescription: t.Optional(
      t.String({
        description:
          'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
      }),
    ),
    serviceRequestor: t.Optional(
      t.String({
        description:
          'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
      }),
    ),
    startDate: t.Optional(
      t.Date({
        description:
          'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
      }),
    ),
  },
  { additionalProperties: false },
)

export const EnhancedSchemeDataSchema = t.Object(
  {
    airline: t.Optional(AirlineSchema),
    carRental: t.Optional(CarRentalSchema),
    healthcare: t.Optional(HealthcareSchema),
    levelTwoThree: t.Optional(LevelTwoThreeSchema),
    lodging: t.Optional(LodgingSchema),
    temporaryServices: t.Optional(TemporaryServicesSchema),
  },
  { additionalProperties: false },
)

export const FundOriginSchema = t.Object(
  {
    billingAddress: t.Optional(AddressSchema),
    shopperEmail: t.Optional(
      t.String({ description: 'The email address of the person funding the money.' }),
    ),
    shopperName: t.Optional(NameSchema),
    telephoneNumber: t.Optional(
      t.String({ description: 'The phone number of the person funding the money.' }),
    ),
    walletIdentifier: t.Optional(
      t.String({
        description: 'The unique identifier of the wallet where the funds are coming from.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SubMerchantSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      }),
    ),
    mcc: t.Optional(
      t.String({
        description:
          "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    taxId: t.Optional(
      t.String({
        description:
          'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FundRecipientSchema = t.Object(
  {
    IBAN: t.Optional(
      t.String({
        description: 'The IBAN of the bank account where the funds are being transferred to.',
      }),
    ),
    billingAddress: t.Optional(AddressSchema),
    paymentMethod: t.Optional(CardDetailsSchema),
    shopperEmail: t.Optional(t.String({ description: 'The email address of the shopper.' })),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subMerchant: t.Optional(SubMerchantSchema),
    telephoneNumber: t.Optional(t.String({ description: 'The telephone number of the shopper.' })),
    walletIdentifier: t.Optional(
      t.String({
        description:
          'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
      }),
    ),
    walletOwnerTaxId: t.Optional(
      t.String({ description: 'The tax identifier of the person receiving the funds.' }),
    ),
    walletPurpose: t.Optional(
      t.UnionEnum(
        [
          'identifiedBoleto',
          'transferDifferentWallet',
          'transferOwnWallet',
          'transferSameWallet',
          'unidentifiedBoleto',
        ],
        { description: 'The purpose of a digital wallet transaction.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const LineItemSchema = t.Object(
  {
    amountExcludingTax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    amountIncludingTax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    brand: t.Optional(t.String({ description: 'Brand of the item.' })),
    color: t.Optional(t.String({ description: 'Color of the item.' })),
    description: t.Optional(
      t.String({ maxLength: 10000, description: 'Description of the line item.' }),
    ),
    id: t.Optional(t.String({ description: 'ID of the line item.' })),
    imageUrl: t.Optional(t.String({ description: 'Link to the picture of the purchased item.' })),
    itemCategory: t.Optional(
      t.String({ description: 'Item category, used by the payment methods PayPal and Ratepay.' }),
    ),
    manufacturer: t.Optional(t.String({ description: 'Manufacturer of the item.' })),
    marketplaceSellerId: t.Optional(t.String({ description: 'Marketplace seller id.' })),
    productUrl: t.Optional(t.String({ description: 'Link to the purchased item.' })),
    quantity: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Number of items.' }),
    ),
    receiverEmail: t.Optional(
      t.String({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      }),
    ),
    returnShippingCompany: t.Optional(
      t.String({ description: 'Shipping company handling the return of the item.' }),
    ),
    returnTrackingNumber: t.Optional(
      t.String({ description: 'Tracking number for the return of the item.' }),
    ),
    returnTrackingUri: t.Optional(
      t.String({ description: 'Tracking URI for the return of the item.' }),
    ),
    riskCategory: t.Optional(
      t.String({
        description:
          'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
      }),
    ),
    shippingCompany: t.Optional(
      t.String({ description: 'Shipping company handling the delivery of the item.' }),
    ),
    shippingMethod: t.Optional(
      t.String({ description: 'Shipping method used to deliver the item.' }),
    ),
    size: t.Optional(t.String({ description: 'Size of the item.' })),
    sku: t.Optional(t.String({ description: 'Stock keeping unit.' })),
    taxAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      }),
    ),
    taxPercentage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
      }),
    ),
    trackingNumber: t.Optional(
      t.String({ description: 'Tracking number for the delivery of the item.' }),
    ),
    trackingUri: t.Optional(
      t.String({ description: 'Tracking URI for the delivery of the item.' }),
    ),
    upc: t.Optional(t.String({ description: 'Universal Product Code.' })),
  },
  { additionalProperties: false },
)

export const MandateSchema = t.Object(
  {
    amount: t.String({
      description: 'The billing amount (in minor units) of the recurring transactions.',
    }),
    amountRule: t.Optional(
      t.UnionEnum(['max', 'exact'], {
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
        default: undefined,
      }),
    ),
    billingAttemptsRule: t.Optional(
      t.UnionEnum(['on', 'before', 'after'], {
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
        default: undefined,
      }),
    ),
    billingDay: t.Optional(
      t.String({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      }),
    ),
    count: t.Optional(
      t.String({
        description: 'The number of transactions that can be performed within the given frequency.',
      }),
    ),
    endsAt: t.String({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: t.UnionEnum(
      ['adhoc', 'daily', 'weekly', 'biWeekly', 'monthly', 'quarterly', 'halfYearly', 'yearly'],
      {
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
        default: undefined,
      },
    ),
    remarks: t.Optional(
      t.String({ description: 'The message shown by UPI to the shopper on the approval screen.' }),
    ),
    startsAt: t.Optional(
      t.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSecureDataSchema = t.Object(
  {
    authenticationResponse: t.Optional(
      t.UnionEnum(['Y', 'N', 'U', 'A'], {
        description:
          'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
        default: undefined,
      }),
    ),
    cavv: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
      }),
    ),
    cavvAlgorithm: t.Optional(
      t.String({ description: 'The CAVV algorithm used. Include this only for 3D Secure 1.' }),
    ),
    challengeCancel: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06', '07'], {
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        default: undefined,
      }),
    ),
    directoryResponse: t.Optional(
      t.UnionEnum(['A', 'C', 'D', 'I', 'N', 'R', 'U', 'Y'], {
        description: 'In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n',
        default: undefined,
      }),
    ),
    dsTransID: t.Optional(
      t.String({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
      }),
    ),
    eci: t.Optional(t.String({ description: 'The electronic commerce indicator.' })),
    riskScore: t.Optional(
      t.String({
        description:
          'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
      }),
    ),
    threeDSVersion: t.Optional(t.String({ description: 'The version of the 3D Secure protocol.' })),
    tokenAuthenticationVerificationValue: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Network token authentication verification value (TAVV). The network token cryptogram.',
      }),
    ),
    transStatusReason: t.Optional(
      t.String({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    xid: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PlatformChargebackLogicSchema = t.Object(
  {
    behavior: t.Optional(
      t.UnionEnum(
        ['deductFromOneBalanceAccount', 'deductAccordingToSplitRatio', 'deductFromLiableAccount'],
        {
          description:
            'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
          default: undefined,
        },
      ),
    ),
    costAllocationAccount: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
      }),
    ),
    targetAccount: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RiskDataSchema = t.Object(
  {
    clientData: t.Optional(
      t.String({
        maxLength: 5000,
        description:
          'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
      }),
    ),
    customFields: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Any custom fields used as part of the input to configured risk rules.',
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
    profileReference: t.Optional(
      t.String({
        description:
          "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const ShopperNameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const ThirdPartyTokenRedundancyInfoSchema = t.Object(
  {
    requestParameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
      }),
    ),
    requestTemplateCode: t.String({
      description:
        'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
    }),
  },
  { additionalProperties: false },
)

export const CreateCheckoutSessionRequestSchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    additionalAmount: t.Optional(AmountSchema),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    authenticationData: t.Optional(AuthenticationDataSchema),
    billingAddress: t.Optional(BillingAddressSchema),
    blockedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: t.Optional(
      t.UnionEnum(['iOS', 'Android', 'Web'], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
        default: undefined,
      }),
    ),
    company: t.Optional(CompanySchema),
    countryCode: t.Optional(t.String({ description: "The shopper's two-letter country code." })),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: t.Optional(
      t.Date({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: t.Optional(DeliveryAddressSchema),
    enableOneClick: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: t.Optional(EnhancedSchemeDataSchema),
    expiresAt: t.Optional(
      t.Date({
        description:
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      }),
    ),
    fundOrigin: t.Optional(FundOriginSchema),
    fundRecipient: t.Optional(FundRecipientSchema),
    installmentOptions: t.Optional(
      t.Record(t.String(), CheckoutSessionInstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    mandate: t.Optional(MandateSchema),
    mcc: t.Optional(
      t.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['embedded', 'hosted'], {
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
        default: 'embedded',
      }),
    ),
    mpiData: t.Optional(ThreeDSecureDataSchema),
    payable: t.Optional(
      t.Boolean({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      }),
    ),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: t.Optional(
      t.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    redirectFromIssuerMethod: t.Optional(
      t.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: t.Optional(
      t.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: t.String({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: t.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: t.Optional(RiskDataSchema),
    shopperConversionId: t.Optional(
      t.String({
        maxLength: 256,
        description:
          "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
      }),
    ),
    shopperEmail: t.Optional(t.String({ description: "The shopper's email address." })),
    shopperIP: t.Optional(
      t.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: t.Optional(ShopperNameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: t.Optional(
      t.Boolean({ description: 'Set to true to show the payment amount per installment.' }),
    ),
    showRemovePaymentMethodButton: t.Optional(
      t.Boolean({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: t.Optional(
      t.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: t.Optional(
      t.UnionEnum(['exclusive', 'inclusive', 'skipFilter'], {
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        default: undefined,
      }),
    ),
    storePaymentMethod: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: t.Optional(
      t.UnionEnum(['askForConsent', 'disabled', 'enabled'], {
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
        default: undefined,
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: t.Optional(
      t.String({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: t.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: t.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
        deprecated: true,
      }),
    ),
    trustedShopper: t.Optional(
      t.Boolean({ description: 'Set to true if the payment should be routed to a trusted MID.' }),
    ),
  },
  { additionalProperties: false },
)

export const CreateCheckoutSessionResponseSchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    additionalAmount: t.Optional(AmountSchema),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    authenticationData: t.Optional(AuthenticationDataSchema),
    billingAddress: t.Optional(BillingAddressSchema),
    blockedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    channel: t.Optional(
      t.UnionEnum(['iOS', 'Android', 'Web'], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
        default: undefined,
      }),
    ),
    company: t.Optional(CompanySchema),
    countryCode: t.Optional(t.String({ description: "The shopper's two-letter country code." })),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
      }),
    ),
    deliverAt: t.Optional(
      t.Date({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: t.Optional(DeliveryAddressSchema),
    enableOneClick: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: t.Optional(EnhancedSchemeDataSchema),
    expiresAt: t.Date({
      description:
        'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
    }),
    fundOrigin: t.Optional(FundOriginSchema),
    fundRecipient: t.Optional(FundRecipientSchema),
    id: t.Readonly(
      t.String({ description: 'A unique identifier of the session.', readOnly: true }),
    ),
    installmentOptions: t.Optional(
      t.Record(t.String(), CheckoutSessionInstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    mandate: t.Optional(MandateSchema),
    mcc: t.Optional(
      t.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['embedded', 'hosted'], {
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
        default: 'embedded',
      }),
    ),
    mpiData: t.Optional(ThreeDSecureDataSchema),
    payable: t.Optional(
      t.Boolean({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      }),
    ),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: t.Optional(
      t.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    redirectFromIssuerMethod: t.Optional(
      t.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: t.Optional(
      t.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: t.String({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: t.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: t.Optional(RiskDataSchema),
    sessionData: t.Optional(
      t.String({ description: 'The payment session data you need to pass to your front end.' }),
    ),
    shopperEmail: t.Optional(t.String({ description: "The shopper's email address." })),
    shopperIP: t.Optional(
      t.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: t.Optional(ShopperNameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showInstallmentAmount: t.Optional(
      t.Boolean({ description: 'Set to true to show the payment amount per installment.' }),
    ),
    showRemovePaymentMethodButton: t.Optional(
      t.Boolean({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: t.Optional(
      t.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: t.Optional(
      t.UnionEnum(['exclusive', 'inclusive', 'skipFilter'], {
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
        default: undefined,
      }),
    ),
    storePaymentMethod: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    storePaymentMethodMode: t.Optional(
      t.UnionEnum(['askForConsent', 'disabled', 'enabled'], {
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
        default: undefined,
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: t.Optional(
      t.String({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      }),
    ),
    thirdPartyTokenRedundancyInfo: t.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: t.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    threeDSAuthenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
        deprecated: true,
      }),
    ),
    trustedShopper: t.Optional(
      t.Boolean({ description: 'Set to true if the payment should be routed to a trusted MID.' }),
    ),
    url: t.Optional(
      t.String({
        description:
          'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateOrderRequestSchema = t.Object(
  {
    amount: AmountSchema,
    expiresAt: t.Optional(
      t.String({
        description:
          'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account identifier, with which you want to process the order.',
    }),
    reference: t.String({ description: 'A custom reference identifying the order.' }),
  },
  { additionalProperties: false },
)

export const CreateOrderResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: AmountSchema,
    expiresAt: t.String({ description: 'The date that the order will expire.' }),
    fraudResult: t.Optional(FraudResultSchema),
    orderData: t.String({
      description:
        'The encrypted data that will be used by merchant for adding payments to the order.',
    }),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    reference: t.Optional(
      t.String({ description: 'The reference provided by merchant for creating the order.' }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    remainingAmount: AmountSchema,
    resultCode: t.Literal('Success', {
      description: 'The result of the order creation request.\n The value is always **Success**.',
    }),
  },
  { additionalProperties: false },
)

export const DBaraiDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('dbarai', { description: '**dbarai**', default: 'dbarai' })),
  },
  { additionalProperties: false, title: 'DBarai' },
)

export const DeliveryMethodSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    description: t.Optional(
      t.String({ description: 'The name of the delivery method as shown to the shopper.' }),
    ),
    reference: t.Optional(t.String({ description: 'The reference of the delivery method.' })),
    selected: t.Optional(
      t.Boolean({
        description:
          'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
      }),
    ),
    type: t.Optional(t.Literal('Shipping', { description: 'The type of the delivery method.' })),
  },
  { additionalProperties: false },
)

export const DetailsRequestAuthenticationDataSchema = t.Object(
  {
    authenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DirectDebitAuDetailsSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: "The shopper's banking account number used to complete payment." }),
    ),
    bankBranchCode: t.Optional(
      t.String({
        description:
          "The shopper's BSB (their bank's branch code) number used to complete payment.",
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    holderName: t.String({ description: 'The name of the bank account holder.' }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('directdebit_AU', { description: '**directdebit_AU**', default: 'directdebit_AU' }),
    ),
  },
  { additionalProperties: false, title: 'DirectDebitAu' },
)

export const DokuDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    firstName: t.String({ description: "The shopper's first name." }),
    lastName: t.String({ description: "The shopper's last name." }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: t.String({ description: "The shopper's email." }),
    type: t.UnionEnum(
      [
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
      ],
      { description: '**doku**', default: undefined },
    ),
  },
  { additionalProperties: false, title: 'Doku' },
)

export const DonationSchema = t.Object(
  {
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    donationType: t.Optional(
      t.String({
        description:
          'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
        deprecated: true,
      }),
    ),
    maxRoundupAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
      }),
    ),
    type: t.String({
      description:
        'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
    }),
    values: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DonationCampaignSchema = t.Object(
  {
    amounts: t.Optional(AmountsSchema),
    bannerUrl: t.Optional(
      t.String({ description: 'The URL for the banner of the nonprofit or campaign.' }),
    ),
    campaignName: t.Optional(t.String({ description: 'The name of the donation campaign..' })),
    causeName: t.Optional(t.String({ description: 'The cause of the nonprofit.' })),
    donation: t.Optional(DonationSchema),
    id: t.Optional(t.String({ description: 'The unique campaign ID of the donation campaign.' })),
    logoUrl: t.Optional(t.String({ description: 'The URL for the logo of the nonprofit.' })),
    nonprofitDescription: t.Optional(
      t.String({ description: 'The description of the nonprofit.' }),
    ),
    nonprofitName: t.Optional(
      t.String({
        description: 'The name of the nonprofit organization that receives the donation.',
      }),
    ),
    nonprofitUrl: t.Optional(t.String({ description: 'The website URL of the nonprofit.' })),
    termsAndConditionsUrl: t.Optional(
      t.String({
        description: 'The URL of the terms and conditions page of the nonprofit and the campaign.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DonationCampaignsRequestSchema = t.Object(
  {
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
    }),
    label: t.Optional(
      t.String({
        maxLength: 32,
        description: 'The label that is assigned to the donation campaign.',
      }),
    ),
    locale: t.Optional(t.String({ description: 'Locale on the shopper interaction device.' })),
    merchantAccount: t.String({ description: 'Your merchant account identifier.' }),
    store: t.Optional(
      t.String({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DonationCampaignsResponseSchema = t.Object(
  {
    donationCampaigns: t.Optional(
      t.Array(DonationCampaignSchema, {
        description: 'List of active donation campaigns for your merchant account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GooglePayDonationsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    googlePayCardNetwork: t.Optional(
      t.String({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: t.String({
      maxLength: 10000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.Literal('googlepay', {
        description: '**googlepay**, **paywithgoogle**',
        default: 'googlepay',
      }),
    ),
  },
  { additionalProperties: false, title: 'Google Pay' },
)

export const IdealDonationsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.Optional(
      t.String({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('ideal', { description: '**ideal**', default: 'ideal' })),
  },
  { additionalProperties: false, title: 'iDEAL' },
)

export const PayWithGoogleDonationsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    googlePayToken: t.String({
      maxLength: 5000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.Literal('paywithgoogle', { description: '**paywithgoogle**', default: 'paywithgoogle' }),
    ),
  },
  { additionalProperties: false, title: 'Google Pay' },
)

export const SepaDirectDebitDonationsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('sepadirectdebit', {
        description: '**sepadirectdebit**',
        default: 'sepadirectdebit',
      }),
    ),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const ThreeDS2RequestFieldsSchema = t.Object(
  {
    acctInfo: t.Optional(AcctInfoSchema),
    acctType: t.Optional(
      t.UnionEnum(['01', '02', '03'], {
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
        default: undefined,
      }),
    ),
    acquirerBIN: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      }),
    ),
    acquirerMerchantID: t.Optional(
      t.String({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      }),
    ),
    addrMatch: t.Optional(
      t.UnionEnum(['Y', 'N'], {
        description:
          'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
        default: undefined,
      }),
    ),
    authenticationOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        default: false,
        deprecated: true,
      }),
    ),
    challengeIndicator: t.Optional(
      t.UnionEnum(
        ['noPreference', 'requestNoChallenge', 'requestChallenge', 'requestChallengeAsMandate'],
        {
          description:
            'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    deviceRenderOptions: t.Optional(DeviceRenderOptionsSchema),
    homePhone: t.Optional(PhoneSchema),
    mcc: t.Optional(
      t.String({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      }),
    ),
    merchantName: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      }),
    ),
    messageVersion: t.Optional(
      t.String({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      }),
    ),
    mobilePhone: t.Optional(PhoneSchema),
    notificationURL: t.Optional(
      t.String({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      }),
    ),
    payTokenInd: t.Optional(
      t.Boolean({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      }),
    ),
    paymentAuthenticationUseCase: t.Optional(
      t.String({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      }),
    ),
    purchaseInstalData: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 3,
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      }),
    ),
    recurringExpiry: t.Optional(
      t.String({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        maxLength: 4,
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      }),
    ),
    sdkAppID: t.Optional(
      t.String({ description: 'The `sdkAppID` value as received from the 3D Secure 2 SDK.' }),
    ),
    sdkEphemPubKey: t.Optional(SDKEphemPubKeySchema),
    sdkMaxTimeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
        default: 60,
      }),
    ),
    sdkReferenceNumber: t.Optional(
      t.String({
        description: 'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.',
      }),
    ),
    sdkTransID: t.Optional(
      t.String({ description: 'The `sdkTransID` value as received from the 3D Secure 2 SDK.' }),
    ),
    threeDSCompInd: t.Optional(
      t.String({ description: 'Completion indicator for the device fingerprinting.' }),
    ),
    threeDSRequestorAuthenticationInd: t.Optional(
      t.String({ description: 'Indicates the type of Authentication request.' }),
    ),
    threeDSRequestorAuthenticationInfo: t.Optional(ThreeDSRequestorAuthenticationInfoSchema),
    threeDSRequestorChallengeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06'], {
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        default: undefined,
      }),
    ),
    threeDSRequestorID: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorName: t.Optional(
      t.String({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      }),
    ),
    threeDSRequestorPriorAuthenticationInfo: t.Optional(
      ThreeDSRequestorPriorAuthenticationInfoSchema,
    ),
    threeDSRequestorURL: t.Optional(
      t.String({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      }),
    ),
    transType: t.Optional(
      t.UnionEnum(['01', '03', '10', '11', '28'], {
        description:
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
        default: undefined,
      }),
    ),
    transactionType: t.Optional(
      t.UnionEnum(
        [
          'goodsOrServicePurchase',
          'checkAcceptance',
          'accountFunding',
          'quasiCashTransaction',
          'prepaidActivationAndLoad',
        ],
        {
          description: 'Identify the type of the transaction being authenticated.',
          default: undefined,
        },
      ),
    ),
    whiteListStatus: t.Optional(
      t.String({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      }),
    ),
    workPhone: t.Optional(PhoneSchema),
  },
  { additionalProperties: false },
)

export const DonationPaymentRequestSchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    authenticationData: t.Optional(AuthenticationDataSchema),
    billingAddress: t.Optional(BillingAddressSchema),
    browserInfo: t.Optional(BrowserInfoSchema),
    channel: t.Optional(
      t.UnionEnum(['iOS', 'Android', 'Web'], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
        default: undefined,
      }),
    ),
    checkoutAttemptId: t.Optional(
      t.String({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliveryAddress: t.Optional(DeliveryAddressSchema),
    deviceFingerprint: t.Optional(
      t.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    donationAccount: t.Optional(
      t.String({ description: 'Donation account to which the transaction is credited.' }),
    ),
    donationCampaignId: t.Optional(
      t.String({
        description: 'The donation campaign ID received in the `/donationCampaigns` call.',
      }),
    ),
    donationOriginalPspReference: t.Optional(
      t.String({
        description:
          'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
      }),
    ),
    donationToken: t.Optional(
      t.String({ description: 'Donation token received in the `/payments` call.' }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantRiskIndicator: t.Optional(MerchantRiskIndicatorSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mpiData: t.Optional(ThreeDSecureDataSchema),
    origin: t.Optional(
      t.String({
        maxLength: 80,
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: t.Optional(
      t.Union(
        [
          ApplePayDonationsSchema,
          CardDonationsSchema,
          GooglePayDonationsSchema,
          IdealDonationsSchema,
          PayWithGoogleDonationsSchema,
          SepaDirectDebitDonationsSchema,
        ],
        {
          description:
            'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
        },
      ),
    ),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    redirectFromIssuerMethod: t.Optional(
      t.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: t.Optional(
      t.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: t.String({
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
    }),
    returnUrl: t.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    sessionValidity: t.Optional(
      t.String({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperEmail: t.Optional(
      t.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: t.Optional(
      t.String({
        maxLength: 1000,
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: t.Optional(ShopperNameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ description: "The shopper's social security number." }),
    ),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    threeDS2RequestData: t.Optional(ThreeDS2RequestFieldsSchema),
  },
  { additionalProperties: false },
)

export const OpiResponseSchema = t.Object(
  {
    issuerId: t.Optional(t.String({ description: 'The OPI issuer id.' })),
    transToken: t.Optional(t.String({ description: 'The OPI transaction token.' })),
  },
  { additionalProperties: false },
)

export const ResponsePaymentMethodSchema = t.Object(
  {
    brand: t.Optional(
      t.String({
        description:
          'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'The `paymentMethod.type` value used in the request.' }),
    ),
  },
  { additionalProperties: false, title: 'paymentResponse' },
)

export const PaymentValidationsNameResultRawResponseSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({
        description:
          'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
      }),
    ),
    fullName: t.Optional(
      t.String({
        description:
          'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
      }),
    ),
    lastName: t.Optional(
      t.String({
        description:
          'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
      }),
    ),
    middleName: t.Optional(
      t.String({
        description:
          'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentValidationsNameResultResponseSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({
        description:
          'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    fullName: t.Optional(
      t.String({
        description:
          'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
      }),
    ),
    lastName: t.Optional(
      t.String({
        description:
          'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
    middleName: t.Optional(
      t.String({
        description:
          'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentValidationsNameResponseSchema = t.Object(
  {
    rawResponse: t.Optional(PaymentValidationsNameResultRawResponseSchema),
    result: t.Optional(PaymentValidationsNameResultResponseSchema),
    status: t.Optional(
      t.UnionEnum(['notPerformed', 'notSupported', 'performed'], {
        description:
          'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentValidationsResponseSchema = t.Object(
  { name: t.Optional(PaymentValidationsNameResponseSchema) },
  { additionalProperties: false, title: 'paymentResponse' },
)

export const ThreeDS2ResponseDataSchema = t.Object(
  {
    acsChallengeMandated: t.Optional(t.String()),
    acsOperatorID: t.Optional(t.String()),
    acsReferenceNumber: t.Optional(t.String()),
    acsSignedContent: t.Optional(t.String()),
    acsTransID: t.Optional(t.String()),
    acsURL: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    cardHolderInfo: t.Optional(t.String()),
    cavvAlgorithm: t.Optional(t.String()),
    challengeIndicator: t.Optional(t.String()),
    dsReferenceNumber: t.Optional(t.String()),
    dsTransID: t.Optional(t.String()),
    exemptionIndicator: t.Optional(t.String()),
    messageVersion: t.Optional(t.String()),
    riskScore: t.Optional(t.String()),
    sdkEphemPubKey: t.Optional(t.String()),
    threeDSServerTransID: t.Optional(t.String()),
    transStatus: t.Optional(t.String()),
    transStatusReason: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ThreeDS2ResultSchema = t.Object(
  {
    authenticationValue: t.Optional(
      t.String({
        description: 'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    cavvAlgorithm: t.Optional(
      t.String({
        description:
          'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
      }),
    ),
    challengeCancel: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06', '07'], {
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
        default: undefined,
      }),
    ),
    dsTransID: t.Optional(
      t.String({
        description: 'The `dsTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    eci: t.Optional(
      t.String({ description: 'The `eci` value as defined in the 3D Secure 2 specification.' }),
    ),
    exemptionIndicator: t.Optional(
      t.UnionEnum(
        ['lowValue', 'secureCorporate', 'trustedBeneficiary', 'transactionRiskAnalysis'],
        {
          description:
            'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
          default: undefined,
        },
      ),
    ),
    messageVersion: t.Optional(
      t.String({
        description: 'The `messageVersion` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    riskScore: t.Optional(
      t.String({ description: 'Risk score calculated by Cartes Bancaires Directory Server (DS).' }),
    ),
    threeDSRequestorChallengeInd: t.Optional(
      t.UnionEnum(['01', '02', '03', '04', '05', '06'], {
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
        default: undefined,
      }),
    ),
    threeDSServerTransID: t.Optional(
      t.String({
        description:
          'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    timestamp: t.Optional(
      t.String({ description: 'The `timestamp` value of the 3D Secure 2 authentication.' }),
    ),
    transStatus: t.Optional(
      t.String({
        description: 'The `transStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
    transStatusReason: t.Optional(
      t.String({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      }),
    ),
    whiteListStatus: t.Optional(
      t.String({
        description: 'The `whiteListStatus` value as defined in the 3D Secure 2 specification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentResponseSchema = t.Object(
  {
    action: t.Optional(
      t.Union(
        [
          CheckoutAwaitActionSchema,
          CheckoutBankTransferActionSchema,
          CheckoutDelegatedAuthenticationActionSchema,
          CheckoutNativeRedirectActionSchema,
          CheckoutQrCodeActionSchema,
          CheckoutRedirectActionSchema,
          CheckoutSDKActionSchema,
          CheckoutThreeDS2ActionSchema,
          CheckoutVoucherActionSchema,
        ],
        { description: 'Action to be taken for completing the payment.' },
      ),
    ),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: t.Optional(AmountSchema),
    donationToken: t.Optional(
      t.String({ description: 'Donation Token containing payment details for Adyen Giving.' }),
    ),
    fraudResult: t.Optional(FraudResultSchema),
    merchantReference: t.Optional(
      t.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    ),
    opi: t.Optional(OpiResponseSchema),
    order: t.Optional(CheckoutOrderResponseSchema),
    paymentMethod: t.Optional(ResponsePaymentMethodSchema),
    paymentValidations: t.Optional(PaymentValidationsResponseSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: t.Optional(
      t.String({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
    threeDS2ResponseData: t.Optional(ThreeDS2ResponseDataSchema),
    threeDS2Result: t.Optional(ThreeDS2ResultSchema),
    threeDSPaymentData: t.Optional(
      t.String({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DonationPaymentResponseSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    donationAccount: t.Optional(
      t.String({
        description:
          'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
      }),
    ),
    id: t.Optional(t.String({ description: 'Your unique resource identifier.' })),
    merchantAccount: t.Optional(
      t.String({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    ),
    payment: t.Optional(PaymentResponseSchema),
    reference: t.Optional(
      t.String({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['completed', 'pending', 'refused'], {
        description:
          'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DragonpayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.String({
      description:
        "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
    }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: t.Optional(t.String({ description: 'The shopper’s email address.' })),
    type: t.UnionEnum(
      [
        'dragonpay_ebanking',
        'dragonpay_otc_banking',
        'dragonpay_otc_non_banking',
        'dragonpay_otc_philippines',
      ],
      { description: '**dragonpay**', default: undefined },
    ),
  },
  { additionalProperties: false, title: 'Dragonpay' },
)

export const EBankingFinlandDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.Optional(
      t.String({
        description: "The Ebanking Finland issuer value of the shopper's selected bank.",
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Literal('ebanking_FI', { description: '**ebanking_FI**', default: 'ebanking_FI' }),
  },
  { additionalProperties: false, title: 'E-Banking Finland' },
)

export const EcontextVoucherDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    firstName: t.String({ description: "The shopper's first name." }),
    lastName: t.String({ description: "The shopper's last name." }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: t.String({ description: "The shopper's email." }),
    telephoneNumber: t.String({
      description:
        "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
    }),
    type: t.UnionEnum(
      ['econtext_seven_eleven', 'econtext_online', 'econtext', 'econtext_stores', 'econtext_atm'],
      { description: '**econtextvoucher**', default: undefined },
    ),
  },
  { additionalProperties: false, title: 'Voucher' },
)

export const EftDetailsSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCode: t.Optional(t.String({ description: 'The financial institution code.' })),
    bankLocationId: t.Optional(
      t.String({ description: 'The bank routing number of the account.' }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    ownerName: t.Optional(
      t.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('eft_directdebit_CA', { description: '**eft**', default: 'eft_directdebit_CA' }),
    ),
  },
  { additionalProperties: false, title: 'EFT Direct Debit' },
)

export const ExternalTokenDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    expiryMonth: t.Optional(
      t.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: t.Optional(
      t.String({ maxLength: 15000, description: 'The name of the card holder.' }),
    ),
    number: t.Optional(
      t.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    storeClickToPayProfile: t.Optional(
      t.Boolean({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      }),
    ),
    storedPaymentMethodId: t.String({
      maxLength: 64,
      description: 'Identifier used to fetch the token from the external service',
    }),
    subtype: t.Literal('hilton', {
      description:
        'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
    }),
    type: t.Literal('externalToken', {
      description: 'The type of token. Allowed value: **externalToken**.',
      default: 'externalToken',
    }),
  },
  { additionalProperties: false, title: 'Details of tokens that are not stored with Adyen.' },
)

export const FastlaneDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fastlaneData: t.String({ description: 'The encoded fastlane data blob' }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('fastlane', { description: '**fastlane**', default: 'fastlane' }),
  },
  { additionalProperties: false, title: 'Fastlane' },
)

export const GenericIssuerPaymentMethodDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.String({ description: "The issuer id of the shopper's selected bank." }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.UnionEnum(
      ['onlineBanking_PL', 'eps', 'onlineBanking_SK', 'onlineBanking_CZ', 'onlinebanking_IN'],
      { description: '**genericissuer**', default: undefined },
    ),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const GooglePayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    googlePayCardNetwork: t.Optional(
      t.String({ description: 'The selected payment card network. ' }),
    ),
    googlePayToken: t.String({
      maxLength: 10000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.Literal('googlepay', {
        description: '**googlepay**, **paywithgoogle**',
        default: 'googlepay',
      }),
    ),
  },
  { additionalProperties: false, title: 'Google Pay' },
)

export const IdealDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.Optional(
      t.String({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('ideal', { description: '**ideal**', default: 'ideal' })),
  },
  { additionalProperties: false, title: 'iDEAL' },
)

export const ItemSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The value to provide in the result.' })),
    name: t.Optional(t.String({ description: 'The display name.' })),
  },
  { additionalProperties: false },
)

export const SubInputDetailSchema = t.Object(
  {
    configuration: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Configuration parameters for the required input.',
      }),
    ),
    items: t.Optional(
      t.Array(ItemSchema, { description: 'In case of a select, the items to choose from.' }),
    ),
    key: t.Optional(t.String({ description: 'The value to provide in the result.' })),
    optional: t.Optional(t.Boolean({ description: 'True if this input is optional to provide.' })),
    type: t.Optional(t.String({ description: 'The type of the required input.' })),
    value: t.Optional(t.String({ description: 'The value can be pre-filled, if available.' })),
  },
  { additionalProperties: false },
)

export const InputDetailSchema = t.Object(
  {
    configuration: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Configuration parameters for the required input.',
      }),
    ),
    details: t.Optional(
      t.Array(SubInputDetailSchema, {
        description: 'Input details can also be provided recursively.',
      }),
    ),
    inputDetails: t.Optional(
      t.Array(SubInputDetailSchema, {
        description: 'Input details can also be provided recursively (deprecated).',
        deprecated: true,
      }),
    ),
    itemSearchUrl: t.Optional(
      t.String({ description: 'In case of a select, the URL from which to query the items.' }),
    ),
    items: t.Optional(
      t.Array(ItemSchema, { description: 'In case of a select, the items to choose from.' }),
    ),
    key: t.Optional(t.String({ description: 'The value to provide in the result.' })),
    optional: t.Optional(t.Boolean({ description: 'True if this input value is optional.' })),
    type: t.Optional(t.String({ description: 'The type of the required input.' })),
    value: t.Optional(t.String({ description: 'The value can be pre-filled, if available.' })),
  },
  { additionalProperties: false },
)

export const InstallmentOptionSchema = t.Object(
  {
    maxValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of installments offered for this payment method.',
      }),
    ),
    plans: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
        },
      ),
    ),
    preselectedValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Preselected number of installments offered for this payment method.',
      }),
    ),
    values: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KlarnaDetailsSchema = t.Object(
  {
    billingAddress: t.Optional(t.String({ description: 'The address where to send the invoice.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deliveryAddress: t.Optional(
      t.String({ description: 'The address where the goods should be delivered.' }),
    ),
    merchantData: t.Optional(
      t.String({
        maxLength: 10240,
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization.',
      }),
    ),
    personalDetails: t.Optional(
      t.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(t.String({ description: 'The type of flow to initiate.' })),
    type: t.UnionEnum(
      [
        'klarna',
        'klarnapayments',
        'klarnapayments_account',
        'klarnapayments_b2b',
        'klarna_paynow',
        'klarna_account',
        'klarna_b2b',
      ],
      { description: '**klarna**', default: 'klarna' },
    ),
  },
  { additionalProperties: false, title: 'Klarna' },
)

export const KlarnaNetworkDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    klarnaNetworkData: t.Optional(
      t.String({
        maxLength: 10240,
        description:
          'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
      }),
    ),
    klarnaNetworkPaymentAccountId: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
      }),
    ),
    klarnaNetworkSessionToken: t.Optional(
      t.String({
        maxLength: 10240,
        description: 'The token obtained from the Klarna SDK during an Express Checkout flow.',
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(
      t.UnionEnum(['redirect', 'sdk'], {
        description: 'The type of flow to initiate. Defaults to redirect when omitted.',
        default: undefined,
      }),
    ),
    type: t.Literal('klarna_network', {
      description: '**klarna_network**',
      default: 'klarna_network',
    }),
  },
  { additionalProperties: false, title: 'KlarnaNetwork' },
)

export const TokenMandateSchema = t.Object(
  {
    accountIdType: t.Optional(
      t.String({ description: 'The type of account identifier for the masked account number.' }),
    ),
    amount: t.String({
      description: 'The billing amount (in minor units) of the recurring transactions.',
    }),
    amountRule: t.Optional(
      t.UnionEnum(['max', 'exact'], {
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
        default: undefined,
      }),
    ),
    billingAttemptsRule: t.Optional(
      t.UnionEnum(['on', 'before', 'after'], {
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
        default: undefined,
      }),
    ),
    billingDay: t.Optional(
      t.String({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      }),
    ),
    count: t.Optional(
      t.String({
        description: 'The number of transactions that can be performed within the given frequency.',
      }),
    ),
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    endsAt: t.String({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: t.UnionEnum(
      ['adhoc', 'daily', 'weekly', 'biWeekly', 'monthly', 'quarterly', 'halfYearly', 'yearly'],
      {
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
        default: undefined,
      },
    ),
    mandateId: t.String({ description: 'The unique identifier of the mandate.' }),
    maskedAccountId: t.Optional(
      t.String({ description: 'The masked account number associated with the mandate.' }),
    ),
    minAmount: t.Optional(
      t.String({
        description:
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
      }),
    ),
    previousMandateId: t.Optional(
      t.String({
        description:
          'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
      }),
    ),
    providerId: t.String({ description: 'The provider-specific identifier for this mandate.' }),
    purposeCode: t.Optional(
      t.String({
        description:
          'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
      }),
    ),
    recurringAmount: t.Optional(
      t.String({
        description:
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
      }),
    ),
    recurringStatement: t.Optional(
      t.String({
        maxLength: 35,
        description:
          "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    remarks: t.Optional(
      t.String({ description: 'Additional remarks or notes about the mandate.' }),
    ),
    retryPolicy: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
        default: undefined,
      }),
    ),
    startsAt: t.Optional(
      t.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      }),
    ),
    status: t.String({
      description: 'The status of the mandate. Examples : active, revoked, completed, expired',
    }),
    txVariant: t.String({ description: 'The transaction variant used for this mandate.' }),
  },
  { additionalProperties: false },
)

export const StoredPaymentMethodResourceSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: t.Optional(
      t.String({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    billingAddress: t.Optional(AddressSchema),
    brand: t.Optional(t.String({ description: 'The brand of the card.' })),
    cardBin: t.Optional(
      t.String({ description: 'The bank identification number (BIN) of the card.' }),
    ),
    createdAt: t.Optional(
      t.Date({ description: 'The date when the recurring details were created.' }),
    ),
    expiryMonth: t.Optional(t.String({ description: 'The month the card expires.' })),
    expiryYear: t.Optional(
      t.String({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    externalResponseCode: t.Optional(
      t.String({
        description:
          'The response code returned by an external system (for example after a provisioning operation).',
      }),
    ),
    externalTokenReference: t.Optional(
      t.String({
        description:
          'The token reference of a linked token in an external system (for example a network token reference).',
      }),
    ),
    firstPspReference: t.Optional(
      t.String({
        description: 'The PSP reference of the first payment that created this recurring detail.',
      }),
    ),
    holderName: t.Optional(t.String({ description: 'The unique payment method code.' })),
    iban: t.Optional(t.String({ description: 'The IBAN of the bank account.' })),
    id: t.Optional(t.String({ description: 'A unique identifier of this stored payment method.' })),
    issuerName: t.Optional(t.String({ description: 'The name of the issuer of token or card.' })),
    lastFour: t.Optional(t.String({ description: 'The last four digits of the PAN.' })),
    mandate: t.Optional(TokenMandateSchema),
    name: t.Optional(t.String({ description: 'The display name of the stored payment method.' })),
    networkTxReference: t.Optional(
      t.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    opi: t.Optional(OpiResponseSchema),
    ownerName: t.Optional(t.String({ description: 'The name of the bank account holder.' })),
    shopperEmail: t.Optional(t.String({ description: 'The shopper’s email address.' })),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    supportedRecurringProcessingModels: t.Optional(
      t.Array(t.String(), {
        description:
          "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
      }),
    ),
    type: t.Optional(t.String({ description: 'The type of payment method.' })),
  },
  { additionalProperties: false },
)

export const ListStoredPaymentMethodsResponseSchema = t.Object(
  {
    merchantAccount: t.Optional(t.String({ description: 'Your merchant account.' })),
    shopperReference: t.Optional(
      t.String({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    storedPaymentMethods: t.Optional(
      t.Array(StoredPaymentMethodResourceSchema, {
        description: 'List of all stored payment methods.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MasterpassDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    masterpassTransactionId: t.String({ description: 'The Masterpass transaction ID.' }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('masterpass', { description: '**masterpass**', default: 'masterpass' }),
    ),
  },
  { additionalProperties: false, title: 'Masterpass' },
)

export const MbwayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperEmail: t.String({ description: '' }),
    telephoneNumber: t.String({ description: '' }),
    type: t.Optional(t.Literal('mbway', { description: '**mbway**', default: 'mbway' })),
  },
  { additionalProperties: false, title: 'MBWay' },
)

export const MobilePayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('mobilepay', { description: '**mobilepay**', default: 'mobilepay' }),
    ),
  },
  { additionalProperties: false, title: 'MobilePay' },
)

export const MolPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.String({
      description:
        "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
    }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.UnionEnum(['molpay_ebanking_fpx_MY', 'molpay_ebanking_TH'], {
      description: '**molpay**',
      default: undefined,
    }),
  },
  { additionalProperties: false, title: 'MOLPay' },
)

export const OpenInvoiceDetailsSchema = t.Object(
  {
    billingAddress: t.Optional(t.String({ description: 'The address where to send the invoice.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deliveryAddress: t.Optional(
      t.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: t.Optional(
      t.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['openinvoice', 'afterpay_directdebit', 'atome_pos'], {
        description: '**openinvoice**',
        default: 'openinvoice',
      }),
    ),
  },
  { additionalProperties: false, title: 'Open Invoice' },
)

export const OpiRequestSchema = t.Object(
  {
    includeIssuerId: t.Optional(
      t.Boolean({ description: 'When set to true, includes the OPI issuer ID in the response.' }),
    ),
    includeTransToken: t.Optional(
      t.Boolean({
        description:
          'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayByBankAISDirectDebitDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('paybybank_AIS_DD', {
      description: '**paybybank_AIS_DD**',
      default: 'paybybank_AIS_DD',
    }),
  },
  { additionalProperties: false, title: 'Pay By Bank AIS Direct Debit' },
)

export const PayByBankCADirectDebitDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('paybybank_ca', {
      description: 'The type of payment method',
      default: 'paybybank_ca',
    }),
  },
  { additionalProperties: false, title: 'Pay By Bank CA Direct Debit' },
)

export const PayByBankDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    issuer: t.Optional(
      t.String({ description: "The PayByBank issuer value of the shopper's selected bank." }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Literal('paybybank', { description: '**paybybank**', default: 'paybybank' }),
  },
  { additionalProperties: false, title: 'PayByBank' },
)

export const PayPalDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    orderID: t.Optional(t.String({ description: 'The unique ID associated with the order.' })),
    payeePreferred: t.Optional(
      t.String({ description: 'IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED' }),
    ),
    payerID: t.Optional(t.String({ description: 'The unique ID associated with the payer.' })),
    payerSelected: t.Optional(t.String({ description: 'PAYPAL or PAYPAL_CREDIT' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(
      t.UnionEnum(['express', 'redirect', 'sdk'], {
        description: 'The type of flow to initiate.',
        default: undefined,
      }),
    ),
    type: t.Literal('paypal', { description: '**paypal**', default: 'paypal' }),
  },
  { additionalProperties: false, title: 'PayPal' },
)

export const PayPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('paypay', { description: '**paypay**', default: 'paypay' })),
  },
  { additionalProperties: false, title: 'PayPay' },
)

export const PayToDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperAccountIdentifier: t.Optional(
      t.String({
        description: "The shopper's banking details or payId reference, used to complete payment.",
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('payto', { description: '**payto**', default: 'payto' })),
  },
  { additionalProperties: false, title: 'PayTo' },
)

export const PayUUpiDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('payu_IN_upi', { description: '**payu_IN_upi**', default: 'payu_IN_upi' }),
    virtualPaymentAddress: t.Optional(
      t.String({ description: 'The virtual payment address for UPI.' }),
    ),
  },
  { additionalProperties: false, title: 'PayU' },
)

export const PayWithGoogleDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    googlePayToken: t.String({
      maxLength: 5000,
      description:
        'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    threeDS2SdkVersion: t.Optional(
      t.String({
        maxLength: 12,
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      }),
    ),
    type: t.Optional(
      t.Literal('paywithgoogle', { description: '**paywithgoogle**', default: 'paywithgoogle' }),
    ),
  },
  { additionalProperties: false, title: 'Google Pay' },
)

export const PaymentSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    paymentMethod: t.Optional(ResponsePaymentMethodSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      }),
    ),
    resultCode: t.Optional(
      t.UnionEnum(['Authorised', 'Received', 'Pending'], {
        description:
          'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentAmountUpdateRequestSchema = t.Object(
  {
    adjustAuthType: t.Optional(
      t.UnionEnum(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction'], {
        description:
          'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
        default: undefined,
      }),
    ),
    adjustAuthorisationData: t.Optional(
      t.String({
        description:
          'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    industryUsage: t.Optional(
      t.UnionEnum(['delayedCharge', 'installment', 'noShow'], {
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        default: undefined,
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    mpiData: t.Optional(ThreeDSecureDataSchema),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the amount update request. Maximum length: 80 characters.',
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentAmountUpdateResponseSchema = t.Object(
  {
    adjustAuthorisationData: t.Optional(
      t.String({
        description:
          'The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used.',
      }),
    ),
    amount: AmountSchema,
    industryUsage: t.Optional(
      t.UnionEnum(['delayedCharge', 'installment', 'noShow'], {
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        default: undefined,
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: t.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
    }),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the amount update request.",
    }),
    reference: t.String({
      description: 'Your reference for the amount update request. Maximum length: 80 characters.',
    }),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      }),
    ),
    status: t.UnionEnum(['authorised', 'received', 'refused'], {
      description:
        'The status of your request. \n\nIf you included `adjustAuthorisationData` in your request, possible values are the following: \n\n* **authorised** \n\n* **refused** \n\nOtherwise, the value is **received**.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PaymentCancelRequestSchema = t.Object(
  {
    applicationInfo: t.Optional(ApplicationInfoSchema),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentCancelResponseSchema = t.Object(
  {
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: t.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
    }),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: t.Optional(t.String({ description: 'Your reference for the cancel request.' })),
    status: t.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { additionalProperties: false },
)

export const SubMerchantInfoSchema = t.Object(
  {
    address: t.Optional(BillingAddressSchema),
    amount: t.Optional(AmountSchema),
    email: t.Optional(
      t.String({
        maxLength: 320,
        description:
          "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      }),
    ),
    mcc: t.Optional(
      t.String({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        maxLength: 20,
        description:
          "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
      }),
    ),
    registeredSince: t.Optional(t.String()),
    taxId: t.Optional(
      t.String({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      }),
    ),
    url: t.Optional(
      t.String({
        maxLength: 320,
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentCaptureRequestSchema = t.Object(
  {
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    enhancedSchemeData: t.Optional(EnhancedSchemeDataSchema),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the capture request. Maximum length: 80 characters.',
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    subMerchants: t.Optional(
      t.Array(SubMerchantInfoSchema, { description: 'A List of sub-merchants.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentCaptureResponseSchema = t.Object(
  {
    amount: AmountSchema,
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: t.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
    }),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the capture request.",
    }),
    reference: t.Optional(t.String({ description: 'Your reference for the capture request.' })),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: t.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
    subMerchants: t.Optional(
      t.Array(SubMerchantInfoSchema, { description: 'List of sub-merchants.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentCompletionDetailsSchema = t.Object(
  {
    MD: t.Optional(
      t.String({
        maxLength: 20000,
        description: 'A payment session identifier returned by the card issuer.',
      }),
    ),
    PaReq: t.Optional(
      t.String({
        maxLength: 20000,
        description: '(3D) Payment Authentication Request data for the card issuer.',
      }),
    ),
    PaRes: t.Optional(
      t.String({
        maxLength: 20000,
        description: '(3D) Payment Authentication Response data by the card issuer.',
      }),
    ),
    authorization_token: t.Optional(t.String()),
    billingToken: t.Optional(
      t.String({ description: 'PayPal-generated token for recurring payments.' }),
    ),
    'cupsecureplus.smscode': t.Optional(
      t.String({ description: 'The SMS verification code collected from the shopper.' }),
    ),
    facilitatorAccessToken: t.Optional(
      t.String({ description: 'PayPal-generated third party access token.' }),
    ),
    oneTimePasscode: t.Optional(
      t.String({
        description:
          'A random number sent to the mobile phone number of the shopper to verify the payment.',
      }),
    ),
    orderID: t.Optional(t.String({ description: 'PayPal-assigned ID for the order.' })),
    payerID: t.Optional(t.String({ description: 'PayPal-assigned ID for the payer (shopper).' })),
    payload: t.Optional(
      t.String({
        maxLength: 20000,
        description: 'Payload appended to the `returnURL` as a result of the redirect.',
      }),
    ),
    paymentID: t.Optional(t.String({ description: 'PayPal-generated ID for the payment.' })),
    paymentStatus: t.Optional(
      t.String({
        description:
          'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
      }),
    ),
    redirectResult: t.Optional(
      t.String({
        maxLength: 20000,
        description: 'The result of the redirect as appended to the `returnURL`.',
      }),
    ),
    resultCode: t.Optional(
      t.String({ description: 'Value you received from the WeChat Pay SDK.' }),
    ),
    returnUrlQueryString: t.Optional(
      t.String({
        maxLength: 20000,
        description:
          'The query string as appended to the `returnURL` when using direct issuer links .',
      }),
    ),
    threeDSResult: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
      }),
    ),
    'threeds2.challengeResult': t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
      }),
    ),
    'threeds2.fingerprint': t.Optional(
      t.String({
        maxLength: 100000,
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
      }),
    ),
    vaultToken: t.Optional(
      t.String({ description: 'PayPalv2-generated token for recurring payments.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The payment method type.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false, title: 'Payment Details' },
)

export const PaymentDetailsRequestSchema = t.Object(
  {
    authenticationData: t.Optional(DetailsRequestAuthenticationDataSchema),
    details: PaymentCompletionDetailsSchema,
    paymentData: t.Optional(
      t.String({
        maxLength: 200000,
        description:
          'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
      }),
    ),
    threeDSAuthenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentDetailsResponseSchema = t.Object(
  {
    action: t.Optional(CheckoutThreeDS2ActionSchema),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    amount: t.Optional(AmountSchema),
    donationToken: t.Optional(
      t.String({ description: 'Donation Token containing payment details for Adyen Giving.' }),
    ),
    fraudResult: t.Optional(FraudResultSchema),
    merchantReference: t.Optional(
      t.String({ description: 'The reference used during the /payments request.' }),
    ),
    opi: t.Optional(OpiResponseSchema),
    order: t.Optional(CheckoutOrderResponseSchema),
    paymentMethod: t.Optional(ResponsePaymentMethodSchema),
    paymentValidations: t.Optional(PaymentValidationsResponseSchema),
    pspReference: t.Optional(
      t.String({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    ),
    refusalReason: t.Optional(
      t.String({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      }),
    ),
    refusalReasonCode: t.Optional(
      t.String({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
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
    shopperLocale: t.Optional(t.String({ description: 'The shopperLocale.' })),
    threeDS2ResponseData: t.Optional(ThreeDS2ResponseDataSchema),
    threeDS2Result: t.Optional(ThreeDS2ResultSchema),
    threeDSPaymentData: t.Optional(
      t.String({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentLinkRequestSchema = t.Object(
  {
    allowedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    billingAddress: t.Optional(AddressSchema),
    blockedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: t.Optional(
      t.String({ maxLength: 100, description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: t.Optional(
      t.Date({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: t.Optional(AddressSchema),
    description: t.Optional(
      t.String({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: t.Optional(
      t.Date({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: t.Optional(FundOriginSchema),
    fundRecipient: t.Optional(FundRecipientSchema),
    installmentOptions: t.Optional(
      t.Record(t.String(), InstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: t.Optional(
      t.String({
        maxLength: 16,
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        maxLength: 1000,
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    reference: t.String({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['billingAddress', 'deliveryAddress', 'shopperEmail', 'shopperName', 'telephoneNumber'],
          { default: undefined },
        ),
        {
          description:
            "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        },
      ),
    ),
    returnUrl: t.Optional(
      t.String({
        maxLength: 8000,
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: t.Optional(RiskDataSchema),
    shopperEmail: t.Optional(
      t.String({ maxLength: 500, description: "The shopper's email address." }),
    ),
    shopperLocale: t.Optional(
      t.String({
        maxLength: 32,
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: t.Optional(
      t.Boolean({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
        default: true,
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ maxLength: 32, description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: t.Optional(
      t.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: t.Optional(
      t.String({ description: 'The physical store, for which this payment is processed.' }),
    ),
    storePaymentMethodMode: t.Optional(
      t.UnionEnum(['askForConsent', 'disabled', 'enabled'], {
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        default: undefined,
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        maxLength: 32,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: t.Optional(
      t.String({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: t.Optional(CheckoutSessionThreeDS2RequestDataSchema),
  },
  { additionalProperties: false },
)

export const PaymentLinkResponseSchema = t.Object(
  {
    allowedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    billingAddress: t.Optional(AddressSchema),
    blockedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      }),
    ),
    countryCode: t.Optional(
      t.String({ maxLength: 100, description: "The shopper's two-letter country code." }),
    ),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    deliverAt: t.Optional(
      t.Date({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    deliveryAddress: t.Optional(AddressSchema),
    description: t.Optional(
      t.String({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      }),
    ),
    expiresAt: t.Optional(
      t.Date({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      }),
    ),
    fundOrigin: t.Optional(FundOriginSchema),
    fundRecipient: t.Optional(FundRecipientSchema),
    id: t.Readonly(
      t.String({ description: 'A unique identifier of the payment link.', readOnly: true }),
    ),
    installmentOptions: t.Optional(
      t.Record(t.String(), InstallmentOptionSchema, {
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    manualCapture: t.Optional(
      t.Boolean({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      }),
    ),
    mcc: t.Optional(
      t.String({
        maxLength: 16,
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account identifier for which the payment link is created.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        maxLength: 1000,
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      }),
    ),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    reference: t.String({
      description:
        'A reference that is used to uniquely identify the payment in future communications about the payment status.',
    }),
    requiredShopperFields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['billingAddress', 'deliveryAddress', 'shopperEmail', 'shopperName', 'telephoneNumber'],
          { default: undefined },
        ),
        {
          description:
            "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
        },
      ),
    ),
    returnUrl: t.Optional(
      t.String({
        maxLength: 8000,
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      }),
    ),
    reusable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      }),
    ),
    riskData: t.Optional(RiskDataSchema),
    shopperEmail: t.Optional(
      t.String({ maxLength: 500, description: "The shopper's email address." }),
    ),
    shopperLocale: t.Optional(
      t.String({
        maxLength: 32,
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      }),
    ),
    shopperName: t.Optional(NameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    showRemovePaymentMethodButton: t.Optional(
      t.Boolean({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
        default: true,
      }),
    ),
    socialSecurityNumber: t.Optional(
      t.String({ maxLength: 32, description: "The shopper's social security number." }),
    ),
    splitCardFundingSources: t.Optional(
      t.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    status: t.UnionEnum(['active', 'completed', 'expired', 'paid', 'paymentPending'], {
      description:
        'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
      default: undefined,
    }),
    store: t.Optional(
      t.String({ description: 'The physical store, for which this payment is processed.' }),
    ),
    storePaymentMethodMode: t.Optional(
      t.UnionEnum(['askForConsent', 'disabled', 'enabled'], {
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
        default: undefined,
      }),
    ),
    telephoneNumber: t.Optional(
      t.String({
        maxLength: 32,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    themeId: t.Optional(
      t.String({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      }),
    ),
    threeDS2RequestData: t.Optional(CheckoutSessionThreeDS2RequestDataSchema),
    updatedAt: t.Optional(
      t.Date({
        description:
          'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    url: t.Readonly(
      t.String({
        description: 'The URL at which the shopper can complete the payment.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentMethodUPIAppsSchema = t.Object(
  {
    appIdentifierInfo: t.Optional(AppIdentifierInfoSchema),
    id: t.String({
      description: 'The unique identifier of this app, to submit in requests to /payments.',
    }),
    name: t.String({ description: 'A localized name of the app.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodGroupSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the group.' })),
    paymentMethodData: t.Optional(
      t.String({
        description:
          'Echo data to be used if the payment method is displayed as part of this group.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The unique code of the group.' })),
  },
  { additionalProperties: false },
)

export const PaymentMethodIssuerSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({
        description:
          'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
        default: false,
      }),
    ),
    id: t.String({
      description: 'The unique identifier of this issuer, to submit in requests to /payments.',
    }),
    name: t.String({ description: 'A localized name of the issuer.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodSchema = t.Object(
  {
    apps: t.Optional(
      t.Array(PaymentMethodUPIAppsSchema, {
        description: 'A list of apps for this payment method.',
      }),
    ),
    brand: t.Optional(
      t.String({ description: 'Brand for the selected gift card. For example: plastix, hmclub.' }),
    ),
    brands: t.Optional(
      t.Array(t.String(), { description: 'List of possible brands. For example: visa, mc.' }),
    ),
    configuration: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The configuration of the payment method.' }),
    ),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description: 'The funding source of the payment method.',
        default: undefined,
      }),
    ),
    group: t.Optional(PaymentMethodGroupSchema),
    inputDetails: t.Optional(
      t.Array(InputDetailSchema, {
        description:
          'All input details to be provided to complete the payment with this payment method.',
        deprecated: true,
      }),
    ),
    issuers: t.Optional(
      t.Array(PaymentMethodIssuerSchema, {
        description: 'A list of issuers for this payment method.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The displayable name of this payment method.' })),
    promoted: t.Optional(
      t.Boolean({
        description: 'Indicates whether this payment method should be promoted or not.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The unique payment method code.' })),
  },
  { additionalProperties: false },
)

export const PaymentMethodToStoreSchema = t.Object(
  {
    brand: t.Optional(
      t.String({
        description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.',
      }),
    ),
    cvc: t.Optional(
      t.String({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    encryptedCard: t.Optional(t.String({ maxLength: 40000, description: 'The encrypted card.' })),
    encryptedCardNumber: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card number.' }),
    ),
    encryptedExpiryMonth: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry month.' }),
    ),
    encryptedExpiryYear: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card expiry year.' }),
    ),
    encryptedSecurityCode: t.Optional(
      t.String({ maxLength: 15000, description: 'The encrypted card verification code.' }),
    ),
    expiryMonth: t.Optional(
      t.String({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    holderName: t.Optional(t.String({ description: 'The name of the card holder.' })),
    number: t.Optional(
      t.String({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      }),
    ),
    type: t.Optional(t.String({ description: 'Set to **scheme**.' })),
  },
  { additionalProperties: false },
)

export const PaymentMethodsRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    allowedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    amount: t.Optional(AmountSchema),
    blockedPaymentMethods: t.Optional(
      t.Array(t.String(), {
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      }),
    ),
    browserInfo: t.Optional(BrowserInfoSchema),
    channel: t.Optional(
      t.UnionEnum(['iOS', 'Android', 'Web'], {
        description:
          'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
        default: undefined,
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    order: t.Optional(EncryptedOrderDataSchema),
    shopperConversionId: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
    ),
    shopperEmail: t.Optional(
      t.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: t.Optional(
      t.String({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      }),
    ),
    splitCardFundingSources: t.Optional(
      t.Boolean({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
        default: false,
      }),
    ),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storeFiltrationMode: t.Optional(
      t.UnionEnum(['exclusive', 'inclusive', 'skipFilter'], {
        description:
          'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
        default: undefined,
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

export const StoredPaymentMethodSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankLocationId: t.Optional(
      t.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    brand: t.Optional(t.String({ description: 'The brand of the card.' })),
    cashtag: t.Optional(t.String({ description: 'The shopper’s Cash App Pay Cashtag.' })),
    expiryMonth: t.Optional(t.String({ description: 'The two-digit month when the card expires' })),
    expiryYear: t.Optional(
      t.String({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      }),
    ),
    externalToken: t.Optional(
      t.String({
        description:
          "The token issued by an external tokenization service representing the shopper's payment method",
      }),
    ),
    holderName: t.Optional(t.String({ description: 'The name of the payment method holder.' })),
    iban: t.Optional(t.String({ description: 'The IBAN of the bank account.' })),
    id: t.Optional(t.String({ description: 'A unique identifier of this stored payment method.' })),
    label: t.Optional(t.String({ description: 'The shopper’s issuer account label' })),
    lastFour: t.Optional(t.String({ description: 'The last four digits of the PAN.' })),
    name: t.Optional(t.String({ description: 'The display name of the stored payment method.' })),
    networkTxReference: t.Optional(
      t.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    ownerName: t.Optional(t.String({ description: 'The name of the bank account holder.' })),
    shopperEmail: t.Optional(t.String({ description: 'The shopper’s email address.' })),
    supportedRecurringProcessingModels: t.Optional(
      t.Array(t.String(), {
        description: 'The supported recurring processing models for this stored payment method.',
      }),
    ),
    supportedShopperInteractions: t.Optional(
      t.Array(t.String(), {
        description: 'The supported shopper interactions for this stored payment method.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The type of payment method.' })),
  },
  { additionalProperties: false },
)

export const PaymentMethodsResponseSchema = t.Object(
  {
    paymentMethods: t.Optional(
      t.Array(PaymentMethodSchema, {
        description: 'Detailed list of payment methods required to generate payment forms.',
      }),
    ),
    storedPaymentMethods: t.Optional(
      t.Array(StoredPaymentMethodSchema, { description: 'List of all stored payment methods.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentRefundRequestSchema = t.Object(
  {
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    capturePspReference: t.Optional(
      t.String({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    enhancedSchemeData: t.Optional(EnhancedSchemeDataSchema),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: t.Optional(
      t.Union([
        t.UnionEnum(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'], {
          description:
            'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the refund request. Maximum length: 80 characters.',
      }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentRefundResponseSchema = t.Object(
  {
    amount: AmountSchema,
    capturePspReference: t.Optional(
      t.String({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      }),
    ),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantRefundReason: t.Optional(
      t.Union([
        t.UnionEnum(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'], {
          description: 'Your reason for the refund request.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    paymentPspReference: t.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
    }),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the refund request.",
    }),
    reference: t.Optional(t.String({ description: 'Your reference for the refund request.' })),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      }),
    ),
    status: t.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
    store: t.Optional(
      t.String({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PixRecurringSchema = t.Object(
  {
    billingDate: t.Optional(
      t.String({
        description:
          "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
      }),
    ),
    businessDayOnly: t.Optional(
      t.Boolean({
        description: 'Flag used to define whether liquidation can happen only on business days',
      }),
    ),
    endsAt: t.Optional(
      t.String({
        description:
          'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
      }),
    ),
    frequency: t.Optional(
      t.UnionEnum(['weekly', 'monthly', 'quarterly', 'half-yearly', 'yearly'], {
        description: 'The frequency at which the shopper will be charged.',
        default: undefined,
      }),
    ),
    minAmount: t.Optional(AmountSchema),
    originalPspReference: t.Optional(
      t.String({
        description:
          'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
      }),
    ),
    recurringAmount: t.Optional(AmountSchema),
    recurringStatement: t.Optional(
      t.String({
        description:
          "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      }),
    ),
    retryPolicy: t.Optional(
      t.Boolean({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      }),
    ),
    startsAt: t.Optional(
      t.String({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
      }),
    ),
  },
  { additionalProperties: false, title: 'pixRecurring' },
)

export const PixDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    pixRecurring: t.Optional(PixRecurringSchema),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.Literal('pix', { description: 'The payment method type.' })),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const ScreenDimensionsSchema = t.Object(
  {
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const PixPayByBankRiskSignalsSchema = t.Object(
  {
    confidenceScore: t.Optional(ConfidenceScoreSchema),
    elapsedTimeSinceBoot: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isRootedDevice: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    osVersion: t.Optional(t.String({ maxLength: 32 })),
    screenBrightness: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    screenDimensions: t.Optional(ScreenDimensionsSchema),
    userTimeZoneOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PixPayByBankDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deviceId: t.Optional(t.String({ maxLength: 36 })),
    issuer: t.Optional(t.String()),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    riskSignals: t.Optional(PixPayByBankRiskSignalsSchema),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('paybybank_pix', { description: '**paybybank_pix**', default: 'paybybank_pix' }),
    ),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const PseDetailsSchema = t.Object(
  {
    bank: t.String({ description: "The shopper's bank." }),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    clientType: t.String({ description: 'The client type.' }),
    identification: t.String({ description: 'The identification code.' }),
    identificationType: t.String({ description: 'The identification type.' }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(t.Literal('pse_payulatam', { description: 'The payment method type.' })),
  },
  { additionalProperties: false, title: 'PSE Latam' },
)

export const RakutenPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('rakutenpay', { description: '**rakutenpay**', default: 'rakutenpay' }),
    ),
  },
  { additionalProperties: false, title: 'RakutenPay' },
)

export const RatepayDetailsSchema = t.Object(
  {
    billingAddress: t.Optional(t.String({ description: 'The address where to send the invoice.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deliveryAddress: t.Optional(
      t.String({ description: 'The address where the goods should be delivered.' }),
    ),
    personalDetails: t.Optional(
      t.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.UnionEnum(['ratepay', 'ratepay_directdebit'], {
      description: '**ratepay**',
      default: 'ratepay',
    }),
  },
  { additionalProperties: false, title: 'Ratepay' },
)

export const RivertyDetailsSchema = t.Object(
  {
    billingAddress: t.Optional(t.String({ description: 'The address where to send the invoice.' })),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    deliveryAddress: t.Optional(
      t.String({ description: 'The address where the goods should be delivered.' }),
    ),
    deviceFingerprint: t.Optional(
      t.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    iban: t.Optional(t.String({ maxLength: 34, description: 'The iban number of the customer ' })),
    merchantData: t.Optional(
      t.String({
        maxLength: 10240,
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization.',
      }),
    ),
    personalDetails: t.Optional(
      t.String({ description: 'Shopper name, date of birth, phone number, and email address.' }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(t.String({ description: 'The payment method subtype.' })),
    type: t.UnionEnum(
      ['riverty', 'riverty_account', 'riverty_installments', 'sepadirectdebit_riverty'],
      { description: '**riverty**', default: 'riverty' },
    ),
  },
  { additionalProperties: false, title: 'Riverty' },
)

export const SamsungPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    samsungPayToken: t.String({
      maxLength: 10000,
      description: 'The payload you received from the Samsung Pay SDK response.',
    }),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('samsungpay', { description: '**samsungpay**', default: 'samsungpay' }),
    ),
  },
  { additionalProperties: false, title: 'Samsung Pay' },
)

export const SepaDirectDebitDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    dueDate: t.Optional(
      t.String({ description: "The date that the the shopper's bank account is charged." }),
    ),
    iban: t.Optional(t.String({ description: 'The International Bank Account Number (IBAN).' })),
    ownerName: t.Optional(t.String({ description: 'The name of the bank account holder.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['sepadirectdebit', 'sepadirectdebit_amazonpay'], {
        description: '**sepadirectdebit**',
        default: 'sepadirectdebit',
      }),
    ),
  },
  { additionalProperties: false, title: 'SEPA Direct Debit' },
)

export const StoredPaymentMethodDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The payment method type.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false, title: 'Stored Payment Method' },
)

export const TwintDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    subtype: t.Optional(t.String({ description: 'The type of flow to initiate.' })),
    type: t.Optional(t.Literal('twint', { description: 'The payment method type.' })),
  },
  { additionalProperties: false, title: 'Twint' },
)

export const UpiCollectDetailsSchema = t.Object(
  {
    billingSequenceNumber: t.Optional(
      t.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('upi_collect', { description: '**upi_collect**', default: 'upi_collect' }),
    virtualPaymentAddress: t.Optional(
      t.String({ description: 'The virtual payment address for UPI.' }),
    ),
  },
  { additionalProperties: false, title: 'UPI Collect' },
)

export const UpiIntentDetailsSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        description: 'TPAP (Third Party Application) Id that is being used to make the UPI payment',
      }),
    ),
    billingSequenceNumber: t.Optional(
      t.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('upi_intent', { description: '**upi_intent**', default: 'upi_intent' }),
  },
  { additionalProperties: false, title: 'UPI Intent' },
)

export const UpiQrDetailsSchema = t.Object(
  {
    billingSequenceNumber: t.Optional(
      t.String({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      }),
    ),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Literal('upi_qr', { description: '**upi_qr**', default: 'upi_qr' }),
  },
  { additionalProperties: false, title: 'UPI QR' },
)

export const VippsDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    telephoneNumber: t.String({ description: '' }),
    type: t.Optional(t.Literal('vipps', { description: '**vipps**', default: 'vipps' })),
  },
  { additionalProperties: false, title: 'Vipps' },
)

export const VisaCheckoutDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    fundingSource: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
        default: undefined,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.Literal('visacheckout', { description: '**visacheckout**', default: 'visacheckout' }),
    ),
    visaCheckoutCallId: t.String({
      description:
        'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
    }),
  },
  { additionalProperties: false, title: 'Visa Checkout' },
)

export const WeChatPayDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['wechatpay', 'wechatpay_pos'], {
        description: '**wechatpay**',
        default: 'wechatpay',
      }),
    ),
  },
  { additionalProperties: false, title: 'WeChat Pay' },
)

export const WeChatPayMiniProgramDetailsSchema = t.Object(
  {
    appId: t.Optional(t.String()),
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    openid: t.Optional(t.String()),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(
      t.Literal('wechatpayMiniProgram', {
        description: '**wechatpayMiniProgram**',
        default: 'wechatpayMiniProgram',
      }),
    ),
  },
  { additionalProperties: false, title: 'WeChat Pay - Mini Program' },
)

export const ZipDetailsSchema = t.Object(
  {
    checkoutAttemptId: t.Optional(t.String({ description: 'The checkout attempt identifier.' })),
    clickAndCollect: t.Optional(
      t.String({
        description:
          'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
      }),
    ),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      }),
    ),
    sdkData: t.Optional(
      t.String({
        maxLength: 50000,
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    type: t.Optional(t.UnionEnum(['zip', 'zip_pos'], { description: '**zip**', default: 'zip' })),
  },
  { additionalProperties: false, title: 'Zip' },
)

export const PaymentValidationsNameRequestSchema = t.Object(
  {
    status: t.String({
      description:
        'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
    }),
  },
  { additionalProperties: false, title: 'Name' },
)

export const PaymentValidationsSchema = t.Object(
  { name: t.Optional(PaymentValidationsNameRequestSchema) },
  { additionalProperties: false },
)

export const TokenizedShopperTaxIdentificationSchema = t.Object(
  {
    verifiedShopperTaxIdentificationToken: t.String({
      maxLength: 5000,
      description:
        'The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it.',
    }),
  },
  { additionalProperties: false },
)

export const ShopperTaxInfoSchema = t.Object(
  {
    taxCountryCode: t.String({
      maxLength: 2,
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
    }),
    taxIdentificationNumber: t.String({
      maxLength: 20,
      description: 'The shopper’s tax identification number.',
    }),
  },
  { additionalProperties: false },
)

export const SurchargeSchema = t.Object(
  {
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
    }),
  },
  { additionalProperties: false },
)

export const TokenizedTaxCalculationSchema = t.Object(
  {
    taxCalculationToken: t.String({
      maxLength: 5000,
      description:
        'The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it.',
    }),
  },
  { additionalProperties: false },
)

export const PaymentRequestSchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    additionalAmount: t.Optional(AmountSchema),
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      }),
    ),
    amount: AmountSchema,
    applicationInfo: t.Optional(ApplicationInfoSchema),
    authenticationData: t.Optional(AuthenticationDataSchema),
    bankAccount: t.Optional(CheckoutBankAccountSchema),
    billingAddress: t.Optional(BillingAddressSchema),
    browserInfo: t.Optional(BrowserInfoSchema),
    captureDelayHours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
      }),
    ),
    channel: t.Optional(
      t.UnionEnum(['iOS', 'Android', 'Web'], {
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
        default: undefined,
      }),
    ),
    checkoutAttemptId: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      }),
    ),
    company: t.Optional(CompanySchema),
    countryCode: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      }),
    ),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      }),
    ),
    dccQuote: t.Optional(ForexQuoteSchema),
    deliverAt: t.Optional(
      t.Date({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      }),
    ),
    deliveryAddress: t.Optional(DeliveryAddressSchema),
    deliveryDate: t.Optional(
      t.Date({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        deprecated: true,
      }),
    ),
    deviceFingerprint: t.Optional(
      t.String({
        maxLength: 5000,
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      }),
    ),
    enableOneClick: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      }),
    ),
    enablePayOut: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      }),
    ),
    enableRecurring: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      }),
    ),
    enhancedSchemeData: t.Optional(EnhancedSchemeDataSchema),
    entityType: t.Optional(
      t.UnionEnum(['NaturalPerson', 'CompanyName'], {
        description: 'The type of the entity the payment is processed for.',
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
    fundOrigin: t.Optional(FundOriginSchema),
    fundRecipient: t.Optional(FundRecipientSchema),
    industryUsage: t.Optional(
      t.UnionEnum(['delayedCharge', 'installment', 'noShow'], {
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        default: undefined,
      }),
    ),
    installments: t.Optional(InstallmentsSchema),
    lineItems: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      }),
    ),
    localizedShopperStatement: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      }),
    ),
    mandate: t.Optional(MandateSchema),
    mcc: t.Optional(
      t.String({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    merchantOrderReference: t.Optional(
      t.String({
        maxLength: 1000,
        description:
          'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
      }),
    ),
    merchantRiskIndicator: t.Optional(MerchantRiskIndicatorSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      }),
    ),
    mpiData: t.Optional(ThreeDSecureDataSchema),
    opi: t.Optional(OpiRequestSchema),
    order: t.Optional(EncryptedOrderDataSchema),
    orderReference: t.Optional(
      t.String({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      }),
    ),
    origin: t.Optional(
      t.String({
        maxLength: 80,
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      }),
    ),
    paymentMethod: t.Union(
      [
        AchDetailsSchema,
        AffirmDetailsSchema,
        AfterpayDetailsSchema,
        AlmaDetailsSchema,
        AmazonPayDetailsSchema,
        AncvDetailsSchema,
        AndroidPayDetailsSchema,
        ApplePayDetailsSchema,
        AuPayDetailsSchema,
        BacsDirectDebitDetailsSchema,
        BillDeskDetailsSchema,
        BlikDetailsSchema,
        CardDetailsSchema,
        CashAppDetailsSchema,
        CellulantDetailsSchema,
        DBaraiDetailsSchema,
        DirectDebitAuDetailsSchema,
        DokuDetailsSchema,
        DragonpayDetailsSchema,
        EBankingFinlandDetailsSchema,
        EcontextVoucherDetailsSchema,
        EftDetailsSchema,
        ExternalTokenDetailsSchema,
        FastlaneDetailsSchema,
        GenericIssuerPaymentMethodDetailsSchema,
        GooglePayDetailsSchema,
        IdealDetailsSchema,
        KlarnaDetailsSchema,
        KlarnaNetworkDetailsSchema,
        MasterpassDetailsSchema,
        MbwayDetailsSchema,
        MobilePayDetailsSchema,
        MolPayDetailsSchema,
        OpenInvoiceDetailsSchema,
        PayByBankAISDirectDebitDetailsSchema,
        PayByBankCADirectDebitDetailsSchema,
        PayByBankDetailsSchema,
        PayPalDetailsSchema,
        PayPayDetailsSchema,
        PayToDetailsSchema,
        PayUUpiDetailsSchema,
        PayWithGoogleDetailsSchema,
        PaymentDetailsSchema,
        PixDetailsSchema,
        PixPayByBankDetailsSchema,
        PseDetailsSchema,
        RakutenPayDetailsSchema,
        RatepayDetailsSchema,
        RivertyDetailsSchema,
        SamsungPayDetailsSchema,
        SepaDirectDebitDetailsSchema,
        StoredPaymentMethodDetailsSchema,
        TwintDetailsSchema,
        UpiCollectDetailsSchema,
        UpiIntentDetailsSchema,
        UpiQrDetailsSchema,
        VippsDetailsSchema,
        VisaCheckoutDetailsSchema,
        WeChatPayDetailsSchema,
        WeChatPayMiniProgramDetailsSchema,
        ZipDetailsSchema,
      ],
      { description: 'The type and required details of a payment method to use.' },
    ),
    paymentValidations: t.Optional(PaymentValidationsSchema),
    platformChargebackLogic: t.Optional(PlatformChargebackLogicSchema),
    recurringExpiry: t.Optional(
      t.String({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    recurringProcessingModel: t.Optional(
      t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
        default: undefined,
      }),
    ),
    redirectFromIssuerMethod: t.Optional(
      t.String({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      }),
    ),
    redirectToIssuerMethod: t.Optional(
      t.String({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      }),
    ),
    reference: t.String({
      maxLength: 80,
      description:
        'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
    }),
    returnUrl: t.String({
      maxLength: 1024,
      description:
        'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
    }),
    riskData: t.Optional(RiskDataSchema),
    sessionValidity: t.Optional(
      t.String({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      }),
    ),
    shopperConversionId: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      }),
    ),
    shopperEmail: t.Optional(
      t.String({
        maxLength: 256,
        description:
          "The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      }),
    ),
    shopperIP: t.Optional(
      t.String({
        maxLength: 50,
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      }),
    ),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'ContAuth', 'Moto', 'POS'], {
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
        default: undefined,
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      }),
    ),
    shopperName: t.Optional(ShopperNameSchema),
    shopperReference: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 256,
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    ),
    shopperStatement: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      }),
    ),
    shopperTaxIdentification: t.Optional(TokenizedShopperTaxIdentificationSchema),
    shopperTaxInfo: t.Optional(ShopperTaxInfoSchema),
    socialSecurityNumber: t.Optional(
      t.String({ maxLength: 50, description: "The shopper's social security number." }),
    ),
    splits: t.Optional(
      t.Array(SplitSchema, {
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      }),
    ),
    store: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      }),
    ),
    storePaymentMethod: t.Optional(
      t.Boolean({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      }),
    ),
    subMerchants: t.Optional(
      t.Array(SubMerchantInfoSchema, {
        description:
          'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
      }),
    ),
    surcharge: t.Optional(SurchargeSchema),
    taxCalculation: t.Optional(TokenizedTaxCalculationSchema),
    telephoneNumber: t.Optional(
      t.String({
        maxLength: 64,
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      }),
    ),
    thirdPartyTokenRedundancyInfo: t.Optional(ThirdPartyTokenRedundancyInfoSchema),
    threeDS2RequestData: t.Optional(ThreeDS2RequestFieldsSchema),
    threeDSAuthenticationOnly: t.Optional(
      t.Boolean({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        default: false,
        deprecated: true,
      }),
    ),
    trustedShopper: t.Optional(
      t.Boolean({ description: 'Set to true if the payment should be routed to a trusted MID.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentReversalRequestSchema = t.Object(
  {
    applicationInfo: t.Optional(ApplicationInfoSchema),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the reversal request. Maximum length: 80 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentReversalResponseSchema = t.Object(
  {
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentPspReference: t.String({
      description:
        'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
    }),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the reversal request.",
    }),
    reference: t.Optional(t.String({ description: 'Your reference for the reversal request.' })),
    status: t.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { additionalProperties: false },
)

export const TaxTotalSchema = t.Object(
  { amount: t.Optional(AmountSchema) },
  { additionalProperties: false },
)

export const PaypalUpdateOrderRequestSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    deliveryAddress: t.Optional(DeliveryAddressSchema),
    deliveryMethods: t.Optional(
      t.Array(DeliveryMethodSchema, {
        description: 'The list of new delivery methods and the cost of each.',
      }),
    ),
    discountAmount: t.Optional(AmountSchema),
    paymentData: t.Optional(
      t.String({
        description:
          'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
      }),
    ),
    pspReference: t.Optional(
      t.String({ description: 'The original `pspReference` from the `/payments` response.' }),
    ),
    sessionId: t.Optional(
      t.String({ description: 'The original `sessionId` from the `/sessions` response.' }),
    ),
    shippingAmount: t.Optional(AmountSchema),
    taxTotal: t.Optional(TaxTotalSchema),
  },
  { additionalProperties: false },
)

export const PaypalUpdateOrderResponseSchema = t.Object(
  {
    paymentData: t.String({ description: 'The updated paymentData.' }),
    status: t.UnionEnum(['error', 'success'], {
      description:
        'The status of the request. This indicates whether the order was successfully updated with PayPal.',
      default: undefined,
    }),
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

export const SessionResultResponseSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'A unique identifier of the session.' })),
    payments: t.Optional(
      t.Array(PaymentSchema, {
        description: 'A list of all authorised payments done for this session.',
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'canceled', 'completed', 'expired', 'paymentPending', 'refused'], {
        description:
          "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const StandalonePaymentCancelRequestSchema = t.Object(
  {
    applicationInfo: t.Optional(ApplicationInfoSchema),
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: t.String({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
    }),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StandalonePaymentCancelResponseSchema = t.Object(
  {
    merchantAccount: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    paymentReference: t.String({
      description:
        'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
    }),
    pspReference: t.String({
      description: "Adyen's 16-character reference associated with the cancel request.",
    }),
    reference: t.Optional(t.String({ description: 'Your reference for the cancel request.' })),
    status: t.Literal('received', {
      description: 'The status of your request. This will always have the value **received**.',
    }),
  },
  { additionalProperties: false },
)

export const StoredPaymentMethodRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    opi: t.Optional(OpiRequestSchema),
    paymentMethod: PaymentMethodToStoreSchema,
    recurringProcessingModel: t.UnionEnum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'], {
      description:
        "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      default: undefined,
    }),
    shopperEmail: t.Optional(
      t.String({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
      }),
    ),
    shopperIP: t.Optional(t.String({ description: 'The IP address of a shopper.' })),
    shopperReference: t.String({
      description: 'A unique identifier for the shopper (for example, user ID or account ID).',
    }),
  },
  { additionalProperties: false },
)

export const UpdatePaymentLinkRequestSchema = t.Object(
  {
    status: t.Literal('expired', {
      description: 'Status of the payment link. Possible values:\n* **expired**',
    }),
  },
  { additionalProperties: false },
)

export const UtilityRequestSchema = t.Object(
  {
    originDomains: t.Array(t.String(), {
      description: 'The list of origin domains, for which origin keys are requested.',
    }),
  },
  { additionalProperties: false },
)

export const UtilityResponseSchema = t.Object(
  {
    originKeys: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CalculationTypeSchema = t.Literal('lrsTcs')

export const RemittancePurposeSchema = t.UnionEnum(
  ['tourProgramme', 'travelNonTour', 'education', 'digital'],
  { default: undefined },
)

export const SublimitStatusSchema = t.UnionEnum(['exceeded', 'notExceeded'], { default: undefined })

export const LrsContextSchema = t.Object({
  remittancePurpose: RemittancePurposeSchema,
  sublimitStatus: SublimitStatusSchema,
})

export const TaxCalculationContextSchema = t.Object({
  calculationType: CalculationTypeSchema,
  lrs: LrsContextSchema,
  taxCountryCode: t.String({
    pattern: '^[a-zA-Z]{2}$',
    minLength: 2,
    maxLength: 2,
    description:
      'The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.',
  }),
})

export const TaxableAmountSchema = t.Object({
  currency: t.String({
    pattern: '^[A-Z]{3}$',
    minLength: 3,
    maxLength: 3,
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 10000000000,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units)',
  }),
})

export const CalculateTaxRequestSchema = t.Object({
  merchantAccount: t.String({
    description: 'The merchant account identifier, with which you want to process the transaction.',
  }),
  taxCalculationContext: TaxCalculationContextSchema,
  taxableAmount: TaxableAmountSchema,
})

export const TaxAmountSchema = t.Object({
  currency: t.String({
    pattern: '^[A-Z]{3}$',
    minLength: 3,
    maxLength: 3,
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 10000000000,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const TaxCalculationComponentSchema = t.Object({
  taxAmount: t.Optional(TaxAmountSchema),
  type: t.Optional(CalculationTypeSchema),
})

export const TaxCalculationSchema = t.Object({
  merchantAccount: t.Optional(
    t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
  ),
  taxCalculationContext: t.Optional(TaxCalculationContextSchema),
  taxCalculations: t.Optional(
    t.Array(TaxCalculationComponentSchema, {
      description: 'The individual tax components calculated by Adyen.',
    }),
  ),
  taxableAmount: t.Optional(TaxAmountSchema),
  totalAmount: t.Optional(TaxAmountSchema),
  totalTaxAmount: t.Optional(TaxAmountSchema),
})

export const CalculateTaxResponseSchema = t.Object({
  taxCalculation: t.Optional(TaxCalculationSchema),
  taxCalculationReference: t.Optional(
    t.String({
      minLength: 8,
      maxLength: 64,
      description: 'The unique reference for the tax calculation.',
    }),
  ),
  taxCalculationToken: t.Optional(
    t.String({
      description:
        'The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`.',
    }),
  ),
})

export const CheckoutErrorResponseEntitySchema = t.Object({
  errorCode: t.String(),
  errorType: t.String(),
  message: t.String(),
  pspReference: t.Optional(t.String()),
  status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const SessionAmountUpdateSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
})

export const CheckoutSessionPatchSessionRequestSchema = t.Object({
  amount: SessionAmountUpdateSchema,
  payable: t.Optional(
    t.Boolean({
      description:
        'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
    }),
  ),
  sessionData: t.String({
    minLength: 1,
    description:
      'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
  }),
})

export const CheckoutSessionPatchSessionResponseSchema = t.Object({
  sessionData: t.Optional(t.String()),
})

export const ShopperIdPaymentMethodSchema = t.Object({
  type: t.String({ pattern: 'payTo|upi_collect', minLength: 0, maxLength: 50 }),
})

export const PayToPaymentMethodSchema = t.Intersect([
  ShopperIdPaymentMethodSchema,
  t.Object({ shopperReference: t.Optional(t.String({ minLength: 0, maxLength: 256 })) }),
])

export const ResultSchema = t.UnionEnum(['VALID', 'INVALID', 'UNKNOWN', 'NOT_REQUIRED'], {
  default: undefined,
})

export const TaxIdentificationTypeSchema = t.Literal('PAN')

export const ShopperTaxIdentificationSchema = t.Object({
  taxCountryCode: t.String({
    minLength: 1,
    description:
      "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
  }),
  taxIdentificationNumber: t.String({
    minLength: 1,
    description: 'The tax identification number submitted for verification.',
  }),
  taxIdentificationType: TaxIdentificationTypeSchema,
})

export const UPIPaymentMethodSchema = t.Intersect([
  ShopperIdPaymentMethodSchema,
  t.Object({ virtualPaymentAddress: t.Optional(t.String({ minLength: 1, maxLength: 256 })) }),
])

export const ValidateShopperIdRequestSchema = t.Object({
  merchantAccount: t.String({
    minLength: 0,
    maxLength: 1000,
    description: 'The merchant account identifier, with which you want to process the transaction.',
  }),
  paymentMethod: ShopperIdPaymentMethodSchema,
  shopperEmail: t.Optional(t.String({ minLength: 0, maxLength: 300 })),
  shopperIP: t.Optional(t.String({ minLength: 0, maxLength: 15 })),
  shopperReference: t.Optional(t.String({ minLength: 0, maxLength: 256 })),
})

export const ValidateShopperIdResponseSchema = t.Object({
  reason: t.Optional(t.String({ description: 'Reason for the result.' })),
  result: t.Optional(ResultSchema),
})

export const VerifiedShopperTaxIdentificationSchema = t.Object({
  maskedName: t.Optional(
    t.String({
      description:
        'The masked name of the tax identification holder. The full name is not returned.',
    }),
  ),
  taxCountryCode: t.Optional(
    t.String({
      pattern: '^[a-zA-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
    }),
  ),
  taxIdentificationType: t.Optional(TaxIdentificationTypeSchema),
})

export const VerifyShopperTaxIdentificationRequestSchema = t.Object({
  merchantAccount: t.String({
    description: 'The merchant account identifier, with which you want to process the transaction.',
  }),
  shopperReference: t.String({
    minLength: 3,
    maxLength: 256,
    description:
      'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`.\n\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
  }),
  shopperTaxIdentification: ShopperTaxIdentificationSchema,
})

export const VerifyShopperTaxIdentificationResponseSchema = t.Object({
  reason: t.Optional(
    t.String({
      description:
        'The human-readable reason for an **INVALID** or **UNKNOWN** verification result.',
    }),
  ),
  reasonCode: t.Optional(
    t.String({ description: 'The code for an unsuccessful verification, if available.' }),
  ),
  result: t.Optional(ResultSchema),
  taxVerificationReference: t.Optional(
    t.String({
      minLength: 8,
      maxLength: 64,
      description:
        'The unique reference for the verification. Returned only when `result` is **VALID**.',
    }),
  ),
  verifiedShopperTaxIdentification: t.Optional(VerifiedShopperTaxIdentificationSchema),
  verifiedShopperTaxIdentificationToken: t.Optional(
    t.String({
      description:
        'The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification.',
    }),
  ),
})
