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

export const AdditionalData3DSecureSchema = z
  .strictObject({
    allow3DS2: z
      .string()
      .meta({
        description:
          "Indicates if you are able to process 3D Secure 2 transactions natively on your payment page. Send this parameter when you are using `/payments` endpoint with any of our [native 3D Secure 2 solutions](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).\n\n > This parameter only indicates readiness to support native 3D Secure 2 authentication. To specify if you _want_ to perform 3D Secure, use [Dynamic 3D Secure](/risk-management/dynamic-3d-secure) or send the `executeThreeD` parameter.\n\nPossible values:\n* **true** - Ready to support native 3D Secure 2 authentication. Setting this to true does not mean always applying 3D Secure 2. Adyen selects redirect or native authentication based on your configuration to optimize authorization rates and improve the shopper's experience.\n* **false** – Not ready to support native 3D Secure 2 authentication. Adyen offers redirect 3D Secure 2 authentication instead, based on your configuration.\n",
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

export const AdditionalDataLevel23Schema = z
  .strictObject({
    'enhancedSchemeData.customerReference': z
      .string()
      .meta({
        description:
          'The reference number to identify the customer and their order. \n* Encoding: ASCII\n* Max length: 25 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.destinationCountryCode': z
      .string()
      .meta({
        description:
          'The three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address.\n* Encoding: ASCII\n* Fixed length: 3 characters',
      })
      .exactOptional(),
    'enhancedSchemeData.destinationPostalCode': z
      .string()
      .meta({
        description:
          'The postal code of the destination address.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space.\n* For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
      })
      .exactOptional(),
    'enhancedSchemeData.destinationStateProvinceCode': z
      .string()
      .meta({
        description:
          'The state or province code of the destination address.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space.',
      })
      .exactOptional(),
    'enhancedSchemeData.dutyAmount': z
      .string()
      .meta({
        description:
          'The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'enhancedSchemeData.freightAmount': z
      .string()
      .meta({
        description:
          'The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].commodityCode': z
      .string()
      .meta({
        description:
          'The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes:\n* [UNSPSC commodity codes](https://www.ungm.org/public/unspsc)\n* [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx)\n* [NAICS commodity codes](https://www.census.gov/naics/)\n* [NAPCS commodity codes](https://www.census.gov/naics/napcs/)\n\n\n* Encoding: ASCII\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].description': z
      .string()
      .meta({
        description:
          'A description of the item, that provides details about the purchase.\n\n For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service".\n* Encoding: ASCII\n* Max length: 26 characters\n* Must not be a single character.\n* Must not be blank.\n* Must not be all special characters.\n* Must not be blank.\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].discountAmount': z
      .string()
      .meta({
        description:
          'The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].productCode': z
      .string()
      .meta({
        description:
          "The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. \n* Encoding: ASCII.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.",
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].quantity': z
      .string()
      .meta({
        description:
          'The number of items. Must be an integer greater than zero.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not start with a space or be all spaces.',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].totalAmount': z
      .string()
      .meta({
        description:
          'The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes). See [Amount requirements for level 2/3 ESD](https://docs.adyen.com//payment-methods/cards/enhanced-scheme-data/l2-l3#amount-requirements) to learn more about how to calculate the line item total.\n* For example, 2000 means USD 20.00.\n* Max length: 12 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].unitOfMeasure': z
      .string()
      .meta({
        description:
          'The unit of measurement for an item.\n* Encoding: ASCII\n* Max length: 3 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.itemDetailLine[itemNr].unitPrice': z
      .string()
      .meta({
        description:
          'The unit price in [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* For example, 2000 means USD 20.00.\n* Encoding: Numeric\n* Max length: 12 characters\n* Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.orderDate': z
      .string()
      .meta({
        description:
          'The order date.\n* Format: `ddMMyy`\n* Encoding: ASCII\n* Max length: 6 characters',
      })
      .exactOptional(),
    'enhancedSchemeData.shipFromPostalCode': z
      .string()
      .meta({
        description:
          'The postal code of the address where the item is shipped from.\n* Encoding: ASCII\n* Max length: 10 characters\n* Must not start with a space or be all spaces.\n* Must not be all zeros.For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000.\n* For Canada, it must be in 6 digits format. For example, M4B 1G5.',
      })
      .exactOptional(),
    'enhancedSchemeData.totalTaxAmount': z
      .string()
      .meta({
        description:
          'The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes). \n* For example, 2000 means USD 20.00.\n* Encoding: Numeric \n* Max length: 12 characters \n* For L2 data: must not be all zeroes. \n* For L3 data: can be zero.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataLevel23' })

export type AdditionalDataLevel23 = z.infer<typeof AdditionalDataLevel23Schema>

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

export const AdditionalDataModificationsSchema = z
  .strictObject({
    'installmentPaymentData.selectedInstallmentOption': z
      .string()
      .meta({
        description:
          'This is the installment option selected by the shopper. It is required only if specified by the user.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataModifications' })

export type AdditionalDataModifications = z.infer<typeof AdditionalDataModificationsSchema>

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

export const AdditionalDataTemporaryServicesSchema = z
  .strictObject({
    'enhancedSchemeData.customerReference': z
      .string()
      .meta({
        description:
          'The customer code, if supplied by a customer.\n* Encoding: ASCII\n* maxLength: 25',
      })
      .exactOptional(),
    'enhancedSchemeData.employeeName': z
      .string()
      .meta({
        description:
          'The name or ID of the person working in a temporary capacity.\n* maxLength: 40.  \n* Must not be all spaces. \n*Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.jobDescription': z
      .string()
      .meta({
        description:
          'The job description of the person working in a temporary capacity.\n* maxLength: 40 \n* Must not be all spaces. \n*Must not be all zeros.',
      })
      .exactOptional(),
    'enhancedSchemeData.regularHoursRate': z
      .string()
      .meta({
        description:
          'The amount paid for regular hours worked, [minor units](https://docs.adyen.com/development-resources/currency-codes).\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
      })
      .exactOptional(),
    'enhancedSchemeData.regularHoursWorked': z
      .string()
      .meta({
        description: 'The hours worked.\n* maxLength: 7\n* Must not be empty\n* Can be all zeros',
      })
      .exactOptional(),
    'enhancedSchemeData.requestName': z
      .string()
      .meta({
        description:
          'The name of the person requesting temporary services.\n* maxLength: 40\n* Must not be all zeros\n* Must not be all spaces',
      })
      .exactOptional(),
    'enhancedSchemeData.tempStartDate': z
      .string()
      .meta({ description: 'The billing period start date.\n* Format: ddMMyy\n* maxLength: 6' })
      .exactOptional(),
    'enhancedSchemeData.tempWeekEnding': z
      .string()
      .meta({ description: 'The billing period end date.\n* Format: ddMMyy\n* maxLength: 6' })
      .exactOptional(),
    'enhancedSchemeData.totalTaxAmount': z
      .string()
      .meta({
        description:
          'The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). For example, 2000 means USD 20.00\n* maxLength: 12',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalDataTemporaryServices' })

export type AdditionalDataTemporaryServices = z.infer<typeof AdditionalDataTemporaryServicesSchema>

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
        'deductAccordingToSplitRatio',
        'deductFromLiableAccount',
        'deductFromOneBalanceAccount',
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

export const AdjustAuthorisationRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The currency and value of the new total amount in minor units. For example, to increase the amount, the value is the sum of the pre-authorized amount and the additional amount.',
    }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdjustAuthorisationRequest' })

export type AdjustAuthorisationRequest = z.infer<typeof AdjustAuthorisationRequestSchema>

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

export const AuthenticationResultRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which the authentication was processed.',
      }),
    pspReference: z
      .string()
      .meta({ description: 'The pspReference identifier for the transaction.' }),
  })
  .meta({ ref: 'AuthenticationResultRequest' })

export type AuthenticationResultRequest = z.infer<typeof AuthenticationResultRequestSchema>

export const ThreeDS1ResultSchema = z
  .strictObject({
    cavv: z
      .string()
      .meta({ description: 'The cardholder authentication value (base64 encoded).' })
      .exactOptional(),
    cavvAlgorithm: z.string().meta({ description: 'The CAVV algorithm used.' }).exactOptional(),
    eci: z
      .string()
      .meta({ description: '3D Secure Electronic Commerce Indicator (ECI).' })
      .exactOptional(),
    threeDAuthenticatedResponse: z
      .string()
      .meta({ description: 'The authentication response from the ACS.' })
      .exactOptional(),
    threeDOfferedResponse: z
      .string()
      .meta({ description: 'Whether 3D Secure was offered or not.' })
      .exactOptional(),
    xid: z
      .string()
      .meta({
        description:
          'A unique transaction identifier generated by the MPI on behalf of the merchant to identify the 3D Secure transaction, in `Base64` encoding.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThreeDS1Result' })

export type ThreeDS1Result = z.infer<typeof ThreeDS1ResultSchema>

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

export const AuthenticationResultResponseSchema = z
  .strictObject({
    threeDS1Result: ThreeDS1ResultSchema.meta({
      description: 'The result of the 3D Secure authentication.',
    }).exactOptional(),
    threeDS2Result: ThreeDS2ResultSchema.meta({
      description: 'The result of the 3D Secure 2 authentication.',
    }).exactOptional(),
  })
  .meta({ ref: 'AuthenticationResultResponse' })

export type AuthenticationResultResponse = z.infer<typeof AuthenticationResultResponseSchema>

export const BankAccountSchema = z
  .strictObject({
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
  .meta({ ref: 'BankAccount' })

export type BankAccount = z.infer<typeof BankAccountSchema>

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

export const CancelOrRefundRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CancelOrRefundRequest' })

export type CancelOrRefundRequest = z.infer<typeof CancelOrRefundRequestSchema>

export const CancelRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CancelRequest' })

export type CancelRequest = z.infer<typeof CancelRequestSchema>

export const CaptureRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The amount that needs to be captured. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CaptureRequest' })

export type CaptureRequest = z.infer<typeof CaptureRequestSchema>

export const CardSchema = z
  .strictObject({
    cvc: z
      .string()
      .min(1)
      .max(20)
      .meta({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      })
      .exactOptional(),
    expiryMonth: z
      .string()
      .min(1)
      .max(2)
      .meta({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      })
      .exactOptional(),
    expiryYear: z
      .string()
      .length(4)
      .meta({ description: 'The card expiry year.\nFormat: 4 digits. For example: 2020' })
      .exactOptional(),
    holderName: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the cardholder, as printed on the card.' })
      .exactOptional(),
    issueNumber: z
      .string()
      .min(1)
      .max(2)
      .meta({ description: 'The issue number of the card (for some UK debit cards only).' })
      .exactOptional(),
    number: z
      .string()
      .min(4)
      .max(19)
      .meta({
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      })
      .exactOptional(),
    startMonth: z
      .string()
      .min(1)
      .max(2)
      .meta({
        description: 'The month component of the start date (for some UK debit cards only).',
      })
      .exactOptional(),
    startYear: z
      .string()
      .length(4)
      .meta({ description: 'The year component of the start date (for some UK debit cards only).' })
      .exactOptional(),
  })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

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

export const DonationRequestSchema = z
  .strictObject({
    donationAccount: z.string().meta({ description: 'The Adyen account name of the charity.' }),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The amount to be donated.The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DonationRequest' })

export type DonationRequest = z.infer<typeof DonationRequestSchema>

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

export const FraudCheckResultSchema = z
  .strictObject({
    accountScore: z.int32().meta({ description: 'The fraud score generated by the risk check.' }),
    checkId: z.int32().meta({ description: 'The ID of the risk check.' }),
    name: z.string().meta({ description: 'The name of the risk check.' }),
  })
  .meta({ ref: 'FraudCheckResult' })

export type FraudCheckResult = z.infer<typeof FraudCheckResultSchema>

export const FraudCheckResultWrapperSchema = z
  .object({ FraudCheckResult: FraudCheckResultSchema.exactOptional() })
  .meta({ ref: 'FraudCheckResultWrapper' })

export type FraudCheckResultWrapper = z.infer<typeof FraudCheckResultWrapperSchema>

export const FraudResultSchema = z
  .strictObject({
    accountScore: z
      .int32()
      .meta({ description: 'The total fraud score generated by the risk checks.' }),
    results: z
      .array(FraudCheckResultWrapperSchema)
      .meta({ description: 'The result of the individual risk checks.' })
      .exactOptional(),
  })
  .meta({ ref: 'FraudResult' })

export type FraudResult = z.infer<typeof FraudResultSchema>

export const NameSchema = z
  .strictObject({
    firstName: z.string().max(80).meta({ description: 'The first name.' }),
    lastName: z.string().max(80).meta({ description: 'The last name.' }),
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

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

export const FundDestinationSchema = z
  .strictObject({
    IBAN: z.string().meta({ description: 'Bank Account Number of the recipient' }).exactOptional(),
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description: 'a map of name/value pairs for passing in additional/industry-specific data',
      })
      .exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    card: CardSchema.meta({
      description:
        'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
    }).exactOptional(),
    selectedRecurringDetailReference: z
      .string()
      .meta({
        description:
          'The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail.',
      })
      .exactOptional(),
    shopperEmail: z
      .string()
      .meta({ description: 'the email address of the person' })
      .exactOptional(),
    shopperName: NameSchema.meta({ description: 'the name of the person' }).exactOptional(),
    shopperReference: z
      .string()
      .meta({
        description:
          'Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters.\n> Your reference must not include personally identifiable information (PII) such as name or email address.',
      })
      .exactOptional(),
    subMerchant: SubMerchantSchema.meta({
      description:
        'Required for Back-to-Back/ purchase driven load in Wallet transactions.\nContains the final merchant who will be receiving the money, also known as subMerchant, information.',
    }).exactOptional(),
    telephoneNumber: z
      .string()
      .meta({ description: 'the telephone number of the person' })
      .exactOptional(),
    walletPurpose: z
      .string()
      .meta({ description: 'The purpose of a digital wallet transaction.' })
      .exactOptional(),
  })
  .meta({ ref: 'FundDestination' })

export type FundDestination = z.infer<typeof FundDestinationSchema>

export const FundSourceSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description: 'A map of name-value pairs for passing additional or industry-specific data.',
      })
      .exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The address where to send the invoice.',
    }).exactOptional(),
    card: CardSchema.meta({
      description:
        'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
    }).exactOptional(),
    shopperEmail: z.string().meta({ description: 'Email address of the person.' }).exactOptional(),
    shopperName: NameSchema.meta({ description: 'Name of the person.' }).exactOptional(),
    telephoneNumber: z.string().meta({ description: 'Phone number of the person' }).exactOptional(),
  })
  .meta({ ref: 'FundSource' })

export type FundSource = z.infer<typeof FundSourceSchema>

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
          'The frequency with which a shopper should be charged.\n\nPossible values: **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**.',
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

export const ModificationResultSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be returned in a particular modification response.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
      }),
    response: z
      .enum([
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
      ])
      .meta({
        description: 'Indicates if the modification request has been received for processing.',
      }),
  })
  .meta({ ref: 'ModificationResult' })

export type ModificationResult = z.infer<typeof ModificationResultSchema>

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

export const SecureRemoteCommerceCheckoutDataSchema = z
  .strictObject({
    checkoutPayload: z
      .string()
      .max(10000)
      .meta({
        description: 'The Secure Remote Commerce checkout payload to process the payment with.',
      })
      .exactOptional(),
    correlationId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'This is the unique identifier generated by SRC system to track and link SRC messages. Available within the present checkout session (e.g. received in an earlier API response during the present session).',
      })
      .exactOptional(),
    cvc: z
      .string()
      .min(1)
      .max(20)
      .meta({
        description:
          'The [card verification code](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#card-security-code-cvc-cvv-cid).',
      })
      .exactOptional(),
    digitalCardId: z
      .string()
      .max(80)
      .meta({
        description:
          "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'mc'.",
      })
      .exactOptional(),
    scheme: z
      .enum(['mc', 'visa'])
      .meta({ description: 'The Secure Remote Commerce scheme.' })
      .exactOptional(),
    tokenReference: z
      .string()
      .max(80)
      .meta({
        description:
          "A unique identifier that represents the token associated with a card enrolled. Required for scheme 'visa'.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SecureRemoteCommerceCheckoutData' })

export type SecureRemoteCommerceCheckoutData = z.infer<
  typeof SecureRemoteCommerceCheckoutDataSchema
>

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
    bankAccount: BankAccountSchema.meta({
      description:
        'The details of the bank account, from which the payment should be made.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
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
          'The delay between the authorisation and scheduled auto-capture, specified in hours.',
      })
      .exactOptional(),
    card: CardSchema.meta({
      description:
        'A container for card data.\n> Either `bankAccount` or `card` field must be provided in a payment request.',
    }).exactOptional(),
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
    fundDestination: FundDestinationSchema.meta({
      description: 'the person or entity receiving the money',
    }).exactOptional(),
    fundSource: FundSourceSchema.meta({
      description: 'The person or entity funding the money.',
    }).exactOptional(),
    fundingSource: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({
        description:
          'The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**.',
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
    nationality: z
      .string()
      .max(2)
      .meta({ description: "The two-character country code of the shopper's nationality." })
      .exactOptional(),
    orderReference: z
      .string()
      .meta({
        description:
          'When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead.',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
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
      }),
    secureRemoteCommerceCheckoutData: SecureRemoteCommerceCheckoutDataSchema.meta({
      description: 'Checkout data for a Secure Remote Commerce payment.',
    }).exactOptional(),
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
    storeClickToPayProfile: z
      .boolean()
      .meta({
        description:
          "When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`.",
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
  .meta({ ref: 'PaymentRequest' })

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const PaymentRequest3dSchema = z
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
    }).exactOptional(),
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
        "The shopper's browser information.\n> You do not need to include `browserInfo` in `/authorise3d`.\n> This endpoint continues a 3D Secure 1 payment and does not initiate 3D Secure 2.\n>\n> To initiate a browser-based 3D Secure 2 payment, include complete `browserInfo` in the initial `/authorise` request.",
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
    md: z
      .string()
      .meta({ description: 'The payment session identifier returned by the card issuer.' }),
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
    paResponse: z
      .string()
      .meta({
        description:
          'Payment authorisation response returned by the card issuer. The `paResponse` field holds the PaRes value received from the card issuer.',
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
  .meta({ ref: 'PaymentRequest3d' })

export type PaymentRequest3d = z.infer<typeof PaymentRequest3dSchema>

export const PaymentRequest3ds2Schema = z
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
        "The shopper's browser information.\n> Complete `browserInfo` is required in the `/authorise` request that initiates a browser-based 3D Secure 2 payment.\n>\n> You do not need to include `browserInfo` when you continue the payment through `/authorise3ds2`:\n>* After the device fingerprint, send the `threeDS2Token` and the `threeDS2RequestData.threeDSCompInd` fingerprint completion indicator.\n>* After the shopper completes the challenge, send the `threeDS2Token` and the `threeDS2Result`.",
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
      }),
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
    threeDS2Result: ThreeDS2ResultSchema.meta({
      description: 'The ThreeDS2Result that was returned in the final CRes.',
    }).exactOptional(),
    threeDS2Token: z
      .string()
      .meta({ description: 'The ThreeDS2Token that was returned in the /authorise call.' })
      .exactOptional(),
    threeDSAuthenticationOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization.\n\nDefault: **false**.',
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
  .meta({ ref: 'PaymentRequest3ds2' })

export type PaymentRequest3ds2 = z.infer<typeof PaymentRequest3ds2Schema>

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

export const PaymentResultSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**.',
      })
      .exactOptional(),
    authCode: z
      .string()
      .meta({
        description:
          'Authorisation code:\n* When the payment is authorised successfully, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
      })
      .exactOptional(),
    dccAmount: AmountSchema.meta({
      description:
        'Includes the currency of the conversion and the value of the transaction.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
    }).exactOptional(),
    dccSignature: z
      .string()
      .meta({
        description:
          'Cryptographic signature used to verify `dccQuote`.\n> This value only applies if you have implemented Dynamic Currency Conversion. For more information, [contact Support](https://www.adyen.help/hc/en-us/requests/new).',
      })
      .exactOptional(),
    fraudResult: FraudResultSchema.meta({
      description: 'The fraud result properties of the payment.',
    }).exactOptional(),
    issuerUrl: z
      .string()
      .meta({
        description:
          'The URL to direct the shopper to.\n> In case of SecurePlus, do not redirect a shopper to this URL.',
      })
      .exactOptional(),
    md: z.string().max(20000).meta({ description: 'The payment session.' }).exactOptional(),
    paRequest: z
      .string()
      .meta({
        description:
          'The 3D request data for the issuer.\n\nIf the value is **CUPSecurePlus-CollectSMSVerificationCode**, collect an SMS code from the shopper and pass it in the `/authorise3D` request. For more information, see [3D Secure](https://docs.adyen.com/classic-integration/3d-secure).',
      })
      .exactOptional(),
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
  })
  .meta({ ref: 'PaymentResult' })

export type PaymentResult = z.infer<typeof PaymentResultSchema>

export const RefundRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The amount that needs to be refunded. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RefundRequest' })

export type RefundRequest = z.infer<typeof RefundRequestSchema>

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

export const TechnicalCancelRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }).exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' }),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TechnicalCancelRequest' })

export type TechnicalCancelRequest = z.infer<typeof TechnicalCancelRequestSchema>

export const ThreeDS2ResultRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          'The merchant account identifier, with which you want to process the transaction.',
      }),
    pspReference: z
      .string()
      .meta({ description: 'The pspReference returned in the /authorise call.' }),
  })
  .meta({ ref: 'ThreeDS2ResultRequest' })

export type ThreeDS2ResultRequest = z.infer<typeof ThreeDS2ResultRequestSchema>

export const ThreeDS2ResultResponseSchema = z
  .strictObject({
    threeDS2Result: ThreeDS2ResultSchema.meta({
      description: 'The result of the 3D Secure 2 authentication.',
    }).exactOptional(),
  })
  .meta({ ref: 'ThreeDS2ResultResponse' })

export type ThreeDS2ResultResponse = z.infer<typeof ThreeDS2ResultResponseSchema>

export const VoidPendingRefundRequestSchema = z
  .strictObject({
    additionalData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional data, which may be required for a particular modification request.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account that is used to process the payment.' }),
    modificationAmount: AmountSchema.meta({
      description:
        'The amount that needs to be captured/refunded. Required for `/capture` and `/refund`, not allowed for `/cancel`. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
    }).exactOptional(),
    mpiData: ThreeDSecureDataSchema.meta({
      description:
        'Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires).',
    }).exactOptional(),
    originalMerchantReference: z
      .string()
      .meta({ description: 'The original merchant reference to cancel.' })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({
        description:
          'The original pspReference of the payment to modify.\nThis reference is returned in:\n* authorisation response\n* authorisation notification\n\n',
      })
      .exactOptional(),
    platformChargebackLogic: PlatformChargebackLogicSchema.meta({
      description:
        'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
    }).exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
      })
      .exactOptional(),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to split payments for [platforms](https://docs.adyen.com/platforms/automatic-split-configuration/).',
      })
      .exactOptional(),
    tenderReference: z
      .string()
      .meta({
        description:
          'The transaction reference provided by the PED. For point-of-sale integrations only.',
      })
      .exactOptional(),
    uniqueTerminalId: z
      .string()
      .meta({
        description:
          'Unique terminal ID for the PED that originally processed the request. For point-of-sale integrations only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VoidPendingRefundRequest' })

export type VoidPendingRefundRequest = z.infer<typeof VoidPendingRefundRequestSchema>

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
