import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountInfoSchema = z
  .strictObject({
    accountAgeIndicator: z
      .enum([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ])
      .meta({
        description:
          "Indicator for the length of time since this shopper account was created in the merchant's environment.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      })
      .exactOptional(),
    accountChangeDate: z.iso
      .datetime({ offset: true })
      .meta({ description: "Date when the shopper's account was last changed." })
      .exactOptional(),
    accountChangeIndicator: z
      .enum(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'])
      .meta({
        description:
          "Indicator for the length of time since the shopper's account was last updated.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      })
      .exactOptional(),
    accountCreationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: "Date when the shopper's account was created." })
      .exactOptional(),
    accountType: z
      .enum(['notApplicable', 'credit', 'debit'])
      .meta({
        description:
          'Indicates the type of account. For example, for a multi-account card product.\nAllowed values:\n* notApplicable\n* credit\n* debit',
      })
      .exactOptional(),
    addCardAttemptsDay: z
      .int32()
      .meta({
        description:
          'Number of attempts the shopper tried to add a card to their account in the last day.',
      })
      .exactOptional(),
    deliveryAddressUsageDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the selected delivery address was first used.' })
      .exactOptional(),
    deliveryAddressUsageIndicator: z
      .enum(['thisTransaction', 'lessThan30Days', 'from30To60Days', 'moreThan60Days'])
      .meta({
        description:
          'Indicator for the length of time since this delivery address was first used.\nAllowed values:\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
      })
      .exactOptional(),
    homePhone: z
      .string()
      .meta({
        description: "Shopper's home phone number (including the country code).",
        deprecated: true,
      })
      .exactOptional(),
    mobilePhone: z
      .string()
      .meta({
        description: "Shopper's mobile phone number (including the country code).",
        deprecated: true,
      })
      .exactOptional(),
    passwordChangeDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the shopper last changed their password.' })
      .exactOptional(),
    passwordChangeIndicator: z
      .enum([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ])
      .meta({
        description:
          'Indicator when the shopper has changed their password.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days',
      })
      .exactOptional(),
    pastTransactionsDay: z
      .int32()
      .meta({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past 24 hours.',
      })
      .exactOptional(),
    pastTransactionsYear: z
      .int32()
      .meta({
        description:
          'Number of all transactions (successful and abandoned) from this shopper in the past year.',
      })
      .exactOptional(),
    paymentAccountAge: z.iso
      .datetime({ offset: true })
      .meta({ description: "Date this payment method was added to the shopper's account." })
      .exactOptional(),
    paymentAccountIndicator: z
      .enum([
        'notApplicable',
        'thisTransaction',
        'lessThan30Days',
        'from30To60Days',
        'moreThan60Days',
      ])
      .meta({
        description:
          "Indicator for the length of time since this payment method was added to this shopper's account.\nAllowed values:\n* notApplicable\n* thisTransaction\n* lessThan30Days\n* from30To60Days\n* moreThan60Days",
      })
      .exactOptional(),
    purchasesLast6Months: z
      .int32()
      .meta({ description: 'Number of successful purchases in the last six months.' })
      .exactOptional(),
    suspiciousActivity: z
      .boolean()
      .meta({ description: 'Whether suspicious activity was recorded on this account.' })
      .exactOptional(),
    workPhone: z
      .string()
      .meta({
        description: "Shopper's work phone number (including the country code).",
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccountInfo' })

export type AccountInfo = z.infer<typeof AccountInfoSchema>

export const AcctInfoSchema = z
  .strictObject({
    chAccAgeInd: z
      .enum(['01', '02', '03', '04', '05'])
      .meta({
        description:
          'Length of time that the cardholder has had the account with the 3DS Requestor. \nAllowed values:\n* **01** — No account\n* **02** — Created during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      })
      .exactOptional(),
    chAccChange: z
      .string()
      .meta({
        description:
          'Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nFormat: **YYYYMMDD**',
      })
      .exactOptional(),
    chAccChangeInd: z
      .enum(['01', '02', '03', '04'])
      .meta({
        description:
          'Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. \nAllowed values:\n* **01** — Changed during this transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      })
      .exactOptional(),
    chAccPwChange: z
      .string()
      .meta({
        description:
          'Date that cardholder’s account with the 3DS Requestor had a password change or account reset. \nFormat: **YYYYMMDD**',
      })
      .exactOptional(),
    chAccPwChangeInd: z
      .enum(['01', '02', '03', '04', '05'])
      .meta({
        description:
          'Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. \nAllowed values:\n* **01** — No change\n* **02** — Changed during this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      })
      .exactOptional(),
    chAccString: z
      .string()
      .meta({
        description:
          'Date that the cardholder opened the account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      })
      .exactOptional(),
    nbPurchaseAccount: z
      .string()
      .meta({
        description:
          'Number of purchases with this cardholder account during the previous six months. Max length: 4 characters.',
      })
      .exactOptional(),
    paymentAccAge: z
      .string()
      .meta({
        description:
          'String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      })
      .exactOptional(),
    paymentAccInd: z
      .enum(['01', '02', '03', '04', '05'])
      .meta({
        description:
          'Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. \nAllowed values:\n* **01** — No account (guest checkout)\n* **02** — During this transaction\n* **03** — Less than 30 days\n* **04** — 30–60 days\n* **05** — More than 60 days',
      })
      .exactOptional(),
    provisionAttemptsDay: z
      .string()
      .meta({
        description: 'Number of Add Card attempts in the last 24 hours. Max length: 3 characters.',
      })
      .exactOptional(),
    shipAddressUsage: z
      .string()
      .meta({
        description:
          'String when the shipping address used for this transaction was first used with the 3DS Requestor. \nFormat: **YYYYMMDD**',
      })
      .exactOptional(),
    shipAddressUsageInd: z
      .enum(['01', '02', '03', '04'])
      .meta({
        description:
          'Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. \nAllowed values:\n* **01** — This transaction\n* **02** — Less than 30 days\n* **03** — 30–60 days\n* **04** — More than 60 days',
      })
      .exactOptional(),
    shipNameIndicator: z
      .enum(['01', '02'])
      .meta({
        description:
          'Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. \nAllowed values:\n* **01** — Account Name identical to shipping Name\n* **02** — Account Name different to shipping Name',
      })
      .exactOptional(),
    suspiciousAccActivity: z
      .enum(['01', '02'])
      .meta({
        description:
          'Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. \nAllowed values:\n* **01** — No suspicious activity has been observed\n* **02** — Suspicious activity has been observed',
      })
      .exactOptional(),
    txnActivityDay: z
      .string()
      .max(3)
      .meta({
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters.',
      })
      .exactOptional(),
    txnActivityYear: z
      .string()
      .max(3)
      .meta({
        description:
          'Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AcctInfo' })

export type AcctInfo = z.infer<typeof AcctInfoSchema>

export const AchDetailsSchema = z
  .strictObject({
    accountHolderType: z
      .enum(['business', 'personal'])
      .meta({ description: 'The account holder type (personal or business).' })
      .exactOptional(),
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankAccountType: z
      .enum(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings'])
      .meta({ description: 'The bank account type (checking, savings...).' })
      .exactOptional(),
    bankLocationId: z
      .string()
      .meta({
        description:
          'The bank routing number of the account. The field value is `nil` in most cases.',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    encryptedBankAccountNumber: z
      .string()
      .meta({
        description: 'Encrypted bank account number. The bank account number (without separators).',
      })
      .exactOptional(),
    encryptedBankLocationId: z
      .string()
      .meta({
        description:
          'Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    transferInstrumentId: z
      .string()
      .meta({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      })
      .exactOptional(),
    type: z
      .enum(['ach', 'ach_plaid'])
      .default('ach')
      .meta({ description: '**ach**' })
      .exactOptional(),
  })
  .meta({ ref: 'AchDetails' })

export type AchDetails = z.infer<typeof AchDetailsSchema>

export const AdditionalData3DSecureSchema = z
  .strictObject({
    allow3DS2: z
      .string()
      .meta({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
        deprecated: true,
      })
      .exactOptional(),
    challengeWindowSize: z
      .enum(['01', '02', '03', '04', '05'])
      .meta({
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
      })
      .exactOptional(),
    executeThreeD: z
      .string()
      .meta({
        description:
          "Indicates if you want to perform 3D Secure authentication on a transaction.\n\n > Alternatively, you can use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) to configure rules for applying 3D Secure.\n\nPossible values:\n* **true** – Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and, for the Checkout API, `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **false** – Don't perform 3D Secure authentication. Note that this setting results in refusals if the issuer mandates 3D Secure because of the PSD2 directive  or other, national regulations. \n",
        deprecated: true,
      })
      .exactOptional(),
    mpiImplementationType: z
      .string()
      .meta({ description: 'In case of Secure+, this field must be set to **CUPSecurePlus**.' })
      .exactOptional(),
    scaExemption: z
      .string()
      .meta({
        description:
          'Indicates the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that you want to request for the transaction.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      })
      .exactOptional(),
    threeDSVersion: z
      .string()
      .meta({
        description:
          "Indicates your preference for the 3D Secure version. \n> If you use this parameter, you override the checks from Adyen's Authentication Engine. We recommend to use this field only if you have an extensive knowledge of 3D Secure.\n\nPossible values:\n* **2.1.0**: Apply 3D Secure version 2.1.0. \n* **2.2.0**: Apply 3D Secure version 2.2.0. If the issuer does not support version 2.2.0, we will fall back to 2.1.0.\n\nThe following rules apply:\n* If you prefer 2.1.0 or 2.2.0 but we receive a negative `transStatus` in the `ARes`, we will apply the fallback policy configured in your account.\n* If you the BIN is not enrolled, you will receive an error.\n\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalData3DSecure' })

export type AdditionalData3DSecure = z.infer<typeof AdditionalData3DSecureSchema>

export const AdditionalDataAirlineSchema = z
  .strictObject({
    'airline.agency_invoice_number': z
      .string()
      .meta({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters',
      })
      .exactOptional(),
    'airline.agency_plan_name': z
      .string()
      .meta({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters',
      })
      .exactOptional(),
    'airline.airline_code': z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.airline_designator_code': z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.boarding_fee': z
      .string()
      .meta({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 18 characters',
      })
      .exactOptional(),
    'airline.computerized_reservation_system': z
      .string()
      .meta({
        description:
          'The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters',
      })
      .exactOptional(),
    'airline.customer_reference_number': z
      .string()
      .meta({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not be all spaces',
      })
      .exactOptional(),
    'airline.document_type': z
      .string()
      .meta({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters',
      })
      .exactOptional(),
    'airline.flight_date': z
      .string()
      .meta({
        description:
          'The flight departure date. Local time `(HH:mm)` is optional.\n* Date format: `yyyy-MM-dd`\n* Date and time format: `yyyy-MM-dd HH:mm`\n* minLength: 10 characters\n* maxLength: 16 characters',
      })
      .exactOptional(),
    'airline.issue_date': z
      .string()
      .meta({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 6 characters\n* maxLength: 6 characters\n* Date format: YYMMDD',
      })
      .exactOptional(),
    'airline.leg.carrier_code': z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.class_of_travel': z
      .string()
      .meta({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.date_of_travel': z
      .string()
      .meta({
        description:
          '\t\nDate and time of travel in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format `yyyy-MM-dd HH:mm`.\n* Encoding: ASCII\n* minLength: 16 characters\n* maxLength: 16 characters',
      })
      .exactOptional(),
    'airline.leg.depart_airport': z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.depart_tax': z
      .string()
      .meta({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 12\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.destination_code': z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.fare_base_code': z
      .string()
      .meta({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.flight_number': z
      .string()
      .meta({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.leg.stop_over_code': z
      .string()
      .meta({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character',
      })
      .exactOptional(),
    'airline.passenger.date_of_birth': z
      .string()
      .meta({
        description:
          "The passenger's date of birth.\n\nDate format: `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10",
      })
      .exactOptional(),
    'airline.passenger.first_name': z
      .string()
      .meta({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      })
      .exactOptional(),
    'airline.passenger.last_name': z
      .string()
      .meta({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII",
      })
      .exactOptional(),
    'airline.passenger.phone_number': z
      .string()
      .meta({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters",
      })
      .exactOptional(),
    'airline.passenger.traveller_type': z
      .string()
      .meta({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters',
      })
      .exactOptional(),
    'airline.passenger_name': z
      .string()
      .meta({
        description:
          "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not be all spaces \n* Must not be all zeros.",
      }),
    'airline.ticket_issue_address': z
      .string()
      .meta({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters',
      })
      .exactOptional(),
    'airline.ticket_number': z
      .string()
      .meta({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not be all spaces\n* Must not be all zeros.",
      })
      .exactOptional(),
    'airline.travel_agency_code': z
      .string()
      .meta({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
    'airline.travel_agency_name': z
      .string()
      .meta({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not be all spaces\n* Must not be all zeros.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataAirline' })

export type AdditionalDataAirline = z.infer<typeof AdditionalDataAirlineSchema>

export const AdditionalDataCarRentalSchema = z
  .strictObject({
    'carRental.checkOutDate': z
      .string()
      .meta({ description: 'The pick-up date.\n* Date format: `yyyyMMdd`' })
      .exactOptional(),
    'carRental.customerServiceTollFreeNumber': z
      .string()
      .meta({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.daysRented': z
      .string()
      .meta({
        description:
          'Number of days for which the car is being rented.\n* Format: Numeric\n* maxLength: 4\n* Must not be all spaces',
      })
      .exactOptional(),
    'carRental.fuelCharges': z
      .string()
      .meta({
        description:
          'Any fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12',
      })
      .exactOptional(),
    'carRental.insuranceCharges': z
      .string()
      .meta({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Numeric\n* maxLength: 12\n* Must not be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.locationCity': z
      .string()
      .meta({
        description:
          'The city where the car is rented.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.locationCountry': z
      .string()
      .meta({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      })
      .exactOptional(),
    'carRental.locationStateProvince': z
      .string()
      .meta({
        description:
          'The state or province where the car is rented.\n* Format: Alphanumeric\n* maxLength: 2\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.noShowIndicator': z
      .string()
      .meta({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* Y - Customer did not pick up their car\n* N - Not applicable",
      })
      .exactOptional(),
    'carRental.oneWayDropOffCharges': z
      .string()
      .meta({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 12',
      })
      .exactOptional(),
    'carRental.rate': z
      .string()
      .meta({
        description:
          'The daily rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: Alphanumeric\n* maxLength: 12',
      })
      .exactOptional(),
    'carRental.rateIndicator': z
      .string()
      .meta({
        description:
          'Specifies whether the given rate is applied daily or weekly.\n* D - Daily rate\n* W - Weekly rate',
      })
      .exactOptional(),
    'carRental.rentalAgreementNumber': z
      .string()
      .meta({
        description:
          'The rental agreement number for the car rental.\n* Format: Alphanumeric\n* maxLength: 9\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.rentalClassId': z
      .string()
      .meta({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.renterName': z
      .string()
      .meta({
        description:
          'The name of the person renting the car.\n* Format: Alphanumeric\n* maxLength: 26\n* If you send more than 26 characters, the name is truncated\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.returnCity': z
      .string()
      .meta({
        description:
          'The city where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 18\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.returnCountry': z
      .string()
      .meta({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* Format: Alphanumeric\n* maxLength: 2',
      })
      .exactOptional(),
    'carRental.returnDate': z
      .string()
      .meta({
        description:
          'The last date to return the car by.\n* Date format: `yyyyMMdd`\n* maxLength: 8',
      })
      .exactOptional(),
    'carRental.returnLocationId': z
      .string()
      .meta({
        description:
          'The agency code, phone number, or address abbreviation\n* Format: Alphanumeric\n* maxLength: 10\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.returnStateProvince': z
      .string()
      .meta({
        description:
          'The state or province where the car must be returned.\n* Format: Alphanumeric\n* maxLength: 3\n* Must not start with a space or be all spaces\n*Must not be all zeros.',
      })
      .exactOptional(),
    'carRental.taxExemptIndicator': z
      .string()
      .meta({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not paid on them.\n\nValues:\n* Y - Goods or services were tax exempt\n* N - Tax was not collected',
      })
      .exactOptional(),
    'travelEntertainmentAuthData.duration': z
      .string()
      .meta({
        description:
          'Number of days the car is rented for. This should be included in the auth message.\n* Format: Numeric\n* maxLength: 4',
      })
      .exactOptional(),
    'travelEntertainmentAuthData.market': z
      .string()
      .meta({
        description:
          "Indicates what market-specific dataset will be submitted or is being submitted. Value should be 'A' for car rental. This should be included in the auth message.\n* Format: Alphanumeric\n* maxLength: 1",
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataCarRental' })

export type AdditionalDataCarRental = z.infer<typeof AdditionalDataCarRentalSchema>

export const AdditionalDataCommonSchema = z
  .strictObject({
    RequestedTestAcquirerResponseCode: z
      .string()
      .meta({
        description:
          'Triggers test scenarios that allow to replicate certain acquirer response codes. See [Testing result codes and refusal reasons](https://docs.adyen.com/development-resources/testing/result-codes/) to learn about the possible values, and the `refusalReason` values you can trigger. ',
      })
      .exactOptional(),
    RequestedTestErrorResponseCode: z
      .string()
      .meta({
        description:
          "Triggers test scenarios that allow to replicate certain communication errors.\n\nAllowed values:\n* **NO_CONNECTION_AVAILABLE** – There wasn't a connection available to service the outgoing communication.\nThis is a transient, retriable error since no messaging could be initiated to an issuing system (or third-party acquiring system). Therefore, the header Transient-Error: true is returned in the response. A subsequent request using the same idempotency key will be processed as if it was the first request.\n* **IOEXCEPTION_RECEIVED** – Something went wrong during transmission of the message or receiving the response.\nThis is a classified as non-transient because the message could have been received by the issuing party and been acted upon. No transient error header is returned. If using idempotency, the (error) response is stored as the final result for the idempotency key. Subsequent messages with the same idempotency key not be processed beyond returning the stored response.",
      })
      .exactOptional(),
    allowPartialAuth: z
      .string()
      .meta({
        description:
          'Set to true to authorise a part of the requested amount in case the cardholder does not have enough funds on their account. \nIf a payment was partially authorised, the response includes resultCode: PartiallyAuthorised and the authorised amount in additionalData.authorisedAmountValue.\nTo enable this functionality, contact our Support Team.',
      })
      .exactOptional(),
    authorisationType: z
      .string()
      .meta({
        description:
          'Flags a card payment request for either pre-authorisation or final authorisation. For more information, refer to [Authorisation types](https://docs.adyen.com/online-payments/adjust-authorisation#authorisation-types).\n\nAllowed values:\n* **PreAuth** – flags the payment request to be handled as a pre-authorisation.\n* **FinalAuth** – flags the payment request to be handled as a final authorisation.',
      })
      .exactOptional(),
    autoRescue: z
      .string()
      .meta({
        description:
          'Set to **true** to enable [Auto Rescue](https://docs.adyen.com/online-payments/auto-rescue/) for a transaction. Use the `maxDaysToRescue` to specify a rescue window.',
      })
      .exactOptional(),
    customRoutingFlag: z
      .string()
      .meta({
        description:
          "Allows you to determine or override the acquirer account that should be used for the transaction.\n\nIf you need to process a payment with an acquirer different from a default one, you can set up a corresponding configuration on the Adyen payments platform. Then you can pass a custom routing flag in a payment request's additional data to target a specific acquirer.\n\nTo enable this functionality, contact [Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    industryUsage: z
      .enum(['NoShow', 'DelayedCharge'])
      .meta({
        description:
          'In case of [asynchronous authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#adjust-authorisation), this field denotes why the additional payment is made.\n\nPossible values:\n\n * **NoShow**: An incremental charge is carried out because of a no-show for a guaranteed reservation.\n\n * **DelayedCharge**: An incremental charge is carried out to process an additional payment after the original services have been rendered and the respective payment has been processed.',
      })
      .exactOptional(),
    manualCapture: z
      .string()
      .meta({
        description:
          'Set to **true** to require [manual capture](https://docs.adyen.com/online-payments/capture) for the transaction.',
      })
      .exactOptional(),
    maxDaysToRescue: z
      .string()
      .meta({
        description:
          'The rescue window for a transaction, in days, when `autoRescue` is set to **true**. You can specify a value between 1 and 48.\n\n* For [cards](https://docs.adyen.com/online-payments/auto-rescue/cards/), the default is one calendar month.\n * For [SEPA](https://docs.adyen.com/online-payments/auto-rescue/sepa/), the default is 42 days.',
      })
      .exactOptional(),
    networkTxReference: z
      .string()
      .meta({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from card schemes, for example, Mastercard Trace ID or the Visa Transaction ID.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      })
      .exactOptional(),
    overwriteBrand: z
      .string()
      .meta({
        description:
          'Boolean indicator that can be optionally used for performing debit transactions on combo cards (for example, combo cards in Brazil). This is not mandatory but we recommend that you set this to true if you want to use the `selectedBrand` value to specify how to process the transaction.',
      })
      .exactOptional(),
    subMerchantCity: z
      .string()
      .meta({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the city of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 13 characters.",
      })
      .exactOptional(),
    subMerchantCountry: z
      .string()
      .meta({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the three-letter country code of the actual merchant's address.\n* Format: alpha-numeric.\n* Fixed length: 3 characters.",
      })
      .exactOptional(),
    subMerchantEmail: z
      .string()
      .meta({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      })
      .exactOptional(),
    subMerchantID: z
      .string()
      .meta({
        description:
          'This field contains an identifier of the actual merchant when a transaction is submitted via a payment facilitator. The payment facilitator must send in this unique ID.\n\nA unique identifier per submerchant that is required if the transaction is performed by a registered payment facilitator.\n* Format: alpha-numeric.\n* Fixed length: 15 characters.',
      })
      .exactOptional(),
    subMerchantName: z
      .string()
      .meta({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the name of the actual merchant.\n* Format: alpha-numeric.\n* Maximum length: 22 characters.',
      })
      .exactOptional(),
    subMerchantPhoneNumber: z
      .string()
      .meta({
        description:
          'This field is required for transactions performed by registered payment facilitators. This field contains the phone number of the sub-merchant.* Format: Alphanumeric\n* Maximum length: 20 characters',
      })
      .exactOptional(),
    subMerchantPostalCode: z
      .string()
      .meta({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the postal code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 10 characters.",
      })
      .exactOptional(),
    subMerchantState: z
      .string()
      .meta({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator, and if applicable to the country. This field must contain the state code of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 3 characters.",
      })
      .exactOptional(),
    subMerchantStreet: z
      .string()
      .meta({
        description:
          "This field is required if the transaction is performed by a registered payment facilitator. This field must contain the street of the actual merchant's address.\n* Format: alpha-numeric.\n* Maximum length: 60 characters.",
      })
      .exactOptional(),
    subMerchantTaxId: z
      .string()
      .meta({
        description:
          'This field is required if the transaction is performed by a registered payment facilitator. This field must contain the tax ID of the actual merchant.\n* Format: alpha-numeric.\n* Fixed length: 11 or 14 characters.',
      })
      .exactOptional(),
    transactionLinkId: z
      .string()
      .meta({
        description:
          'Allows you to link the transaction to the original or previous one in a subscription/card-on-file chain For Mastercard payments. This field is required for token-based transactions where Adyen does not tokenize the card.\n\nTransaction identifier from Mastercard.\n\nSubmit the original transaction ID of the contract in your payment request if you are not tokenizing card details with Adyen and are making a merchant-initiated transaction (MIT) for subsequent charges.\n\nMake sure you are sending `shopperInteraction` **ContAuth** and `recurringProcessingModel` **Subscription** or **UnscheduledCardOnFile** to ensure that the transaction is classified as MIT.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataCommon' })

export type AdditionalDataCommon = z.infer<typeof AdditionalDataCommonSchema>

export const AdditionalDataLodgingSchema = z
  .strictObject({
    'lodging.SpecialProgramCode': z
      .string()
      .meta({
        description:
          'A code that corresponds to the category of lodging charges for the payment. Possible values:\n* 1: Lodging\n* 2: No show reservation\n* 3: Advanced deposit',
      })
      .exactOptional(),
    'lodging.checkInDate': z
      .string()
      .meta({
        description:
          'The arrival date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      })
      .exactOptional(),
    'lodging.checkOutDate': z
      .string()
      .meta({
        description:
          'The departure date.\n* Date format: **yyyyMmDd**. For example, for 2023 April 22, **20230422**.',
      })
      .exactOptional(),
    'lodging.customerServiceTollFreeNumber': z
      .string()
      .meta({
        description:
          'The toll-free phone number for the lodging.\n* Format: numeric\n* Max length: 17 characters.\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.',
      })
      .exactOptional(),
    'lodging.fireSafetyActIndicator': z
      .string()
      .meta({
        description:
          "Identifies that the facility complies with the Hotel and Motel Fire Safety Act of 1990. Must be 'Y' or 'N'.\n* Format: alphabetic\n* Max length: 1 character",
      })
      .exactOptional(),
    'lodging.folioCashAdvances': z
      .string()
      .meta({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'lodging.folioNumber': z
      .string()
      .meta({
        description:
          'The card acceptor’s internal invoice or billing ID reference number.\n* Max length: 25 characters\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.',
      })
      .exactOptional(),
    'lodging.foodBeverageCharges': z
      .string()
      .meta({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'lodging.noShowIndicator': z
      .string()
      .meta({
        description:
          "Indicates if the customer didn't check in for their booking.\n Possible values: \n* **Y**: the customer didn't check in \n* **N**: the customer checked in",
      })
      .exactOptional(),
    'lodging.prepaidExpenses': z
      .string()
      .meta({
        description:
          'The prepaid expenses for the booking.\n* Format: numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'lodging.propertyPhoneNumber': z
      .string()
      .meta({
        description:
          "The lodging property location's phone number.\n* Format: numeric\n* Min length: 10 characters\n* Max length: 17 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.",
      })
      .exactOptional(),
    'lodging.room1.numberOfNights': z
      .string()
      .meta({
        description:
          'The total number of nights the room is booked for.\n* Format: numeric\n* Must be a number between 0 and 99\n* Max length: 4 characters',
      })
      .exactOptional(),
    'lodging.room1.rate': z
      .string()
      .meta({
        description:
          'The rate for the room, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      })
      .exactOptional(),
    'lodging.totalRoomTax': z
      .string()
      .meta({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      })
      .exactOptional(),
    'lodging.totalTax': z
      .string()
      .meta({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Format: numeric\n* Max length: 12 characters\n* Must not be a negative number',
      })
      .exactOptional(),
    'travelEntertainmentAuthData.duration': z
      .string()
      .meta({
        description:
          'The number of nights. This should be included in the auth message.\n* Format: numeric\n* Max length: 4 characters',
      })
      .exactOptional(),
    'travelEntertainmentAuthData.market': z
      .string()
      .meta({
        description:
          "Indicates what market-specific dataset will be submitted. Must be 'H' for Hotel. This should be included in the auth message.\n\n* Format: alphanumeric\n* Max length: 1 character",
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataLodging' })

export type AdditionalDataLodging = z.infer<typeof AdditionalDataLodgingSchema>

export const AdditionalDataOpenInvoiceSchema = z
  .strictObject({
    'openinvoicedata.merchantData': z
      .string()
      .meta({
        description:
          "Holds different merchant data points like product, purchase, customer, and so on. It takes data in a Base64 encoded string.\n\nThe `merchantData` parameter needs to be added to the `openinvoicedata` signature at the end.\n\nSince the field is optional, if it's not included it does not impact computing the merchant signature.\n\nApplies only to Klarna.\n\nYou can contact Klarna for the format and structure of the string.",
      })
      .exactOptional(),
    'openinvoicedata.numberOfLines': z
      .string()
      .meta({
        description:
          'The number of invoice lines included in `openinvoicedata`.\n\nThere needs to be at least one line, so `numberOfLines` needs to be at least 1.',
      })
      .exactOptional(),
    'openinvoicedata.recipientFirstName': z
      .string()
      .meta({
        description:
          'First name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      })
      .exactOptional(),
    'openinvoicedata.recipientLastName': z
      .string()
      .meta({
        description:
          'Last name of the recipient. If the delivery address and the billing address are different, specify the `recipientFirstName` and `recipientLastName` to share the delivery address with Klarna. Otherwise, only the billing address is shared with Klarna.',
      })
      .exactOptional(),
    'openinvoicedataLine[itemNr].currencyCode': z
      .string()
      .meta({ description: 'The three-character ISO currency code.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].description': z
      .string()
      .meta({ description: 'A text description of the product the invoice line refers to.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].itemAmount': z
      .string()
      .meta({
        description:
          'The price for one item in the invoice line, represented in minor units.\n\nThe due amount for the item, VAT excluded.',
      })
      .exactOptional(),
    'openinvoicedataLine[itemNr].itemId': z
      .string()
      .meta({
        description:
          'A unique id for this item. Required for RatePay if the description of each item is not unique.',
      })
      .exactOptional(),
    'openinvoicedataLine[itemNr].itemVatAmount': z
      .string()
      .meta({
        description: 'The VAT due for one item in the invoice line, represented in minor units.',
      })
      .exactOptional(),
    'openinvoicedataLine[itemNr].itemVatPercentage': z
      .string()
      .meta({
        description:
          'The VAT percentage for one item in the invoice line, represented in minor units.\n\nFor example, 19% VAT is specified as 1900.',
      })
      .exactOptional(),
    'openinvoicedataLine[itemNr].numberOfItems': z
      .string()
      .meta({ description: 'The number of units purchased of a specific product.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].returnShippingCompany': z
      .string()
      .meta({ description: 'Name of the shipping company handling the the return shipment.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].returnTrackingNumber': z
      .string()
      .meta({ description: 'The tracking number for the return of the shipment.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].returnTrackingUri': z
      .string()
      .meta({ description: 'URI where the customer can track the return of their shipment.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].shippingCompany': z
      .string()
      .meta({ description: 'Name of the shipping company handling the delivery.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].shippingMethod': z
      .string()
      .meta({ description: 'Shipping method.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].trackingNumber': z
      .string()
      .meta({ description: 'The tracking number for the shipment.' })
      .exactOptional(),
    'openinvoicedataLine[itemNr].trackingUri': z
      .string()
      .meta({ description: 'URI where the customer can track their shipment.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataOpenInvoice' })

export type AdditionalDataOpenInvoice = z.infer<typeof AdditionalDataOpenInvoiceSchema>

export const AdditionalDataOpiSchema = z
  .strictObject({
    'opi.includeTransToken': z
      .string()
      .meta({
        description:
          'Optional boolean indicator. Set to **true** if you want an ecommerce transaction to return an `opi.transToken` as additional data in the response.\n\nYou can store this Oracle Payment Interface token in your Oracle Opera database. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataOpi' })

export type AdditionalDataOpi = z.infer<typeof AdditionalDataOpiSchema>

export const AdditionalDataRatepaySchema = z
  .strictObject({
    'ratepay.installmentAmount': z
      .string()
      .meta({ description: 'Amount the customer has to pay each month.' })
      .exactOptional(),
    'ratepay.interestRate': z
      .string()
      .meta({ description: 'Interest rate of this installment.' })
      .exactOptional(),
    'ratepay.lastInstallmentAmount': z
      .string()
      .meta({ description: 'Amount of the last installment.' })
      .exactOptional(),
    'ratepay.paymentFirstday': z
      .string()
      .meta({ description: 'Calendar day of the first payment.' })
      .exactOptional(),
    'ratepaydata.deliveryDate': z
      .string()
      .meta({ description: 'Date the merchant delivered the goods to the customer.' })
      .exactOptional(),
    'ratepaydata.dueDate': z
      .string()
      .meta({ description: 'Date by which the customer must settle the payment.' })
      .exactOptional(),
    'ratepaydata.invoiceDate': z
      .string()
      .meta({
        description:
          'Invoice date, defined by the merchant. If not included, the invoice date is set to the delivery date.',
      })
      .exactOptional(),
    'ratepaydata.invoiceId': z
      .string()
      .meta({
        description: 'Identification name or number for the invoice, defined by the merchant.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataRatepay' })

export type AdditionalDataRatepay = z.infer<typeof AdditionalDataRatepaySchema>

export const AdditionalDataRetrySchema = z
  .strictObject({
    'retry.chainAttemptNumber': z
      .string()
      .meta({
        description:
          'The number of times the transaction (not order) has been retried between different payment service providers. For instance, the `chainAttemptNumber` set to 2 means that this transaction has been recently tried on another provider before being sent to Adyen.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      })
      .exactOptional(),
    'retry.orderAttemptNumber': z
      .string()
      .meta({
        description:
          'The index of the attempt to bill a particular order, which is identified by the `merchantOrderReference` field. For example, if a recurring transaction fails and is retried one day later, then the order number for these attempts would be 1 and 2, respectively.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      })
      .exactOptional(),
    'retry.skipRetry': z
      .string()
      .meta({
        description:
          'The Boolean value indicating whether Adyen should skip or retry this transaction, if possible.\n\n> If you submit `retry.chainAttemptNumber`, `retry.orderAttemptNumber`, and `retry.skipRetry` values, we also recommend you provide the `merchantOrderReference` to facilitate linking payment attempts together.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataRetry' })

export type AdditionalDataRetry = z.infer<typeof AdditionalDataRetrySchema>

export const AdditionalDataRiskSchema = z
  .strictObject({
    'riskdata.[customFieldName]': z
      .string()
      .meta({
        description:
          'The data for your custom risk field. For more information, refer to [Create custom risk fields](https://docs.adyen.com/risk-management/configure-custom-risk-rules#step-1-create-custom-risk-fields).',
      })
      .exactOptional(),
    'riskdata.basket.item[itemNr].amountPerItem': z
      .string()
      .meta({
        description:
          'The price of item in the basket, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      })
      .exactOptional(),
    'riskdata.basket.item[itemNr].brand': z
      .string()
      .meta({ description: 'Brand of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].category': z
      .string()
      .meta({ description: 'Category of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].color': z
      .string()
      .meta({ description: 'Color of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].currency': z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      })
      .exactOptional(),
    'riskdata.basket.item[itemNr].itemID': z
      .string()
      .meta({ description: 'ID of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].manufacturer': z
      .string()
      .meta({ description: 'Manufacturer of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].productTitle': z
      .string()
      .meta({ description: 'A text description of the product the invoice line refers to.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].quantity': z
      .string()
      .meta({ description: 'Quantity of the item purchased.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].receiverEmail': z
      .string()
      .meta({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      })
      .exactOptional(),
    'riskdata.basket.item[itemNr].size': z
      .string()
      .meta({ description: 'Size of the item.' })
      .exactOptional(),
    'riskdata.basket.item[itemNr].sku': z
      .string()
      .meta({
        description: '[Stock keeping unit](https://en.wikipedia.org/wiki/Stock_keeping_unit).',
      })
      .exactOptional(),
    'riskdata.basket.item[itemNr].upc': z
      .string()
      .meta({
        description:
          '[Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code).',
      })
      .exactOptional(),
    'riskdata.promotions.promotion[itemNr].promotionCode': z
      .string()
      .meta({ description: 'Code of the promotion.' })
      .exactOptional(),
    'riskdata.promotions.promotion[itemNr].promotionDiscountAmount': z
      .string()
      .meta({
        description:
          'The discount amount of the promotion, represented in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      })
      .exactOptional(),
    'riskdata.promotions.promotion[itemNr].promotionDiscountCurrency': z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
      })
      .exactOptional(),
    'riskdata.promotions.promotion[itemNr].promotionDiscountPercentage': z
      .string()
      .meta({
        description:
          "Promotion's percentage discount. It is represented in percentage value and there is no need to include the '%' sign.\n\ne.g. for a promotion discount of 30%, the value of the field should be 30.",
      })
      .exactOptional(),
    'riskdata.promotions.promotion[itemNr].promotionName': z
      .string()
      .meta({ description: 'Name of the promotion.' })
      .exactOptional(),
    'riskdata.riskProfileReference': z
      .string()
      .meta({
        description:
          "Reference number of the risk profile that you want to apply to the payment. If not provided or left blank, the merchant-level account's default risk profile will be applied to the payment. For more information, see [dynamically assign a risk profile to a payment](https://docs.adyen.com/risk-management/create-and-use-risk-profiles#dynamically-assign-a-risk-profile-to-a-payment).",
      })
      .exactOptional(),
    'riskdata.skipRisk': z
      .string()
      .meta({
        description:
          'If this parameter is provided with the value **true**, risk checks for the payment request are skipped and the transaction will not get a risk score.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataRisk' })

export type AdditionalDataRisk = z.infer<typeof AdditionalDataRiskSchema>

export const AdditionalDataRiskStandaloneSchema = z
  .strictObject({
    'PayPal.CountryCode': z
      .string()
      .meta({
        description:
          "Shopper's country of residence in the form of ISO standard 3166 2-character country codes.",
      })
      .exactOptional(),
    'PayPal.EmailId': z.string().meta({ description: "Shopper's email." }).exactOptional(),
    'PayPal.FirstName': z.string().meta({ description: "Shopper's first name." }).exactOptional(),
    'PayPal.LastName': z.string().meta({ description: "Shopper's last name." }).exactOptional(),
    'PayPal.PayerId': z
      .string()
      .meta({
        description:
          'Unique PayPal Customer Account identification number. Character length and limitations: 13 single-byte alphanumeric characters.',
      })
      .exactOptional(),
    'PayPal.Phone': z.string().meta({ description: "Shopper's phone number." }).exactOptional(),
    'PayPal.ProtectionEligibility': z
      .string()
      .meta({
        description:
          "Allowed values:\n* **Eligible** — Merchant is protected by PayPal's Seller Protection Policy for Unauthorized Payments and Item Not Received.\n\n* **PartiallyEligible** — Merchant is protected by PayPal's Seller Protection Policy for Item Not Received.\n\n* **Ineligible** — Merchant is not protected under the Seller Protection Policy.",
      })
      .exactOptional(),
    'PayPal.TransactionId': z
      .string()
      .meta({ description: 'Unique transaction ID of the payment.' })
      .exactOptional(),
    avsResultRaw: z
      .string()
      .meta({
        description: 'Raw AVS result received from the acquirer, where available. Example: D',
      })
      .exactOptional(),
    bin: z
      .string()
      .meta({
        description:
          'The Bank Identification Number of a credit card, which is the first six digits of a card number. Required for [tokenized card request](https://docs.adyen.com/online-payments/tokenization).',
      })
      .exactOptional(),
    cvcResultRaw: z
      .string()
      .meta({
        description: 'Raw CVC result received from the acquirer, where available. Example: 1',
      })
      .exactOptional(),
    riskToken: z
      .string()
      .meta({ description: "Unique identifier or token for the shopper's card details." })
      .exactOptional(),
    threeDAuthenticated: z
      .string()
      .meta({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment. Example: true',
      })
      .exactOptional(),
    threeDOffered: z
      .string()
      .meta({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment. Example: true',
      })
      .exactOptional(),
    tokenDataType: z
      .string()
      .meta({
        description: 'Required for PayPal payments only. The only supported value is: **paypal**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataRiskStandalone' })

export type AdditionalDataRiskStandalone = z.infer<typeof AdditionalDataRiskStandaloneSchema>

export const AdditionalDataSubMerchantSchema = z
  .strictObject({
    'subMerchant.numberOfSubSellers': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. Indicates the number of sub-merchants contained in the request. For example, **3**.',
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].city': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].country': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].email': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The email address of the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 40 characters',
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].id': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].mcc': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].name': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].phoneNumber': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The phone number of the sub-merchant.\n* Format: Alphanumeric and special characters\n* Maximum length: 20 characters',
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].postalCode': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The postal code of the sub-merchant's address, without dashes.\n* Format: Numeric\n* Fixed length: 8 digits",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].state': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The state code of the sub-merchant's address, if applicable to the country.\n* Format: Alphanumeric\n* Maximum length: 2 characters",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].street': z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The street name and house number of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 60 characters",
      })
      .exactOptional(),
    'subMerchant.subSeller[subSellerNr].taxId': z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataSubMerchant' })

export type AdditionalDataSubMerchant = z.infer<typeof AdditionalDataSubMerchantSchema>

export const AdditionalDataWalletsSchema = z
  .strictObject({
    'androidpay.token': z
      .string()
      .meta({ description: 'The Android Pay token retrieved from the SDK.' })
      .exactOptional(),
    'masterpass.transactionId': z
      .string()
      .meta({ description: 'The Mastercard Masterpass Transaction ID retrieved from the SDK.' })
      .exactOptional(),
    'payment.token': z
      .string()
      .meta({ description: 'The Apple Pay token retrieved from the SDK.' })
      .exactOptional(),
    'paywithgoogle.token': z
      .string()
      .meta({ description: 'The Google Pay token retrieved from the SDK.' })
      .exactOptional(),
    'samsungpay.token': z
      .string()
      .meta({ description: 'The Samsung Pay token retrieved from the SDK.' })
      .exactOptional(),
    'visacheckout.callId': z
      .string()
      .meta({ description: 'The Visa Checkout Call ID retrieved from the SDK.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataWallets' })

export type AdditionalDataWallets = z.infer<typeof AdditionalDataWalletsSchema>

export const AddressSchema = z
  .strictObject({
    city: z
      .string()
      .max(3000)
      .meta({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: z
      .string()
      .meta({
        description:
          "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      }),
    houseNumberOrName: z
      .string()
      .max(3000)
      .meta({ description: 'The number or name of the house. Maximum length: 3000 characters.' }),
    postalCode: z
      .string()
      .meta({
        description:
          'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      }),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      })
      .exactOptional(),
    street: z
      .string()
      .max(3000)
      .meta({
        description:
          'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      }),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AffirmDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    financingProgram: z
      .string()
      .meta({ description: 'The Affirm financing program to apply to this transaction.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z.literal('affirm').default('affirm').meta({ description: '**affirm**' }).exactOptional(),
  })
  .meta({ ref: 'AffirmDetails' })

export type AffirmDetails = z.infer<typeof AffirmDetailsSchema>

export const AfterpayDetailsSchema = z
  .strictObject({
    billingAddress: z
      .string()
      .meta({ description: 'The address where to send the invoice.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deliveryAddress: z
      .string()
      .meta({ description: 'The address where the goods should be delivered.' })
      .exactOptional(),
    personalDetails: z
      .string()
      .meta({ description: 'Shopper name, date of birth, phone number, and email address.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum(['afterpay_default', 'afterpaytouch', 'afterpaytouch_US', 'afterpay_b2b', 'clearpay'])
      .default('afterpay_default')
      .meta({ description: '**afterpay_default**' }),
  })
  .meta({ ref: 'AfterpayDetails' })

export type AfterpayDetails = z.infer<typeof AfterpayDetailsSchema>

export const AgencySchema = z
  .strictObject({
    invoiceNumber: z
      .string()
      .meta({
        description:
          'The reference number for the invoice, issued by the agency.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 6 characters\n* **additionalData key:** `airline.agency_invoice_number`',
      })
      .exactOptional(),
    planName: z
      .string()
      .meta({
        description:
          'The two-letter agency plan identifier.\n* Encoding: ASCII\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.agency_plan_name`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Agency' })

export type Agency = z.infer<typeof AgencySchema>

export const LegSchema = z
  .strictObject({
    carrierCode: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\nThis field is required if the airline data includes leg details.\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].carrier_code`',
      })
      .exactOptional(),
    classOfTravel: z
      .string()
      .meta({
        description:
          'A one-letter travel class identifier.\n The following are common:\n * F: first class\n* J: business class\n* Y: economy class\n* W: premium economy\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].class_of_travel`',
      })
      .exactOptional(),
    dateOfTravel: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time of travel in format `yyyy-MM-ddTHH:mm`.\n* Use local time of departure airport.\n* minLength: 16 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.leg[N].date_of_travel`',
      })
      .exactOptional(),
    departureAirportCode: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport.\nThis field is required if the airline data includes leg details.\n\n* Encoding: ASCII\n* Example: Amsterdam = AMS\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_airport`',
      })
      .exactOptional(),
    departureTax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1\n* maxLength: 11\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].depart_tax`',
      })
      .exactOptional(),
    destinationAirportCode: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport.\nThis field is required if the airline data includes leg details.\n* Example: Amsterdam = AMS\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].destination_code`',
      })
      .exactOptional(),
    fareBasisCode: z
      .string()
      .meta({
        description:
          'The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].fare_base_code`',
      })
      .exactOptional(),
    flightNumber: z
      .string()
      .meta({
        description:
          'The flight identifier.\n* minLength: 1 character\n* maxLength: 5 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.leg[N].flight_number`',
      })
      .exactOptional(),
    stopOverCode: z
      .string()
      .meta({
        description:
          'A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 1 character\n* **additionalData key:** `airline.leg[N].stop_over_code`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Leg' })

export type Leg = z.infer<typeof LegSchema>

export const PassengerSchema = z
  .strictObject({
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The passenger's date of birth.\n* Format `yyyy-MM-dd`\n* minLength: 10\n* maxLength: 10\n* **additionalData key:** `airline.passenger[N].date_of_birth`",
      })
      .exactOptional(),
    firstName: z
      .string()
      .meta({
        description:
          "The passenger's first name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].first_name`",
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description:
          "The passenger's last name.\n> This field is required if the airline data includes passenger details or leg details.\n* Encoding: ASCII\n* **additionalData key:** `airline.passenger[N].last_name`",
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          "The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs.\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 30 characters\n* **additionalData key:** `airline.passenger[N].phone_number`",
      })
      .exactOptional(),
    travellerType: z
      .string()
      .meta({
        description:
          'The IATA passenger type code (PTC).\n* Encoding: ASCII\n* minLength: 3 characters\n* maxLength: 6 characters\n* **additionalData key:** `airline.passenger[N].traveller_type`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Passenger' })

export type Passenger = z.infer<typeof PassengerSchema>

export const TicketSchema = z
  .strictObject({
    issueAddress: z
      .string()
      .meta({
        description:
          'The address of the organization that issued the ticket.\n* minLength: 0 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.ticket_issue_address`',
      })
      .exactOptional(),
    issueDate: z.iso
      .date()
      .meta({
        description:
          'The date that the ticket was issued to the passenger.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `airline.issue_date`',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          "The ticket's unique identifier.\n* minLength: 1 character\n* maxLength: 15 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.ticket_number`",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Ticket' })

export type Ticket = z.infer<typeof TicketSchema>

export const TravelAgencySchema = z
  .strictObject({
    code: z
      .string()
      .meta({
        description:
          'The unique identifier from IATA or ARC for the travel agency that issues the ticket.\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 8 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_code`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the travel agency.\n\n* Encoding: ASCII\n* minLength: 1 character\n* maxLength: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.travel_agency_name`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TravelAgency' })

export type TravelAgency = z.infer<typeof TravelAgencySchema>

export const AirlineSchema = z
  .strictObject({
    agency: AgencySchema.exactOptional(),
    boardingFee: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* Encoding: Numeric\n* minLength: 1 character\n* maxLength: 11 characters\n* **additionalData key:** `airline.boarding_fee`',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier.\n* Format: IATA 3-digit accounting code (PAX)\n* Example: KLM = 074\n* minLength: 3 characters\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.airline_code`',
      })
      .exactOptional(),
    computerizedReservationSystem: z
      .string()
      .meta({
        description:
          ' The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket.\n* Encoding: ASCII\n* minLength: 4 characters\n* maxLength: 4 characters\n* **additionalData key:** `airline.computerized_reservation_system`',
      })
      .exactOptional(),
    customerReferenceNumber: z
      .string()
      .meta({
        description:
          'The alphanumeric customer reference number.\n* Encoding: ASCII\n* maxLength: 20 characters\n* If you send more than 20 characters, the customer reference number is truncated\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.customer_reference_number`',
      })
      .exactOptional(),
    designatorCode: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier.\n* Encoding: ASCII\n* Example: KLM = KL\n* minLength: 2 characters\n* maxLength: 2 characters\n* Must not start with a space or be all spaces.\n* **additionalData key:** `airline.airline_designator_code`',
      })
      .exactOptional(),
    documentType: z
      .string()
      .meta({
        description:
          'A code that identifies the type of item bought. The description of the code can appear on credit card statements.\n* Encoding: ASCII\n* Example: Passenger ticket = 01\n* minLength: 2 characters\n* maxLength: 2 characters\n* **additionalData key:** `airline.document_type`',
      })
      .exactOptional(),
    flightDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The flight departure date. Time is optional.\n* Format for date only: `yyyy-MM-dd`\n* Format for date and time: `yyyy-MM-ddTHH:mm`\n* Use local time of departure airport.\n* minLength: 10 characters\n* maxLength: 16 characters\n* **additionalData key:** `airline.flight_date`',
      })
      .exactOptional(),
    legs: z.array(LegSchema).exactOptional(),
    passengerName: z
      .string()
      .meta({
        description:
          "The passenger's name, initials, and title.\n* Format: last name + first name or initials + title\n* Example: *FLYER / MARY MS*\n* minLength: 1 character\n* maxLength: 20 characters\n* If you send more than 20 characters, the name is truncated\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `airline.passenger_name`",
      }),
    passengers: z.array(PassengerSchema).exactOptional(),
    ticket: TicketSchema.exactOptional(),
    travelAgency: TravelAgencySchema.exactOptional(),
  })
  .meta({ ref: 'Airline' })

export type Airline = z.infer<typeof AirlineSchema>

export const AlmaDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    feeType: z
      .enum(['merchantPays', 'shopperPays'])
      .meta({ description: '**Alma payment request fee type**' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z.literal('alma').meta({ description: 'The payment method type.' }).exactOptional(),
  })
  .meta({ ref: 'AlmaDetails' })

export type AlmaDetails = z.infer<typeof AlmaDetailsSchema>

export const AmazonPayDetailsSchema = z
  .strictObject({
    amazonPayToken: z
      .string()
      .meta({
        description:
          'This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically.',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    checkoutSessionId: z
      .string()
      .meta({
        description:
          'The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken.',
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('amazonpay')
      .default('amazonpay')
      .meta({ description: '**amazonpay**' })
      .exactOptional(),
  })
  .meta({ ref: 'AmazonPayDetails' })

export type AmazonPayDetails = z.infer<typeof AmazonPayDetailsSchema>

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const AmountsSchema = z
  .strictObject({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      }),
    values: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)).',
      }),
  })
  .meta({ ref: 'Amounts' })

export type Amounts = z.infer<typeof AmountsSchema>

export const AncvDetailsSchema = z
  .strictObject({
    beneficiaryId: z
      .string()
      .meta({ description: 'ANCV account identification (email or account number)' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('ancv').meta({ description: '**ancv**' }).exactOptional(),
  })
  .meta({ ref: 'AncvDetails' })

export type AncvDetails = z.infer<typeof AncvDetailsSchema>

export const AndroidPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('androidpay')
      .default('androidpay')
      .meta({ description: '**androidpay**' })
      .exactOptional(),
  })
  .meta({ ref: 'AndroidPayDetails' })

export type AndroidPayDetails = z.infer<typeof AndroidPayDetailsSchema>

export const AppIdentifierInfoSchema = z
  .strictObject({
    androidPackageId: z
      .string()
      .meta({ description: 'The Android package identifier for this app.' })
      .exactOptional(),
    iosScheme: z.string().meta({ description: 'The iOS URL scheme for this app.' }).exactOptional(),
  })
  .meta({ ref: 'AppIdentifierInfo' })

export type AppIdentifierInfo = z.infer<typeof AppIdentifierInfoSchema>

export const ApplePayDetailsSchema = z
  .strictObject({
    applePayToken: z
      .string()
      .max(10000)
      .meta({
        description:
          'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
      }),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('applepay')
      .default('applepay')
      .meta({ description: '**applepay**' })
      .exactOptional(),
  })
  .meta({ ref: 'ApplePayDetails' })

export type ApplePayDetails = z.infer<typeof ApplePayDetailsSchema>

export const ApplePayDonationsSchema = z
  .strictObject({
    applePayToken: z
      .string()
      .max(10000)
      .meta({
        description:
          'The stringified and base64 encoded `paymentData` you retrieved from the Apple framework.',
      }),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('applepay')
      .default('applepay')
      .meta({ description: '**applepay**' })
      .exactOptional(),
  })
  .meta({ ref: 'ApplePayDonations' })

export type ApplePayDonations = z.infer<typeof ApplePayDonationsSchema>

export const ApplePaySessionRequestSchema = z
  .strictObject({
    displayName: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the name that your shoppers will see in the Apple Pay interface.\n\nThe value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
      }),
    domainName: z
      .string()
      .meta({
        description:
          'The domain name you provided when you added Apple Pay in your Customer Area.\n\nThis must match the `window.location.hostname` of the web shop.',
      }),
    merchantIdentifier: z
      .string()
      .meta({
        description:
          'Your merchant identifier registered with Apple Pay.\n\nUse the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response.',
      }),
  })
  .meta({ ref: 'ApplePaySessionRequest' })

export type ApplePaySessionRequest = z.infer<typeof ApplePaySessionRequestSchema>

export const ApplePaySessionResponseSchema = z
  .strictObject({
    data: z
      .string()
      .meta({
        description:
          'Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).',
      }),
  })
  .meta({ ref: 'ApplePaySessionResponse' })

export type ApplePaySessionResponse = z.infer<typeof ApplePaySessionResponseSchema>

export const CommonFieldSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of the field. For example, Name of External Platform.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the field. For example, Version of External Platform.' })
      .exactOptional(),
  })
  .meta({ ref: 'CommonField' })

export type CommonField = z.infer<typeof CommonFieldSchema>

export const ExternalPlatformSchema = z
  .strictObject({
    integrator: z.string().meta({ description: 'External platform integrator.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the field. For example, Name of External Platform.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the field. For example, Version of External Platform.' })
      .exactOptional(),
  })
  .meta({ ref: 'ExternalPlatform' })

export type ExternalPlatform = z.infer<typeof ExternalPlatformSchema>

export const MerchantDeviceSchema = z
  .strictObject({
    os: z
      .string()
      .meta({ description: 'Operating system running on the merchant device.' })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({ description: 'Version of the operating system on the merchant device.' })
      .exactOptional(),
    reference: z.string().meta({ description: 'Merchant device reference.' }).exactOptional(),
  })
  .meta({ ref: 'MerchantDevice' })

export type MerchantDevice = z.infer<typeof MerchantDeviceSchema>

export const ShopperInteractionDeviceSchema = z
  .strictObject({
    locale: z
      .string()
      .meta({ description: 'Locale on the shopper interaction device.' })
      .exactOptional(),
    os: z
      .string()
      .meta({ description: 'Operating system running on the shopper interaction device.' })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({ description: 'Version of the operating system on the shopper interaction device.' })
      .exactOptional(),
  })
  .meta({ ref: 'ShopperInteractionDevice' })

export type ShopperInteractionDevice = z.infer<typeof ShopperInteractionDeviceSchema>

export const ApplicationInfoSchema = z
  .strictObject({
    adyenLibrary: CommonFieldSchema.meta({
      description:
        'Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc.',
    }).exactOptional(),
    adyenPaymentSource: CommonFieldSchema.meta({
      description:
        'Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc.',
    }).exactOptional(),
    externalPlatform: ExternalPlatformSchema.meta({
      description:
        'Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc.',
    }).exactOptional(),
    merchantApplication: CommonFieldSchema.meta({
      description:
        'Merchant developed software, such as cashier application, used to interact with the Adyen API.',
    }).exactOptional(),
    merchantDevice: MerchantDeviceSchema.meta({
      description: 'Merchant device information.',
    }).exactOptional(),
    shopperInteractionDevice: ShopperInteractionDeviceSchema.meta({
      description:
        'Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests.',
    }).exactOptional(),
  })
  .meta({ ref: 'ApplicationInfo' })

export type ApplicationInfo = z.infer<typeof ApplicationInfoSchema>

export const AuPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('aupay').default('aupay').meta({ description: '**aupay**' }).exactOptional(),
  })
  .meta({ ref: 'AuPayDetails' })

export type AuPayDetails = z.infer<typeof AuPayDetailsSchema>

export const ThreeDSRequestDataSchema = z
  .strictObject({
    challengeWindowSize: z
      .enum(['01', '02', '03', '04', '05'])
      .meta({
        description:
          'Dimensions of the 3DS2 challenge window to be displayed to the cardholder.\n\nPossible values:\n\n* **01** - size of 250x400 \n* **02** - size of 390x400\n* **03** - size of 500x600\n* **04** - size of 600x400\n* **05** - Fullscreen',
      })
      .exactOptional(),
    dataOnly: z
      .enum(['false', 'true'])
      .meta({
        description:
          'Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. ',
      })
      .exactOptional(),
    nativeThreeDS: z
      .enum(['preferred', 'disabled'])
      .meta({
        description:
          "Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience.\n\nPossible values:\n* **preferred**: Use native 3D Secure authentication when available.\n* **disabled**: Use the redirect 3D Secure authentication flow.",
      })
      .exactOptional(),
    threeDSVersion: z
      .enum(['2.1.0', '2.2.0'])
      .meta({
        description:
          'The version of 3D Secure to use.\n\nPossible values:\n\n* **2.1.0**\n* **2.2.0**',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSRequestData' })

export type ThreeDSRequestData = z.infer<typeof ThreeDSRequestDataSchema>

export const AuthenticationDataSchema = z
  .strictObject({
    attemptAuthentication: z
      .enum(['always', 'never'])
      .meta({
        description:
          "Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure).\n\nPossible values:\n\n* **always**: Perform 3D Secure authentication. For browser-based payments, make sure the payment request also contains complete `browserInfo` and `origin`. Without them, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift.\n* **never**: Don't perform 3D Secure authentication. If PSD2 SCA or other national regulations require authentication, the transaction gets declined.",
      })
      .exactOptional(),
    authenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\nDefault: **false**.',
      })
      .exactOptional(),
    threeDSRequestData: ThreeDSRequestDataSchema.meta({
      description: 'Object with additional parameters for the 3D Secure authentication flow.',
    }).exactOptional(),
  })
  .meta({ ref: 'AuthenticationData' })

export type AuthenticationData = z.infer<typeof AuthenticationDataSchema>

export const BacsDirectDebitDetailsSchema = z
  .strictObject({
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankLocationId: z
      .string()
      .meta({ description: 'The bank routing number of the account.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    holderName: z
      .string()
      .meta({ description: 'The name of the bank account holder.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    transferInstrumentId: z
      .string()
      .meta({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      })
      .exactOptional(),
    type: z
      .literal('directdebit_GB')
      .default('directdebit_GB')
      .meta({ description: '**directdebit_GB**' })
      .exactOptional(),
  })
  .meta({ ref: 'BacsDirectDebitDetails' })

export type BacsDirectDebitDetails = z.infer<typeof BacsDirectDebitDetailsSchema>

export const BrowserInfoSchema = z
  .strictObject({
    acceptHeader: z
      .string()
      .meta({ description: "The accept header value of the shopper's browser." }),
    colorDepth: z
      .int32()
      .meta({
        description:
          "The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth.",
      }),
    javaEnabled: z
      .boolean()
      .meta({
        description: "Boolean value indicating if the shopper's browser is able to execute Java.",
      }),
    javaScriptEnabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present.",
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47).",
      }),
    screenHeight: z
      .int32()
      .meta({ description: "The total height of the shopper's device screen in pixels." }),
    screenWidth: z
      .int32()
      .meta({ description: "The total width of the shopper's device screen in pixels." }),
    timeZoneOffset: z
      .int32()
      .meta({
        description:
          "Time difference between UTC time and the shopper's browser local time, in minutes.",
      }),
    userAgent: z.string().meta({ description: "The user agent value of the shopper's browser." }),
  })
  .meta({ ref: 'BrowserInfo' })

export type BrowserInfo = z.infer<typeof BrowserInfoSchema>

export const ForexQuoteSchema = z
  .strictObject({
    account: z.string().meta({ description: 'The account name.' }).exactOptional(),
    accountType: z.string().meta({ description: 'The account type.' }).exactOptional(),
    baseAmount: AmountSchema.meta({ description: 'The base amount.' }).exactOptional(),
    basePoints: z.int32().meta({ description: 'The base points.' }),
    buy: AmountSchema.meta({ description: 'The buy rate.' }).exactOptional(),
    interbank: AmountSchema.meta({ description: 'The interbank amount.' }).exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference assigned to the forex quote request.' })
      .exactOptional(),
    sell: AmountSchema.meta({ description: 'The sell rate.' }).exactOptional(),
    signature: z
      .string()
      .meta({ description: 'The signature to validate the integrity.' })
      .exactOptional(),
    source: z.string().meta({ description: 'The source of the forex quote.' }).exactOptional(),
    type: z.string().meta({ description: 'The type of forex.' }).exactOptional(),
    validTill: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date until which the forex quote is valid.' }),
  })
  .meta({ ref: 'ForexQuote' })

export type ForexQuote = z.infer<typeof ForexQuoteSchema>

export const InstallmentsSchema = z
  .strictObject({
    extra: z
      .int32()
      .meta({
        description:
          'Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later.\nUsed for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico)\n',
      })
      .exactOptional(),
    plan: z
      .enum([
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
      ])
      .meta({
        description:
          'The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan).\nand [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico).\nBy default, this is set to **regular**.\n',
      })
      .exactOptional(),
    value: z
      .int32()
      .meta({
        description:
          'Defines the number of installments.\nUsually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary.\nThis value can be zero for Installments processed in Mexico.',
      }),
  })
  .meta({ ref: 'Installments' })

export type Installments = z.infer<typeof InstallmentsSchema>

export const MerchantRiskIndicatorSchema = z
  .strictObject({
    addressMatch: z
      .boolean()
      .meta({
        description: 'Whether the chosen delivery address is identical to the billing address.',
      })
      .exactOptional(),
    deliveryAddressIndicator: z
      .enum([
        'shipToBillingAddress',
        'shipToVerifiedAddress',
        'shipToNewAddress',
        'shipToStore',
        'digitalGoods',
        'goodsNotShipped',
        'other',
      ])
      .meta({
        description:
          'Indicator regarding the delivery address.\nAllowed values:\n* `shipToBillingAddress`\n* `shipToVerifiedAddress`\n* `shipToNewAddress`\n* `shipToStore`\n* `digitalGoods`\n* `goodsNotShipped`\n* `other`',
      })
      .exactOptional(),
    deliveryEmail: z
      .string()
      .meta({ description: 'The delivery email address (for digital goods).', deprecated: true })
      .exactOptional(),
    deliveryEmailAddress: z
      .string()
      .max(254)
      .meta({
        description:
          'For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters.',
      })
      .exactOptional(),
    deliveryTimeframe: z
      .enum(['electronicDelivery', 'sameDayShipping', 'overnightShipping', 'twoOrMoreDaysShipping'])
      .meta({
        description:
          'The estimated delivery time for the shopper to receive the goods.\nAllowed values:\n* `electronicDelivery`\n* `sameDayShipping`\n* `overnightShipping`\n* `twoOrMoreDaysShipping`',
      })
      .exactOptional(),
    giftCardAmount: AmountSchema.meta({
      description:
        'For prepaid or gift card purchase, the purchase amount total of prepaid or gift card(s).',
    }).exactOptional(),
    giftCardCount: z
      .int32()
      .meta({
        description:
          'For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased.',
      })
      .exactOptional(),
    giftCardCurr: z
      .string()
      .meta({
        description:
          'For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification.',
      })
      .exactOptional(),
    preOrderDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'For pre-order purchases, the expected date this product will be available to the shopper.',
      })
      .exactOptional(),
    preOrderPurchase: z
      .boolean()
      .meta({
        description: 'Indicator for whether this transaction is for pre-ordering a product.',
      })
      .exactOptional(),
    preOrderPurchaseInd: z
      .string()
      .meta({
        description:
          'Indicates whether Cardholder is placing an order for merchandise with a future availability or release date.',
      })
      .exactOptional(),
    reorderItems: z
      .boolean()
      .meta({
        description:
          'Indicator for whether the shopper has already purchased the same items in the past.',
      })
      .exactOptional(),
    reorderItemsInd: z
      .string()
      .meta({
        description:
          'Indicates whether the cardholder is reordering previously purchased merchandise.',
      })
      .exactOptional(),
    shipIndicator: z
      .string()
      .meta({ description: 'Indicates shipping method chosen for the transaction.' })
      .exactOptional(),
  })
  .meta({ ref: 'MerchantRiskIndicator' })

export type MerchantRiskIndicator = z.infer<typeof MerchantRiskIndicatorSchema>

export const RecurringSchema = z
  .strictObject({
    contract: z
      .enum(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL'])
      .meta({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      })
      .exactOptional(),
    recurringDetailName: z
      .string()
      .meta({ description: 'A descriptive name for this detail.' })
      .exactOptional(),
    recurringExpiry: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    tokenService: z
      .enum(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING'])
      .meta({ description: 'The name of the token service.' })
      .exactOptional(),
  })
  .meta({ ref: 'Recurring' })

export type Recurring = z.infer<typeof RecurringSchema>

export const NameSchema = z
  .strictObject({
    firstName: z.string().max(80).meta({ description: 'The first name.' }),
    lastName: z.string().max(80).meta({ description: 'The last name.' }),
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const SplitAmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      })
      .exactOptional(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  })
  .meta({ ref: 'SplitAmount' })

export type SplitAmount = z.infer<typeof SplitAmountSchema>

export const SplitSchema = z
  .strictObject({
    account: z
      .string()
      .meta({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      })
      .exactOptional(),
    amount: SplitAmountSchema.meta({
      description:
        'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Your description for the split item.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: The aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: The aggregated amount of all transaction fees.\n   * **AdyenFees**: The aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: The transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: The transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: The fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: The fees paid to the card scheme for using their network. \n* **Commission**: Your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: The amount left over after a currency conversion, booked to the specified `account`.\n* **Surcharge**: The payment acceptance fee imposed by the card scheme or debit network provider, paid by your user's customer.\n* **TopUp**: Allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: The value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Default**: In very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **MarketPlace**, **PaymentFee**, **VAT**.",
      }),
  })
  .meta({ ref: 'Split' })

export type Split = z.infer<typeof SplitSchema>

export const DeviceRenderOptionsSchema = z
  .strictObject({
    sdkInterface: z
      .enum(['native', 'html', 'both'])
      .default('both')
      .meta({
        description: 'Supported SDK interface types.\nAllowed values:\n* native\n* html\n* both',
      })
      .exactOptional(),
    sdkUiType: z
      .array(z.enum(['multiSelect', 'otherHtml', 'outOfBand', 'singleSelect', 'text']))
      .meta({
        description:
          'UI types supported for displaying specific challenges.\nAllowed values:\n* text\n* singleSelect\n* outOfBand\n* otherHtml\n* multiSelect',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceRenderOptions' })

export type DeviceRenderOptions = z.infer<typeof DeviceRenderOptionsSchema>

export const PhoneSchema = z
  .strictObject({
    cc: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'Country code. Length: 1–3 digits.' })
      .exactOptional(),
    subscriber: z
      .string()
      .max(15)
      .meta({ description: 'Subscriber number. Length: 4-15  digits.' })
      .exactOptional(),
  })
  .meta({ ref: 'Phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const SDKEphemPubKeySchema = z
  .strictObject({
    crv: z
      .string()
      .meta({ description: 'The `crv` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    kty: z
      .string()
      .meta({ description: 'The `kty` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    x: z
      .string()
      .meta({ description: 'The `x` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    y: z
      .string()
      .meta({ description: 'The `y` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
  })
  .meta({ ref: 'SDKEphemPubKey' })

export type SDKEphemPubKey = z.infer<typeof SDKEphemPubKeySchema>

export const ThreeDSRequestorAuthenticationInfoSchema = z
  .strictObject({
    threeDSReqAuthData: z
      .string()
      .meta({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      })
      .exactOptional(),
    threeDSReqAuthMethod: z
      .enum(['01', '02', '03', '04', '05', '06'])
      .meta({
        description:
          'Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values:\n* **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest).\n* **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.\n* **03** — Login to the cardholder account at the 3DS Requestor system using federated ID.\n* **04** — Login to the cardholder account at the 3DS Requestor system using issuer credentials.\n* **05** — Login to the cardholder account at the 3DS Requestor system using third-party authentication.\n* **06** — Login to the cardholder account at the 3DS Requestor system using FIDO Authenticator.',
      })
      .exactOptional(),
    threeDSReqAuthTimestamp: z
      .string()
      .length(12)
      .meta({
        description: 'Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSRequestorAuthenticationInfo' })

export type ThreeDSRequestorAuthenticationInfo = z.infer<
  typeof ThreeDSRequestorAuthenticationInfoSchema
>

export const ThreeDSRequestorPriorAuthenticationInfoSchema = z
  .strictObject({
    threeDSReqPriorAuthData: z
      .string()
      .meta({
        description:
          'Data that documents and supports a specific authentication process. Maximum length: 2048 bytes.',
      })
      .exactOptional(),
    threeDSReqPriorAuthMethod: z
      .enum(['01', '02', '03', '04'])
      .meta({
        description:
          'Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values:\n* **01** — Frictionless authentication occurred by ACS.\n* **02** — Cardholder challenge occurred by ACS.\n* **03** — AVS verified.\n* **04** — Other issuer methods.',
      })
      .exactOptional(),
    threeDSReqPriorAuthTimestamp: z
      .string()
      .length(12)
      .meta({
        description:
          'Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM',
      })
      .exactOptional(),
    threeDSReqPriorRef: z
      .string()
      .length(36)
      .meta({
        description:
          'This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder. Length: 30 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSRequestorPriorAuthenticationInfo' })

export type ThreeDSRequestorPriorAuthenticationInfo = z.infer<
  typeof ThreeDSRequestorPriorAuthenticationInfoSchema
>

export const ThreeDS2RequestDataSchema = z
  .strictObject({
    acctInfo: AcctInfoSchema.meta({
      description:
        'Additional information about the cardholder’s account provided by the 3DS Requestor.',
    }).exactOptional(),
    acctType: z
      .enum(['01', '02', '03'])
      .meta({
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
      })
      .exactOptional(),
    acquirerBIN: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      })
      .exactOptional(),
    acquirerMerchantID: z
      .string()
      .meta({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      })
      .exactOptional(),
    addrMatch: z
      .enum(['Y', 'N'])
      .meta({
        description:
          'Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping address matches billing address.\n* **N** — Shipping address does not match billing address.',
      })
      .exactOptional(),
    authenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        deprecated: true,
      })
      .exactOptional(),
    challengeIndicator: z
      .enum(['noPreference', 'requestNoChallenge', 'requestChallenge', 'requestChallengeAsMandate'])
      .meta({
        description:
          'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
        deprecated: true,
      })
      .exactOptional(),
    deviceChannel: z
      .string()
      .meta({
        description: 'The environment of the shopper.\nAllowed values:\n* `app`\n* `browser`',
      }),
    deviceRenderOptions: DeviceRenderOptionsSchema.meta({
      description:
        'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
    }).exactOptional(),
    homePhone: PhoneSchema.meta({
      description:
        "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      })
      .exactOptional(),
    merchantName: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      })
      .exactOptional(),
    messageVersion: z
      .string()
      .meta({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      })
      .exactOptional(),
    mobilePhone: PhoneSchema.meta({
      description:
        "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    notificationURL: z
      .string()
      .meta({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      })
      .exactOptional(),
    payTokenInd: z
      .boolean()
      .meta({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      })
      .exactOptional(),
    paymentAuthenticationUseCase: z
      .string()
      .meta({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      })
      .exactOptional(),
    purchaseInstalData: z
      .string()
      .min(1)
      .max(3)
      .meta({
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      })
      .exactOptional(),
    recurringExpiry: z
      .string()
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .max(4)
      .meta({
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      })
      .exactOptional(),
    sdkAppID: z
      .string()
      .meta({
        description:
          'The `sdkAppID` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      })
      .exactOptional(),
    sdkEncData: z
      .string()
      .meta({
        description:
          'The `sdkEncData` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
      })
      .exactOptional(),
    sdkEphemPubKey: SDKEphemPubKeySchema.meta({
      description:
        'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.\nRequired for `deviceChannel` set to **app**.',
    }).exactOptional(),
    sdkMaxTimeout: z
      .int32()
      .default(60)
      .meta({
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
      })
      .exactOptional(),
    sdkReferenceNumber: z
      .string()
      .meta({
        description:
          'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      })
      .exactOptional(),
    sdkTransID: z
      .string()
      .meta({
        description:
          'The `sdkTransID` value as received from the 3D Secure 2 SDK.\nOnly for `deviceChannel` set to **app**.',
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({
        description:
          'Version of the 3D Secure 2 mobile SDK. \nOnly for `deviceChannel` set to **app**.',
      })
      .exactOptional(),
    threeDSCompInd: z
      .string()
      .meta({ description: 'Completion indicator for the device fingerprinting.' })
      .exactOptional(),
    threeDSRequestorAuthenticationInd: z
      .string()
      .meta({ description: 'Indicates the type of Authentication request.' })
      .exactOptional(),
    threeDSRequestorAuthenticationInfo: ThreeDSRequestorAuthenticationInfoSchema.meta({
      description:
        'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
    }).exactOptional(),
    threeDSRequestorChallengeInd: z
      .enum(['01', '02', '03', '04', '05', '06'])
      .meta({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      })
      .exactOptional(),
    threeDSRequestorID: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      })
      .exactOptional(),
    threeDSRequestorName: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      })
      .exactOptional(),
    threeDSRequestorPriorAuthenticationInfo: ThreeDSRequestorPriorAuthenticationInfoSchema.meta({
      description:
        'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
    }).exactOptional(),
    threeDSRequestorURL: z
      .string()
      .meta({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      })
      .exactOptional(),
    transType: z
      .enum(['01', '03', '10', '11', '28'])
      .meta({
        description:
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
      })
      .exactOptional(),
    transactionType: z
      .enum([
        'goodsOrServicePurchase',
        'checkAcceptance',
        'accountFunding',
        'quasiCashTransaction',
        'prepaidActivationAndLoad',
      ])
      .meta({ description: 'Identify the type of the transaction being authenticated.' })
      .exactOptional(),
    whiteListStatus: z
      .string()
      .meta({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      })
      .exactOptional(),
    workPhone: PhoneSchema.meta({
      description:
        "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
  })
  .meta({ ref: 'ThreeDS2RequestData' })

export type ThreeDS2RequestData = z.infer<typeof ThreeDS2RequestDataSchema>

export const BalanceCheckRequestSchema = z
  .strictObject({
    accountInfo: AccountInfoSchema.meta({
      description:
        'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    additionalAmount: AmountSchema.meta({
      description:
        'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
    }).exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description:
        'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
    }).exactOptional(),
    browserInfo: BrowserInfoSchema.meta({
      description:
        "The shopper's browser information.\n> The 3D Secure 2 guidance for `browserInfo` applies to the later `/payments` request, not to this balance check. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`.\n>\n> This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment.",
    }).exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    dccQuote: ForexQuoteSchema.meta({
      description: 'The forex quote as returned in the response of the forex service.',
    }).exactOptional(),
    deliveryAddress: AddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    deliveryDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      })
      .exactOptional(),
    deviceFingerprint: z
      .string()
      .max(5000)
      .meta({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      })
      .exactOptional(),
    fraudOffset: z
      .int32()
      .meta({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      })
      .exactOptional(),
    installments: InstallmentsSchema.meta({
      description:
        'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
    }).exactOptional(),
    localizedShopperStatement: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    merchantOrderReference: z
      .string()
      .meta({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      })
      .exactOptional(),
    merchantRiskIndicator: MerchantRiskIndicatorSchema.meta({
      description:
        'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      })
      .exactOptional(),
    orderReference: z
      .string()
      .meta({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      })
      .exactOptional(),
    paymentMethod: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The collection that contains the type of the payment method and its specific information.',
      }),
    recurring: RecurringSchema.meta({
      description:
        'The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments).',
    }).exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    selectedBrand: z
      .string()
      .meta({
        description:
          'Some payment methods require defining a value for this field to specify how to process the transaction.\n\nFor the Bancontact payment method, it can be set to:\n* `maestro` (default), to be processed like a Maestro card, or\n* `bcmc`, to be processed like a Bancontact card.',
      })
      .exactOptional(),
    selectedRecurringDetailReference: z
      .string()
      .meta({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({ description: 'A session ID used to identify a payment session.' })
      .exactOptional(),
    shopperEmail: z
      .string()
      .meta({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      })
      .exactOptional(),
    shopperIP: z
      .string()
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperName: NameSchema.meta({ description: "The shopper's full name." }).exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone [Issuing](https://docs.adyen.com/issuing/add-manage-funds#split).',
      })
      .exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    threeDS2RequestData: ThreeDS2RequestDataSchema.meta({
      description:
        'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
    }).exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
      })
      .exactOptional(),
    totalsGroup: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description:
          'The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available).',
      })
      .exactOptional(),
    trustedShopper: z
      .boolean()
      .meta({ description: 'Set to true if the payment should be routed to a trusted MID.' })
      .exactOptional(),
  })
  .meta({ ref: 'BalanceCheckRequest' })

export type BalanceCheckRequest = z.infer<typeof BalanceCheckRequestSchema>

export const ResponseAdditionalData3DSecureSchema = z
  .strictObject({
    cardHolderInfo: z
      .string()
      .meta({
        description:
          'Information provided by the issuer to the cardholder. If this field is present, you need to display this information to the cardholder. ',
      })
      .exactOptional(),
    cavv: z
      .string()
      .meta({
        description:
          'The Cardholder Authentication Verification Value (CAVV) for the 3D Secure authentication session, as a Base64-encoded 20-byte array.',
      })
      .exactOptional(),
    cavvAlgorithm: z.string().meta({ description: 'The CAVV algorithm used.' }).exactOptional(),
    scaExemptionRequested: z
      .string()
      .meta({
        description:
          'Shows the [exemption type](https://docs.adyen.com/payments-fundamentals/psd2-sca-compliance-and-implementation-guide#specifypreferenceinyourapirequest) that Adyen requested for the payment.\n\n Possible values:\n* **lowValue** \n* **secureCorporate** \n* **trustedBeneficiary** \n* **transactionRiskAnalysis** ',
      })
      .exactOptional(),
    'threeds2.cardEnrolled': z
      .boolean()
      .meta({ description: 'Indicates whether a card is enrolled for 3D Secure 2.' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalData3DSecure' })

export type ResponseAdditionalData3DSecure = z.infer<typeof ResponseAdditionalData3DSecureSchema>

export const ResponseAdditionalDataBillingAddressSchema = z
  .strictObject({
    'billingAddress.city': z
      .string()
      .meta({ description: 'The billing address city passed in the payment request.' })
      .exactOptional(),
    'billingAddress.country': z
      .string()
      .meta({
        description: 'The billing address country passed in the payment request.\n\nExample: NL',
      })
      .exactOptional(),
    'billingAddress.houseNumberOrName': z
      .string()
      .meta({
        description: 'The billing address house number or name passed in the payment request.',
      })
      .exactOptional(),
    'billingAddress.postalCode': z
      .string()
      .meta({
        description:
          'The billing address postal code passed in the payment request.\n\nExample: 1011 DJ',
      })
      .exactOptional(),
    'billingAddress.stateOrProvince': z
      .string()
      .meta({
        description:
          'The billing address state or province passed in the payment request.\n\nExample: NH',
      })
      .exactOptional(),
    'billingAddress.street': z
      .string()
      .meta({ description: 'The billing address street passed in the payment request.' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataBillingAddress' })

export type ResponseAdditionalDataBillingAddress = z.infer<
  typeof ResponseAdditionalDataBillingAddressSchema
>

export const ResponseAdditionalDataCardSchema = z
  .strictObject({
    cardAltID: z
      .string()
      .meta({
        description:
          'This is an ALT ID (alternate ID) mapped to the Card PAN.\n\n> Returned only in case of Ecommerce Card Payment in India',
      })
      .exactOptional(),
    cardBin: z
      .string()
      .meta({
        description:
          'The first six digits of the card number.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with a six-digit BIN.\n\nExample: 521234',
      })
      .exactOptional(),
    cardHolderName: z
      .string()
      .meta({ description: 'The cardholder name passed in the payment request.' })
      .exactOptional(),
    cardIssuingBank: z
      .string()
      .meta({
        description:
          'The bank or the financial institution granting lines of credit through card association branded payment cards. This information can be included when available.',
      })
      .exactOptional(),
    cardIssuingCountry: z
      .string()
      .meta({ description: 'The country where the card was issued.\n\nExample: US' })
      .exactOptional(),
    cardIssuingCurrency: z
      .string()
      .meta({
        description:
          'The currency in which the card is issued, if this information is available. Provided as the currency code or currency number from the ISO-4217 standard. \n\nExample: USD',
      })
      .exactOptional(),
    cardPaymentMethod: z
      .string()
      .meta({ description: 'The card payment method used for the transaction.\n\nExample: amex' })
      .exactOptional(),
    cardProductId: z
      .string()
      .meta({
        description:
          'The Card Product ID represents the type of card following card scheme product definitions and can be returned for Adyen Acquiring service level payments.\n\nExample values Visa:\n* **A** - Visa Traditional\n* **B** - Visa Traditional Rewards\n* **C** - Visa Signature\n* **D** - Visa Signature Preferred\n* **F** - Visa Classic\n\nExample values Mastercard:\n* **MCC** - Mastercard Card\n* **MCE** - Mastercard Electronic Card\n* **MCF** - Mastercard Corporate Fleet Card\n* **MCG** - Gold Mastercard Card\n* **MCH** - Mastercard Premium Charge\n* **MCI** - Mastercard Select Debit\n',
      })
      .exactOptional(),
    cardSummary: z
      .string()
      .meta({
        description:
          'The last four digits of a card number.\n\n> Returned only in case of a card payment.',
      })
      .exactOptional(),
    issuerBin: z
      .string()
      .meta({
        description:
          'The first eight digits of the card number. Only returned if the card number is 16 digits or more.\n\nThis is the [Bank Identification Number (BIN)](https://docs.adyen.com/get-started-with-adyen/payment-glossary#bank-identification-number-bin) for card numbers with an eight-digit BIN.\n\nExample: 52123423',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataCard' })

export type ResponseAdditionalDataCard = z.infer<typeof ResponseAdditionalDataCardSchema>

export const ResponseAdditionalDataCommonSchema = z
  .strictObject({
    acquirerAccountCode: z
      .string()
      .meta({
        description:
          'The name of the Adyen acquirer account.\n\nExample: PayPalSandbox_TestAcquirer\n\n> Only relevant for PayPal transactions.',
      })
      .exactOptional(),
    acquirerCode: z
      .string()
      .meta({
        description:
          'The name of the acquirer processing the payment request.\n\nExample: TestPmmAcquirer',
      })
      .exactOptional(),
    acquirerReference: z
      .string()
      .meta({
        description:
          'The reference number that can be used for reconciliation in case a non-Adyen acquirer is used for settlement.\n\nExample: 7C9N3FNBKT9',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({ description: 'The Adyen alias of the card.\n\nExample: H167852639363479' })
      .exactOptional(),
    aliasType: z
      .string()
      .meta({ description: 'The type of the card alias.\n\nExample: Default' })
      .exactOptional(),
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.\n\nExample: 58747',
      })
      .exactOptional(),
    authorisationMid: z
      .string()
      .meta({ description: 'Merchant ID known by the acquirer.' })
      .exactOptional(),
    authorisedAmountCurrency: z
      .string()
      .meta({
        description:
          'The currency of the authorised amount, as a three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      })
      .exactOptional(),
    authorisedAmountValue: z
      .string()
      .meta({
        description:
          'Value of the amount authorised.\n\nThis amount is represented in minor units according to the [following table](https://docs.adyen.com/development-resources/currency-codes).',
      })
      .exactOptional(),
    avsResult: z
      .string()
      .meta({
        description:
          'The AVS result code of the payment, which provides information about the outcome of the AVS check.\n\nFor possible values, see [AVS](https://docs.adyen.com/risk-management/configure-standard-risk-rules/consistency-rules#billing-address-does-not-match-cardholder-address-avs).',
      })
      .exactOptional(),
    avsResultRaw: z
      .string()
      .meta({
        description: 'Raw AVS result received from the acquirer, where available.\n\nExample: D',
      })
      .exactOptional(),
    bic: z
      .string()
      .meta({
        description:
          'BIC of a bank account.\n\nExample: TESTNL01\n\n> Only relevant for SEPA Direct Debit transactions.',
      })
      .exactOptional(),
    coBrandedWith: z
      .string()
      .meta({ description: 'Includes the co-branded card information.' })
      .exactOptional(),
    cvcResult: z
      .string()
      .meta({ description: 'The result of CVC verification.', examples: ['1 Matches'] })
      .exactOptional(),
    cvcResultRaw: z
      .string()
      .meta({ description: 'The raw result of CVC verification.', examples: ['M'] })
      .exactOptional(),
    dsTransID: z
      .string()
      .meta({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the DS to identify a single transaction.',
      })
      .exactOptional(),
    eci: z
      .string()
      .meta({
        description:
          'The Electronic Commerce Indicator returned from the schemes for the 3DS payment session.\n\nExample: 02',
      })
      .exactOptional(),
    expiryDate: z
      .string()
      .meta({
        description:
          'The expiry date on the card.\n\nExample: 6/2016\n\n> Returned only in case of a card payment.',
      })
      .exactOptional(),
    extraCostsCurrency: z
      .string()
      .meta({
        description:
          'The currency of the extra amount charged due to additional amounts set in the skin used in the HPP payment request.\n\nExample: EUR',
      })
      .exactOptional(),
    extraCostsValue: z
      .string()
      .meta({
        description:
          'The value of the extra amount charged due to additional amounts set in the skin used in the HPP payment request. The amount is in minor units.',
      })
      .exactOptional(),
    'fraudCheck-[itemNr]-[FraudCheckname]': z
      .string()
      .meta({
        description:
          'The fraud score due to a particular fraud check. The fraud check name is found in the key of the key-value pair.',
      })
      .exactOptional(),
    fraudManualReview: z
      .string()
      .meta({ description: 'Indicates if the payment is sent to manual review.' })
      .exactOptional(),
    fraudResultType: z
      .enum(['AMBER', 'GREEN', 'RED'])
      .meta({
        description:
          'The fraud result properties of the payment. Possible values:\n* AMBER\n* GREEN\n* RED\n\n',
      })
      .exactOptional(),
    fraudRiskLevel: z
      .enum(['veryLow', 'low', 'medium', 'high', 'veryHigh'])
      .meta({
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
      })
      .exactOptional(),
    fundingSource: z
      .string()
      .meta({
        description:
          "Information regarding the funding type of the card. The possible return values are:\n* CHARGE\n* CREDIT\n* DEBIT\n* PREPAID\n* PREPAID_RELOADABLE\n\n* PREPAID_NONRELOADABLE\n* DEFFERED_DEBIT\n\n> This functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.\n\nFor receiving this field in the notification, enable **Include Funding Source** in **Notifications** > **Additional settings**.",
      })
      .exactOptional(),
    fundsAvailability: z
      .string()
      .meta({
        description:
          'Indicates availability of funds.\n\nVisa:\n* "I" (fast funds are supported)\n* "N" (otherwise)\n\nMastercard:\n* "I" (product type is Prepaid or Debit, or issuing country is in CEE/HGEM list)\n* "N" (otherwise)\n\n> Returned when you verify a card BIN or estimate costs, and only if payoutEligible is "Y" or "D".',
      })
      .exactOptional(),
    inferredRefusalReason: z
      .string()
      .meta({
        description:
          'Provides the more granular indication of why a transaction was refused. When a transaction fails with either "Refused", "Restricted Card", "Transaction Not Permitted", "Not supported" or "DeclinedNon Generic" refusalReason from the issuer, Adyen cross references its PSP-wide data for extra insight into the refusal reason. If an inferred refusal reason is available, the `inferredRefusalReason`, field is populated and the `refusalReason`, is set to "Not Supported".\n\nPossible values:\n\n* 3D Secure Mandated\n* Closed Account\n* ContAuth Not Supported\n* CVC Mandated\n* Ecommerce Not Allowed\n* Crossborder Not Supported\n* Card Updated\n\n* Low Authrate Bin\n* Non-reloadable prepaid card',
      })
      .exactOptional(),
    isCardCommercial: z
      .string()
      .meta({ description: 'Indicates if the card is used for business purposes only.' })
      .exactOptional(),
    issuerCountry: z
      .string()
      .meta({
        description:
          'The issuing country of the card based on the BIN list that Adyen maintains.\n\nExample: JP',
      })
      .exactOptional(),
    liabilityShift: z
      .string()
      .meta({
        description:
          'A Boolean value indicating whether a liability shift was offered for this payment.',
      })
      .exactOptional(),
    mcBankNetReferenceNumber: z
      .string()
      .meta({
        description:
          'The `mcBankNetReferenceNumber`, is a minimum of six characters and a maximum of nine characters long.\n\n> Contact Support Team to enable this field.',
      })
      .exactOptional(),
    merchantAdviceCode: z
      .string()
      .meta({
        description:
          'The Merchant Advice Code (MAC) can be returned by Mastercard issuers for refused payments. If present, the MAC contains information about why the payment failed, and whether it can be retried.\n\nFor more information see [Mastercard Merchant Advice Codes](https://docs.adyen.com/development-resources/raw-acquirer-responses#mastercard-merchant-advice-codes).',
      })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({ description: 'The reference provided for the transaction.' })
      .exactOptional(),
    networkProcessingMode: z
      .string()
      .meta({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      })
      .exactOptional(),
    networkTxReference: z
      .string()
      .meta({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          'The owner name of a bank account.\n\nOnly relevant for SEPA Direct Debit transactions.',
      })
      .exactOptional(),
    paymentAccountReference: z
      .string()
      .meta({
        description:
          'The Payment Account Reference (PAR) value links a network token with the underlying primary account number (PAN). The PAR value consists of 29 uppercase alphanumeric characters.',
      })
      .exactOptional(),
    paymentMethod: z
      .string()
      .meta({ description: 'The payment method used in the transaction.' })
      .exactOptional(),
    paymentMethodVariant: z
      .string()
      .meta({
        description:
          'The Adyen sub-variant of the payment method used for the payment request.\n\nFor more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).\n\nExample: mcpro',
      })
      .exactOptional(),
    payoutEligible: z
      .string()
      .meta({
        description:
          'Indicates whether a payout is eligible or not for this card.\n\nVisa:\n* "Y"\n* "N"\n\nMastercard:\n* "Y" (domestic and cross-border)\n\n* "D" (only domestic)\n* "N" (no MoneySend)\n* "U" (unknown)',
      })
      .exactOptional(),
    realtimeAccountUpdaterStatus: z
      .string()
      .meta({
        description:
          'The response code from the Real Time Account Updater service.\n\nPossible return values are:\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n\n* ContactCardAccountHolder',
      })
      .exactOptional(),
    receiptFreeText: z
      .string()
      .meta({ description: 'Message to be displayed on the terminal.' })
      .exactOptional(),
    'recurring.contractTypes': z
      .string()
      .meta({ description: 'The recurring contract types applicable to the transaction.' })
      .exactOptional(),
    'recurring.firstPspReference': z
      .string()
      .meta({
        description:
          "The `pspReference`, of the first recurring payment that created the recurring detail.\n\nThis functionality requires additional configuration on Adyen's end. To enable it, contact the Support Team.",
      })
      .exactOptional(),
    'recurring.recurringDetailReference': z
      .string()
      .meta({
        description: 'The reference that uniquely identifies the recurring transaction.',
        deprecated: true,
      })
      .exactOptional(),
    'recurring.shopperReference': z
      .string()
      .meta({
        description: 'The provided reference of the shopper for a recurring transaction.',
        deprecated: true,
      })
      .exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({ description: 'The processing model used for the recurring transaction.' })
      .exactOptional(),
    referred: z
      .string()
      .meta({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      })
      .exactOptional(),
    refusalReasonRaw: z
      .string()
      .meta({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      })
      .exactOptional(),
    requestAmount: z
      .string()
      .meta({ description: 'The amount of the payment request.' })
      .exactOptional(),
    requestCurrencyCode: z
      .string()
      .meta({ description: 'The currency of the payment request.' })
      .exactOptional(),
    shopperInteraction: z
      .string()
      .meta({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'The shopperReference passed in the payment request.\n\nExample: AdyenTestShopperXX',
      })
      .exactOptional(),
    terminalId: z
      .string()
      .meta({
        description: 'The terminal ID used in a point-of-sale payment.\n\nExample: 06022622',
      })
      .exactOptional(),
    threeDAuthenticated: z
      .string()
      .meta({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      })
      .exactOptional(),
    threeDAuthenticatedResponse: z
      .string()
      .meta({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      })
      .exactOptional(),
    threeDOffered: z
      .string()
      .meta({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      })
      .exactOptional(),
    threeDOfferedResponse: z
      .string()
      .meta({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      })
      .exactOptional(),
    threeDSVersion: z.string().meta({ description: 'The 3D Secure 2 version.' }).exactOptional(),
    'tokenization.shopperReference': z
      .string()
      .meta({
        description:
          'The reference for the shopper that you sent when tokenizing the payment details.',
      })
      .exactOptional(),
    'tokenization.store.operationType': z
      .enum(['created', 'updated', 'alreadyExisting'])
      .meta({
        description:
          'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
      })
      .exactOptional(),
    'tokenization.storedPaymentMethodId': z
      .string()
      .meta({ description: 'The reference that uniquely identifies tokenized payment details.' })
      .exactOptional(),
    transactionLinkId: z
      .string()
      .meta({
        description:
          'Returned in the response for Mastercard payments.\n\nThis contains the Mastercard Transaction Link Identifier (TLID).',
      })
      .exactOptional(),
    visaTransactionId: z
      .string()
      .meta({
        description:
          'The `visaTransactionId`, has a fixed length of 15 numeric characters.\n\n> Contact Support Team to enable this field.',
      })
      .exactOptional(),
    xid: z
      .string()
      .meta({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataCommon' })

export type ResponseAdditionalDataCommon = z.infer<typeof ResponseAdditionalDataCommonSchema>

export const ResponseAdditionalDataDomesticErrorSchema = z
  .strictObject({
    domesticRefusalReasonRaw: z
      .string()
      .meta({
        description:
          'The reason the transaction was declined, given by the local issuer. \nCurrently available for merchants in Japan.',
      })
      .exactOptional(),
    domesticShopperAdvice: z
      .string()
      .meta({
        description:
          'The action the shopper should take, in a local language. \nCurrently available in Japanese, for merchants in Japan.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataDomesticError' })

export type ResponseAdditionalDataDomesticError = z.infer<
  typeof ResponseAdditionalDataDomesticErrorSchema
>

export const ResponseAdditionalDataInstallmentsSchema = z
  .strictObject({
    'installmentPaymentData.installmentType': z
      .string()
      .meta({
        description:
          'Type of installment. The value of `installmentType` should be **IssuerFinanced**.',
      })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].annualPercentageRate': z
      .string()
      .meta({ description: 'Annual interest rate.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].firstInstallmentAmount': z
      .string()
      .meta({ description: 'First Installment Amount in minor units.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].installmentFee': z
      .string()
      .meta({ description: 'Installment fee amount in minor units.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].interestRate': z
      .string()
      .meta({ description: 'Interest rate for the installment period.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].maximumNumberOfInstallments': z
      .string()
      .meta({ description: 'Maximum number of installments possible for this payment.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].minimumNumberOfInstallments': z
      .string()
      .meta({ description: 'Minimum number of installments possible for this payment.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].numberOfInstallments': z
      .string()
      .meta({ description: 'Total number of installments possible for this payment.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].subsequentInstallmentAmount': z
      .string()
      .meta({ description: 'Subsequent Installment Amount in minor units.' })
      .exactOptional(),
    'installmentPaymentData.option[itemNr].totalAmountDue': z
      .string()
      .meta({ description: 'Total amount in minor units.' })
      .exactOptional(),
    'installmentPaymentData.paymentOptions': z
      .string()
      .meta({
        description:
          'Possible values:\n* PayInInstallmentsOnly\n* PayInFullOnly\n* PayInFullOrInstallments',
      })
      .exactOptional(),
    'installments.value': z
      .string()
      .meta({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataInstallments' })

export type ResponseAdditionalDataInstallments = z.infer<
  typeof ResponseAdditionalDataInstallmentsSchema
>

export const ResponseAdditionalDataNetworkTokensSchema = z
  .strictObject({
    'networkToken.available': z
      .string()
      .meta({
        description: 'Indicates whether a network token is available for the specified card.',
      })
      .exactOptional(),
    'networkToken.bin': z
      .string()
      .meta({
        description:
          'The Bank Identification Number of a tokenized card, which is the first six digits of a card number.',
      })
      .exactOptional(),
    'networkToken.tokenSummary': z
      .string()
      .meta({ description: 'The last four digits of a network token.' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataNetworkTokens' })

export type ResponseAdditionalDataNetworkTokens = z.infer<
  typeof ResponseAdditionalDataNetworkTokensSchema
>

export const ResponseAdditionalDataOpiSchema = z
  .strictObject({
    'opi.transToken': z
      .string()
      .meta({
        description:
          'Returned in the response if you included `opi.includeTransToken: true` in an ecommerce payment request. This contains an Oracle Payment Interface token that you can store in your Oracle Opera database to identify tokenized ecommerce transactions. For more information and required settings, see [Oracle Opera](https://docs.adyen.com/plugins/oracle-opera#opi-token-ecommerce).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataOpi' })

export type ResponseAdditionalDataOpi = z.infer<typeof ResponseAdditionalDataOpiSchema>

export const ResponseAdditionalDataSepaSchema = z
  .strictObject({
    'sepadirectdebit.dateOfSignature': z
      .string()
      .meta({ description: 'The transaction signature date.\n\nFormat: yyyy-MM-dd' })
      .exactOptional(),
    'sepadirectdebit.mandateId': z
      .string()
      .meta({ description: 'Its value corresponds to the pspReference value of the transaction.' })
      .exactOptional(),
    'sepadirectdebit.sepadirectdebit.dueDate': z
      .string()
      .meta({ description: "The date that the the shopper's bank account is charged." })
      .exactOptional(),
    'sepadirectdebit.sequenceType': z
      .string()
      .meta({
        description:
          'This field can take one of the following values:\n* OneOff: (OOFF) Direct debit instruction to initiate exactly one direct debit transaction.\n\n* First: (FRST) Initial/first collection in a series of direct debit instructions.\n* Recurring: (RCUR) Direct debit instruction to carry out regular direct debit transactions initiated by the creditor.\n* Final: (FNAL) Last/final collection in a series of direct debit instructions.\n\nExample: OOFF',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataSepa' })

export type ResponseAdditionalDataSepa = z.infer<typeof ResponseAdditionalDataSepaSchema>

export const ResponseAdditionalDataSwishSchema = z
  .strictObject({
    'swish.payerAlias': z
      .string()
      .meta({ description: "A Swish shopper's telephone number." })
      .exactOptional(),
  })
  .meta({ ref: 'ResponseAdditionalDataSwish' })

export type ResponseAdditionalDataSwish = z.infer<typeof ResponseAdditionalDataSwishSchema>

export const FraudCheckResultSchema = z
  .strictObject({
    accountScore: z.int32().meta({ description: 'The fraud score generated by the risk check.' }),
    checkId: z.int32().meta({ description: 'The ID of the risk check.' }),
    name: z.string().meta({ description: 'The name of the risk check.' }),
  })
  .meta({ ref: 'FraudCheckResult' })

export type FraudCheckResult = z.infer<typeof FraudCheckResultSchema>

export const FraudResultSchema = z
  .strictObject({
    accountScore: z
      .int32()
      .meta({ description: 'The total fraud score generated by the risk checks.' }),
    results: z
      .array(FraudCheckResultSchema)
      .meta({ description: 'The result of the individual risk checks.' })
      .exactOptional(),
  })
  .meta({ ref: 'FraudResult' })

export type FraudResult = z.infer<typeof FraudResultSchema>

export const BalanceCheckResponseSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    balance: AmountSchema.meta({ description: 'The balance for the payment method.' }),
    fraudResult: FraudResultSchema.meta({
      description: 'The fraud result properties of the payment.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Success', 'NotEnoughBalance', 'Failed'])
      .meta({
        description:
          'The result of the cancellation request.\n\nPossible values:\n\n* **Success** – Indicates that the balance check was successful.\n* **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did not match the currency of the requested amount.\n* **Failed** – Indicates that the balance check failed.',
      }),
    transactionLimit: AmountSchema.meta({
      description:
        'The maximum spendable balance for a single transaction. Applicable to some gift cards.',
    }).exactOptional(),
  })
  .meta({ ref: 'BalanceCheckResponse' })

export type BalanceCheckResponse = z.infer<typeof BalanceCheckResponseSchema>

export const BillDeskDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z.string().meta({ description: "The issuer id of the shopper's selected bank." }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z.enum(['billdesk_online', 'billdesk_wallet']).meta({ description: '**billdesk**' }),
  })
  .meta({ ref: 'BillDeskDetails' })

export type BillDeskDetails = z.infer<typeof BillDeskDetailsSchema>

export const BillingAddressSchema = z
  .strictObject({
    city: z
      .string()
      .max(3000)
      .meta({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: z
      .string()
      .meta({
        description:
          "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      }),
    houseNumberOrName: z
      .string()
      .max(3000)
      .meta({ description: 'The number or name of the house. Maximum length: 3000 characters.' }),
    postalCode: z
      .string()
      .max(10)
      .meta({
        description:
          'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      }),
    stateOrProvince: z
      .string()
      .max(3)
      .meta({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      })
      .exactOptional(),
    street: z
      .string()
      .max(3000)
      .meta({
        description:
          'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      }),
  })
  .meta({ ref: 'BillingAddress' })

export type BillingAddress = z.infer<typeof BillingAddressSchema>

export const BlikDetailsSchema = z
  .strictObject({
    blikCode: z.string().meta({ description: 'BLIK code consisting of 6 digits.' }).exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('blik').meta({ description: '**blik**' }).exactOptional(),
  })
  .meta({ ref: 'BlikDetails' })

export type BlikDetails = z.infer<typeof BlikDetailsSchema>

export const EncryptedOrderDataSchema = z
  .strictObject({
    orderData: z.string().max(5000).meta({ description: 'The encrypted order data.' }),
    pspReference: z.string().meta({ description: 'The `pspReference` that belongs to the order.' }),
  })
  .meta({ ref: 'EncryptedOrderData' })

export type EncryptedOrderData = z.infer<typeof EncryptedOrderDataSchema>

export const CancelOrderRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account identifier that orderData belongs to.' }),
    order: EncryptedOrderDataSchema.meta({
      description:
        'The order request object that contains a pspReference that represents the order and the matching encrypted order data.',
    }),
  })
  .meta({ ref: 'CancelOrderRequest' })

export type CancelOrderRequest = z.infer<typeof CancelOrderRequestSchema>

export const CancelOrderResponseSchema = z
  .strictObject({
    pspReference: z
      .string()
      .meta({ description: 'A unique reference of the cancellation request.' }),
    resultCode: z
      .literal('Received')
      .meta({
        description:
          'The result of the cancellation request.\n\nPossible values:\n\n* **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed.',
      }),
  })
  .meta({ ref: 'CancelOrderResponse' })

export type CancelOrderResponse = z.infer<typeof CancelOrderResponseSchema>

export const PickupInfoSchema = z
  .strictObject({
    city: z
      .string()
      .meta({
        description:
          'The city where the car is rented.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationCity`',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.locationCountry`',
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'The pick-up date.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.checkOutDate`',
      })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The state or province where the car is rented.\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.locationStateProvince`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PickupInfo' })

export type PickupInfo = z.infer<typeof PickupInfoSchema>

export const RentalSurchargesSchema = z
  .strictObject({
    fuel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.fuelCharges`',
      })
      .exactOptional(),
    insurance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.insuranceCharges`',
      })
      .exactOptional(),
    oneWayDropOff: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `carRental.oneWayDropOffCharges`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RentalSurcharges' })

export type RentalSurcharges = z.infer<typeof RentalSurchargesSchema>

export const ReturnInfoSchema = z
  .strictObject({
    city: z
      .string()
      .meta({
        description:
          'The city where the car must be returned.\n* Format: ASCII\n* maxLength: 18 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnCity`',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n* maxLength: 2 characters\n* **additionalData key:** `carRental.returnCountry`',
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'The date by which the car must be returned.\n* minLength: 10 characters\n* maxLength: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `carRental.returnDate`',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          'The agency code, phone number, or address abbreviation.\n* Format: ASCII\n* maxLength: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnLocationId`',
      })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The state or province where the car must be returned.\n* Format: ASCII\n* maxLength: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.returnStateProvince`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReturnInfo' })

export type ReturnInfo = z.infer<typeof ReturnInfoSchema>

export const CarRentalSchema = z
  .strictObject({
    customerServicePhoneNumber: z
      .string()
      .meta({
        description:
          'The customer service phone number of the car rental company.\n* Format: Alphanumeric\n* maxLength: 17\n* For US and CA numbers must be 10 characters in length\n* Must not contain any special characters such as + or -\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.customerServiceTollFreeNumber`',
      })
      .exactOptional(),
    noShow: z
      .boolean()
      .meta({
        description:
          "Indicates if the customer didn't pick up their rental car.\n* **additionalData key:** `carRental.noShowIndicator`",
      })
      .exactOptional(),
    pickupInfo: PickupInfoSchema.exactOptional(),
    rateType: z
      .enum(['daily', 'weekly'])
      .meta({
        description:
          'Indicates whether the rental rate is daily or weekly.\n* **additionalData key:** `carRental.rateIndicator`',
      })
      .exactOptional(),
    rentalAgreementNumber: z
      .string()
      .meta({
        description:
          'The rental agreement number for the car rental.\n* Format: ASCII\n* maxLength: 9 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalAgreementNumber`',
      })
      .exactOptional(),
    rentalClassId: z
      .string()
      .meta({
        description:
          'The classification of the rental car.\n* Format: Alphanumeric\n* maxLength: 4 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.rentalClassId`',
      })
      .exactOptional(),
    rentalDays: z
      .int32()
      .meta({
        description:
          'The number of days the car is rented for.\n* Format: Numeric\n* Max value: 9999\n* **additionalData key:** `carRental.daysRented`',
      })
      .exactOptional(),
    rentalRate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* Frequency of the rental rate is specified in the rateType field.\n* **additionalData key:** `carRental.rate`',
      })
      .exactOptional(),
    rentalSurcharges: RentalSurchargesSchema.exactOptional(),
    renterName: z
      .string()
      .meta({
        description:
          'The name of the person renting the car.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `carRental.renterName`',
      }),
    returnInfo: ReturnInfoSchema.exactOptional(),
    taxExempt: z
      .boolean()
      .meta({
        description:
          'Indicates if the goods or services were tax-exempt, or if tax was not collected.\n* **additionalData key:** `carRental.taxExemptIndicator`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CarRental' })

export type CarRental = z.infer<typeof CarRentalSchema>

export const CardBrandDetailsSchema = z
  .strictObject({
    healthcare: z
      .boolean()
      .meta({ description: 'Indicates if the card supports FSA/HSA healthcare payments.' })
      .exactOptional(),
    supported: z
      .boolean()
      .meta({ description: 'Indicates if you support the card brand.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The name of the card brand.' }).exactOptional(),
  })
  .meta({ ref: 'CardBrandDetails' })

export type CardBrandDetails = z.infer<typeof CardBrandDetailsSchema>

export const CardDetailsSchema = z
  .strictObject({
    billingSequenceNumber: z
      .string()
      .meta({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    'cupsecureplus.smscode': z.string().meta({ deprecated: true }).exactOptional(),
    cvc: z
      .string()
      .meta({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    encryptedCard: z
      .string()
      .max(40000)
      .meta({
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card number.' })
      .exactOptional(),
    encryptedExpiryMonth: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry month.' })
      .exactOptional(),
    encryptedExpiryYear: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry year.' })
      .exactOptional(),
    encryptedPassword: z
      .string()
      .max(15000)
      .meta({
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      })
      .exactOptional(),
    encryptedSecurityCode: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card verification code.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    fastlaneData: z
      .string()
      .meta({ description: 'The encoded fastlane data blob' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    holderName: z
      .string()
      .max(15000)
      .meta({ description: 'The name of the card holder.' })
      .exactOptional(),
    networkPaymentReference: z
      .string()
      .meta({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      })
      .exactOptional(),
    srcCorrelationId: z
      .string()
      .meta({ description: 'An identifier used for the Click to Pay transaction.' })
      .exactOptional(),
    srcDigitalCardId: z
      .string()
      .meta({ description: 'The SRC reference for the Click to Pay token.' })
      .exactOptional(),
    srcScheme: z
      .string()
      .meta({ description: 'The scheme that is being used for Click to Pay.' })
      .exactOptional(),
    srcTokenReference: z
      .string()
      .meta({ description: 'The reference for the Click to Pay token.' })
      .exactOptional(),
    storeClickToPayProfile: z
      .boolean()
      .meta({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .enum(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'])
      .default('scheme')
      .meta({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardDetails' })

export type CardDetails = z.infer<typeof CardDetailsSchema>

export const CardDetailsRequestSchema = z
  .strictObject({
    cardNumber: z
      .string()
      .meta({
        description:
          'A minimum of the first six digits of the card number. The full card number gives the best result. \n\nYou must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card number.' })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    shopperReference: z
      .string()
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time.\n\nWhen provided, `shopperReference` is required and you must not include `cardNumber` or `encryptedCardNumber`.',
      })
      .exactOptional(),
    supportedBrands: z
      .array(z.string())
      .meta({
        description:
          'The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. \n\nIf not included, our API uses the ones configured for your merchant account and, if provided, the country code.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardDetailsRequest' })

export type CardDetailsRequest = z.infer<typeof CardDetailsRequestSchema>

export const CardDetailsResponseSchema = z
  .strictObject({
    brands: z
      .array(CardBrandDetailsSchema)
      .meta({ description: 'The list of brands identified for the card.' })
      .exactOptional(),
    fundingSource: z
      .string()
      .meta({
        description:
          'The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**.',
      })
      .exactOptional(),
    isCardCommercial: z
      .boolean()
      .meta({
        description:
          'Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card.',
      })
      .exactOptional(),
    issuingCountryCode: z
      .string()
      .meta({
        description: 'The two-letter country code  of the country where the card was issued.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardDetailsResponse' })

export type CardDetailsResponse = z.infer<typeof CardDetailsResponseSchema>

export const CardDonationsSchema = z
  .strictObject({
    billingSequenceNumber: z
      .string()
      .meta({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    'cupsecureplus.smscode': z.string().meta({ deprecated: true }).exactOptional(),
    cvc: z
      .string()
      .meta({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    encryptedCard: z
      .string()
      .max(40000)
      .meta({
        description:
          'Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details.',
      })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card number.' })
      .exactOptional(),
    encryptedExpiryMonth: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry month.' })
      .exactOptional(),
    encryptedExpiryYear: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry year.' })
      .exactOptional(),
    encryptedPassword: z
      .string()
      .max(15000)
      .meta({
        description:
          'This field contains an encrypted, one-time password or an authentication code provided by the cardholder.',
      })
      .exactOptional(),
    encryptedSecurityCode: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card verification code.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    fastlaneData: z
      .string()
      .meta({ description: 'The encoded fastlane data blob' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    holderName: z
      .string()
      .max(15000)
      .meta({ description: 'The name of the card holder.' })
      .exactOptional(),
    networkPaymentReference: z
      .string()
      .meta({
        description:
          'The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment.',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India.',
      })
      .exactOptional(),
    srcCorrelationId: z
      .string()
      .meta({ description: 'An identifier used for the Click to Pay transaction.' })
      .exactOptional(),
    srcDigitalCardId: z
      .string()
      .meta({ description: 'The SRC reference for the Click to Pay token.' })
      .exactOptional(),
    srcScheme: z
      .string()
      .meta({ description: 'The scheme that is being used for Click to Pay.' })
      .exactOptional(),
    srcTokenReference: z
      .string()
      .meta({ description: 'The reference for the Click to Pay token.' })
      .exactOptional(),
    storeClickToPayProfile: z
      .boolean()
      .meta({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .enum(['bcmc', 'scheme', 'networkToken', 'giftcard', 'card', 'clicktopay'])
      .default('scheme')
      .meta({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardDonations' })

export type CardDonations = z.infer<typeof CardDonationsSchema>

export const CashAppDetailsSchema = z
  .strictObject({
    cashtag: z
      .string()
      .meta({ description: 'Cash App issued cashtag for recurring payment' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({ description: 'Cash App issued customerId for recurring payment' })
      .exactOptional(),
    grantId: z
      .string()
      .meta({ description: 'Cash App issued grantId for one time payment' })
      .exactOptional(),
    onFileGrantId: z
      .string()
      .meta({ description: 'Cash App issued onFileGrantId for recurring payment' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    requestId: z.string().meta({ description: 'Cash App request id' }).exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z.string().meta({ description: 'The payment method subtype.' }).exactOptional(),
    type: z.literal('cashapp').default('cashapp').meta({ description: 'cashapp' }).exactOptional(),
  })
  .meta({ ref: 'CashAppDetails' })

export type CashAppDetails = z.infer<typeof CashAppDetailsSchema>

export const CellulantDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z.string().meta({ description: 'The Cellulant issuer.' }).exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('cellulant')
      .default('cellulant')
      .meta({ description: '**Cellulant**' })
      .exactOptional(),
  })
  .meta({ ref: 'CellulantDetails' })

export type CellulantDetails = z.infer<typeof CellulantDetailsSchema>

export const CheckoutAwaitActionSchema = z
  .strictObject({
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    type: z.literal('await').meta({ description: '**await**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutAwaitAction' })

export type CheckoutAwaitAction = z.infer<typeof CheckoutAwaitActionSchema>

export const CheckoutBankAccountSchema = z
  .strictObject({
    accountType: z
      .enum(['balance', 'checking', 'deposit', 'general', 'other', 'payment', 'savings'])
      .meta({ description: 'The type of the bank account.' })
      .exactOptional(),
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankCity: z.string().meta({ description: 'The bank city.' }).exactOptional(),
    bankLocationId: z
      .string()
      .meta({ description: 'The location id of the bank. The field value is `nil` in most cases.' })
      .exactOptional(),
    bankName: z.string().meta({ description: 'The name of the bank.' }).exactOptional(),
    bic: z
      .string()
      .meta({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      })
      .exactOptional(),
    iban: z
      .string()
      .meta({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      })
      .exactOptional(),
    taxId: z.string().meta({ description: "The bank account holder's tax ID." }).exactOptional(),
  })
  .meta({ ref: 'CheckoutBankAccount' })

export type CheckoutBankAccount = z.infer<typeof CheckoutBankAccountSchema>

export const CheckoutBankTransferActionSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .meta({ description: 'The account number of the bank transfer.' })
      .exactOptional(),
    bankCode: z
      .string()
      .meta({ description: 'The bank code of the bank transfer.' })
      .exactOptional(),
    beneficiary: z
      .string()
      .meta({ description: 'The name of the account holder.' })
      .exactOptional(),
    bic: z.string().meta({ description: 'The BIC of the IBAN.' }).exactOptional(),
    branchCode: z
      .string()
      .meta({ description: 'The branch code of the bank transfer.' })
      .exactOptional(),
    downloadUrl: z
      .string()
      .meta({ description: 'The url to download payment details with.' })
      .exactOptional(),
    iban: z.string().meta({ description: 'The IBAN of the bank transfer.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    reference: z.string().meta({ description: 'The transfer reference.' }).exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'The routing number of the bank transfer.' })
      .exactOptional(),
    shopperEmail: z
      .string()
      .meta({
        description: 'The e-mail of the shopper, included if an e-mail was sent to the shopper.',
      })
      .exactOptional(),
    sortCode: z
      .string()
      .meta({ description: 'The sort code of the bank transfer.' })
      .exactOptional(),
    totalAmount: AmountSchema.meta({
      description: 'The amount of the bank transfer.',
    }).exactOptional(),
    type: z.literal('bankTransfer').meta({ description: 'The type of the action.' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutBankTransferAction' })

export type CheckoutBankTransferAction = z.infer<typeof CheckoutBankTransferActionSchema>

export const CheckoutDelegatedAuthenticationActionSchema = z
  .strictObject({
    authorisationToken: z
      .string()
      .meta({ description: 'A token needed to authorise a payment.' })
      .exactOptional(),
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'A token to pass to the delegatedAuthentication component.' })
      .exactOptional(),
    type: z.literal('delegatedAuthentication').meta({ description: '**delegatedAuthentication**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutDelegatedAuthenticationAction' })

export type CheckoutDelegatedAuthenticationAction = z.infer<
  typeof CheckoutDelegatedAuthenticationActionSchema
>

export const CheckoutForwardAccountUpdateResultSchema = z
  .strictObject({
    result: z
      .enum([
        'CardChanged',
        'CardExpiryChanged',
        'CloseAccount',
        'ContactCardAccountHolder',
        'Error',
        'NoChange',
      ])
      .meta({
        description:
          'The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nPossible values:\n* NoChange\n* CardChanged\n* CardExpiryChanged\n* CloseAccount\n* ContactCardAccountHolder\n* Error',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardAccountUpdateResult' })

export type CheckoutForwardAccountUpdateResult = z.infer<
  typeof CheckoutForwardAccountUpdateResultSchema
>

export const CheckoutForwardNetworkTokenResultSchema = z
  .strictObject({
    swapped: z
      .boolean()
      .meta({
        description:
          'Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardNetworkTokenResult' })

export type CheckoutForwardNetworkTokenResult = z.infer<
  typeof CheckoutForwardNetworkTokenResultSchema
>

export const CheckoutNetworkTokenOptionSchema = z
  .strictObject({
    includeCryptogram: z
      .boolean()
      .meta({ description: 'Set to **true** to enable forwarding network token cryptograms.' })
      .exactOptional(),
    useNetworkToken: z
      .boolean()
      .meta({ description: 'Set to **true** to forward the network token for a card.' })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutNetworkTokenOption' })

export type CheckoutNetworkTokenOption = z.infer<typeof CheckoutNetworkTokenOptionSchema>

export const CheckoutForwardRequestOptionsSchema = z
  .strictObject({
    accountUpdate: z
      .boolean()
      .meta({
        description: 'Set to **true** to check if the account tied to the card has been updated.',
      })
      .exactOptional(),
    dryRun: z
      .boolean()
      .meta({
        description:
          'Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment.',
      })
      .exactOptional(),
    networkToken: CheckoutNetworkTokenOptionSchema.meta({
      description: 'The object that contains the details for forwarding a network token.',
    }).exactOptional(),
    networkTxReferencePaths: z
      .array(z.string())
      .meta({
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response.',
      })
      .exactOptional(),
    tokenize: z
      .boolean()
      .meta({
        description:
          'Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details.',
      })
      .exactOptional(),
    transactionLinkIdPaths: z
      .array(z.string())
      .meta({
        description:
          'Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardRequestOptions' })

export type CheckoutForwardRequestOptions = z.infer<typeof CheckoutForwardRequestOptionsSchema>

export const CheckoutForwardRequestCardSchema = z
  .strictObject({
    cvc: z
      .string()
      .meta({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n',
      })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .meta({ description: 'The encrypted card number.' })
      .exactOptional(),
    encryptedExpiryMonth: z
      .string()
      .meta({ description: 'The encrypted expiryMonth' })
      .exactOptional(),
    encryptedExpiryYear: z
      .string()
      .meta({ description: 'The encrypted card expiry year.' })
      .exactOptional(),
    encryptedSecurityCode: z
      .string()
      .meta({ description: 'The encrypted security code.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      })
      .exactOptional(),
    expiryYear: z.string().meta({ description: 'The card expiry year.' }).exactOptional(),
    holderName: z.string().meta({ description: 'The name of the cardholder.' }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).\nFormat: Do not use separators.',
      })
      .exactOptional(),
    type: z
      .literal('scheme')
      .default('scheme')
      .meta({
        description:
          'Default payment method details. Common for scheme payment methods, and for simple payment method details.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardRequestCard' })

export type CheckoutForwardRequestCard = z.infer<typeof CheckoutForwardRequestCardSchema>

export const CheckoutOutgoingForwardRequestSchema = z
  .strictObject({
    body: z
      .string()
      .max(20000)
      .meta({
        description:
          'The request body that you want Adyen to forward to the third party on your behalf, in string format.\n\nInclude key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen replaces the placeholders with the payment details when making the request to the third party.\n\nWhen forwarding a network token, include a [condition](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#conditional-placeholders) that checks if the network token exists, and informs Adyen of which fields to send depending on the outcome.',
      }),
    credentials: z
      .string()
      .meta({
        description: 'Your credentials that are needed to authenticate with the third party.',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders).',
      })
      .exactOptional(),
    httpMethod: z
      .enum(['post', 'put', 'patch'])
      .meta({
        description:
          'The HTTP method to use for the request Adyen makes on your behalf to the third party.',
      }),
    urlSuffix: z
      .string()
      .meta({
        description:
          'The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **/payments**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutOutgoingForwardRequest' })

export type CheckoutOutgoingForwardRequest = z.infer<typeof CheckoutOutgoingForwardRequestSchema>

export const CheckoutForwardRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'The amount of the forwarded payment.',
    }).exactOptional(),
    baseUrl: z
      .string()
      .meta({
        description:
          'The base URL of the third party API, where Adyen will send the request to forward the payment details.',
      }),
    merchantAccount: z.string().meta({ description: 'Your merchant account.' }),
    merchantReference: z
      .string()
      .meta({ description: 'Merchant defined payment reference.' })
      .exactOptional(),
    options: CheckoutForwardRequestOptionsSchema.meta({
      description: 'The customizations that can be applied when making a forward request.',
    }).exactOptional(),
    paymentMethod: CheckoutForwardRequestCardSchema.meta({
      description: 'The card details.',
    }).exactOptional(),
    request: CheckoutOutgoingForwardRequestSchema.meta({
      description:
        'The [details of the request](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#request-to-adyen-card) that you want to forward to the third-party.',
    }),
    shopperReference: z
      .string()
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\nThis parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default).\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .meta({
        description:
          'The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardRequest' })

export type CheckoutForwardRequest = z.infer<typeof CheckoutForwardRequestSchema>

export const CheckoutForwardResponseFromUrlSchema = z
  .strictObject({
    body: z
      .string()
      .meta({
        description:
          'The body of the response Adyen received from the third party, in string format.',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description: 'The HTTP headers of the response Adyen received from the third party.',
      })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'The HTTP status of the response Adyen received from the third party.' })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardResponseFromUrl' })

export type CheckoutForwardResponseFromUrl = z.infer<typeof CheckoutForwardResponseFromUrlSchema>

export const CheckoutForwardResponseSchema = z
  .strictObject({
    accountUpdate: CheckoutForwardAccountUpdateResultSchema.meta({
      description:
        'Account update details for the forwarded request, including the result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater).\nReturning the result of the Real Time Account Updater is in [pilot phase](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#handle-the-result), and not yet widely available.',
    }).exactOptional(),
    merchantReference: z
      .string()
      .meta({ description: 'Merchant defined payment reference.' })
      .exactOptional(),
    networkToken: CheckoutForwardNetworkTokenResultSchema.meta({
      description:
        'Network token details for the forwarded request, including whether the Primary Account Number (PAN) was successfully swapped for a network token.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      })
      .exactOptional(),
    response: CheckoutForwardResponseFromUrlSchema.meta({
      description: 'The details of the response Adyen received from the third party.',
    }),
    storedPaymentMethodId: z
      .string()
      .meta({ description: 'The unique identifier of the token.' })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutForwardResponse' })

export type CheckoutForwardResponse = z.infer<typeof CheckoutForwardResponseSchema>

export const CheckoutNativeRedirectActionSchema = z
  .strictObject({
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Specifies the HTTP method, for example GET or POST.' })
      .exactOptional(),
    nativeRedirectData: z
      .string()
      .meta({
        description:
          "Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult.",
      })
      .exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    type: z.literal('nativeRedirect').meta({ description: '**nativeRedirect**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutNativeRedirectAction' })

export type CheckoutNativeRedirectAction = z.infer<typeof CheckoutNativeRedirectActionSchema>

export const CheckoutOrderResponseSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The initial amount of the order.' }).exactOptional(),
    expiresAt: z.string().meta({ description: 'The expiry date for the order.' }).exactOptional(),
    orderData: z.string().meta({ description: 'The encrypted order data.' }).exactOptional(),
    pspReference: z.string().meta({ description: 'The `pspReference` that belongs to the order.' }),
    reference: z
      .string()
      .meta({ description: 'The merchant reference for the order.' })
      .exactOptional(),
    remainingAmount: AmountSchema.meta({
      description: 'The updated remaining amount.',
    }).exactOptional(),
  })
  .meta({ ref: 'CheckoutOrderResponse' })

export type CheckoutOrderResponse = z.infer<typeof CheckoutOrderResponseSchema>

export const CheckoutQrCodeActionSchema = z
  .strictObject({
    expiresAt: z.string().meta({ description: 'Expiry time of the QR code.' }).exactOptional(),
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    qrCodeData: z
      .string()
      .meta({ description: 'The contents of the QR code as a UTF8 string.' })
      .exactOptional(),
    type: z.literal('qrCode').meta({ description: '**qrCode**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutQrCodeAction' })

export type CheckoutQrCodeAction = z.infer<typeof CheckoutQrCodeActionSchema>

export const CheckoutRedirectActionSchema = z
  .strictObject({
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'When the redirect URL must be accessed via POST, use this data to post to the redirect URL.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Specifies the HTTP method, for example GET or POST.' })
      .exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    type: z.literal('redirect').meta({ description: '**redirect**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutRedirectAction' })

export type CheckoutRedirectAction = z.infer<typeof CheckoutRedirectActionSchema>

export const CheckoutSDKActionSchema = z
  .strictObject({
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    sdkData: z
      .record(z.string(), z.string())
      .meta({ description: 'The data to pass to the SDK.' })
      .exactOptional(),
    type: z.enum(['sdk', 'wechatpaySDK']).meta({ description: 'The type of the action.' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutSDKAction' })

export type CheckoutSDKAction = z.infer<typeof CheckoutSDKActionSchema>

export const CheckoutSessionInstallmentOptionSchema = z
  .strictObject({
    plans: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**\n* **bonus**',
      })
      .exactOptional(),
    preselectedValue: z
      .int32()
      .meta({ description: 'Preselected number of installments offered for this payment method.' })
      .exactOptional(),
    values: z
      .array(z.int32())
      .meta({
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutSessionInstallmentOption' })

export type CheckoutSessionInstallmentOption = z.infer<
  typeof CheckoutSessionInstallmentOptionSchema
>

export const CheckoutSessionThreeDS2RequestDataSchema = z
  .strictObject({
    homePhone: PhoneSchema.meta({
      description:
        "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    mobilePhone: PhoneSchema.meta({
      description:
        "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    threeDSRequestorChallengeInd: z
      .enum(['01', '02', '03', '04', '05', '06'])
      .meta({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      })
      .exactOptional(),
    workPhone: PhoneSchema.meta({
      description:
        "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
  })
  .meta({ ref: 'CheckoutSessionThreeDS2RequestData' })

export type CheckoutSessionThreeDS2RequestData = z.infer<
  typeof CheckoutSessionThreeDS2RequestDataSchema
>

export const CheckoutThreeDS2ActionSchema = z
  .strictObject({
    authorisationToken: z
      .string()
      .meta({ description: 'A token needed to authorise a payment.' })
      .exactOptional(),
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    subtype: z.string().meta({ description: 'A subtype of the token.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'A token to pass to the 3DS2 Component to get the fingerprint.' })
      .exactOptional(),
    type: z.literal('threeDS2').meta({ description: '**threeDS2**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutThreeDS2Action' })

export type CheckoutThreeDS2Action = z.infer<typeof CheckoutThreeDS2ActionSchema>

export const CheckoutVoucherActionSchema = z
  .strictObject({
    alternativeReference: z
      .string()
      .meta({ description: 'The voucher alternative reference code.' })
      .exactOptional(),
    collectionInstitutionNumber: z
      .string()
      .meta({
        description: 'A collection institution number (store number) for Econtext Pay-Easy ATM.',
      })
      .exactOptional(),
    downloadUrl: z
      .string()
      .meta({ description: 'The URL to download the voucher.' })
      .exactOptional(),
    entity: z.string().meta({ description: 'An entity number of Multibanco.' }).exactOptional(),
    expiresAt: z
      .string()
      .meta({ description: 'The date time of the voucher expiry.' })
      .exactOptional(),
    initialAmount: AmountSchema.meta({ description: 'The initial amount.' }).exactOptional(),
    instructionsUrl: z
      .string()
      .meta({
        description: 'The URL to the detailed instructions to make payment using the voucher.',
      })
      .exactOptional(),
    issuer: z.string().meta({ description: 'The issuer of the voucher.' }).exactOptional(),
    maskedTelephoneNumber: z
      .string()
      .meta({ description: 'The shopper telephone number (partially masked).' })
      .exactOptional(),
    merchantName: z.string().meta({ description: 'The merchant name.' }).exactOptional(),
    merchantReference: z.string().meta({ description: 'The merchant reference.' }).exactOptional(),
    passCreationToken: z
      .string()
      .meta({
        description:
          'A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet.',
      })
      .exactOptional(),
    paymentData: z.string().meta({ description: 'Encoded payment data.' }).exactOptional(),
    paymentMethodType: z
      .string()
      .meta({ description: 'Specifies the payment method.' })
      .exactOptional(),
    reference: z.string().meta({ description: 'The voucher reference code.' }).exactOptional(),
    shopperEmail: z.string().meta({ description: 'The shopper email.' }).exactOptional(),
    shopperName: z.string().meta({ description: 'The shopper name.' }).exactOptional(),
    surcharge: AmountSchema.meta({ description: 'The surcharge amount.' }).exactOptional(),
    totalAmount: AmountSchema.meta({
      description: 'The total amount (initial plus surcharge amount).',
    }).exactOptional(),
    type: z.literal('voucher').meta({ description: '**voucher**' }),
    url: z.string().meta({ description: 'Specifies the URL to redirect to.' }).exactOptional(),
  })
  .meta({ ref: 'CheckoutVoucherAction' })

export type CheckoutVoucherAction = z.infer<typeof CheckoutVoucherActionSchema>

export const CompanySchema = z
  .strictObject({
    homepage: z.string().meta({ description: "The company website's home page." }).exactOptional(),
    name: z.string().meta({ description: 'The company name.' }).exactOptional(),
    registrationNumber: z
      .string()
      .meta({ description: 'Registration number of the company.' })
      .exactOptional(),
    registryLocation: z
      .string()
      .meta({ description: 'Registry location of the company.' })
      .exactOptional(),
    taxId: z.string().meta({ description: 'Tax ID of the company.' }).exactOptional(),
    type: z.string().meta({ description: 'The company type.' }).exactOptional(),
  })
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const ConfidenceScoreSchema = z
  .strictObject({ errors: z.array(z.string()).exactOptional(), score: z.number().exactOptional() })
  .meta({ ref: 'ConfidenceScore' })

export type ConfidenceScore = z.infer<typeof ConfidenceScoreSchema>

export const DeliveryAddressSchema = z
  .strictObject({
    city: z
      .string()
      .max(3000)
      .meta({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: z
      .string()
      .meta({
        description:
          "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      }),
    firstName: z.string().exactOptional(),
    houseNumberOrName: z
      .string()
      .max(3000)
      .meta({ description: 'The number or name of the house. Maximum length: 3000 characters.' }),
    lastName: z.string().exactOptional(),
    postalCode: z
      .string()
      .max(10)
      .meta({
        description:
          'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      }),
    stateOrProvince: z
      .string()
      .max(3)
      .meta({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      })
      .exactOptional(),
    street: z
      .string()
      .max(3000)
      .meta({
        description:
          'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      }),
  })
  .meta({ ref: 'DeliveryAddress' })

export type DeliveryAddress = z.infer<typeof DeliveryAddressSchema>

export const HealthcareSchema = z
  .strictObject({
    dentalValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      })
      .exactOptional(),
    otherMedicalValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      })
      .exactOptional(),
    prescriptionValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      })
      .exactOptional(),
    totalHealthcareValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      }),
    visionPrescriptionValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Healthcare' })

export type Healthcare = z.infer<typeof HealthcareSchema>

export const DestinationSchema = z
  .strictObject({
    countryCode: z
      .string()
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Min length: 2 characters\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.destinationCountryCode`',
      })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.destinationPostalCode`',
      })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.\n* **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const ItemDetailLineSchema = z
  .strictObject({
    commodityCode: z
      .string()
      .meta({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].commodityCode`',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].description`',
      })
      .exactOptional(),
    discountAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount`',
      })
      .exactOptional(),
    productCode: z
      .string()
      .meta({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode`",
      })
      .exactOptional(),
    quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max value: 9999\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity`',
      })
      .exactOptional(),
    totalAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n\nSee [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].totalAmount`',
      })
      .exactOptional(),
    unitOfMeasure: z
      .string()
      .meta({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure`',
      })
      .exactOptional(),
    unitPrice: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ItemDetailLine' })

export type ItemDetailLine = z.infer<typeof ItemDetailLineSchema>

export const LevelTwoThreeSchema = z
  .strictObject({
    customerReferenceNumber: z
      .string()
      .meta({
        description:
          'The reference number to identify the customer and their order.\n* Format: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.customerReference`',
      })
      .exactOptional(),
    destination: DestinationSchema.meta({
      description: 'The destination address information.',
    }).exactOptional(),
    dutyAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.dutyAmount`',
      })
      .exactOptional(),
    freightAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.freightAmount`',
      })
      .exactOptional(),
    itemDetailLines: z
      .array(ItemDetailLineSchema)
      .meta({ description: 'The list of item detail lines.' })
      .exactOptional(),
    orderDate: z.iso
      .date()
      .meta({
        description:
          'The date of the order.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.orderDate`',
      })
      .exactOptional(),
    shipFromPostalCode: z
      .string()
      .meta({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.\n* **additionalData key:** `enhancedSchemeData.shipFromPostalCode`',
      })
      .exactOptional(),
    totalTaxAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.\n* **additionalData key:** `enhancedSchemeData.totalTaxAmount`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LevelTwoThree' })

export type LevelTwoThree = z.infer<typeof LevelTwoThreeSchema>

export const FolioSchema = z
  .strictObject({
    cashAdvances: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.folioCashAdvances`',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          "The card acceptor's internal invoice or billing ID reference number.\n* Format: Alphanumeric\n* Must not start with a space\n* Must not contain any special characters\n* Must not be all zeros.\n* **additionalData key:** `lodging.folioNumber`",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Folio' })

export type Folio = z.infer<typeof FolioSchema>

export const RoomSchema = z
  .strictObject({
    numberOfNights: z
      .int32()
      .meta({
        description:
          'The total number of nights the room is booked for.\n* Format: Numeric\n* Must be a number between 1 and 99\n* **additionalData key:** `lodging.room[N].numberOfNights`',
      })
      .exactOptional(),
    rate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.room[N].rate`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Room' })

export type Room = z.infer<typeof RoomSchema>

export const LodgingSchema = z
  .strictObject({
    checkInDate: z.iso
      .date()
      .meta({
        description:
          'The check-in date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkInDate`',
      })
      .exactOptional(),
    checkOutDate: z.iso
      .date()
      .meta({
        description:
          'The check-out date.\n* Min Length: 10 characters\n* Max Length: 10 characters\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `lodging.checkOutDate`',
      })
      .exactOptional(),
    customerServicePhoneNumber: z
      .string()
      .meta({
        description:
          'The toll-free phone number for the lodging customer service.\n* Format: Alphanumeric\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.customerServiceTollFreeNumber`',
      })
      .exactOptional(),
    fireSafetyCompliance: z
      .boolean()
      .meta({
        description:
          'Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990.\n* **additionalData key:** `lodging.fireSafetyActIndicator`',
      })
      .exactOptional(),
    folio: FolioSchema.meta({
      description: 'The folio information for the booking.',
    }).exactOptional(),
    foodBeverageCharges: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.foodBeverageCharges`',
      })
      .exactOptional(),
    lodgingChargeType: z
      .enum(['advanceDeposit', 'noShow', 'stay'])
      .meta({
        description:
          'The category of lodging charges for the payment.\n* **additionalData key:** `lodging.specialProgramCode`',
      })
      .exactOptional(),
    noShow: z
      .boolean()
      .meta({
        description:
          "Indicates if the customer didn't check in for their booking.\n* **additionalData key:** `lodging.noShowIndicator`",
      })
      .exactOptional(),
    prepaidExpenses: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.prepaidExpenses`',
      })
      .exactOptional(),
    propertyPhoneNumber: z
      .string()
      .meta({
        description:
          "The lodging property location's phone number.\n* Format: Alphanumeric\n* Min length: 10 characters\n* For US and CA numbers must be 10 characters in length\n* Must not start with a space\n* Must not contain any special characters such as + or -\n* Must not be all zeros.\n* **additionalData key:** `lodging.propertyPhoneNumber`",
      })
      .exactOptional(),
    renterName: z
      .string()
      .meta({
        description:
          'The name of the person renting the room.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `lodging.renterName`',
      })
      .exactOptional(),
    rooms: z.array(RoomSchema).meta({ description: 'The list of rooms booked.' }).exactOptional(),
    totalRoomTax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalRoomTax`',
      })
      .exactOptional(),
    totalTax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `lodging.totalTax`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Lodging' })

export type Lodging = z.infer<typeof LodgingSchema>

export const TemporaryServicesSchema = z
  .strictObject({
    employeeName: z
      .string()
      .meta({
        description:
          'The name or ID of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.employeeName`',
      })
      .exactOptional(),
    endDate: z.iso
      .date()
      .meta({
        description:
          'The billing period end date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempWeekEnding`',
      })
      .exactOptional(),
    hourRate: z
      .int32()
      .meta({
        description:
          'The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max value: 10000000000\n* **additionalData key:** `enhancedSchemeData.regularHoursRate`',
      })
      .exactOptional(),
    hoursWorked: z
      .int32()
      .meta({
        description:
          'The number of hours worked during the billing period.\n* Format: Numeric\n* **additionalData key:** `enhancedSchemeData.regularHoursWorked`',
      })
      .exactOptional(),
    jobDescription: z
      .string()
      .meta({
        description:
          'The job description of the person working in a temporary capacity.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.jobDescription`',
      })
      .exactOptional(),
    serviceRequestor: z
      .string()
      .meta({
        description:
          'The name of the person requesting the temporary services.\n* Format: ASCII\n* Must not start with a space or be all spaces.\n* Must not be all zeros.\n* **additionalData key:** `enhancedSchemeData.requestName`',
      })
      .exactOptional(),
    startDate: z.iso
      .date()
      .meta({
        description:
          'The billing period start date.\n* Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd\n* **additionalData key:** `enhancedSchemeData.tempStartDate`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TemporaryServices' })

export type TemporaryServices = z.infer<typeof TemporaryServicesSchema>

export const EnhancedSchemeDataSchema = z
  .strictObject({
    airline: AirlineSchema.meta({
      description:
        '[Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings.',
    }).exactOptional(),
    carRental: CarRentalSchema.meta({
      description:
        '[Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings.',
    }).exactOptional(),
    healthcare: HealthcareSchema.meta({
      description:
        'Healthcare auto-substantiation amounts for FSA/HSA card transactions. The amounts are used to qualify for reduced interchange rates on healthcare-eligible cards.',
    }).exactOptional(),
    levelTwoThree: LevelTwoThreeSchema.meta({
      description:
        '[Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings.',
    }).exactOptional(),
    lodging: LodgingSchema.meta({
      description:
        '[Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings.',
    }).exactOptional(),
    temporaryServices: TemporaryServicesSchema.meta({
      description:
        '[Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings.',
    }).exactOptional(),
  })
  .meta({ ref: 'EnhancedSchemeData' })

export type EnhancedSchemeData = z.infer<typeof EnhancedSchemeDataSchema>

export const FundOriginSchema = z
  .strictObject({
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    shopperEmail: z
      .string()
      .meta({ description: 'The email address of the person funding the money.' })
      .exactOptional(),
    shopperName: NameSchema.meta({
      description: 'The name of the person funding the money.',
    }).exactOptional(),
    telephoneNumber: z
      .string()
      .meta({ description: 'The phone number of the person funding the money.' })
      .exactOptional(),
    walletIdentifier: z
      .string()
      .meta({ description: 'The unique identifier of the wallet where the funds are coming from.' })
      .exactOptional(),
  })
  .meta({ ref: 'FundOrigin' })

export type FundOrigin = z.infer<typeof FundOriginSchema>

export const SubMerchantSchema = z
  .strictObject({
    city: z
      .string()
      .meta({
        description:
          "The city of the sub-merchant's address.\n* Format: Alphanumeric\n* Maximum length: 13 characters",
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          "The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. \n* Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)\n* Fixed length: 3 characters",
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          "The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement  that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      })
      .exactOptional(),
    taxId: z
      .string()
      .meta({
        description:
          'The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubMerchant' })

export type SubMerchant = z.infer<typeof SubMerchantSchema>

export const FundRecipientSchema = z
  .strictObject({
    IBAN: z
      .string()
      .meta({
        description: 'The IBAN of the bank account where the funds are being transferred to.',
      })
      .exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    paymentMethod: CardDetailsSchema.meta({
      description: 'The payment method used by the shopper.',
    }).exactOptional(),
    shopperEmail: z
      .string()
      .meta({ description: 'The email address of the shopper.' })
      .exactOptional(),
    shopperName: NameSchema.meta({ description: 'The name of the shopper.' }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subMerchant: SubMerchantSchema.meta({
      description:
        "Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient.\nThe final merchant who will receive the money, also known as a [sub-merchant](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#submerchant).",
    }).exactOptional(),
    telephoneNumber: z
      .string()
      .meta({ description: 'The telephone number of the shopper.' })
      .exactOptional(),
    walletIdentifier: z
      .string()
      .meta({
        description:
          'The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier.',
      })
      .exactOptional(),
    walletOwnerTaxId: z
      .string()
      .meta({ description: 'The tax identifier of the person receiving the funds.' })
      .exactOptional(),
    walletPurpose: z
      .enum([
        'identifiedBoleto',
        'transferDifferentWallet',
        'transferOwnWallet',
        'transferSameWallet',
        'unidentifiedBoleto',
      ])
      .meta({ description: 'The purpose of a digital wallet transaction.' })
      .exactOptional(),
  })
  .meta({ ref: 'FundRecipient' })

export type FundRecipient = z.infer<typeof FundRecipientSchema>

export const LineItemSchema = z
  .strictObject({
    amountExcludingTax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      })
      .exactOptional(),
    amountIncludingTax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      })
      .exactOptional(),
    brand: z.string().meta({ description: 'Brand of the item.' }).exactOptional(),
    color: z.string().meta({ description: 'Color of the item.' }).exactOptional(),
    description: z
      .string()
      .max(10000)
      .meta({ description: 'Description of the line item.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the line item.' }).exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'Link to the picture of the purchased item.' })
      .exactOptional(),
    itemCategory: z
      .string()
      .meta({ description: 'Item category, used by the payment methods PayPal and Ratepay.' })
      .exactOptional(),
    manufacturer: z.string().meta({ description: 'Manufacturer of the item.' }).exactOptional(),
    marketplaceSellerId: z.string().meta({ description: 'Marketplace seller id.' }).exactOptional(),
    productUrl: z.string().meta({ description: 'Link to the purchased item.' }).exactOptional(),
    quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of items.' })
      .exactOptional(),
    receiverEmail: z
      .string()
      .meta({
        description:
          'Email associated with the given product in the basket (usually in electronic gift cards).',
      })
      .exactOptional(),
    returnShippingCompany: z
      .string()
      .meta({ description: 'Shipping company handling the return of the item.' })
      .exactOptional(),
    returnTrackingNumber: z
      .string()
      .meta({ description: 'Tracking number for the return of the item.' })
      .exactOptional(),
    returnTrackingUri: z
      .string()
      .meta({ description: 'Tracking URI for the return of the item.' })
      .exactOptional(),
    riskCategory: z
      .string()
      .meta({
        description:
          'An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules.',
      })
      .exactOptional(),
    shippingCompany: z
      .string()
      .meta({ description: 'Shipping company handling the delivery of the item.' })
      .exactOptional(),
    shippingMethod: z
      .string()
      .meta({ description: 'Shipping method used to deliver the item.' })
      .exactOptional(),
    size: z.string().meta({ description: 'Size of the item.' }).exactOptional(),
    sku: z.string().meta({ description: 'Stock keeping unit.' }).exactOptional(),
    taxAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units).',
      })
      .exactOptional(),
    taxPercentage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example:\n - **530** for 5.3% (five point three percent) \n - **2100** for 21% (twenty-one percent)',
      })
      .exactOptional(),
    trackingNumber: z
      .string()
      .meta({ description: 'Tracking number for the delivery of the item.' })
      .exactOptional(),
    trackingUri: z
      .string()
      .meta({ description: 'Tracking URI for the delivery of the item.' })
      .exactOptional(),
    upc: z.string().meta({ description: 'Universal Product Code.' }).exactOptional(),
  })
  .meta({ ref: 'LineItem' })

export type LineItem = z.infer<typeof LineItemSchema>

export const MandateSchema = z
  .strictObject({
    amount: z
      .string()
      .meta({ description: 'The billing amount (in minor units) of the recurring transactions.' }),
    amountRule: z
      .enum(['max', 'exact'])
      .meta({
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
      })
      .exactOptional(),
    billingAttemptsRule: z
      .enum(['on', 'before', 'after'])
      .meta({
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
      })
      .exactOptional(),
    billingDay: z
      .string()
      .meta({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      })
      .exactOptional(),
    count: z
      .string()
      .meta({
        description: 'The number of transactions that can be performed within the given frequency.',
      })
      .exactOptional(),
    endsAt: z.string().meta({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: z
      .enum([
        'adhoc',
        'daily',
        'weekly',
        'biWeekly',
        'monthly',
        'quarterly',
        'halfYearly',
        'yearly',
      ])
      .meta({
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      }),
    remarks: z
      .string()
      .meta({ description: 'The message shown by UPI to the shopper on the approval screen.' })
      .exactOptional(),
    startsAt: z
      .string()
      .meta({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Mandate' })

export type Mandate = z.infer<typeof MandateSchema>

export const ThreeDSecureDataSchema = z
  .strictObject({
    authenticationResponse: z
      .enum(['Y', 'N', 'U', 'A'])
      .meta({
        description:
          'In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter.\n\n',
      })
      .exactOptional(),
    cavv: z
      .string()
      .meta({
        description:
          'The cardholder authentication value (base64 encoded, 20 bytes in a decoded form).',
      })
      .exactOptional(),
    cavvAlgorithm: z
      .string()
      .meta({ description: 'The CAVV algorithm used. Include this only for 3D Secure 1.' })
      .exactOptional(),
    challengeCancel: z
      .enum(['01', '02', '03', '04', '05', '06', '07'])
      .meta({
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
      })
      .exactOptional(),
    directoryResponse: z
      .enum(['A', 'C', 'D', 'I', 'N', 'R', 'U', 'Y'])
      .meta({ description: 'In 3D Secure 2, this is the `transStatus` from the `ARes`.\n\n' })
      .exactOptional(),
    dsTransID: z
      .string()
      .meta({
        description:
          'Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction.',
      })
      .exactOptional(),
    eci: z.string().meta({ description: 'The electronic commerce indicator.' }).exactOptional(),
    riskScore: z
      .string()
      .meta({
        description:
          'Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations.',
      })
      .exactOptional(),
    threeDSVersion: z
      .string()
      .meta({ description: 'The version of the 3D Secure protocol.' })
      .exactOptional(),
    tokenAuthenticationVerificationValue: z
      .string()
      .meta({
        description:
          'Network token authentication verification value (TAVV). The network token cryptogram.',
      })
      .exactOptional(),
    transStatusReason: z
      .string()
      .meta({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      })
      .exactOptional(),
    xid: z
      .string()
      .meta({
        description:
          'Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDSecureData' })

export type ThreeDSecureData = z.infer<typeof ThreeDSecureDataSchema>

export const PlatformChargebackLogicSchema = z
  .strictObject({
    behavior: z
      .enum([
        'deductFromOneBalanceAccount',
        'deductAccordingToSplitRatio',
        'deductFromLiableAccount',
      ])
      .meta({
        description:
          'The method of handling the chargeback.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
      })
      .exactOptional(),
    costAllocationAccount: z
      .string()
      .meta({
        description:
          'The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account.',
      })
      .exactOptional(),
    targetAccount: z
      .string()
      .meta({
        description:
          'The unique identifier of the balance account against which the disputed amount is booked.\n\nRequired if `behavior` is **deductFromOneBalanceAccount**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PlatformChargebackLogic' })

export type PlatformChargebackLogic = z.infer<typeof PlatformChargebackLogicSchema>

export const RiskDataSchema = z
  .strictObject({
    clientData: z
      .string()
      .max(5000)
      .meta({
        description:
          'Contains client-side data, like the device fingerprint, cookies, and specific browser settings.',
      })
      .exactOptional(),
    customFields: z
      .record(z.string(), z.string())
      .meta({
        description: 'Any custom fields used as part of the input to configured risk rules.',
      })
      .exactOptional(),
    fraudOffset: z
      .int32()
      .meta({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      })
      .exactOptional(),
    profileReference: z
      .string()
      .meta({
        description:
          "The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'RiskData' })

export type RiskData = z.infer<typeof RiskDataSchema>

export const ShopperNameSchema = z
  .strictObject({
    firstName: z.string().max(80).meta({ description: 'The first name.' }),
    lastName: z.string().max(80).meta({ description: 'The last name.' }),
  })
  .meta({ ref: 'ShopperName' })

export type ShopperName = z.infer<typeof ShopperNameSchema>

export const ThirdPartyTokenRedundancyInfoSchema = z
  .strictObject({
    requestParameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`.',
      })
      .exactOptional(),
    requestTemplateCode: z
      .string()
      .meta({
        description:
          'Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests.',
      }),
  })
  .meta({ ref: 'ThirdPartyTokenRedundancyInfo' })

export type ThirdPartyTokenRedundancyInfo = z.infer<typeof ThirdPartyTokenRedundancyInfoSchema>

export const CreateCheckoutSessionRequestSchema = z
  .strictObject({
    accountInfo: AccountInfoSchema.meta({
      description:
        'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    additionalAmount: AmountSchema.meta({
      description:
        'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
    }).exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    allowedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The amount of the payment.' }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    authenticationData: AuthenticationDataSchema.meta({
      description: 'Configuration data for 3DS payments.',
    }).exactOptional(),
    billingAddress: BillingAddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    blockedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    channel: z
      .enum(['iOS', 'Android', 'Web'])
      .meta({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      })
      .exactOptional(),
    company: CompanySchema.meta({
      description: 'Information regarding the company.',
    }).exactOptional(),
    countryCode: z
      .string()
      .meta({ description: "The shopper's two-letter country code." })
      .exactOptional(),
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    deliveryAddress: DeliveryAddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    enableOneClick: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      })
      .exactOptional(),
    enablePayOut: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      })
      .exactOptional(),
    enableRecurring: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      })
      .exactOptional(),
    enhancedSchemeData: EnhancedSchemeDataSchema.meta({
      description:
        '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
    }).exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      })
      .exactOptional(),
    fundOrigin: FundOriginSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundRecipient: FundRecipientSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    installmentOptions: z
      .record(z.string(), CheckoutSessionInstallmentOptionSchema)
      .meta({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    mandate: MandateSchema.meta({
      description: 'The mandate details to initiate recurring transaction.',
    }).exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    merchantOrderReference: z
      .string()
      .meta({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      })
      .exactOptional(),
    mode: z
      .enum(['embedded', 'hosted'])
      .default('embedded')
      .meta({
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      })
      .exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    payable: z
      .boolean()
      .meta({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    recurringExpiry: z
      .string()
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    redirectFromIssuerMethod: z
      .string()
      .meta({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      })
      .exactOptional(),
    redirectToIssuerMethod: z
      .string()
      .meta({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      })
      .exactOptional(),
    reference: z.string().meta({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: z
      .string()
      .max(1024)
      .meta({
        description:
          'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      }),
    riskData: RiskDataSchema.meta({
      description: 'Any risk-related settings to apply to the payment.',
    }).exactOptional(),
    shopperConversionId: z
      .string()
      .max(256)
      .meta({
        description:
          "Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session.\n\nA unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.",
      })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: "The shopper's email address." }).exactOptional(),
    shopperIP: z
      .string()
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperName: ShopperNameSchema.meta({
      description:
        "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    showInstallmentAmount: z
      .boolean()
      .meta({ description: 'Set to true to show the payment amount per installment.' })
      .exactOptional(),
    showRemovePaymentMethodButton: z
      .boolean()
      .meta({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splitCardFundingSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    storeFiltrationMode: z
      .enum(['exclusive', 'inclusive', 'skipFilter'])
      .meta({
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
      })
      .exactOptional(),
    storePaymentMethod: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      })
      .exactOptional(),
    storePaymentMethodMode: z
      .enum(['askForConsent', 'disabled', 'enabled'])
      .meta({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    themeId: z
      .string()
      .meta({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      })
      .exactOptional(),
    thirdPartyTokenRedundancyInfo: ThirdPartyTokenRedundancyInfoSchema.meta({
      description:
        'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
    }).exactOptional(),
    threeDS2RequestData: CheckoutSessionThreeDS2RequestDataSchema.meta({
      description:
        'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
    }).exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
      })
      .exactOptional(),
    trustedShopper: z
      .boolean()
      .meta({ description: 'Set to true if the payment should be routed to a trusted MID.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCheckoutSessionRequest' })

export type CreateCheckoutSessionRequest = z.infer<typeof CreateCheckoutSessionRequestSchema>

export const CreateCheckoutSessionResponseSchema = z
  .strictObject({
    accountInfo: AccountInfoSchema.meta({
      description:
        'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    additionalAmount: AmountSchema.meta({
      description:
        'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
    }).exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    allowedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The amount of the payment.' }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    authenticationData: AuthenticationDataSchema.meta({
      description: 'Configuration data for 3DS payments.',
    }).exactOptional(),
    billingAddress: BillingAddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    blockedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    channel: z
      .enum(['iOS', 'Android', 'Web'])
      .meta({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* **iOS**\n* **Android**\n* **Web**',
      })
      .exactOptional(),
    company: CompanySchema.meta({
      description: 'Information regarding the company.',
    }).exactOptional(),
    countryCode: z
      .string()
      .meta({ description: "The shopper's two-letter country code." })
      .exactOptional(),
    dateOfBirth: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.",
      })
      .exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    deliveryAddress: DeliveryAddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    enableOneClick: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      })
      .exactOptional(),
    enablePayOut: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      })
      .exactOptional(),
    enableRecurring: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      })
      .exactOptional(),
    enhancedSchemeData: EnhancedSchemeDataSchema.meta({
      description:
        '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
    }).exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation.',
      }),
    fundOrigin: FundOriginSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundRecipient: FundRecipientSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    id: z.string().meta({ description: 'A unique identifier of the session.', readOnly: true }),
    installmentOptions: z
      .record(z.string(), CheckoutSessionInstallmentOptionSchema)
      .meta({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    mandate: MandateSchema.meta({
      description: 'The mandate details to initiate recurring transaction.',
    }).exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    merchantOrderReference: z
      .string()
      .meta({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle.\nThe same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied for all incoming authorisations.\n> We strongly recommend you send the `merchantOrderReference` value to benefit from linking payment requests when authorisation retries take place. In addition, we recommend you provide `retry.orderAttemptNumber`, `retry.chainAttemptNumber`, and `retry.skipRetry` values in `PaymentRequest.additionalData`.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request.\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      })
      .exactOptional(),
    mode: z
      .enum(['embedded', 'hosted'])
      .default('embedded')
      .meta({
        description:
          'Indicates the type of front end integration. Possible values:\n* **embedded** (default): Drop-in or Components integration\n* **hosted**: Hosted Checkout integration',
      })
      .exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    payable: z
      .boolean()
      .meta({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n\nIf not specified, this defaults to **true**.\n',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    recurringExpiry: z
      .string()
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    redirectFromIssuerMethod: z
      .string()
      .meta({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      })
      .exactOptional(),
    redirectToIssuerMethod: z
      .string()
      .meta({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      })
      .exactOptional(),
    reference: z.string().meta({ description: 'The reference to uniquely identify a payment.' }),
    returnUrl: z
      .string()
      .max(1024)
      .meta({
        description:
          'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      }),
    riskData: RiskDataSchema.meta({
      description: 'Any risk-related settings to apply to the payment.',
    }).exactOptional(),
    sessionData: z
      .string()
      .meta({ description: 'The payment session data you need to pass to your front end.' })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: "The shopper's email address." }).exactOptional(),
    shopperIP: z
      .string()
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperName: ShopperNameSchema.meta({
      description:
        "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    showInstallmentAmount: z
      .boolean()
      .meta({ description: 'Set to true to show the payment amount per installment.' })
      .exactOptional(),
    showRemovePaymentMethodButton: z
      .boolean()
      .meta({
        description:
          'Set to **true** to show a button that lets the shopper remove a stored payment method.',
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splitCardFundingSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    storeFiltrationMode: z
      .enum(['exclusive', 'inclusive', 'skipFilter'])
      .meta({
        description:
          "Specifies how payment methods should be filtered based on the 'store' parameter:\n  - 'exclusive': Only payment methods belonging to the specified 'store' are returned.\n  - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned.",
      })
      .exactOptional(),
    storePaymentMethod: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      })
      .exactOptional(),
    storePaymentMethodMode: z
      .enum(['askForConsent', 'disabled', 'enabled'])
      .meta({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    themeId: z
      .string()
      .meta({
        description:
          'Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area.',
      })
      .exactOptional(),
    thirdPartyTokenRedundancyInfo: ThirdPartyTokenRedundancyInfoSchema.meta({
      description:
        'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
    }).exactOptional(),
    threeDS2RequestData: CheckoutSessionThreeDS2RequestDataSchema.meta({
      description:
        'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments).',
    }).exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
      })
      .exactOptional(),
    trustedShopper: z
      .boolean()
      .meta({ description: 'Set to true if the payment should be routed to a trusted MID.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCheckoutSessionResponse' })

export type CreateCheckoutSessionResponse = z.infer<typeof CreateCheckoutSessionResponseSchema>

export const CreateOrderRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The total amount of the order.' }),
    expiresAt: z
      .string()
      .meta({
        description:
          'The date when the order should expire. If not provided, the default expiry duration is 1 day.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description: 'The merchant account identifier, with which you want to process the order.',
      }),
    reference: z.string().meta({ description: 'A custom reference identifying the order.' }),
  })
  .meta({ ref: 'CreateOrderRequest' })

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>

export const CreateOrderResponseSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The initial amount of the order.' }),
    expiresAt: z.string().meta({ description: 'The date that the order will expire.' }),
    fraudResult: FraudResultSchema.meta({
      description: 'The fraud result properties of the payment.',
    }).exactOptional(),
    orderData: z
      .string()
      .meta({
        description:
          'The encrypted data that will be used by merchant for adding payments to the order.',
      }),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference provided by merchant for creating the order.' })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      })
      .exactOptional(),
    remainingAmount: AmountSchema.meta({ description: 'The remaining amount in the order.' }),
    resultCode: z
      .literal('Success')
      .meta({
        description: 'The result of the order creation request.\n The value is always **Success**.',
      }),
  })
  .meta({ ref: 'CreateOrderResponse' })

export type CreateOrderResponse = z.infer<typeof CreateOrderResponseSchema>

export const DBaraiDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('dbarai').default('dbarai').meta({ description: '**dbarai**' }).exactOptional(),
  })
  .meta({ ref: 'DBaraiDetails' })

export type DBaraiDetails = z.infer<typeof DBaraiDetailsSchema>

export const DeliveryMethodSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The cost of this delivery method.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The name of the delivery method as shown to the shopper.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference of the delivery method.' })
      .exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time.',
      })
      .exactOptional(),
    type: z
      .literal('Shipping')
      .meta({ description: 'The type of the delivery method.' })
      .exactOptional(),
  })
  .meta({ ref: 'DeliveryMethod' })

export type DeliveryMethod = z.infer<typeof DeliveryMethodSchema>

export const DetailsRequestAuthenticationDataSchema = z
  .strictObject({
    authenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DetailsRequestAuthenticationData' })

export type DetailsRequestAuthenticationData = z.infer<
  typeof DetailsRequestAuthenticationDataSchema
>

export const DirectDebitAuDetailsSchema = z
  .strictObject({
    bankAccountNumber: z
      .string()
      .meta({ description: "The shopper's banking account number used to complete payment." })
      .exactOptional(),
    bankBranchCode: z
      .string()
      .meta({
        description:
          "The shopper's BSB (their bank's branch code) number used to complete payment.",
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    holderName: z.string().meta({ description: 'The name of the bank account holder.' }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('directdebit_AU')
      .default('directdebit_AU')
      .meta({ description: '**directdebit_AU**' })
      .exactOptional(),
  })
  .meta({ ref: 'DirectDebitAuDetails' })

export type DirectDebitAuDetails = z.infer<typeof DirectDebitAuDetailsSchema>

export const DokuDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    firstName: z.string().meta({ description: "The shopper's first name." }),
    lastName: z.string().meta({ description: "The shopper's last name." }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: "The shopper's email." }),
    type: z
      .enum([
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
      ])
      .meta({ description: '**doku**' }),
  })
  .meta({ ref: 'DokuDetails' })

export type DokuDetails = z.infer<typeof DokuDetailsSchema>

export const DonationSchema = z
  .strictObject({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      }),
    donationType: z
      .string()
      .meta({
        description:
          'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can select from.',
        deprecated: true,
      })
      .exactOptional(),
    maxRoundupAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types).\n\nPossible values:\n* **roundup**: a donation where the original transaction amount is rounded up as a donation.\n* **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select from.',
      }),
    values: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Donation' })

export type Donation = z.infer<typeof DonationSchema>

export const DonationCampaignSchema = z
  .strictObject({
    amounts: AmountsSchema.meta({
      description:
        'The object that contains the fixed donation amounts that the shopper can select from.',
    }).exactOptional(),
    bannerUrl: z
      .string()
      .meta({ description: 'The URL for the banner of the nonprofit or campaign.' })
      .exactOptional(),
    campaignName: z
      .string()
      .meta({ description: 'The name of the donation campaign..' })
      .exactOptional(),
    causeName: z.string().meta({ description: 'The cause of the nonprofit.' }).exactOptional(),
    donation: DonationSchema.meta({
      description: 'The object that contains the details of the donation.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique campaign ID of the donation campaign.' })
      .exactOptional(),
    logoUrl: z
      .string()
      .meta({ description: 'The URL for the logo of the nonprofit.' })
      .exactOptional(),
    nonprofitDescription: z
      .string()
      .meta({ description: 'The description of the nonprofit.' })
      .exactOptional(),
    nonprofitName: z
      .string()
      .meta({ description: 'The name of the nonprofit organization that receives the donation.' })
      .exactOptional(),
    nonprofitUrl: z
      .string()
      .meta({ description: 'The website URL of the nonprofit.' })
      .exactOptional(),
    termsAndConditionsUrl: z
      .string()
      .meta({
        description: 'The URL of the terms and conditions page of the nonprofit and the campaign.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DonationCampaign' })

export type DonationCampaign = z.infer<typeof DonationCampaignSchema>

export const DonationCampaignsRequestSchema = z
  .strictObject({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/).',
      }),
    label: z
      .string()
      .max(32)
      .meta({ description: 'The label that is assigned to the donation campaign.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale on the shopper interaction device.' })
      .exactOptional(),
    merchantAccount: z.string().meta({ description: 'Your merchant account identifier.' }),
    store: z
      .string()
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DonationCampaignsRequest' })

export type DonationCampaignsRequest = z.infer<typeof DonationCampaignsRequestSchema>

export const DonationCampaignsResponseSchema = z
  .strictObject({
    donationCampaigns: z
      .array(DonationCampaignSchema)
      .meta({ description: 'List of active donation campaigns for your merchant account.' })
      .exactOptional(),
  })
  .meta({ ref: 'DonationCampaignsResponse' })

export type DonationCampaignsResponse = z.infer<typeof DonationCampaignsResponseSchema>

export const GooglePayDonationsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    googlePayCardNetwork: z
      .string()
      .meta({ description: 'The selected payment card network. ' })
      .exactOptional(),
    googlePayToken: z
      .string()
      .max(10000)
      .meta({
        description:
          'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .literal('googlepay')
      .default('googlepay')
      .meta({ description: '**googlepay**, **paywithgoogle**' })
      .exactOptional(),
  })
  .meta({ ref: 'GooglePayDonations' })

export type GooglePayDonations = z.infer<typeof GooglePayDonationsSchema>

export const IdealDonationsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('ideal').default('ideal').meta({ description: '**ideal**' }).exactOptional(),
  })
  .meta({ ref: 'IdealDonations' })

export type IdealDonations = z.infer<typeof IdealDonationsSchema>

export const PayWithGoogleDonationsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    googlePayToken: z
      .string()
      .max(5000)
      .meta({
        description:
          'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .literal('paywithgoogle')
      .default('paywithgoogle')
      .meta({ description: '**paywithgoogle**' })
      .exactOptional(),
  })
  .meta({ ref: 'PayWithGoogleDonations' })

export type PayWithGoogleDonations = z.infer<typeof PayWithGoogleDonationsSchema>

export const SepaDirectDebitDonationsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('sepadirectdebit')
      .default('sepadirectdebit')
      .meta({ description: '**sepadirectdebit**' })
      .exactOptional(),
  })
  .meta({ ref: 'SepaDirectDebitDonations' })

export type SepaDirectDebitDonations = z.infer<typeof SepaDirectDebitDonationsSchema>

export const ThreeDS2RequestFieldsSchema = z
  .strictObject({
    acctInfo: AcctInfoSchema.meta({
      description:
        'Additional information about the cardholder’s account provided by the 3DS Requestor.',
    }).exactOptional(),
    acctType: z
      .enum(['01', '02', '03'])
      .meta({
        description:
          'Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values:\n* **01** — Not applicable\n* **02** — Credit\n* **03** — Debit',
      })
      .exactOptional(),
    acquirerBIN: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.',
      })
      .exactOptional(),
    acquirerMerchantID: z
      .string()
      .meta({
        description:
          "Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform.",
      })
      .exactOptional(),
    addrMatch: z
      .enum(['Y', 'N'])
      .meta({
        description:
          'Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values:\n* **Y** — Shipping Address matches Billing Address.\n* **N** — Shipping Address does not match Billing Address.',
      })
      .exactOptional(),
    authenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation.',
        deprecated: true,
      })
      .exactOptional(),
    challengeIndicator: z
      .enum(['noPreference', 'requestNoChallenge', 'requestChallenge', 'requestChallengeAsMandate'])
      .meta({
        description:
          'Possibility to specify a preference for receiving a challenge from the issuer.\nAllowed values:\n* `noPreference`\n* `requestNoChallenge`\n* `requestChallenge`\n* `requestChallengeAsMandate`\n',
        deprecated: true,
      })
      .exactOptional(),
    deviceRenderOptions: DeviceRenderOptionsSchema.meta({
      description:
        'Display options for the 3D Secure 2 SDK.\nOptional and only for `deviceChannel` **app**.',
    }).exactOptional(),
    homePhone: PhoneSchema.meta({
      description:
        "The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given `acquirerMerchantID` is registered at the scheme.',
      })
      .exactOptional(),
    merchantName: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization. Maximum length is 40 characters.\n> Optional for a [full 3D Secure 2 integration](https://docs.adyen.com/online-payments/3d-secure/native-3ds2/api-integration). Use this field if you are enrolled for 3D Secure 2 with us and want to override the merchant name already configured on your account.',
      })
      .exactOptional(),
    messageVersion: z
      .string()
      .meta({
        description: 'The `messageVersion` value indicating the 3D Secure 2 protocol version.',
      })
      .exactOptional(),
    mobilePhone: PhoneSchema.meta({
      description:
        "The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
    notificationURL: z
      .string()
      .meta({
        description:
          'URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**.',
      })
      .exactOptional(),
    payTokenInd: z
      .boolean()
      .meta({
        description:
          'Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS.',
      })
      .exactOptional(),
    paymentAuthenticationUseCase: z
      .string()
      .meta({
        description:
          'Indicates the type of payment for which an authentication is requested (message extension)',
      })
      .exactOptional(),
    purchaseInstalData: z
      .string()
      .min(1)
      .max(3)
      .meta({
        description:
          'Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters.',
      })
      .exactOptional(),
    recurringExpiry: z
      .string()
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Format: YYYYMMDD',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .max(4)
      .meta({
        description:
          'Indicates the minimum number of days between authorisations. Maximum length: 4 characters.',
      })
      .exactOptional(),
    sdkAppID: z
      .string()
      .meta({ description: 'The `sdkAppID` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    sdkEphemPubKey: SDKEphemPubKeySchema.meta({
      description: 'The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK.',
    }).exactOptional(),
    sdkMaxTimeout: z
      .int32()
      .default(60)
      .meta({
        description:
          'The maximum amount of time in minutes for the 3D Secure 2 authentication process.\nOptional and only for `deviceChannel` set to **app**. Defaults to **60** minutes.',
      })
      .exactOptional(),
    sdkReferenceNumber: z
      .string()
      .meta({ description: 'The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    sdkTransID: z
      .string()
      .meta({ description: 'The `sdkTransID` value as received from the 3D Secure 2 SDK.' })
      .exactOptional(),
    threeDSCompInd: z
      .string()
      .meta({ description: 'Completion indicator for the device fingerprinting.' })
      .exactOptional(),
    threeDSRequestorAuthenticationInd: z
      .string()
      .meta({ description: 'Indicates the type of Authentication request.' })
      .exactOptional(),
    threeDSRequestorAuthenticationInfo: ThreeDSRequestorAuthenticationInfoSchema.meta({
      description:
        'Information about how the 3DS Requestor authenticated the cardholder before or during the transaction',
    }).exactOptional(),
    threeDSRequestorChallengeInd: z
      .enum(['01', '02', '03', '04', '05', '06'])
      .meta({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      })
      .exactOptional(),
    threeDSRequestorID: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2.',
      })
      .exactOptional(),
    threeDSRequestorName: z
      .string()
      .meta({
        description:
          'Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2.',
      })
      .exactOptional(),
    threeDSRequestorPriorAuthenticationInfo: ThreeDSRequestorPriorAuthenticationInfoSchema.meta({
      description:
        'Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction.',
    }).exactOptional(),
    threeDSRequestorURL: z
      .string()
      .meta({
        description:
          'URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process.',
      })
      .exactOptional(),
    transType: z
      .enum(['01', '03', '10', '11', '28'])
      .meta({
        description:
          'Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values:\n* **01** — Goods/Service Purchase\n* **03** — Check Acceptance\n* **10** — Account Funding\n* **11** — Quasi-Cash Transaction\n* **28** — Prepaid Activation and Load',
      })
      .exactOptional(),
    transactionType: z
      .enum([
        'goodsOrServicePurchase',
        'checkAcceptance',
        'accountFunding',
        'quasiCashTransaction',
        'prepaidActivationAndLoad',
      ])
      .meta({ description: 'Identify the type of the transaction being authenticated.' })
      .exactOptional(),
    whiteListStatus: z
      .string()
      .meta({
        description:
          'The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0.',
      })
      .exactOptional(),
    workPhone: PhoneSchema.meta({
      description:
        "The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`, and did not send the shopper's phone number in `telephoneNumber`.",
    }).exactOptional(),
  })
  .meta({ ref: 'ThreeDS2RequestFields' })

export type ThreeDS2RequestFields = z.infer<typeof ThreeDS2RequestFieldsSchema>

export const DonationPaymentRequestSchema = z
  .strictObject({
    accountInfo: AccountInfoSchema.meta({
      description:
        'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    authenticationData: AuthenticationDataSchema.meta({
      description: 'Data for 3DS authentication.',
    }).exactOptional(),
    billingAddress: BillingAddressSchema.meta({
      description:
        'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
    }).exactOptional(),
    browserInfo: BrowserInfoSchema.meta({
      description:
        "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
    }).exactOptional(),
    channel: z
      .enum(['iOS', 'Android', 'Web'])
      .meta({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .max(100)
      .meta({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      })
      .exactOptional(),
    dateOfBirth: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    deliveryAddress: DeliveryAddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    deviceFingerprint: z
      .string()
      .max(5000)
      .meta({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      })
      .exactOptional(),
    donationAccount: z
      .string()
      .meta({ description: 'Donation account to which the transaction is credited.' })
      .exactOptional(),
    donationCampaignId: z
      .string()
      .meta({ description: 'The donation campaign ID received in the `/donationCampaigns` call.' })
      .exactOptional(),
    donationOriginalPspReference: z
      .string()
      .meta({
        description:
          'PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided.',
      })
      .exactOptional(),
    donationToken: z
      .string()
      .meta({ description: 'Donation token received in the `/payments` call.' })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    merchantRiskIndicator: MerchantRiskIndicatorSchema.meta({
      description:
        'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      })
      .exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    origin: z
      .string()
      .max(80)
      .meta({
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      })
      .exactOptional(),
    paymentMethod: z
      .xor([
        z.intersection(ApplePayDonationsSchema, z.object({ type: z.literal('applepay') })),
        z.intersection(
          CardDonationsSchema,
          z.object({ type: z.enum(['scheme', 'networkToken', 'card']) }),
        ),
        z.intersection(GooglePayDonationsSchema, z.object({ type: z.literal('googlepay') })),
        z.intersection(IdealDonationsSchema, z.object({ type: z.literal('ideal') })),
        z.intersection(
          PayWithGoogleDonationsSchema,
          z.object({ type: z.literal('paywithgoogle') }),
        ),
        z.intersection(
          SepaDirectDebitDonationsSchema,
          z.object({ type: z.literal('sepadirectdebit') }),
        ),
      ])
      .meta({
        description:
          'The type and required details of a payment method to use.\n\nWhen `donationToken` is provided, the payment method is derived from the token and this field becomes optional.\n\nIf you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using raw card details, you must explicitly provide the payment method details.',
      })
      .exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    redirectFromIssuerMethod: z
      .string()
      .meta({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      })
      .exactOptional(),
    redirectToIssuerMethod: z
      .string()
      .meta({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      }),
    returnUrl: z
      .string()
      .max(1024)
      .meta({
        description:
          'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      }),
    sessionValidity: z
      .string()
      .meta({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      })
      .exactOptional(),
    shopperEmail: z
      .string()
      .meta({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      })
      .exactOptional(),
    shopperIP: z
      .string()
      .max(1000)
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorization rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorization (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperName: ShopperNameSchema.meta({
      description: "The shopper's full name.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    threeDS2RequestData: ThreeDS2RequestFieldsSchema.meta({
      description:
        'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
    }).exactOptional(),
  })
  .meta({ ref: 'DonationPaymentRequest' })

export type DonationPaymentRequest = z.infer<typeof DonationPaymentRequestSchema>

export const OpiResponseSchema = z
  .strictObject({
    issuerId: z.string().meta({ description: 'The OPI issuer id.' }).exactOptional(),
    transToken: z.string().meta({ description: 'The OPI transaction token.' }).exactOptional(),
  })
  .meta({ ref: 'OpiResponse' })

export type OpiResponse = z.infer<typeof OpiResponseSchema>

export const ResponsePaymentMethodSchema = z
  .strictObject({
    brand: z
      .string()
      .meta({
        description:
          'The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The `paymentMethod.type` value used in the request.' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponsePaymentMethod' })

export type ResponsePaymentMethod = z.infer<typeof ResponsePaymentMethodSchema>

export const PaymentValidationsNameResultRawResponseSchema = z
  .strictObject({
    firstName: z
      .string()
      .meta({
        description:
          'The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa.',
      })
      .exactOptional(),
    fullName: z
      .string()
      .meta({
        description:
          'The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard',
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description:
          'The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa.',
      })
      .exactOptional(),
    middleName: z
      .string()
      .meta({
        description:
          'The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The raw name validation status value that Adyen received from the scheme. Only returned for Visa.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentValidationsNameResultRawResponse' })

export type PaymentValidationsNameResultRawResponse = z.infer<
  typeof PaymentValidationsNameResultRawResponseSchema
>

export const PaymentValidationsNameResultResponseSchema = z
  .strictObject({
    firstName: z
      .string()
      .meta({
        description:
          'Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      })
      .exactOptional(),
    fullName: z
      .string()
      .meta({
        description:
          'Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values:\n\n**match**, **partialMatch**, **noMatch** ',
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description:
          'Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      })
      .exactOptional(),
    middleName: z
      .string()
      .meta({
        description:
          'Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values:\n\n**match**, **partialMatch**, **noMatch**',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentValidationsNameResultResponse' })

export type PaymentValidationsNameResultResponse = z.infer<
  typeof PaymentValidationsNameResultResponseSchema
>

export const PaymentValidationsNameResponseSchema = z
  .strictObject({
    rawResponse: PaymentValidationsNameResultRawResponseSchema.meta({
      description: 'Contains the raw response(s) returned by the scheme for the name validation.',
    }).exactOptional(),
    result: PaymentValidationsNameResultResponseSchema.meta({
      description: 'Contains the scheme-agnostic match values returned by Adyen.',
    }).exactOptional(),
    status: z
      .enum(['notPerformed', 'notSupported', 'performed'])
      .meta({
        description:
          'Informs you if the name validation was performed. Possible values:\n\n**performed**, **notPerformed**, **notSupported**',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentValidationsNameResponse' })

export type PaymentValidationsNameResponse = z.infer<typeof PaymentValidationsNameResponseSchema>

export const PaymentValidationsResponseSchema = z
  .strictObject({
    name: PaymentValidationsNameResponseSchema.meta({
      description:
        'Object that contains the status and outcomes of the [name validation](https://docs.adyen.com/payment-methods/cards/name-validation).',
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentValidationsResponse' })

export type PaymentValidationsResponse = z.infer<typeof PaymentValidationsResponseSchema>

export const ThreeDS2ResponseDataSchema = z
  .strictObject({
    acsChallengeMandated: z.string().exactOptional(),
    acsOperatorID: z.string().exactOptional(),
    acsReferenceNumber: z.string().exactOptional(),
    acsSignedContent: z.string().exactOptional(),
    acsTransID: z.string().exactOptional(),
    acsURL: z.string().exactOptional(),
    authenticationType: z.string().exactOptional(),
    cardHolderInfo: z.string().exactOptional(),
    cavvAlgorithm: z.string().exactOptional(),
    challengeIndicator: z.string().exactOptional(),
    dsReferenceNumber: z.string().exactOptional(),
    dsTransID: z.string().exactOptional(),
    exemptionIndicator: z.string().exactOptional(),
    messageVersion: z.string().exactOptional(),
    riskScore: z.string().exactOptional(),
    sdkEphemPubKey: z.string().exactOptional(),
    threeDSServerTransID: z.string().exactOptional(),
    transStatus: z.string().exactOptional(),
    transStatusReason: z.string().exactOptional(),
  })
  .meta({ ref: 'ThreeDS2ResponseData' })

export type ThreeDS2ResponseData = z.infer<typeof ThreeDS2ResponseDataSchema>

export const ThreeDS2ResultSchema = z
  .strictObject({
    authenticationValue: z
      .string()
      .meta({
        description: 'The `authenticationValue` value as defined in the 3D Secure 2 specification.',
      })
      .exactOptional(),
    cavvAlgorithm: z
      .string()
      .meta({
        description:
          'The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations.',
      })
      .exactOptional(),
    challengeCancel: z
      .enum(['01', '02', '03', '04', '05', '06', '07'])
      .meta({
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata).',
      })
      .exactOptional(),
    dsTransID: z
      .string()
      .meta({ description: 'The `dsTransID` value as defined in the 3D Secure 2 specification.' })
      .exactOptional(),
    eci: z
      .string()
      .meta({ description: 'The `eci` value as defined in the 3D Secure 2 specification.' })
      .exactOptional(),
    exemptionIndicator: z
      .enum(['lowValue', 'secureCorporate', 'trustedBeneficiary', 'transactionRiskAnalysis'])
      .meta({
        description:
          'Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied.\nAllowed values:\n* `lowValue`\n* `secureCorporate`\n* `trustedBeneficiary`\n* `transactionRiskAnalysis`\n',
      })
      .exactOptional(),
    messageVersion: z
      .string()
      .meta({
        description: 'The `messageVersion` value as defined in the 3D Secure 2 specification.',
      })
      .exactOptional(),
    riskScore: z
      .string()
      .meta({ description: 'Risk score calculated by Cartes Bancaires Directory Server (DS).' })
      .exactOptional(),
    threeDSRequestorChallengeInd: z
      .enum(['01', '02', '03', '04', '05', '06'])
      .meta({
        description:
          'Indicates whether a challenge is requested for this transaction. Possible values:\n* **01** — No preference\n* **02** — No challenge requested\n* **03** — Challenge requested (3DS Requestor preference)\n* **04** — Challenge requested (Mandate)\n* **05** — No challenge (transactional risk analysis is already performed)\n* **06** — Data Only',
      })
      .exactOptional(),
    threeDSServerTransID: z
      .string()
      .meta({
        description:
          'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
      })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The `timestamp` value of the 3D Secure 2 authentication.' })
      .exactOptional(),
    transStatus: z
      .string()
      .meta({ description: 'The `transStatus` value as defined in the 3D Secure 2 specification.' })
      .exactOptional(),
    transStatusReason: z
      .string()
      .meta({
        description:
          'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
      })
      .exactOptional(),
    whiteListStatus: z
      .string()
      .meta({
        description: 'The `whiteListStatus` value as defined in the 3D Secure 2 specification.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDS2Result' })

export type ThreeDS2Result = z.infer<typeof ThreeDS2ResultSchema>

export const PaymentResponseSchema = z
  .strictObject({
    action: z
      .xor([
        z.intersection(CheckoutAwaitActionSchema, z.object({ type: z.literal('await') })),
        z.intersection(
          CheckoutBankTransferActionSchema,
          z.object({ type: z.literal('bankTransfer') }),
        ),
        z.intersection(
          CheckoutDelegatedAuthenticationActionSchema,
          z.object({ type: z.literal('delegatedAuthentication') }),
        ),
        z.intersection(
          CheckoutNativeRedirectActionSchema,
          z.object({ type: z.literal('nativeRedirect') }),
        ),
        z.intersection(CheckoutQrCodeActionSchema, z.object({ type: z.literal('qrCode') })),
        z.intersection(CheckoutRedirectActionSchema, z.object({ type: z.literal('redirect') })),
        z.intersection(
          CheckoutSDKActionSchema,
          z.object({ type: z.enum(['sdk', 'wechatpaySDK']) }),
        ),
        z.intersection(CheckoutThreeDS2ActionSchema, z.object({ type: z.literal('threeDS2') })),
        z.intersection(CheckoutVoucherActionSchema, z.object({ type: z.literal('voucher') })),
      ])
      .meta({ description: 'Action to be taken for completing the payment.' })
      .exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'Authorised amount in the transaction.',
    }).exactOptional(),
    donationToken: z
      .string()
      .meta({ description: 'Donation Token containing payment details for Adyen Giving.' })
      .exactOptional(),
    fraudResult: FraudResultSchema.meta({
      description: 'The fraud result properties of the payment.',
    }).exactOptional(),
    merchantReference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    opi: OpiResponseSchema.meta({
      description:
        'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
    }).exactOptional(),
    order: CheckoutOrderResponseSchema.meta({
      description:
        'Contains updated information regarding the order in case order information was provided in the request.',
    }).exactOptional(),
    paymentMethod: ResponsePaymentMethodSchema.meta({
      description:
        'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
    }).exactOptional(),
    paymentValidations: PaymentValidationsResponseSchema.meta({
      description:
        'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.\n\n> For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      })
      .exactOptional(),
    refusalReasonCode: z
      .string()
      .meta({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
      })
      .exactOptional(),
    resultCode: z
      .enum([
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
      ])
      .meta({
        description:
          "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
      })
      .exactOptional(),
    threeDS2ResponseData: ThreeDS2ResponseDataSchema.meta({
      description: 'Response of the 3D Secure 2 authentication.',
    }).exactOptional(),
    threeDS2Result: ThreeDS2ResultSchema.meta({
      description: 'Result of the 3D Secure 2 authentication.',
    }).exactOptional(),
    threeDSPaymentData: z
      .string()
      .meta({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentResponse' })

export type PaymentResponse = z.infer<typeof PaymentResponseSchema>

export const DonationPaymentResponseSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'Authorised amount in the transaction.',
    }).exactOptional(),
    donationAccount: z
      .string()
      .meta({
        description:
          'The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding).',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Your unique resource identifier.' }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      })
      .exactOptional(),
    payment: PaymentResponseSchema.meta({
      description: 'Action to be taken for completing the payment.',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens ("-"). Maximum length: 80 characters.',
      })
      .exactOptional(),
    status: z
      .enum(['completed', 'pending', 'refused'])
      .meta({
        description:
          'The status of the donation transaction.\n\nPossible values:\n* **completed**\n* **pending**\n* **refused**',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DonationPaymentResponse' })

export type DonationPaymentResponse = z.infer<typeof DonationPaymentResponseSchema>

export const DragonpayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description:
          "The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it.",
      }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: 'The shopper’s email address.' }).exactOptional(),
    type: z
      .enum([
        'dragonpay_ebanking',
        'dragonpay_otc_banking',
        'dragonpay_otc_non_banking',
        'dragonpay_otc_philippines',
      ])
      .meta({ description: '**dragonpay**' }),
  })
  .meta({ ref: 'DragonpayDetails' })

export type DragonpayDetails = z.infer<typeof DragonpayDetailsSchema>

export const EBankingFinlandDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: "The Ebanking Finland issuer value of the shopper's selected bank." })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z.literal('ebanking_FI').default('ebanking_FI').meta({ description: '**ebanking_FI**' }),
  })
  .meta({ ref: 'EBankingFinlandDetails' })

export type EBankingFinlandDetails = z.infer<typeof EBankingFinlandDetailsSchema>

export const EcontextVoucherDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    firstName: z.string().meta({ description: "The shopper's first name." }),
    lastName: z.string().meta({ description: "The shopper's last name." }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: "The shopper's email." }),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted.",
      }),
    type: z
      .enum([
        'econtext_seven_eleven',
        'econtext_online',
        'econtext',
        'econtext_stores',
        'econtext_atm',
      ])
      .meta({ description: '**econtextvoucher**' }),
  })
  .meta({ ref: 'EcontextVoucherDetails' })

export type EcontextVoucherDetails = z.infer<typeof EcontextVoucherDetailsSchema>

export const EftDetailsSchema = z
  .strictObject({
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankCode: z.string().meta({ description: 'The financial institution code.' }).exactOptional(),
    bankLocationId: z
      .string()
      .meta({ description: 'The bank routing number of the account.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('eft_directdebit_CA')
      .default('eft_directdebit_CA')
      .meta({ description: '**eft**' })
      .exactOptional(),
  })
  .meta({ ref: 'EftDetails' })

export type EftDetails = z.infer<typeof EftDetailsSchema>

export const ExternalTokenDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    holderName: z
      .string()
      .max(15000)
      .meta({ description: 'The name of the card holder.' })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    storeClickToPayProfile: z
      .boolean()
      .meta({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({ description: 'Identifier used to fetch the token from the external service' }),
    subtype: z
      .literal('hilton')
      .meta({
        description:
          'The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature.',
      }),
    type: z
      .literal('externalToken')
      .default('externalToken')
      .meta({ description: 'The type of token. Allowed value: **externalToken**.' }),
  })
  .meta({ ref: 'ExternalTokenDetails' })

export type ExternalTokenDetails = z.infer<typeof ExternalTokenDetailsSchema>

export const FastlaneDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fastlaneData: z.string().meta({ description: 'The encoded fastlane data blob' }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('fastlane').default('fastlane').meta({ description: '**fastlane**' }),
  })
  .meta({ ref: 'FastlaneDetails' })

export type FastlaneDetails = z.infer<typeof FastlaneDetailsSchema>

export const GenericIssuerPaymentMethodDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z.string().meta({ description: "The issuer id of the shopper's selected bank." }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum(['onlineBanking_PL', 'eps', 'onlineBanking_SK', 'onlineBanking_CZ', 'onlinebanking_IN'])
      .meta({ description: '**genericissuer**' }),
  })
  .meta({ ref: 'GenericIssuerPaymentMethodDetails' })

export type GenericIssuerPaymentMethodDetails = z.infer<
  typeof GenericIssuerPaymentMethodDetailsSchema
>

export const GooglePayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    googlePayCardNetwork: z
      .string()
      .meta({ description: 'The selected payment card network. ' })
      .exactOptional(),
    googlePayToken: z
      .string()
      .max(10000)
      .meta({
        description:
          'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .literal('googlepay')
      .default('googlepay')
      .meta({ description: '**googlepay**, **paywithgoogle**' })
      .exactOptional(),
  })
  .meta({ ref: 'GooglePayDetails' })

export type GooglePayDetails = z.infer<typeof GooglePayDetailsSchema>

export const IdealDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description:
          "The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it.",
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('ideal').default('ideal').meta({ description: '**ideal**' }).exactOptional(),
  })
  .meta({ ref: 'IdealDetails' })

export type IdealDetails = z.infer<typeof IdealDetailsSchema>

export const ItemSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The value to provide in the result.' }).exactOptional(),
    name: z.string().meta({ description: 'The display name.' }).exactOptional(),
  })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const SubInputDetailSchema = z
  .strictObject({
    configuration: z
      .record(z.string(), z.string())
      .meta({ description: 'Configuration parameters for the required input.' })
      .exactOptional(),
    items: z
      .array(ItemSchema)
      .meta({ description: 'In case of a select, the items to choose from.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The value to provide in the result.' }).exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'True if this input is optional to provide.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the required input.' }).exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value can be pre-filled, if available.' })
      .exactOptional(),
  })
  .meta({ ref: 'SubInputDetail' })

export type SubInputDetail = z.infer<typeof SubInputDetailSchema>

export const InputDetailSchema = z
  .strictObject({
    configuration: z
      .record(z.string(), z.string())
      .meta({ description: 'Configuration parameters for the required input.' })
      .exactOptional(),
    details: z
      .array(SubInputDetailSchema)
      .meta({ description: 'Input details can also be provided recursively.' })
      .exactOptional(),
    inputDetails: z
      .array(SubInputDetailSchema)
      .meta({
        description: 'Input details can also be provided recursively (deprecated).',
        deprecated: true,
      })
      .exactOptional(),
    itemSearchUrl: z
      .string()
      .meta({ description: 'In case of a select, the URL from which to query the items.' })
      .exactOptional(),
    items: z
      .array(ItemSchema)
      .meta({ description: 'In case of a select, the items to choose from.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The value to provide in the result.' }).exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'True if this input value is optional.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the required input.' }).exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value can be pre-filled, if available.' })
      .exactOptional(),
  })
  .meta({ ref: 'InputDetail' })

export type InputDetail = z.infer<typeof InputDetailSchema>

export const InstallmentOptionSchema = z
  .strictObject({
    maxValue: z
      .int32()
      .meta({ description: 'The maximum number of installments offered for this payment method.' })
      .exactOptional(),
    plans: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Defines the type of installment plan. If not set, defaults to **regular**.\n\nPossible values:\n* **regular**\n* **revolving**',
      })
      .exactOptional(),
    preselectedValue: z
      .int32()
      .meta({ description: 'Preselected number of installments offered for this payment method.' })
      .exactOptional(),
    values: z
      .array(z.int32())
      .meta({
        description:
          'An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallmentOption' })

export type InstallmentOption = z.infer<typeof InstallmentOptionSchema>

export const KlarnaDetailsSchema = z
  .strictObject({
    billingAddress: z
      .string()
      .meta({ description: 'The address where to send the invoice.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deliveryAddress: z
      .string()
      .meta({ description: 'The address where the goods should be delivered.' })
      .exactOptional(),
    merchantData: z
      .string()
      .max(10240)
      .meta({
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization.',
      })
      .exactOptional(),
    personalDetails: z
      .string()
      .meta({ description: 'Shopper name, date of birth, phone number, and email address.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z.string().meta({ description: 'The type of flow to initiate.' }).exactOptional(),
    type: z
      .enum([
        'klarna',
        'klarnapayments',
        'klarnapayments_account',
        'klarnapayments_b2b',
        'klarna_paynow',
        'klarna_account',
        'klarna_b2b',
      ])
      .default('klarna')
      .meta({ description: '**klarna**' }),
  })
  .meta({ ref: 'KlarnaDetails' })

export type KlarnaDetails = z.infer<typeof KlarnaDetailsSchema>

export const KlarnaNetworkDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    klarnaNetworkData: z
      .string()
      .max(10240)
      .meta({
        description:
          'A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna.',
      })
      .exactOptional(),
    klarnaNetworkPaymentAccountId: z
      .string()
      .max(256)
      .meta({
        description:
          'The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided.',
      })
      .exactOptional(),
    klarnaNetworkSessionToken: z
      .string()
      .max(10240)
      .meta({
        description: 'The token obtained from the Klarna SDK during an Express Checkout flow.',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z
      .enum(['redirect', 'sdk'])
      .meta({ description: 'The type of flow to initiate. Defaults to redirect when omitted.' })
      .exactOptional(),
    type: z
      .literal('klarna_network')
      .default('klarna_network')
      .meta({ description: '**klarna_network**' }),
  })
  .meta({ ref: 'KlarnaNetworkDetails' })

export type KlarnaNetworkDetails = z.infer<typeof KlarnaNetworkDetailsSchema>

export const TokenMandateSchema = z
  .strictObject({
    accountIdType: z
      .string()
      .meta({ description: 'The type of account identifier for the masked account number.' })
      .exactOptional(),
    amount: z
      .string()
      .meta({ description: 'The billing amount (in minor units) of the recurring transactions.' }),
    amountRule: z
      .enum(['max', 'exact'])
      .meta({
        description:
          'The limitation rule of the billing amount.\n\nPossible values:\n * **max**: The transaction amount can not exceed the `amount`.\n\n * **exact**: The transaction amount should be the same as the `amount`.\n\n',
      })
      .exactOptional(),
    billingAttemptsRule: z
      .enum(['on', 'before', 'after'])
      .meta({
        description:
          'The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date.\n\nPossible values:\n\n * **on**: On a specific date.\n\n * **before**:  Before and on a specific date.\n\n * **after**: On and after a specific date.\n\n',
      })
      .exactOptional(),
    billingDay: z
      .string()
      .meta({
        description:
          'The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date.\n\nPossible values: 1-31 based on the `frequency`.',
      })
      .exactOptional(),
    count: z
      .string()
      .meta({
        description: 'The number of transactions that can be performed within the given frequency.',
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    endsAt: z.string().meta({ description: 'End date of the billing plan, in YYYY-MM-DD format.' }),
    frequency: z
      .enum([
        'adhoc',
        'daily',
        'weekly',
        'biWeekly',
        'monthly',
        'quarterly',
        'halfYearly',
        'yearly',
      ])
      .meta({
        description:
          'The frequency with which a shopper should be charged.\n\nPossible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
      }),
    mandateId: z.string().meta({ description: 'The unique identifier of the mandate.' }),
    maskedAccountId: z
      .string()
      .meta({ description: 'The masked account number associated with the mandate.' })
      .exactOptional(),
    minAmount: z
      .string()
      .meta({
        description:
          'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
      })
      .exactOptional(),
    previousMandateId: z
      .string()
      .meta({
        description:
          'The previous value of the `mandateId`, if the scheme has replaced it.\n\nFor UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before the move.',
      })
      .exactOptional(),
    providerId: z
      .string()
      .meta({ description: 'The provider-specific identifier for this mandate.' }),
    purposeCode: z
      .string()
      .meta({
        description:
          'The purpose code the mandate is registered with at the scheme.\n\nPossible values for UPI mandates:\n\n * **14**: The mandate can only be debited by the payment provider that registered it.\n\n * **AZ**: The mandate can be debited by any payment provider.\n\n',
      })
      .exactOptional(),
    recurringAmount: z
      .string()
      .meta({
        description:
          'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
      })
      .exactOptional(),
    recurringStatement: z
      .string()
      .max(35)
      .meta({
        description:
          "The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      })
      .exactOptional(),
    remarks: z
      .string()
      .meta({ description: 'Additional remarks or notes about the mandate.' })
      .exactOptional(),
    retryPolicy: z
      .enum(['true', 'false'])
      .meta({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      })
      .exactOptional(),
    startsAt: z
      .string()
      .meta({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the mandate. Examples : active, revoked, completed, expired',
      }),
    txVariant: z.string().meta({ description: 'The transaction variant used for this mandate.' }),
  })
  .meta({ ref: 'TokenMandate' })

export type TokenMandate = z.infer<typeof TokenMandateSchema>

export const StoredPaymentMethodResourceSchema = z
  .strictObject({
    alias: z
      .string()
      .meta({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      })
      .exactOptional(),
    aliasType: z
      .string()
      .meta({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      })
      .exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The billing address associated with the stored payment method.',
    }).exactOptional(),
    brand: z.string().meta({ description: 'The brand of the card.' }).exactOptional(),
    cardBin: z
      .string()
      .meta({ description: 'The bank identification number (BIN) of the card.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the recurring details were created.' })
      .exactOptional(),
    expiryMonth: z.string().meta({ description: 'The month the card expires.' }).exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      })
      .exactOptional(),
    externalResponseCode: z
      .string()
      .meta({
        description:
          'The response code returned by an external system (for example after a provisioning operation).',
      })
      .exactOptional(),
    externalTokenReference: z
      .string()
      .meta({
        description:
          'The token reference of a linked token in an external system (for example a network token reference).',
      })
      .exactOptional(),
    firstPspReference: z
      .string()
      .meta({
        description: 'The PSP reference of the first payment that created this recurring detail.',
      })
      .exactOptional(),
    holderName: z.string().meta({ description: 'The unique payment method code.' }).exactOptional(),
    iban: z.string().meta({ description: 'The IBAN of the bank account.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier of this stored payment method.' })
      .exactOptional(),
    issuerName: z
      .string()
      .meta({ description: 'The name of the issuer of token or card.' })
      .exactOptional(),
    lastFour: z.string().meta({ description: 'The last four digits of the PAN.' }).exactOptional(),
    mandate: TokenMandateSchema.meta({
      description: 'Mandate details for the stored payment method.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the stored payment method.' })
      .exactOptional(),
    networkTxReference: z
      .string()
      .meta({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      })
      .exactOptional(),
    opi: OpiResponseSchema.meta({
      description:
        'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
    }).exactOptional(),
    ownerName: z
      .string()
      .meta({ description: 'The name of the bank account holder.' })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: 'The shopper’s email address.' }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    supportedRecurringProcessingModels: z
      .array(z.string())
      .meta({
        description:
          "Defines a recurring payment type.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.",
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of payment method.' }).exactOptional(),
  })
  .meta({ ref: 'StoredPaymentMethodResource' })

export type StoredPaymentMethodResource = z.infer<typeof StoredPaymentMethodResourceSchema>

export const ListStoredPaymentMethodsResponseSchema = z
  .strictObject({
    merchantAccount: z.string().meta({ description: 'Your merchant account.' }).exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      })
      .exactOptional(),
    storedPaymentMethods: z
      .array(StoredPaymentMethodResourceSchema)
      .meta({ description: 'List of all stored payment methods.' })
      .exactOptional(),
  })
  .meta({ ref: 'ListStoredPaymentMethodsResponse' })

export type ListStoredPaymentMethodsResponse = z.infer<
  typeof ListStoredPaymentMethodsResponseSchema
>

export const MasterpassDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    masterpassTransactionId: z.string().meta({ description: 'The Masterpass transaction ID.' }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('masterpass')
      .default('masterpass')
      .meta({ description: '**masterpass**' })
      .exactOptional(),
  })
  .meta({ ref: 'MasterpassDetails' })

export type MasterpassDetails = z.infer<typeof MasterpassDetailsSchema>

export const MbwayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: '' }),
    telephoneNumber: z.string().meta({ description: '' }),
    type: z.literal('mbway').default('mbway').meta({ description: '**mbway**' }).exactOptional(),
  })
  .meta({ ref: 'MbwayDetails' })

export type MbwayDetails = z.infer<typeof MbwayDetailsSchema>

export const MobilePayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('mobilepay')
      .default('mobilepay')
      .meta({ description: '**mobilepay**' })
      .exactOptional(),
  })
  .meta({ ref: 'MobilePayDetails' })

export type MobilePayDetails = z.infer<typeof MobilePayDetailsSchema>

export const MolPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description:
          "The shopper's bank. Specify this with the issuer value that corresponds to this bank.",
      }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .enum(['molpay_ebanking_fpx_MY', 'molpay_ebanking_TH'])
      .meta({ description: '**molpay**' }),
  })
  .meta({ ref: 'MolPayDetails' })

export type MolPayDetails = z.infer<typeof MolPayDetailsSchema>

export const OpenInvoiceDetailsSchema = z
  .strictObject({
    billingAddress: z
      .string()
      .meta({ description: 'The address where to send the invoice.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deliveryAddress: z
      .string()
      .meta({ description: 'The address where the goods should be delivered.' })
      .exactOptional(),
    personalDetails: z
      .string()
      .meta({ description: 'Shopper name, date of birth, phone number, and email address.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum(['openinvoice', 'afterpay_directdebit', 'atome_pos'])
      .default('openinvoice')
      .meta({ description: '**openinvoice**' })
      .exactOptional(),
  })
  .meta({ ref: 'OpenInvoiceDetails' })

export type OpenInvoiceDetails = z.infer<typeof OpenInvoiceDetailsSchema>

export const OpiRequestSchema = z
  .strictObject({
    includeIssuerId: z
      .boolean()
      .meta({ description: 'When set to true, includes the OPI issuer ID in the response.' })
      .exactOptional(),
    includeTransToken: z
      .boolean()
      .meta({
        description:
          'When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OpiRequest' })

export type OpiRequest = z.infer<typeof OpiRequestSchema>

export const PayByBankAISDirectDebitDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('paybybank_AIS_DD')
      .default('paybybank_AIS_DD')
      .meta({ description: '**paybybank_AIS_DD**' }),
  })
  .meta({ ref: 'PayByBankAISDirectDebitDetails' })

export type PayByBankAISDirectDebitDetails = z.infer<typeof PayByBankAISDirectDebitDetailsSchema>

export const PayByBankCADirectDebitDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('paybybank_ca')
      .default('paybybank_ca')
      .meta({ description: 'The type of payment method' }),
  })
  .meta({ ref: 'PayByBankCADirectDebitDetails' })

export type PayByBankCADirectDebitDetails = z.infer<typeof PayByBankCADirectDebitDetailsSchema>

export const PayByBankDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: "The PayByBank issuer value of the shopper's selected bank." })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z.literal('paybybank').default('paybybank').meta({ description: '**paybybank**' }),
  })
  .meta({ ref: 'PayByBankDetails' })

export type PayByBankDetails = z.infer<typeof PayByBankDetailsSchema>

export const PayPalDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    orderID: z
      .string()
      .meta({ description: 'The unique ID associated with the order.' })
      .exactOptional(),
    payeePreferred: z
      .string()
      .meta({ description: 'IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED' })
      .exactOptional(),
    payerID: z
      .string()
      .meta({ description: 'The unique ID associated with the payer.' })
      .exactOptional(),
    payerSelected: z.string().meta({ description: 'PAYPAL or PAYPAL_CREDIT' }).exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z
      .enum(['express', 'redirect', 'sdk'])
      .meta({ description: 'The type of flow to initiate.' })
      .exactOptional(),
    type: z.literal('paypal').default('paypal').meta({ description: '**paypal**' }),
  })
  .meta({ ref: 'PayPalDetails' })

export type PayPalDetails = z.infer<typeof PayPalDetailsSchema>

export const PayPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('paypay').default('paypay').meta({ description: '**paypay**' }).exactOptional(),
  })
  .meta({ ref: 'PayPayDetails' })

export type PayPayDetails = z.infer<typeof PayPayDetailsSchema>

export const PayToDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperAccountIdentifier: z
      .string()
      .meta({
        description: "The shopper's banking details or payId reference, used to complete payment.",
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('payto').default('payto').meta({ description: '**payto**' }).exactOptional(),
  })
  .meta({ ref: 'PayToDetails' })

export type PayToDetails = z.infer<typeof PayToDetailsSchema>

export const PayUUpiDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('payu_IN_upi').default('payu_IN_upi').meta({ description: '**payu_IN_upi**' }),
    virtualPaymentAddress: z
      .string()
      .meta({ description: 'The virtual payment address for UPI.' })
      .exactOptional(),
  })
  .meta({ ref: 'PayUUpiDetails' })

export type PayUUpiDetails = z.infer<typeof PayUUpiDetailsSchema>

export const PayWithGoogleDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    googlePayToken: z
      .string()
      .max(5000)
      .meta({
        description:
          'The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response.',
      }),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    threeDS2SdkVersion: z
      .string()
      .max(12)
      .meta({
        description: 'Required for mobile integrations. Version of the 3D Secure 2 mobile SDK.',
      })
      .exactOptional(),
    type: z
      .literal('paywithgoogle')
      .default('paywithgoogle')
      .meta({ description: '**paywithgoogle**' })
      .exactOptional(),
  })
  .meta({ ref: 'PayWithGoogleDetails' })

export type PayWithGoogleDetails = z.infer<typeof PayWithGoogleDetailsSchema>

export const PaymentSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description: 'Authorised amount in the transaction.',
    }).exactOptional(),
    paymentMethod: ResponsePaymentMethodSchema.meta({
      description:
        'Only returned for `resultCode`: **Authorised**. \nDetails about the payment method used in the transaction.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request.",
      })
      .exactOptional(),
    resultCode: z
      .enum(['Authorised', 'Received', 'Pending'])
      .meta({
        description:
          'The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Received** – Indicates the payment request was successfully received by Adyen, and will be processed. This is the initial state for all payments.\n* **Pending** – The payment order was successfully received but the final status of the payment is not available yet. This is common for payment methods with an asynchronous flow.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const PaymentAmountUpdateRequestSchema = z
  .strictObject({
    adjustAuthType: z
      .enum(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction'])
      .meta({
        description:
          'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
      })
      .exactOptional(),
    adjustAuthorisationData: z
      .string()
      .meta({
        description:
          'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The updated amount. The `currency` must match the currency used in authorisation.',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    industryUsage: z
      .enum(['delayedCharge', 'installment', 'noShow'])
      .meta({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the amount update request. Maximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAmountUpdateRequest' })

export type PaymentAmountUpdateRequest = z.infer<typeof PaymentAmountUpdateRequestSchema>

export const PaymentAmountUpdateResponseSchema = z
  .strictObject({
    adjustAuthorisationData: z
      .string()
      .meta({
        description:
          'The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The updated amount.' }),
    industryUsage: z
      .enum(['delayedCharge', 'installment', 'noShow'])
      .meta({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentPspReference: z
      .string()
      .meta({
        description:
          'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. ',
      }),
    pspReference: z
      .string()
      .meta({
        description: "Adyen's 16-character reference associated with the amount update request.",
      }),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the amount update request. Maximum length: 80 characters.',
      }),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
      })
      .exactOptional(),
    status: z
      .enum(['authorised', 'received', 'refused'])
      .meta({
        description:
          'The status of your request. \n\nIf you included `adjustAuthorisationData` in your request, possible values are the following: \n\n* **authorised** \n\n* **refused** \n\nOtherwise, the value is **received**.',
      }),
  })
  .meta({ ref: 'PaymentAmountUpdateResponse' })

export type PaymentAmountUpdateResponse = z.infer<typeof PaymentAmountUpdateResponseSchema>

export const PaymentCancelRequestSchema = z
  .strictObject({
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentCancelRequest' })

export type PaymentCancelRequest = z.infer<typeof PaymentCancelRequestSchema>

export const PaymentCancelResponseSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentPspReference: z
      .string()
      .meta({
        description:
          'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. ',
      }),
    pspReference: z
      .string()
      .meta({ description: "Adyen's 16-character reference associated with the cancel request." }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the cancel request.' })
      .exactOptional(),
    status: z
      .literal('received')
      .meta({
        description: 'The status of your request. This will always have the value **received**.',
      }),
  })
  .meta({ ref: 'PaymentCancelResponse' })

export type PaymentCancelResponse = z.infer<typeof PaymentCancelResponseSchema>

export const SubMerchantInfoSchema = z
  .strictObject({
    address: BillingAddressSchema.meta({
      description:
        "Required for transactions performed by registered payment facilitators. The sub-merchant's address.\n",
    }).exactOptional(),
    amount: AmountSchema.meta({
      description:
        "Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops.",
    }).exactOptional(),
    email: z
      .string()
      .max(320)
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account.",
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. \n* Format: Alphanumeric\n* Maximum length: 15 characters',
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). \n* Format: Numeric\n* Fixed length: 4 digits",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\nException: for acquirers in Brazil, this value does not overwrite the shopper statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .max(20)
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account.",
      })
      .exactOptional(),
    registeredSince: z.string().exactOptional(),
    taxId: z
      .string()
      .meta({
        description:
          'Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant.\n* Format: Numeric\n* Fixed length: 11 digits for the CPF or 14 digits for the CNPJ',
      })
      .exactOptional(),
    url: z
      .string()
      .max(320)
      .meta({
        description:
          "Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubMerchantInfo' })

export type SubMerchantInfo = z.infer<typeof SubMerchantInfoSchema>

export const PaymentCaptureRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description:
        'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    enhancedSchemeData: EnhancedSchemeDataSchema.meta({
      description:
        'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
    }).exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the capture request. Maximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      })
      .exactOptional(),
    subMerchants: z
      .array(SubMerchantInfoSchema)
      .meta({ description: 'A List of sub-merchants.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentCaptureRequest' })

export type PaymentCaptureRequest = z.infer<typeof PaymentCaptureRequestSchema>

export const PaymentCaptureResponseSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The captured amount.' }),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentPspReference: z
      .string()
      .meta({
        description:
          'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. ',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: "Adyen's 16-character reference associated with the capture request." }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the capture request.' })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      })
      .exactOptional(),
    status: z
      .literal('received')
      .meta({
        description: 'The status of your request. This will always have the value **received**.',
      }),
    subMerchants: z
      .array(SubMerchantInfoSchema)
      .meta({ description: 'List of sub-merchants.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentCaptureResponse' })

export type PaymentCaptureResponse = z.infer<typeof PaymentCaptureResponseSchema>

export const PaymentCompletionDetailsSchema = z
  .strictObject({
    MD: z
      .string()
      .max(20000)
      .meta({ description: 'A payment session identifier returned by the card issuer.' })
      .exactOptional(),
    PaReq: z
      .string()
      .max(20000)
      .meta({ description: '(3D) Payment Authentication Request data for the card issuer.' })
      .exactOptional(),
    PaRes: z
      .string()
      .max(20000)
      .meta({ description: '(3D) Payment Authentication Response data by the card issuer.' })
      .exactOptional(),
    authorization_token: z.string().exactOptional(),
    billingToken: z
      .string()
      .meta({ description: 'PayPal-generated token for recurring payments.' })
      .exactOptional(),
    'cupsecureplus.smscode': z
      .string()
      .meta({ description: 'The SMS verification code collected from the shopper.' })
      .exactOptional(),
    facilitatorAccessToken: z
      .string()
      .meta({ description: 'PayPal-generated third party access token.' })
      .exactOptional(),
    oneTimePasscode: z
      .string()
      .meta({
        description:
          'A random number sent to the mobile phone number of the shopper to verify the payment.',
      })
      .exactOptional(),
    orderID: z.string().meta({ description: 'PayPal-assigned ID for the order.' }).exactOptional(),
    payerID: z
      .string()
      .meta({ description: 'PayPal-assigned ID for the payer (shopper).' })
      .exactOptional(),
    payload: z
      .string()
      .max(20000)
      .meta({ description: 'Payload appended to the `returnURL` as a result of the redirect.' })
      .exactOptional(),
    paymentID: z
      .string()
      .meta({ description: 'PayPal-generated ID for the payment.' })
      .exactOptional(),
    paymentStatus: z
      .string()
      .meta({
        description:
          'Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`.',
      })
      .exactOptional(),
    redirectResult: z
      .string()
      .max(20000)
      .meta({ description: 'The result of the redirect as appended to the `returnURL`.' })
      .exactOptional(),
    resultCode: z
      .string()
      .meta({ description: 'Value you received from the WeChat Pay SDK.' })
      .exactOptional(),
    returnUrlQueryString: z
      .string()
      .max(20000)
      .meta({
        description:
          'The query string as appended to the `returnURL` when using direct issuer links .',
      })
      .exactOptional(),
    threeDSResult: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`.',
      })
      .exactOptional(),
    'threeds2.challengeResult': z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`.',
      })
      .exactOptional(),
    'threeds2.fingerprint': z
      .string()
      .max(100000)
      .meta({
        description:
          'Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`.',
      })
      .exactOptional(),
    vaultToken: z
      .string()
      .meta({ description: 'PayPalv2-generated token for recurring payments.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentCompletionDetails' })

export type PaymentCompletionDetails = z.infer<typeof PaymentCompletionDetailsSchema>

export const PaymentDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The payment method type.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentDetails' })

export type PaymentDetails = z.infer<typeof PaymentDetailsSchema>

export const PaymentDetailsRequestSchema = z
  .strictObject({
    authenticationData: DetailsRequestAuthenticationDataSchema.meta({
      description: 'Data for 3DS authentication.',
    }).exactOptional(),
    details: PaymentCompletionDetailsSchema.meta({
      description:
        'Use this collection to submit the details that were returned as a result of the `/payments` call.',
    }),
    paymentData: z
      .string()
      .max(200000)
      .meta({
        description:
          'Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen):\n\nIf you received `resultCode`: **AuthenticationNotRequired** in the `/payments` response, use the `threeDSPaymentData` from the same response.\n\nIf you received `resultCode`: **AuthenticationFinished** in the `/payments` response, use the `action.paymentData` from the same response.',
      })
      .exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .meta({
        description:
          'Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentDetailsRequest' })

export type PaymentDetailsRequest = z.infer<typeof PaymentDetailsRequestSchema>

export const PaymentDetailsResponseSchema = z
  .strictObject({
    action: z
      .xor([
        z.intersection(CheckoutThreeDS2ActionSchema, z.object({ type: z.literal('threeDS2') })),
      ])
      .meta({
        description:
          'Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases.',
      })
      .exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'Authorised amount in the transaction.',
    }).exactOptional(),
    donationToken: z
      .string()
      .meta({ description: 'Donation Token containing payment details for Adyen Giving.' })
      .exactOptional(),
    fraudResult: FraudResultSchema.meta({
      description: 'The fraud result properties of the payment.',
    }).exactOptional(),
    merchantReference: z
      .string()
      .meta({ description: 'The reference used during the /payments request.' })
      .exactOptional(),
    opi: OpiResponseSchema.meta({
      description:
        'Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`.',
    }).exactOptional(),
    order: CheckoutOrderResponseSchema.meta({
      description:
        'Contains updated information regarding the order in case order information was provided in the request.',
    }).exactOptional(),
    paymentMethod: ResponsePaymentMethodSchema.meta({
      description:
        'Details about the payment method used in the transaction. \nOnly returned if `resultCode` is **Authorised**.',
    }).exactOptional(),
    paymentValidations: PaymentValidationsResponseSchema.meta({
      description:
        'The object that contains the validation outcomes.\nOnly returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request.',
    }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      })
      .exactOptional(),
    refusalReason: z
      .string()
      .meta({
        description:
          "If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.\n\nFor more information, see [Refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).",
      })
      .exactOptional(),
    refusalReasonCode: z
      .string()
      .meta({
        description:
          'Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons).',
      })
      .exactOptional(),
    resultCode: z
      .enum([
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
      ])
      .meta({
        description:
          "The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes).\n\nPossible values:\n\n* **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only transactions.\n* **AuthenticationNotRequired** – The transaction does not require 3D Secure authentication. Returned for [standalone authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only).\n* **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services. This is a final state.\n* **Cancelled** – Indicates the payment has been cancelled (either by the shopper or the merchant) before processing was completed. This is a final state.\n* **ChallengeShopper** – The issuer requires further shopper interaction before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **Error** – There was an error when the payment was being processed. The reason is given in the `refusalReason` field. This is a final state.\n* **IdentifyShopper** – The issuer requires the shopper's device fingerprint before the payment can be authenticated. Returned for 3D Secure 2 transactions.\n* **PartiallyAuthorised** – The payment has been authorised for a partial amount.\nThis happens for card payments when the merchant supports Partial Authorisations and the cardholder has insufficient funds.\n* **Pending** – Indicates that it is not possible to obtain the final status of the payment. This can happen if the systems providing final status information for the payment are unavailable, or if the shopper needs to take further action to complete the payment.\n* **PresentToShopper** – Indicates that the response contains additional information that you need to present to a shopper, so that they can use it to complete a payment.\n* **Received** – Indicates the payment has successfully been received by Adyen, and will be processed. This is the initial state for all payments.\n* **RedirectShopper** – Indicates the shopper should be redirected to an external web page or app to complete the authorisation.\n* **Refused** – Indicates the payment was refused. The reason is given in the `refusalReason` field. This is a final state.",
      })
      .exactOptional(),
    shopperLocale: z.string().meta({ description: 'The shopperLocale.' }).exactOptional(),
    threeDS2ResponseData: ThreeDS2ResponseDataSchema.meta({
      description: 'Response of the 3D Secure 2 authentication.',
    }).exactOptional(),
    threeDS2Result: ThreeDS2ResultSchema.meta({
      description: 'Result of the 3D Secure 2 authentication.',
    }).exactOptional(),
    threeDSPaymentData: z
      .string()
      .meta({
        description:
          'When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentDetailsResponse' })

export type PaymentDetailsResponse = z.infer<typeof PaymentDetailsResponseSchema>

export const PaymentLinkRequestSchema = z
  .strictObject({
    allowedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The payment amount and currency.' }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    blockedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .max(100)
      .meta({ description: "The shopper's two-letter country code." })
      .exactOptional(),
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    deliveryAddress: AddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      })
      .exactOptional(),
    fundOrigin: FundOriginSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundRecipient: FundRecipientSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    installmentOptions: z
      .record(z.string(), InstallmentOptionSchema)
      .meta({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    manualCapture: z
      .boolean()
      .meta({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      })
      .exactOptional(),
    mcc: z
      .string()
      .max(16)
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description: 'The merchant account identifier for which the payment link is created.',
      }),
    merchantOrderReference: z
      .string()
      .max(1000)
      .meta({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
    }).exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'A reference that is used to uniquely identify the payment in future communications about the payment status.',
      }),
    requiredShopperFields: z
      .array(
        z.enum([
          'billingAddress',
          'deliveryAddress',
          'shopperEmail',
          'shopperName',
          'telephoneNumber',
        ]),
      )
      .meta({
        description:
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
      })
      .exactOptional(),
    returnUrl: z
      .string()
      .max(8000)
      .meta({
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      })
      .exactOptional(),
    reusable: z
      .boolean()
      .meta({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      })
      .exactOptional(),
    riskData: RiskDataSchema.meta({
      description: 'Any risk-related settings to apply to the payment.',
    }).exactOptional(),
    shopperEmail: z
      .string()
      .max(500)
      .meta({ description: "The shopper's email address." })
      .exactOptional(),
    shopperLocale: z
      .string()
      .max(32)
      .meta({
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      })
      .exactOptional(),
    shopperName: NameSchema.meta({
      description:
        "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .max(10000)
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    showRemovePaymentMethodButton: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .max(32)
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splitCardFundingSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
    storePaymentMethodMode: z
      .enum(['askForConsent', 'disabled', 'enabled'])
      .meta({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .max(32)
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    themeId: z
      .string()
      .meta({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      })
      .exactOptional(),
    threeDS2RequestData: CheckoutSessionThreeDS2RequestDataSchema.meta({
      description:
        'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentLinkRequest' })

export type PaymentLinkRequest = z.infer<typeof PaymentLinkRequestSchema>

export const PaymentLinkResponseSchema = z
  .strictObject({
    allowedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    amount: AmountSchema.meta({ description: 'The payment amount and currency.' }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    blockedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .max(100)
      .meta({ description: "The shopper's two-letter country code." })
      .exactOptional(),
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the purchased goods should be delivered.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    deliveryAddress: AddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short description visible on the payment page.\nMaximum length: 280 characters.',
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the payment link expires.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.\n\nThe maximum expiry date is 70 days after the payment link is created.\n\nIf not provided, the payment link expires 24 hours after it was created.',
      })
      .exactOptional(),
    fundOrigin: FundOriginSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundRecipient: FundRecipientSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier of the payment link.', readOnly: true }),
    installmentOptions: z
      .record(z.string(), InstallmentOptionSchema)
      .meta({
        description:
          'A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options.',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    manualCapture: z
      .boolean()
      .meta({
        description:
          'Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture).',
      })
      .exactOptional(),
    mcc: z
      .string()
      .max(16)
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description: 'The merchant account identifier for which the payment link is created.',
      }),
    merchantOrderReference: z
      .string()
      .max(1000)
      .meta({
        description:
          'This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimitations:\n* Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit"\n* Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit"\n* A key cannot have the name `checkout.linkId`. Any value that you provide with this key is going to be replaced by the real payment link ID.',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms.',
    }).exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**.\nPossible values:\n* **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* **CardOnFile** – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* **UnscheduledCardOnFile** – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or has variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'A reference that is used to uniquely identify the payment in future communications about the payment status.',
      }),
    requiredShopperFields: z
      .array(
        z.enum([
          'billingAddress',
          'deliveryAddress',
          'shopperEmail',
          'shopperName',
          'telephoneNumber',
        ]),
      )
      .meta({
        description:
          "List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information).\n\nPossible values:\n* **billingAddress** – The address where to send the invoice.\n* **deliveryAddress** – The address where the purchased goods should be delivered.\n* **shopperEmail** – The shopper's email address.\n* **shopperName** – The shopper's full name.\n* **telephoneNumber** – The shopper's phone number.\n",
      })
      .exactOptional(),
    returnUrl: z
      .string()
      .max(8000)
      .meta({
        description:
          'Website URL used for redirection after payment is completed.\nIf provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL.',
      })
      .exactOptional(),
    reusable: z
      .boolean()
      .meta({
        description:
          'Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only.',
      })
      .exactOptional(),
    riskData: RiskDataSchema.meta({
      description: 'Any risk-related settings to apply to the payment.',
    }).exactOptional(),
    shopperEmail: z
      .string()
      .max(500)
      .meta({ description: "The shopper's email address." })
      .exactOptional(),
    shopperLocale: z
      .string()
      .max(32)
      .meta({
        description:
          'The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`.\n\nFor a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language).',
      })
      .exactOptional(),
    shopperName: NameSchema.meta({
      description:
        "The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .max(10000)
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    showRemovePaymentMethodButton: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Set to **false** to hide the button that lets the shopper remove a stored payment method.',
      })
      .exactOptional(),
    socialSecurityNumber: z
      .string()
      .max(32)
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splitCardFundingSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      })
      .exactOptional(),
    status: z
      .enum(['active', 'completed', 'expired', 'paid', 'paymentPending'])
      .meta({
        description:
          'Status of the payment link. Possible values:\n* **active**: The link can be used to make payments.\n* **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments.\n* **completed**: The shopper completed the payment.\n* **paymentPending**: The shopper is in the process of making the payment. Applies to payment methods with an asynchronous flow.',
      }),
    store: z
      .string()
      .meta({ description: 'The physical store, for which this payment is processed.' })
      .exactOptional(),
    storePaymentMethodMode: z
      .enum(['askForConsent', 'disabled', 'enabled'])
      .meta({
        description:
          'Indicates if the details of the payment method will be stored for the shopper. Possible values:\n* **disabled** – No details will be stored (default).\n* **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their payment details for card payments.\n* **enabled** – If the `shopperReference` is provided, the details will be stored without asking the shopper for consent. \n When set to **askForConsent** or **enabled**, you must also include the `recurringProcessingModel` parameter.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .max(32)
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    themeId: z
      .string()
      .meta({
        description:
          'A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area.',
      })
      .exactOptional(),
    threeDS2RequestData: CheckoutSessionThreeDS2RequestDataSchema.meta({
      description:
        'The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024.',
    }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the payment link status was updated.\n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL at which the shopper can complete the payment.',
        readOnly: true,
      }),
  })
  .meta({ ref: 'PaymentLinkResponse' })

export type PaymentLinkResponse = z.infer<typeof PaymentLinkResponseSchema>

export const PaymentMethodUPIAppsSchema = z
  .strictObject({
    appIdentifierInfo: AppIdentifierInfoSchema.meta({
      description: 'The app identifier information containing iOS scheme and Android package ID.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier of this app, to submit in requests to /payments.',
      }),
    name: z.string().meta({ description: 'A localized name of the app.' }),
  })
  .meta({ ref: 'PaymentMethodUPIApps' })

export type PaymentMethodUPIApps = z.infer<typeof PaymentMethodUPIAppsSchema>

export const PaymentMethodGroupSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the group.' }).exactOptional(),
    paymentMethodData: z
      .string()
      .meta({
        description:
          'Echo data to be used if the payment method is displayed as part of this group.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The unique code of the group.' }).exactOptional(),
  })
  .meta({ ref: 'PaymentMethodGroup' })

export type PaymentMethodGroup = z.infer<typeof PaymentMethodGroupSchema>

export const PaymentMethodIssuerSchema = z
  .strictObject({
    disabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier of this issuer, to submit in requests to /payments.',
      }),
    name: z.string().meta({ description: 'A localized name of the issuer.' }),
  })
  .meta({ ref: 'PaymentMethodIssuer' })

export type PaymentMethodIssuer = z.infer<typeof PaymentMethodIssuerSchema>

export const PaymentMethodSchema = z
  .strictObject({
    apps: z
      .array(PaymentMethodUPIAppsSchema)
      .meta({ description: 'A list of apps for this payment method.' })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Brand for the selected gift card. For example: plastix, hmclub.' })
      .exactOptional(),
    brands: z
      .array(z.string())
      .meta({ description: 'List of possible brands. For example: visa, mc.' })
      .exactOptional(),
    configuration: z
      .record(z.string(), z.string())
      .meta({ description: 'The configuration of the payment method.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({ description: 'The funding source of the payment method.' })
      .exactOptional(),
    group: PaymentMethodGroupSchema.meta({
      description: 'The group where this payment method belongs to.',
    }).exactOptional(),
    inputDetails: z
      .array(InputDetailSchema)
      .meta({
        description:
          'All input details to be provided to complete the payment with this payment method.',
        deprecated: true,
      })
      .exactOptional(),
    issuers: z
      .array(PaymentMethodIssuerSchema)
      .meta({ description: 'A list of issuers for this payment method.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The displayable name of this payment method.' })
      .exactOptional(),
    promoted: z
      .boolean()
      .meta({ description: 'Indicates whether this payment method should be promoted or not.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The unique payment method code.' }).exactOptional(),
  })
  .meta({ ref: 'PaymentMethod' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentMethodToStoreSchema = z
  .strictObject({
    brand: z
      .string()
      .meta({ description: 'Secondary brand of the card. For example: **plastix**, **hmclub**.' })
      .exactOptional(),
    cvc: z
      .string()
      .meta({
        description:
          'The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    encryptedCard: z
      .string()
      .max(40000)
      .meta({ description: 'The encrypted card.' })
      .exactOptional(),
    encryptedCardNumber: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card number.' })
      .exactOptional(),
    encryptedExpiryMonth: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry month.' })
      .exactOptional(),
    encryptedExpiryYear: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card expiry year.' })
      .exactOptional(),
    encryptedSecurityCode: z
      .string()
      .max(15000)
      .meta({ description: 'The encrypted card verification code.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({
        description:
          'The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    holderName: z.string().meta({ description: 'The name of the card holder.' }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide).',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Set to **scheme**.' }).exactOptional(),
  })
  .meta({ ref: 'PaymentMethodToStore' })

export type PaymentMethodToStore = z.infer<typeof PaymentMethodToStoreSchema>

export const PaymentMethodsRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    allowedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"allowedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }).exactOptional(),
    blockedPaymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types).\n\nExample: `"blockedPaymentMethods":["ideal","applepay"]`',
      })
      .exactOptional(),
    browserInfo: BrowserInfoSchema.meta({
      description:
        "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> If you proceed with a 3D Secure 2 payment, the following requirements apply to `browserInfo` in the `/payments` request. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect, include the `userAgent` and `acceptHeader` fields. Native app 3D Secure 2 authentication does not require `browserInfo`. If the `/payments` request of a browser-based payment has missing or incomplete `browserInfo`, the transaction is treated as ineligible for 3D Secure 2 and can be authorized without liability shift. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
    }).exactOptional(),
    channel: z
      .enum(['iOS', 'Android', 'Web'])
      .meta({
        description:
          'The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values:\n* iOS\n* Android\n* Web',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    order: EncryptedOrderDataSchema.meta({
      description: 'The order information required for partial payments.',
    }).exactOptional(),
    shopperConversionId: z
      .string()
      .max(256)
      .meta({
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      })
      .exactOptional(),
    shopperEmail: z
      .string()
      .meta({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      })
      .exactOptional(),
    shopperIP: z
      .string()
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    splitCardFundingSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean value indicating whether the card payment method should be split into separate debit and credit options.',
      })
      .exactOptional(),
    store: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    storeFiltrationMode: z
      .enum(['exclusive', 'inclusive', 'skipFilter'])
      .meta({
        description:
          'Specifies how payment methods should be filtered based on the `store` parameter:\n  - **exclusive**: Only payment methods belonging to the specified `store` are returned.\n  - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned.',
      })
      .exactOptional(),
    telephoneNumber: z
      .string()
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentMethodsRequest' })

export type PaymentMethodsRequest = z.infer<typeof PaymentMethodsRequestSchema>

export const StoredPaymentMethodSchema = z
  .strictObject({
    bankAccountNumber: z
      .string()
      .meta({ description: 'The bank account number (without separators).' })
      .exactOptional(),
    bankLocationId: z
      .string()
      .meta({ description: 'The location id of the bank. The field value is `nil` in most cases.' })
      .exactOptional(),
    brand: z.string().meta({ description: 'The brand of the card.' }).exactOptional(),
    cashtag: z
      .string()
      .meta({ description: 'The shopper’s Cash App Pay Cashtag.' })
      .exactOptional(),
    expiryMonth: z
      .string()
      .meta({ description: 'The two-digit month when the card expires' })
      .exactOptional(),
    expiryYear: z
      .string()
      .meta({
        description:
          'The last two digits of the year the card expires. For example, **22** for the year 2022.',
      })
      .exactOptional(),
    externalToken: z
      .string()
      .meta({
        description:
          "The token issued by an external tokenization service representing the shopper's payment method",
      })
      .exactOptional(),
    holderName: z
      .string()
      .meta({ description: 'The name of the payment method holder.' })
      .exactOptional(),
    iban: z.string().meta({ description: 'The IBAN of the bank account.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier of this stored payment method.' })
      .exactOptional(),
    label: z.string().meta({ description: 'The shopper’s issuer account label' }).exactOptional(),
    lastFour: z.string().meta({ description: 'The last four digits of the PAN.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the stored payment method.' })
      .exactOptional(),
    networkTxReference: z
      .string()
      .meta({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({ description: 'The name of the bank account holder.' })
      .exactOptional(),
    shopperEmail: z.string().meta({ description: 'The shopper’s email address.' }).exactOptional(),
    supportedRecurringProcessingModels: z
      .array(z.string())
      .meta({
        description: 'The supported recurring processing models for this stored payment method.',
      })
      .exactOptional(),
    supportedShopperInteractions: z
      .array(z.string())
      .meta({ description: 'The supported shopper interactions for this stored payment method.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of payment method.' }).exactOptional(),
  })
  .meta({ ref: 'StoredPaymentMethod' })

export type StoredPaymentMethod = z.infer<typeof StoredPaymentMethodSchema>

export const PaymentMethodsResponseSchema = z
  .strictObject({
    paymentMethods: z
      .array(PaymentMethodSchema)
      .meta({ description: 'Detailed list of payment methods required to generate payment forms.' })
      .exactOptional(),
    storedPaymentMethods: z
      .array(StoredPaymentMethodSchema)
      .meta({ description: 'List of all stored payment methods.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentMethodsResponse' })

export type PaymentMethodsResponse = z.infer<typeof PaymentMethodsResponseSchema>

export const PaymentRefundRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description:
        'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    capturePspReference: z
      .string()
      .meta({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      })
      .exactOptional(),
    enhancedSchemeData: EnhancedSchemeDataSchema.meta({
      description:
        'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
    }).exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    merchantRefundReason: z
      .enum(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])
      .nullable()
      .meta({
        description:
          'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the refund request. Maximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentRefundRequest' })

export type PaymentRefundRequest = z.infer<typeof PaymentRefundRequestSchema>

export const PaymentRefundResponseSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The refund amount.' }),
    capturePspReference: z
      .string()
      .meta({
        description:
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    merchantRefundReason: z
      .enum(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])
      .nullable()
      .meta({ description: 'Your reason for the refund request.' })
      .exactOptional(),
    paymentPspReference: z
      .string()
      .meta({
        description:
          'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. ',
      }),
    pspReference: z
      .string()
      .meta({ description: "Adyen's 16-character reference associated with the refund request." }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the refund request.' })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
      })
      .exactOptional(),
    status: z
      .literal('received')
      .meta({
        description: 'The status of your request. This will always have the value **received**.',
      }),
    store: z
      .string()
      .meta({
        description:
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentRefundResponse' })

export type PaymentRefundResponse = z.infer<typeof PaymentRefundResponseSchema>

export const PixRecurringSchema = z
  .strictObject({
    billingDate: z
      .string()
      .meta({
        description:
          "The date on which the shopper's payment method will be charged, in YYYY-MM-DD format.",
      })
      .exactOptional(),
    businessDayOnly: z
      .boolean()
      .meta({
        description: 'Flag used to define whether liquidation can happen only on business days',
      })
      .exactOptional(),
    endsAt: z
      .string()
      .meta({
        description:
          'End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper.',
      })
      .exactOptional(),
    frequency: z
      .enum(['weekly', 'monthly', 'quarterly', 'half-yearly', 'yearly'])
      .meta({ description: 'The frequency at which the shopper will be charged.' })
      .exactOptional(),
    minAmount: AmountSchema.meta({
      description:
        'For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app.',
    }).exactOptional(),
    originalPspReference: z
      .string()
      .meta({
        description:
          'The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date.',
      })
      .exactOptional(),
    recurringAmount: AmountSchema.meta({
      description:
        'For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment.',
    }).exactOptional(),
    recurringStatement: z
      .string()
      .meta({
        description:
          "The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments.\nMaximum length: 35 characters.",
      })
      .exactOptional(),
    retryPolicy: z
      .boolean()
      .meta({
        description:
          'When set to true, you can retry for failed recurring payments. The default value is true.',
      })
      .exactOptional(),
    startsAt: z
      .string()
      .meta({
        description:
          'Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PixRecurring' })

export type PixRecurring = z.infer<typeof PixRecurringSchema>

export const PixDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    pixRecurring: PixRecurringSchema.exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('pix').meta({ description: 'The payment method type.' }).exactOptional(),
  })
  .meta({ ref: 'PixDetails' })

export type PixDetails = z.infer<typeof PixDetailsSchema>

export const ScreenDimensionsSchema = z
  .strictObject({ height: z.int32().exactOptional(), width: z.int32().exactOptional() })
  .meta({ ref: 'ScreenDimensions' })

export type ScreenDimensions = z.infer<typeof ScreenDimensionsSchema>

export const PixPayByBankRiskSignalsSchema = z
  .strictObject({
    confidenceScore: ConfidenceScoreSchema.exactOptional(),
    elapsedTimeSinceBoot: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isRootedDevice: z.boolean().exactOptional(),
    language: z.string().exactOptional(),
    osVersion: z.string().max(32).exactOptional(),
    screenBrightness: z.int32().exactOptional(),
    screenDimensions: ScreenDimensionsSchema.exactOptional(),
    userTimeZoneOffset: z.int32().exactOptional(),
  })
  .meta({ ref: 'PixPayByBankRiskSignals' })

export type PixPayByBankRiskSignals = z.infer<typeof PixPayByBankRiskSignalsSchema>

export const PixPayByBankDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deviceId: z.string().max(36).exactOptional(),
    issuer: z.string().exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    riskSignals: PixPayByBankRiskSignalsSchema.exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('paybybank_pix')
      .default('paybybank_pix')
      .meta({ description: '**paybybank_pix**' })
      .exactOptional(),
  })
  .meta({ ref: 'PixPayByBankDetails' })

export type PixPayByBankDetails = z.infer<typeof PixPayByBankDetailsSchema>

export const PseDetailsSchema = z
  .strictObject({
    bank: z.string().meta({ description: "The shopper's bank." }),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    clientType: z.string().meta({ description: 'The client type.' }),
    identification: z.string().meta({ description: 'The identification code.' }),
    identificationType: z.string().meta({ description: 'The identification type.' }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('pse_payulatam')
      .meta({ description: 'The payment method type.' })
      .exactOptional(),
  })
  .meta({ ref: 'PseDetails' })

export type PseDetails = z.infer<typeof PseDetailsSchema>

export const RakutenPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('rakutenpay')
      .default('rakutenpay')
      .meta({ description: '**rakutenpay**' })
      .exactOptional(),
  })
  .meta({ ref: 'RakutenPayDetails' })

export type RakutenPayDetails = z.infer<typeof RakutenPayDetailsSchema>

export const RatepayDetailsSchema = z
  .strictObject({
    billingAddress: z
      .string()
      .meta({ description: 'The address where to send the invoice.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deliveryAddress: z
      .string()
      .meta({ description: 'The address where the goods should be delivered.' })
      .exactOptional(),
    personalDetails: z
      .string()
      .meta({ description: 'Shopper name, date of birth, phone number, and email address.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum(['ratepay', 'ratepay_directdebit'])
      .default('ratepay')
      .meta({ description: '**ratepay**' }),
  })
  .meta({ ref: 'RatepayDetails' })

export type RatepayDetails = z.infer<typeof RatepayDetailsSchema>

export const RivertyDetailsSchema = z
  .strictObject({
    billingAddress: z
      .string()
      .meta({ description: 'The address where to send the invoice.' })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    deliveryAddress: z
      .string()
      .meta({ description: 'The address where the goods should be delivered.' })
      .exactOptional(),
    deviceFingerprint: z
      .string()
      .max(5000)
      .meta({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      })
      .exactOptional(),
    iban: z
      .string()
      .max(34)
      .meta({ description: 'The iban number of the customer ' })
      .exactOptional(),
    merchantData: z
      .string()
      .max(10240)
      .meta({
        description:
          'Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization.',
      })
      .exactOptional(),
    personalDetails: z
      .string()
      .meta({ description: 'Shopper name, date of birth, phone number, and email address.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z.string().meta({ description: 'The payment method subtype.' }).exactOptional(),
    type: z
      .enum(['riverty', 'riverty_account', 'riverty_installments', 'sepadirectdebit_riverty'])
      .default('riverty')
      .meta({ description: '**riverty**' }),
  })
  .meta({ ref: 'RivertyDetails' })

export type RivertyDetails = z.infer<typeof RivertyDetailsSchema>

export const SamsungPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    samsungPayToken: z
      .string()
      .max(10000)
      .meta({ description: 'The payload you received from the Samsung Pay SDK response.' }),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('samsungpay')
      .default('samsungpay')
      .meta({ description: '**samsungpay**' })
      .exactOptional(),
  })
  .meta({ ref: 'SamsungPayDetails' })

export type SamsungPayDetails = z.infer<typeof SamsungPayDetailsSchema>

export const SepaDirectDebitDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    dueDate: z
      .string()
      .meta({ description: "The date that the the shopper's bank account is charged." })
      .exactOptional(),
    iban: z
      .string()
      .meta({ description: 'The International Bank Account Number (IBAN).' })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({ description: 'The name of the bank account holder.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    transferInstrumentId: z
      .string()
      .meta({
        description:
          "The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts.",
      })
      .exactOptional(),
    type: z
      .enum(['sepadirectdebit', 'sepadirectdebit_amazonpay'])
      .default('sepadirectdebit')
      .meta({ description: '**sepadirectdebit**' })
      .exactOptional(),
  })
  .meta({ ref: 'SepaDirectDebitDetails' })

export type SepaDirectDebitDetails = z.infer<typeof SepaDirectDebitDetailsSchema>

export const StoredPaymentMethodDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The payment method type.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredPaymentMethodDetails' })

export type StoredPaymentMethodDetails = z.infer<typeof StoredPaymentMethodDetailsSchema>

export const TwintDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    subtype: z.string().meta({ description: 'The type of flow to initiate.' }).exactOptional(),
    type: z.literal('twint').meta({ description: 'The payment method type.' }).exactOptional(),
  })
  .meta({ ref: 'TwintDetails' })

export type TwintDetails = z.infer<typeof TwintDetailsSchema>

export const UpiCollectDetailsSchema = z
  .strictObject({
    billingSequenceNumber: z
      .string()
      .meta({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('upi_collect').default('upi_collect').meta({ description: '**upi_collect**' }),
    virtualPaymentAddress: z
      .string()
      .meta({ description: 'The virtual payment address for UPI.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpiCollectDetails' })

export type UpiCollectDetails = z.infer<typeof UpiCollectDetailsSchema>

export const UpiIntentDetailsSchema = z
  .strictObject({
    appId: z
      .string()
      .meta({
        description: 'TPAP (Third Party Application) Id that is being used to make the UPI payment',
      })
      .exactOptional(),
    billingSequenceNumber: z
      .string()
      .meta({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('upi_intent').default('upi_intent').meta({ description: '**upi_intent**' }),
  })
  .meta({ ref: 'UpiIntentDetails' })

export type UpiIntentDetails = z.infer<typeof UpiIntentDetailsSchema>

export const UpiQrDetailsSchema = z
  .strictObject({
    billingSequenceNumber: z
      .string()
      .meta({
        description:
          'The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper.',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    shopperNotificationReference: z
      .string()
      .meta({
        description:
          'The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only.',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z.literal('upi_qr').default('upi_qr').meta({ description: '**upi_qr**' }),
  })
  .meta({ ref: 'UpiQrDetails' })

export type UpiQrDetails = z.infer<typeof UpiQrDetailsSchema>

export const VippsDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    telephoneNumber: z.string().meta({ description: '' }),
    type: z.literal('vipps').default('vipps').meta({ description: '**vipps**' }).exactOptional(),
  })
  .meta({ ref: 'VippsDetails' })

export type VippsDetails = z.infer<typeof VippsDetailsSchema>

export const VisaCheckoutDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .literal('visacheckout')
      .default('visacheckout')
      .meta({ description: '**visacheckout**' })
      .exactOptional(),
    visaCheckoutCallId: z
      .string()
      .meta({
        description:
          'The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID.',
      }),
  })
  .meta({ ref: 'VisaCheckoutDetails' })

export type VisaCheckoutDetails = z.infer<typeof VisaCheckoutDetailsSchema>

export const WeChatPayDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    type: z
      .enum(['wechatpay', 'wechatpay_pos'])
      .default('wechatpay')
      .meta({ description: '**wechatpay**' })
      .exactOptional(),
  })
  .meta({ ref: 'WeChatPayDetails' })

export type WeChatPayDetails = z.infer<typeof WeChatPayDetailsSchema>

export const WeChatPayMiniProgramDetailsSchema = z
  .strictObject({
    appId: z.string().exactOptional(),
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    openid: z.string().exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .literal('wechatpayMiniProgram')
      .default('wechatpayMiniProgram')
      .meta({ description: '**wechatpayMiniProgram**' })
      .exactOptional(),
  })
  .meta({ ref: 'WeChatPayMiniProgramDetails' })

export type WeChatPayMiniProgramDetails = z.infer<typeof WeChatPayMiniProgramDetailsSchema>

export const ZipDetailsSchema = z
  .strictObject({
    checkoutAttemptId: z
      .string()
      .meta({ description: 'The checkout attempt identifier.' })
      .exactOptional(),
    clickAndCollect: z
      .string()
      .meta({
        description:
          'Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them.',
      })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        deprecated: true,
      })
      .exactOptional(),
    sdkData: z
      .string()
      .max(50000)
      .meta({
        description:
          'Base64-encoded JSON object containing SDK related parameters required by the SDK',
      })
      .exactOptional(),
    storedPaymentMethodId: z
      .string()
      .max(64)
      .meta({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      })
      .exactOptional(),
    type: z
      .enum(['zip', 'zip_pos'])
      .default('zip')
      .meta({ description: '**zip**' })
      .exactOptional(),
  })
  .meta({ ref: 'ZipDetails' })

export type ZipDetails = z.infer<typeof ZipDetailsSchema>

export const PaymentValidationsNameRequestSchema = z
  .strictObject({
    status: z
      .string()
      .meta({
        description:
          'Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank.',
      }),
  })
  .meta({ ref: 'PaymentValidationsNameRequest' })

export type PaymentValidationsNameRequest = z.infer<typeof PaymentValidationsNameRequestSchema>

export const PaymentValidationsSchema = z
  .strictObject({ name: PaymentValidationsNameRequestSchema.exactOptional() })
  .meta({ ref: 'PaymentValidations' })

export type PaymentValidations = z.infer<typeof PaymentValidationsSchema>

export const TokenizedShopperTaxIdentificationSchema = z
  .strictObject({
    verifiedShopperTaxIdentificationToken: z
      .string()
      .max(5000)
      .meta({
        description:
          'The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it.',
      }),
  })
  .meta({ ref: 'TokenizedShopperTaxIdentification' })

export type TokenizedShopperTaxIdentification = z.infer<
  typeof TokenizedShopperTaxIdentificationSchema
>

export const ShopperTaxInfoSchema = z
  .strictObject({
    taxCountryCode: z
      .string()
      .max(2)
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number.\nCurrently used only for Indian PA-CB tax verification, when applicable.',
      }),
    taxIdentificationNumber: z
      .string()
      .max(20)
      .meta({ description: 'The shopper’s tax identification number.' }),
  })
  .meta({ ref: 'ShopperTaxInfo' })

export type ShopperTaxInfo = z.infer<typeof ShopperTaxInfoSchema>

export const SurchargeSchema = z
  .strictObject({
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
      }),
  })
  .meta({ ref: 'Surcharge' })

export type Surcharge = z.infer<typeof SurchargeSchema>

export const TokenizedTaxCalculationSchema = z
  .strictObject({
    taxCalculationToken: z
      .string()
      .max(5000)
      .meta({
        description:
          'The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it.',
      }),
  })
  .meta({ ref: 'TokenizedTaxCalculation' })

export type TokenizedTaxCalculation = z.infer<typeof TokenizedTaxCalculationSchema>

export const PaymentRequestSchema = z
  .strictObject({
    accountInfo: AccountInfoSchema.meta({
      description:
        'Shopper account information for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    additionalAmount: AmountSchema.meta({
      description:
        'If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification).\nRequired to be in the same currency as the `amount`. ',
    }).exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular payment request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero).',
    }),
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    authenticationData: AuthenticationDataSchema.meta({
      description: 'Data for 3DS authentication.',
    }).exactOptional(),
    bankAccount: CheckoutBankAccountSchema.meta({
      description:
        'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
    }).exactOptional(),
    billingAddress: BillingAddressSchema.meta({
      description:
        'The address where to send the invoice.\n> The `billingAddress` object is required in the following scenarios. Include all of the fields within this object.\n>* For 3D Secure 2 transactions in all browser-based and mobile implementations.\n>* For cross-border payouts to and from Canada.',
    }).exactOptional(),
    browserInfo: BrowserInfoSchema.meta({
      description:
        "The shopper's browser information.\n> For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate  that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect.\n>\n> For browser-based payments, missing or incomplete `browserInfo` means 3D Secure 2 cannot be initiated. The transaction is then treated as ineligible for 3D Secure 2 and can be authorized without liability shift. Native app 3D Secure 2 authentication does not require `browserInfo`. This field is usually collected on the client, so validate its presence and completeness on your server before you submit the payment. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).",
    }).exactOptional(),
    captureDelayHours: z
      .int32()
      .meta({
        description:
          'The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours.\n\nMaximum value: **672** (28 days).',
      })
      .exactOptional(),
    channel: z
      .enum(['iOS', 'Android', 'Web'])
      .meta({
        description:
          'The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`.\n\nPossible values:\n* iOS\n* Android\n* Web',
      })
      .exactOptional(),
    checkoutAttemptId: z
      .string()
      .max(256)
      .meta({
        description:
          'Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey.',
      })
      .exactOptional(),
    company: CompanySchema.meta({
      description: 'Information regarding the company.',
    }).exactOptional(),
    countryCode: z
      .string()
      .max(100)
      .meta({
        description:
          'The shopper country code.\n\nFormat: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)\nExample: NL or DE',
      })
      .exactOptional(),
    dateOfBirth: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The shopper's date of birth.\n\nFormat [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD",
      })
      .exactOptional(),
    dccQuote: ForexQuoteSchema.meta({
      description: 'The forex quote as returned in the response of the forex service.',
    }).exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
      })
      .exactOptional(),
    deliveryAddress: DeliveryAddressSchema.meta({
      description: 'The address where the purchased goods should be delivered.',
    }).exactOptional(),
    deliveryDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the purchased goods should be delivered.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD\n\nExample: 2017-07-17T13:42:40.428+01:00',
        deprecated: true,
      })
      .exactOptional(),
    deviceFingerprint: z
      .string()
      .max(5000)
      .meta({
        description:
          "A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting).",
      })
      .exactOptional(),
    enableOneClick: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition).',
      })
      .exactOptional(),
    enablePayOut: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be tokenized for payouts.',
      })
      .exactOptional(),
    enableRecurring: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments.',
      })
      .exactOptional(),
    enhancedSchemeData: EnhancedSchemeDataSchema.meta({
      description:
        '[Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply.',
    }).exactOptional(),
    entityType: z
      .enum(['NaturalPerson', 'CompanyName'])
      .meta({ description: 'The type of the entity the payment is processed for.' })
      .exactOptional(),
    fraudOffset: z
      .int32()
      .meta({
        description:
          'An integer value that is added to the normal fraud score. The value can be either positive or negative.',
      })
      .exactOptional(),
    fundOrigin: FundOriginSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundRecipient: FundRecipientSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    industryUsage: z
      .enum(['delayedCharge', 'installment', 'noShow'])
      .meta({
        description:
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
      })
      .exactOptional(),
    installments: InstallmentsSchema.meta({
      description:
        'Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments).',
    }).exactOptional(),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description:
          'Price and product information about the purchased items, to be included on the invoice sent to the shopper.\n> This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty.',
      })
      .exactOptional(),
    localizedShopperStatement: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used.\n\nCurrently, `localizedShopperStatement` is only supported for payments with Visa, Mastercard, JCB, Diners, and Discover.\n\n**Supported characters**: Hiragana, Katakana, Kanji, and alphanumeric.',
      })
      .exactOptional(),
    mandate: MandateSchema.meta({
      description: 'The mandate details to initiate recurring transaction.',
    }).exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    merchantOrderReference: z
      .string()
      .max(1000)
      .meta({
        description:
          'You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all of the payment requests that you make. \n We strongly recommend that you:\n* Always include this parameter, so that you can benefit from linking payment requests to one another, in case of authorization retries. \n* Additionally include the following parameters in the `additionalData` object: [`retry.orderAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-orderAttemptNumber), [`retry.chainAttemptNumber`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-chainAttemptNumber), and [`retry.skipRetry`](https://docs.adyen.com/api-explorer/Checkout/latest/post/sessions#request-additionalData-AdditionalDataRetry-retry-skipRetry)',
      })
      .exactOptional(),
    merchantRiskIndicator: MerchantRiskIndicatorSchema.meta({
      description:
        'Additional risk fields for 3D Secure 2.\n> For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow.',
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata consists of entries, each of which includes a key and a value.\nLimits:\n* Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit".\n* Maximum 20 characters per key.\n* Maximum 80 characters per value. ',
      })
      .exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    opi: OpiRequestSchema.meta({
      description: 'Configuration for Oracle Payment Interface (OPI) integrations.',
    }).exactOptional(),
    order: EncryptedOrderDataSchema.meta({
      description: 'The order information required for partial payments.',
    }).exactOptional(),
    orderReference: z
      .string()
      .meta({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      })
      .exactOptional(),
    origin: z
      .string()
      .max(80)
      .meta({
        description:
          '> Required for browser-based (`channel` **Web**) 3D Secure 2 transactions.\n\nSet this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash.\n\n> If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the transaction can be authorized without liability shift. Set this value on your server. If you receive it from the client, validate it first. For more information, see [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/).',
      })
      .exactOptional(),
    paymentMethod: z
      .xor([
        z.intersection(AchDetailsSchema, z.object({ type: z.enum(['ach', 'ach_plaid']) })),
        z.intersection(AffirmDetailsSchema, z.object({ type: z.literal('affirm') })),
        z.intersection(
          AfterpayDetailsSchema,
          z.object({
            type: z.enum([
              'afterpay_default',
              'afterpaytouch',
              'afterpaytouch_US',
              'afterpaytouch_pos',
              'clearpay',
              'afterpay_b2b',
            ]),
          }),
        ),
        z.intersection(AlmaDetailsSchema, z.object({ type: z.literal('alma') })),
        z.intersection(AmazonPayDetailsSchema, z.object({ type: z.literal('amazonpay') })),
        z.intersection(AncvDetailsSchema, z.object({ type: z.literal('ancv') })),
        z.intersection(AndroidPayDetailsSchema, z.object({ type: z.literal('androidpay') })),
        z.intersection(ApplePayDetailsSchema, z.object({ type: z.literal('applepay') })),
        z.intersection(AuPayDetailsSchema, z.object({ type: z.literal('aupay') })),
        z.intersection(
          BacsDirectDebitDetailsSchema,
          z.object({ type: z.literal('directdebit_GB') }),
        ),
        z.intersection(
          BillDeskDetailsSchema,
          z.object({ type: z.enum(['billdesk_online', 'billdesk_wallet']) }),
        ),
        z.intersection(BlikDetailsSchema, z.object({ type: z.literal('blik') })),
        z.intersection(
          CardDetailsSchema,
          z.object({
            type: z.enum([
              'bcmc',
              'scheme',
              'networkToken',
              'altId',
              'giftcard',
              'alliancedata',
              'card',
            ]),
          }),
        ),
        z.intersection(CashAppDetailsSchema, z.object({ type: z.literal('cashapp') })),
        z.intersection(CellulantDetailsSchema, z.object({ type: z.literal('cellulant') })),
        z.intersection(DBaraiDetailsSchema, z.object({ type: z.literal('dbarai') })),
        z.intersection(DirectDebitAuDetailsSchema, z.object({ type: z.literal('directdebit_AU') })),
        z.intersection(
          DokuDetailsSchema,
          z.object({
            type: z.enum([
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
        ),
        z.intersection(
          DragonpayDetailsSchema,
          z.object({
            type: z.enum([
              'dragonpay_ebanking',
              'dragonpay_otc_banking',
              'dragonpay_otc_non_banking',
              'dragonpay_otc_philippines',
            ]),
          }),
        ),
        z.intersection(EBankingFinlandDetailsSchema, z.object({ type: z.literal('ebanking_FI') })),
        z.intersection(
          EcontextVoucherDetailsSchema,
          z.object({
            type: z.enum([
              'econtext_seven_eleven',
              'econtext_online',
              'econtext',
              'econtext_stores',
              'econtext_atm',
            ]),
          }),
        ),
        z.intersection(EftDetailsSchema, z.object({ type: z.literal('eft_directdebit_CA') })),
        z.intersection(ExternalTokenDetailsSchema, z.object({ type: z.literal('externalToken') })),
        z.intersection(FastlaneDetailsSchema, z.object({ type: z.literal('fastlane') })),
        z.intersection(
          GenericIssuerPaymentMethodDetailsSchema,
          z.object({
            type: z.enum([
              'onlineBanking_PL',
              'eps',
              'onlineBanking_SK',
              'onlineBanking_CZ',
              'onlinebanking_IN',
            ]),
          }),
        ),
        z.intersection(GooglePayDetailsSchema, z.object({ type: z.literal('googlepay') })),
        z.intersection(IdealDetailsSchema, z.object({ type: z.literal('ideal') })),
        z.intersection(
          KlarnaDetailsSchema,
          z.object({
            type: z.enum([
              'klarna',
              'klarnapayments',
              'klarnapayments_account',
              'klarnapayments_b2b',
              'klarna_paynow',
              'klarna_account',
              'klarna_b2b',
            ]),
          }),
        ),
        z.intersection(KlarnaNetworkDetailsSchema, z.object({ type: z.literal('klarna_network') })),
        z.intersection(MasterpassDetailsSchema, z.object({ type: z.literal('masterpass') })),
        z.intersection(MbwayDetailsSchema, z.object({ type: z.literal('mbway') })),
        z.intersection(MobilePayDetailsSchema, z.object({ type: z.literal('mobilepay') })),
        z.intersection(
          MolPayDetailsSchema,
          z.object({
            type: z.enum([
              'molpay_ebanking_fpx_MY',
              'molpay_ebanking_TH',
              'molpay_krungsribank',
              'molpay_krungthaibank',
              'molpay_siamcommercialbank',
              'molpay_bangkokbank',
              'molpay_kbank',
            ]),
          }),
        ),
        z.intersection(
          OpenInvoiceDetailsSchema,
          z.object({ type: z.enum(['openinvoice', 'afterpay_directdebit', 'atome_pos']) }),
        ),
        z.intersection(
          PayByBankAISDirectDebitDetailsSchema,
          z.object({ type: z.literal('paybybank_AIS_DD') }),
        ),
        z.intersection(
          PayByBankCADirectDebitDetailsSchema,
          z.object({ type: z.literal('paybybank_ca') }),
        ),
        z.intersection(PayByBankDetailsSchema, z.object({ type: z.literal('paybybank') })),
        z.intersection(PayPalDetailsSchema, z.object({ type: z.literal('paypal') })),
        z.intersection(PayPayDetailsSchema, z.object({ type: z.literal('paypay') })),
        z.intersection(PayToDetailsSchema, z.object({ type: z.literal('payto') })),
        z.intersection(PayUUpiDetailsSchema, z.object({ type: z.literal('payu_IN_upi') })),
        z.intersection(PayWithGoogleDetailsSchema, z.object({ type: z.literal('paywithgoogle') })),
        z.intersection(
          PaymentDetailsSchema,
          z.object({
            type: z.enum([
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
        ),
        z.intersection(PixDetailsSchema, z.object({ type: z.literal('pix') })),
        z.intersection(PixPayByBankDetailsSchema, z.object({ type: z.literal('paybybank_pix') })),
        z.intersection(PseDetailsSchema, z.object({ type: z.literal('pse_payulatam') })),
        z.intersection(RakutenPayDetailsSchema, z.object({ type: z.literal('rakutenpay') })),
        z.intersection(
          RatepayDetailsSchema,
          z.object({ type: z.enum(['ratepay', 'ratepay_directdebit']) }),
        ),
        z.intersection(
          RivertyDetailsSchema,
          z.object({
            type: z.enum([
              'riverty_account',
              'riverty',
              'riverty_installments',
              'sepadirectdebit_riverty',
            ]),
          }),
        ),
        z.intersection(SamsungPayDetailsSchema, z.object({ type: z.literal('samsungpay') })),
        z.intersection(
          SepaDirectDebitDetailsSchema,
          z.object({ type: z.enum(['sepadirectdebit', 'sepadirectdebit_amazonpay']) }),
        ),
        z.intersection(
          StoredPaymentMethodDetailsSchema,
          z.object({
            type: z.enum([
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
        ),
        z.intersection(TwintDetailsSchema, z.object({ type: z.literal('twint') })),
        z.intersection(UpiCollectDetailsSchema, z.object({ type: z.literal('upi_collect') })),
        z.intersection(UpiIntentDetailsSchema, z.object({ type: z.literal('upi_intent') })),
        z.intersection(UpiQrDetailsSchema, z.object({ type: z.literal('upi_qr') })),
        z.intersection(VippsDetailsSchema, z.object({ type: z.literal('vipps') })),
        z.intersection(VisaCheckoutDetailsSchema, z.object({ type: z.literal('visacheckout') })),
        z.intersection(
          WeChatPayDetailsSchema,
          z.object({ type: z.enum(['wechatpay', 'wechatpay_pos']) }),
        ),
        z.intersection(
          WeChatPayMiniProgramDetailsSchema,
          z.object({ type: z.literal('wechatpayMiniProgram') }),
        ),
        z.intersection(ZipDetailsSchema, z.object({ type: z.enum(['zip', 'zip_pos']) })),
      ])
      .meta({ description: 'The type and required details of a payment method to use.' }),
    paymentValidations: PaymentValidationsSchema.meta({
      description: 'The object that you can use to enable payment validations for a transaction.',
    }).exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    recurringExpiry: z
      .string()
      .meta({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      })
      .exactOptional(),
    recurringFrequency: z
      .string()
      .meta({ description: 'Minimum number of days between authorisations. Only for 3D Secure 2.' })
      .exactOptional(),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      })
      .exactOptional(),
    redirectFromIssuerMethod: z
      .string()
      .meta({
        description:
          'Specifies the redirect method (GET or POST) when redirecting back from the issuer.',
      })
      .exactOptional(),
    redirectToIssuerMethod: z
      .string()
      .meta({
        description: 'Specifies the redirect method (GET or POST) when redirecting to the issuer.',
      })
      .exactOptional(),
    reference: z
      .string()
      .max(80)
      .meta({
        description:
          'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for each transaction.\nMaximum length: 80 characters.',
      }),
    returnUrl: z
      .string()
      .max(1024)
      .meta({
        description:
          'The URL to return to in case of a redirection.\nThe format depends on the channel. \n* For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number.\nExample: `https://your-company.example.com/checkout?shopperOrder=12xy`\n* For iOS, use the custom URL for your app. To know more about setting custom URL schemes, refer to the [Apple Developer documentation](https://developer.apple.com/documentation/uikit/inter-process_communication/allowing_apps_and_websites_to_link_to_your_content/defining_a_custom_url_scheme_for_your_app).\nExample: `my-app://`\n* For Android, use a custom URL handled by an Activity on your app. You can configure it with an [intent filter](https://developer.android.com/guide/components/intents-filters).\nExample: `my-app://your.package.name`\n\nIf the URL to return to includes non-ASCII characters, like spaces or special letters, URL encode the value.\n> The URL must not include personally identifiable information (PII), for example name or email address.',
      }),
    riskData: RiskDataSchema.meta({
      description:
        'Contains risk data, such as client-side data, used to identify risk for a transaction.',
    }).exactOptional(),
    sessionValidity: z
      .string()
      .meta({
        description:
          'The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.\n\nFor example: 2020-07-18T15:42:40.428+01:00',
      })
      .exactOptional(),
    shopperConversionId: z
      .string()
      .max(256)
      .meta({
        description:
          'A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates.',
      })
      .exactOptional(),
    shopperEmail: z
      .string()
      .max(256)
      .meta({
        description:
          "The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`.",
      })
      .exactOptional(),
    shopperIP: z
      .string()
      .max(50)
      .meta({
        description:
          "The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks).\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations, if you did not include the `shopperEmail`. For native mobile integrations, the field is required to support cases where authentication is routed to the redirect flow. This field is also mandatory for some merchants depending on your business model. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).",
      })
      .exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS'])
      .meta({
        description:
          'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**.\n\nWhen using Drop-in/Components, the specified language appears if your front-end global configuration does not set the `locale`.',
      })
      .exactOptional(),
    shopperName: ShopperNameSchema.meta({
      description: "The shopper's full name.",
    }).exactOptional(),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      })
      .exactOptional(),
    shopperStatement: z
      .string()
      .max(10000)
      .meta({
        description:
          "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
      })
      .exactOptional(),
    shopperTaxIdentification: TokenizedShopperTaxIdentificationSchema.meta({
      description:
        "The shopper's tax identification, verified by Adyen. Contains the token returned by `/verifyShopperTaxIdentification`.",
    }).exactOptional(),
    shopperTaxInfo: ShopperTaxInfoSchema.meta({
      description: 'The tax info of the shopper',
      deprecated: true,
    }).exactOptional(),
    socialSecurityNumber: z
      .string()
      .max(50)
      .meta({ description: "The shopper's social security number." })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or [Issuing](https://docs.adyen.com/issuing/manage-funds#split).',
      })
      .exactOptional(),
    store: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the [storeReference](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccountHolder#request-accountHolderDetails-storeDetails-storeReference) (in the [classic integration](https://docs.adyen.com/classic-platforms/processing-payments/route-payment-to-store/#route-a-payment-to-a-store)) for the ecommerce or point-of-sale store that is processing the payment.',
      })
      .exactOptional(),
    storePaymentMethod: z
      .boolean()
      .meta({
        description:
          'When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types).',
      })
      .exactOptional(),
    subMerchants: z
      .array(SubMerchantInfoSchema)
      .meta({
        description:
          'This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator',
      })
      .exactOptional(),
    surcharge: SurchargeSchema.meta({
      description:
        'The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field.\n\nReview our [Surcharge compliance guide](https://docs.adyen.com/development-resources/surcharge-compliance/) to learn about how to comply with regulatory requirements when applying surcharge.',
    }).exactOptional(),
    taxCalculation: TokenizedTaxCalculationSchema.meta({
      description:
        'The tax calculated by Adyen for this payment. Contains the token returned by `/calculateTax`.',
    }).exactOptional(),
    telephoneNumber: z
      .string()
      .max(64)
      .meta({
        description:
          "The shopper's telephone number.\n The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication.\n> Required for Visa and JCB transactions that require 3D Secure 2 authentication, if you did not include the `shopperEmail`.",
      })
      .exactOptional(),
    thirdPartyTokenRedundancyInfo: ThirdPartyTokenRedundancyInfoSchema.meta({
      description:
        'Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability.',
    }).exactOptional(),
    threeDS2RequestData: ThreeDS2RequestFieldsSchema.meta({
      description:
        'Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation.',
    }).exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
        deprecated: true,
      })
      .exactOptional(),
    trustedShopper: z
      .boolean()
      .meta({ description: 'Set to true if the payment should be routed to a trusted MID.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentRequest' })

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const PaymentReversalRequestSchema = z
  .strictObject({
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the reversal request. Maximum length: 80 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentReversalRequest' })

export type PaymentReversalRequest = z.infer<typeof PaymentReversalRequestSchema>

export const PaymentReversalResponseSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentPspReference: z
      .string()
      .meta({
        description:
          'The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. ',
      }),
    pspReference: z
      .string()
      .meta({
        description: "Adyen's 16-character reference associated with the reversal request.",
      }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the reversal request.' })
      .exactOptional(),
    status: z
      .literal('received')
      .meta({
        description: 'The status of your request. This will always have the value **received**.',
      }),
  })
  .meta({ ref: 'PaymentReversalResponse' })

export type PaymentReversalResponse = z.infer<typeof PaymentReversalResponseSchema>

export const TaxTotalSchema = z
  .strictObject({ amount: AmountSchema.exactOptional() })
  .meta({ ref: 'TaxTotal' })

export type TaxTotal = z.infer<typeof TaxTotalSchema>

export const PaypalUpdateOrderRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({
      description:
        'The updated final payment amount. This amount is the item total plus the shipping costs of the selected `deliveryMethod`.',
    }).exactOptional(),
    deliveryAddress: DeliveryAddressSchema.meta({
      description: 'The delivery address for this order.',
    }).exactOptional(),
    deliveryMethods: z
      .array(DeliveryMethodSchema)
      .meta({ description: 'The list of new delivery methods and the cost of each.' })
      .exactOptional(),
    discountAmount: AmountSchema.meta({
      description: 'The discount amount for this order.',
    }).exactOptional(),
    paymentData: z
      .string()
      .meta({
        description:
          'The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The original `pspReference` from the `/payments` response.' })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({ description: 'The original `sessionId` from the `/sessions` response.' })
      .exactOptional(),
    shippingAmount: AmountSchema.meta({
      description: 'The shipping amount for this order.',
    }).exactOptional(),
    taxTotal: TaxTotalSchema.meta({
      description: 'Total tax amount from the order. ',
    }).exactOptional(),
  })
  .meta({ ref: 'PaypalUpdateOrderRequest' })

export type PaypalUpdateOrderRequest = z.infer<typeof PaypalUpdateOrderRequestSchema>

export const PaypalUpdateOrderResponseSchema = z
  .strictObject({
    paymentData: z.string().meta({ description: 'The updated paymentData.' }),
    status: z
      .enum(['error', 'success'])
      .meta({
        description:
          'The status of the request. This indicates whether the order was successfully updated with PayPal.',
      }),
  })
  .meta({ ref: 'PaypalUpdateOrderResponse' })

export type PaypalUpdateOrderResponse = z.infer<typeof PaypalUpdateOrderResponseSchema>

export const ServiceErrorSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SessionResultResponseSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'A unique identifier of the session.' }).exactOptional(),
    payments: z
      .array(PaymentSchema)
      .meta({ description: 'A list of all authorised payments done for this session.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status.',
      })
      .exactOptional(),
    status: z
      .enum(['active', 'canceled', 'completed', 'expired', 'paymentPending', 'refused'])
      .meta({
        description:
          "The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates.\n\nPossible values:\n* **completed**: the shopper completed the payment, and the payment was authorized.\n* **paymentPending**: the shopper is in the process of making the payment. This applies to payment methods with an asynchronous flow, like voucher payments where the shopper completes the payment in a physical shop.\n* **refused**: the session has been refused, because of too many refused payment attempts. The shopper can no longer complete the payment with this session.\n* **canceled**: the shopper canceled the payment.\n* **expired**: the session expired. The shopper can no longer complete the payment with this session. By default, the session expires one hour after it is created.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SessionResultResponse' })

export type SessionResultResponse = z.infer<typeof SessionResultResponseSchema>

export const StandalonePaymentCancelRequestSchema = z
  .strictObject({
    applicationInfo: ApplicationInfoSchema.meta({
      description:
        'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
    }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentReference: z
      .string()
      .meta({
        description:
          'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel.',
      }),
    reference: z
      .string()
      .meta({
        description: 'Your reference for the cancel request. Maximum length: 80 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StandalonePaymentCancelRequest' })

export type StandalonePaymentCancelRequest = z.infer<typeof StandalonePaymentCancelRequestSchema>

export const StandalonePaymentCancelResponseSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    paymentReference: z
      .string()
      .meta({
        description:
          'The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel.',
      }),
    pspReference: z
      .string()
      .meta({ description: "Adyen's 16-character reference associated with the cancel request." }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the cancel request.' })
      .exactOptional(),
    status: z
      .literal('received')
      .meta({
        description: 'The status of your request. This will always have the value **received**.',
      }),
  })
  .meta({ ref: 'StandalonePaymentCancelResponse' })

export type StandalonePaymentCancelResponse = z.infer<typeof StandalonePaymentCancelResponseSchema>

export const StoredPaymentMethodRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    opi: OpiRequestSchema.meta({
      description: 'Configuration for Oracle Payment Interface (OPI) integrations.',
    }).exactOptional(),
    paymentMethod: PaymentMethodToStoreSchema.meta({
      description: 'Contains the information required to store a payment method.',
    }),
    recurringProcessingModel: z
      .enum(['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'])
      .meta({
        description:
          "Defines a recurring payment type. Required when creating a token to store payment details.\nAllowed values:\n* `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule.\n* `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction.\n* `UnscheduledCardOnFile` – An unscheduled card-on-file (UCoF) transaction is a transaction that occurs on a non-fixed schedule and/or have variable amounts. For example, automatic top-ups when a cardholder's balance drops below a certain amount.\n",
      }),
    shopperEmail: z
      .string()
      .meta({
        description:
          "The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks.",
      })
      .exactOptional(),
    shopperIP: z.string().meta({ description: 'The IP address of a shopper.' }).exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description: 'A unique identifier for the shopper (for example, user ID or account ID).',
      }),
  })
  .meta({ ref: 'StoredPaymentMethodRequest' })

export type StoredPaymentMethodRequest = z.infer<typeof StoredPaymentMethodRequestSchema>

export const UpdatePaymentLinkRequestSchema = z
  .strictObject({
    status: z
      .literal('expired')
      .meta({ description: 'Status of the payment link. Possible values:\n* **expired**' }),
  })
  .meta({ ref: 'UpdatePaymentLinkRequest' })

export type UpdatePaymentLinkRequest = z.infer<typeof UpdatePaymentLinkRequestSchema>

export const UtilityRequestSchema = z
  .strictObject({
    originDomains: z
      .array(z.string())
      .meta({ description: 'The list of origin domains, for which origin keys are requested.' }),
  })
  .meta({ ref: 'UtilityRequest' })

export type UtilityRequest = z.infer<typeof UtilityRequestSchema>

export const UtilityResponseSchema = z
  .strictObject({
    originKeys: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The list of origin keys for all requested domains. For each list item, the key is the domain and the value is the origin key.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UtilityResponse' })

export type UtilityResponse = z.infer<typeof UtilityResponseSchema>

export const CalculationTypeSchema = z.literal('lrsTcs').meta({ ref: 'CalculationType' })

export type CalculationType = z.infer<typeof CalculationTypeSchema>

export const RemittancePurposeSchema = z
  .enum(['tourProgramme', 'travelNonTour', 'education', 'digital'])
  .meta({ ref: 'RemittancePurpose' })

export type RemittancePurpose = z.infer<typeof RemittancePurposeSchema>

export const SublimitStatusSchema = z
  .enum(['exceeded', 'notExceeded'])
  .meta({ ref: 'SublimitStatus' })

export type SublimitStatus = z.infer<typeof SublimitStatusSchema>

export const LrsContextSchema = z
  .object({
    remittancePurpose: RemittancePurposeSchema.meta({
      description:
        'The purpose of the remittance under the Liberalised Remittance Scheme. Possible values:\n\n* **tourProgramme**: a tour program.\n* **travelNonTour**: travel that is not a tour program.\n* **education**: education.\n* **digital**: digital services.\n',
    }),
    sublimitStatus: SublimitStatusSchema.meta({
      description:
        'The status of the INR 1 million Liberalised Remittance Scheme sublimit. Possible values:\n\n* **exceeded**: the sublimit is exceeded.\n* **notExceeded**: the sublimit is not exceeded.\n',
    }),
  })
  .meta({ ref: 'LrsContext' })

export type LrsContext = z.infer<typeof LrsContextSchema>

export const TaxCalculationContextSchema = z
  .object({
    calculationType: CalculationTypeSchema.meta({
      description:
        'The type of tax calculation. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
    }),
    lrs: LrsContextSchema.meta({
      description: "The shopper's declarations for the Indian Liberalised Remittance Scheme (LRS).",
    }),
    taxCountryCode: z
      .string()
      .regex(/^[a-zA-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.',
      }),
  })
  .meta({ ref: 'TaxCalculationContext' })

export type TaxCalculationContext = z.infer<typeof TaxCalculationContextSchema>

export const TaxableAmountSchema = z
  .object({
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(10000000000n))
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units)',
      }),
  })
  .meta({ ref: 'TaxableAmount' })

export type TaxableAmount = z.infer<typeof TaxableAmountSchema>

export const CalculateTaxRequestSchema = z
  .object({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    taxCalculationContext: TaxCalculationContextSchema.meta({
      description: 'The context used to calculate the tax.',
    }),
    taxableAmount: TaxableAmountSchema.meta({
      description:
        'The amount on which Adyen calculates the tax. The value must be greater than zero.',
    }),
  })
  .meta({ ref: 'CalculateTaxRequest' })

export type CalculateTaxRequest = z.infer<typeof CalculateTaxRequestSchema>

export const TaxAmountSchema = z
  .object({
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(10000000000n))
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'TaxAmount' })

export type TaxAmount = z.infer<typeof TaxAmountSchema>

export const TaxCalculationComponentSchema = z
  .object({
    taxAmount: TaxAmountSchema.meta({
      description: 'The calculated tax amount of this component.',
    }).exactOptional(),
    type: CalculationTypeSchema.meta({
      description:
        'The type of tax calculated. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source.',
    }).exactOptional(),
  })
  .meta({ ref: 'TaxCalculationComponent' })

export type TaxCalculationComponent = z.infer<typeof TaxCalculationComponentSchema>

export const TaxCalculationSchema = z
  .object({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      })
      .exactOptional(),
    taxCalculationContext: TaxCalculationContextSchema.meta({
      description: 'The tax country, calculation type, and LRS declarations from the request.',
    }).exactOptional(),
    taxCalculations: z
      .array(TaxCalculationComponentSchema)
      .meta({ description: 'The individual tax components calculated by Adyen.' })
      .exactOptional(),
    taxableAmount: TaxAmountSchema.meta({
      description: 'The taxable amount from the request, before tax.',
    }).exactOptional(),
    totalAmount: TaxAmountSchema.meta({
      description:
        'The sum of `taxableAmount` and `totalTaxAmount`. Use this amount as `amount` in `/payments`.',
    }).exactOptional(),
    totalTaxAmount: TaxAmountSchema.meta({
      description: 'The sum of the individual tax amounts in `taxCalculations`.',
    }).exactOptional(),
  })
  .meta({ ref: 'TaxCalculation' })

export type TaxCalculation = z.infer<typeof TaxCalculationSchema>

export const CalculateTaxResponseSchema = z
  .object({
    taxCalculation: TaxCalculationSchema.meta({
      description: 'The tax calculation results.',
    }).exactOptional(),
    taxCalculationReference: z
      .string()
      .min(8)
      .max(64)
      .meta({ description: 'The unique reference for the tax calculation.' })
      .exactOptional(),
    taxCalculationToken: z
      .string()
      .meta({
        description:
          'The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CalculateTaxResponse' })

export type CalculateTaxResponse = z.infer<typeof CalculateTaxResponseSchema>

export const CheckoutErrorResponseEntitySchema = z
  .object({
    errorCode: z.string(),
    errorType: z.string(),
    message: z.string(),
    pspReference: z.string().exactOptional(),
    status: z.int32().exactOptional(),
  })
  .meta({ ref: 'CheckoutErrorResponseEntity' })

export type CheckoutErrorResponseEntity = z.infer<typeof CheckoutErrorResponseEntitySchema>

export const SessionAmountUpdateSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  })
  .meta({ ref: 'SessionAmountUpdate' })

export type SessionAmountUpdate = z.infer<typeof SessionAmountUpdateSchema>

export const CheckoutSessionPatchSessionRequestSchema = z
  .object({
    amount: SessionAmountUpdateSchema.meta({
      description: 'The amount to update for the payment session.',
    }),
    payable: z
      .boolean()
      .meta({
        description:
          'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
      })
      .exactOptional(),
    sessionData: z
      .string()
      .min(1)
      .meta({
        description:
          'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
      }),
  })
  .meta({ ref: 'CheckoutSessionPatchSessionRequest' })

export type CheckoutSessionPatchSessionRequest = z.infer<
  typeof CheckoutSessionPatchSessionRequestSchema
>

export const CheckoutSessionPatchSessionResponseSchema = z
  .object({ sessionData: z.string().exactOptional() })
  .meta({ ref: 'CheckoutSessionPatchSessionResponse' })

export type CheckoutSessionPatchSessionResponse = z.infer<
  typeof CheckoutSessionPatchSessionResponseSchema
>

export const ShopperIdPaymentMethodSchema = z
  .object({
    type: z
      .string()
      .regex(/payTo|upi_collect/)
      .min(0)
      .max(50),
  })
  .meta({ ref: 'ShopperIdPaymentMethod' })

export type ShopperIdPaymentMethod = z.infer<typeof ShopperIdPaymentMethodSchema>

export const PayToPaymentMethodSchema = z
  .intersection(
    ShopperIdPaymentMethodSchema,
    z.object({ shopperReference: z.string().min(0).max(256).exactOptional() }),
  )
  .meta({ ref: 'PayToPaymentMethod' })

export type PayToPaymentMethod = z.infer<typeof PayToPaymentMethodSchema>

export const ResultSchema = z
  .enum(['VALID', 'INVALID', 'UNKNOWN', 'NOT_REQUIRED'])
  .meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const TaxIdentificationTypeSchema = z.literal('PAN').meta({ ref: 'TaxIdentificationType' })

export type TaxIdentificationType = z.infer<typeof TaxIdentificationTypeSchema>

export const ShopperTaxIdentificationSchema = z
  .object({
    taxCountryCode: z
      .string()
      .min(1)
      .meta({
        description:
          "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
      }),
    taxIdentificationNumber: z
      .string()
      .min(1)
      .meta({ description: 'The tax identification number submitted for verification.' }),
    taxIdentificationType: TaxIdentificationTypeSchema.meta({
      description:
        'The type of tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
    }),
  })
  .meta({ ref: 'ShopperTaxIdentification' })

export type ShopperTaxIdentification = z.infer<typeof ShopperTaxIdentificationSchema>

export const UPIPaymentMethodSchema = z
  .intersection(
    ShopperIdPaymentMethodSchema,
    z.object({ virtualPaymentAddress: z.string().min(1).max(256).exactOptional() }),
  )
  .meta({ ref: 'UPIPaymentMethod' })

export type UPIPaymentMethod = z.infer<typeof UPIPaymentMethodSchema>

export const ValidateShopperIdRequestSchema = z
  .object({
    merchantAccount: z
      .string()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    paymentMethod: ShopperIdPaymentMethodSchema.meta({ description: 'paymentMethod' }),
    shopperEmail: z.string().min(0).max(300).exactOptional(),
    shopperIP: z.string().min(0).max(15).exactOptional(),
    shopperReference: z.string().min(0).max(256).exactOptional(),
  })
  .meta({ ref: 'ValidateShopperIdRequest' })

export type ValidateShopperIdRequest = z.infer<typeof ValidateShopperIdRequestSchema>

export const ValidateShopperIdResponseSchema = z
  .object({
    reason: z.string().meta({ description: 'Reason for the result.' }).exactOptional(),
    result: ResultSchema.meta({
      description: 'Result of the validation. Ex: valid, invalid, unknown',
    }).exactOptional(),
  })
  .meta({ ref: 'ValidateShopperIdResponse' })

export type ValidateShopperIdResponse = z.infer<typeof ValidateShopperIdResponseSchema>

export const VerifiedShopperTaxIdentificationSchema = z
  .object({
    maskedName: z
      .string()
      .meta({
        description:
          'The masked name of the tax identification holder. The full name is not returned.',
      })
      .exactOptional(),
    taxCountryCode: z
      .string()
      .regex(/^[a-zA-Z]{2}$/)
      .length(2)
      .meta({
        description:
          "The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**.",
      })
      .exactOptional(),
    taxIdentificationType: TaxIdentificationTypeSchema.meta({
      description:
        'The type of verified tax identification. Supported value: **PAN**, an Indian Permanent Account Number.',
    }).exactOptional(),
  })
  .meta({ ref: 'VerifiedShopperTaxIdentification' })

export type VerifiedShopperTaxIdentification = z.infer<
  typeof VerifiedShopperTaxIdentificationSchema
>

export const VerifyShopperTaxIdentificationRequestSchema = z
  .object({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    shopperReference: z
      .string()
      .min(3)
      .max(256)
      .meta({
        description:
          'Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`.\n\n> Your reference must not include personally identifiable information (PII), for example name or email address.',
      }),
    shopperTaxIdentification: ShopperTaxIdentificationSchema.meta({
      description: "The shopper's tax identification to verify.",
    }),
  })
  .meta({ ref: 'VerifyShopperTaxIdentificationRequest' })

export type VerifyShopperTaxIdentificationRequest = z.infer<
  typeof VerifyShopperTaxIdentificationRequestSchema
>

export const VerifyShopperTaxIdentificationResponseSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          'The human-readable reason for an **INVALID** or **UNKNOWN** verification result.',
      })
      .exactOptional(),
    reasonCode: z
      .string()
      .meta({ description: 'The code for an unsuccessful verification, if available.' })
      .exactOptional(),
    result: ResultSchema.meta({
      description:
        "The result of verifying the shopper's tax identification. Possible results for this endpoint:\n\n* **VALID**: verification succeeded. The response includes a token and masked tax identification.\n* **INVALID**: the tax identification is invalid or unsupported. The response includes a `reason` and no token.\n* **UNKNOWN**: verification did not return the required details. The response includes a `reason` and no token.\n",
    }).exactOptional(),
    taxVerificationReference: z
      .string()
      .min(8)
      .max(64)
      .meta({
        description:
          'The unique reference for the verification. Returned only when `result` is **VALID**.',
      })
      .exactOptional(),
    verifiedShopperTaxIdentification: VerifiedShopperTaxIdentificationSchema.meta({
      description:
        'The masked representation of the verified tax identification. Returned only when `result` is **VALID**.',
    }).exactOptional(),
    verifiedShopperTaxIdentificationToken: z
      .string()
      .meta({
        description:
          'The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyShopperTaxIdentificationResponse' })

export type VerifyShopperTaxIdentificationResponse = z.infer<
  typeof VerifyShopperTaxIdentificationResponseSchema
>

export const IdempotencyKeyParamsSchema = resolver(z.string())

export const IdempotencyKeyHeaderSchema = resolver(z.string())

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
