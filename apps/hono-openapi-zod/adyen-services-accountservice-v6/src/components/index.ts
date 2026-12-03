import * as z from 'zod'

export const PayoutScheduleResponseSchema = z
  .strictObject({
    nextScheduledPayout: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date of the next scheduled payout.' })
      .exactOptional(),
    schedule: z
      .enum([
        'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT',
        'DAILY',
        'DAILY_AU',
        'DAILY_EU',
        'DAILY_SG',
        'DAILY_US',
        'HOLD',
        'MONTHLY',
        'WEEKLY',
        'WEEKLY_MON_TO_FRI_AU',
        'WEEKLY_MON_TO_FRI_EU',
        'WEEKLY_MON_TO_FRI_US',
        'WEEKLY_ON_TUE_FRI_MIDNIGHT',
        'WEEKLY_SUN_TO_THU_AU',
        'WEEKLY_SUN_TO_THU_US',
      ])
      .meta({
        description:
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayoutScheduleResponse' })

export type PayoutScheduleResponse = z.infer<typeof PayoutScheduleResponseSchema>

export const AccountSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of the account.' }).exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      })
      .exactOptional(),
    beneficiaryAccount: z
      .string()
      .meta({ description: 'The beneficiary of the account.' })
      .exactOptional(),
    beneficiaryMerchantReference: z
      .string()
      .meta({
        description:
          'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'A description of the account.' }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      })
      .exactOptional(),
    payoutSchedule: PayoutScheduleResponseSchema.meta({
      description: "The account's payout schedule.",
    }).exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .meta({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountEventSchema = z
  .strictObject({
    event: z
      .enum(['InactivateAccount', 'RefundNotPaidOutTransfers'])
      .meta({
        description:
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
      })
      .exactOptional(),
    executionDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date on which the event will take place.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason why this event has been created.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountEvent' })

export type AccountEvent = z.infer<typeof AccountEventSchema>

export const ViasAddressSchema = z
  .strictObject({
    city: z
      .string()
      .meta({
        description:
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
      }),
    houseNumberOrName: z
      .string()
      .meta({ description: 'The number or name of the house.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
      })
      .exactOptional(),
    street: z
      .string()
      .meta({
        description:
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ViasAddress' })

export type ViasAddress = z.infer<typeof ViasAddressSchema>

export const BankAccountDetailSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .meta({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankAccountName: z
      .string()
      .meta({ description: 'The name of the bank account.' })
      .exactOptional(),
    bankAccountReference: z
      .string()
      .meta({ description: 'Merchant reference to the bank account.' })
      .exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      })
      .exactOptional(),
    bankBicSwift: z
      .string()
      .meta({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankCity: z
      .string()
      .meta({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankCode: z
      .string()
      .meta({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankName: z
      .string()
      .meta({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    branchCode: z
      .string()
      .meta({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    checkCode: z
      .string()
      .meta({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      })
      .exactOptional(),
    iban: z
      .string()
      .meta({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerCity: z
      .string()
      .meta({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerCountryCode: z
      .string()
      .meta({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    ownerDateOfBirth: z
      .string()
      .meta({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      })
      .exactOptional(),
    ownerHouseNumberOrName: z
      .string()
      .meta({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerNationality: z
      .string()
      .meta({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    ownerPostalCode: z
      .string()
      .meta({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerState: z
      .string()
      .meta({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerStreet: z
      .string()
      .meta({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    primaryAccount: z
      .boolean()
      .meta({ description: 'If set to true, the bank account is a primary account.' })
      .exactOptional(),
    taxId: z
      .string()
      .meta({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    urlForVerification: z
      .string()
      .meta({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccountDetail' })

export type BankAccountDetail = z.infer<typeof BankAccountDetailSchema>

export const UltimateParentCompanyBusinessDetailsSchema = z
  .strictObject({
    legalBusinessName: z
      .string()
      .meta({ description: 'The legal name of the company.' })
      .exactOptional(),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number of the company.' })
      .exactOptional(),
    stockExchange: z
      .string()
      .meta({ description: 'Market Identifier Code (MIC).' })
      .exactOptional(),
    stockNumber: z
      .string()
      .meta({ description: 'International Securities Identification Number (ISIN).' })
      .exactOptional(),
    stockTicker: z.string().meta({ description: 'Stock Ticker symbol.' }).exactOptional(),
  })
  .meta({ ref: 'UltimateParentCompanyBusinessDetails' })

export type UltimateParentCompanyBusinessDetails = z.infer<
  typeof UltimateParentCompanyBusinessDetailsSchema
>

export const UltimateParentCompanySchema = z
  .strictObject({
    address: ViasAddressSchema.meta({
      description: 'Address of the ultimate parent company.',
    }).exactOptional(),
    businessDetails: UltimateParentCompanyBusinessDetailsSchema.meta({
      description: "Details about the ultimate parent company's business.",
    }).exactOptional(),
    ultimateParentCompanyCode: z
      .string()
      .meta({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UltimateParentCompany' })

export type UltimateParentCompany = z.infer<typeof UltimateParentCompanySchema>

export const ViasNameSchema = z
  .strictObject({
    firstName: z.string().max(80).meta({ description: 'The first name.' }).exactOptional(),
    gender: z
      .enum(['MALE', 'FEMALE', 'UNKNOWN'])
      .meta({
        description:
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
      })
      .exactOptional(),
    infix: z
      .string()
      .max(20)
      .meta({
        description:
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
      })
      .exactOptional(),
    lastName: z.string().max(80).meta({ description: 'The last name.' }).exactOptional(),
  })
  .meta({ ref: 'ViasName' })

export type ViasName = z.infer<typeof ViasNameSchema>

export const PersonalDocumentDataSchema = z
  .strictObject({
    expirationDate: z
      .string()
      .meta({
        description:
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
      })
      .exactOptional(),
    issuerCountry: z
      .string()
      .length(2)
      .meta({
        description:
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
      })
      .exactOptional(),
    issuerState: z
      .string()
      .meta({ description: 'The state where the document was issued (if applicable).' })
      .exactOptional(),
    number: z.string().meta({ description: 'The number in the document.' }).exactOptional(),
    type: z
      .enum(['DRIVINGLICENSE', 'ID', 'PASSPORT', 'SOCIALSECURITY', 'VISA'])
      .meta({
        description:
          'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
      }),
  })
  .meta({ ref: 'PersonalDocumentData' })

export type PersonalDocumentData = z.infer<typeof PersonalDocumentDataSchema>

export const ViasPersonalDataSchema = z
  .strictObject({
    dateOfBirth: z
      .string()
      .meta({
        description:
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
      })
      .exactOptional(),
    documentData: z
      .array(PersonalDocumentDataSchema)
      .meta({
        description:
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
      })
      .exactOptional(),
    nationality: z
      .string()
      .length(2)
      .meta({
        description:
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ViasPersonalData' })

export type ViasPersonalData = z.infer<typeof ViasPersonalDataSchema>

export const ViasPhoneNumberSchema = z
  .strictObject({
    phoneCountryCode: z
      .string()
      .meta({
        description:
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
      })
      .exactOptional(),
    phoneType: z
      .enum(['Fax', 'Landline', 'Mobile', 'SIP'])
      .meta({
        description:
          'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ViasPhoneNumber' })

export type ViasPhoneNumber = z.infer<typeof ViasPhoneNumberSchema>

export const ShareholderContactSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({ description: 'The address of the person.' }).exactOptional(),
    email: z.string().meta({ description: 'The e-mail address of the person.' }).exactOptional(),
    fullPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      })
      .exactOptional(),
    jobTitle: z
      .string()
      .meta({
        description:
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      })
      .exactOptional(),
    name: ViasNameSchema.meta({ description: 'The name of the person.' }).exactOptional(),
    personalData: ViasPersonalDataSchema.meta({
      description: 'Contains information about the person.',
    }).exactOptional(),
    phoneNumber: ViasPhoneNumberSchema.meta({
      description: 'The phone number of the person.',
    }).exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
      })
      .exactOptional(),
    shareholderReference: z
      .string()
      .meta({ description: 'Your reference for the shareholder entry.' })
      .exactOptional(),
    shareholderType: z
      .enum(['Controller', 'Owner', 'Signatory'])
      .meta({
        description:
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
      })
      .exactOptional(),
    webAddress: z
      .string()
      .meta({ description: "The URL of the person's website." })
      .exactOptional(),
  })
  .meta({ ref: 'ShareholderContact' })

export type ShareholderContact = z.infer<typeof ShareholderContactSchema>

export const SignatoryContactSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({ description: 'The address of the person.' }).exactOptional(),
    email: z.string().meta({ description: 'The e-mail address of the person.' }).exactOptional(),
    fullPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      })
      .exactOptional(),
    jobTitle: z
      .string()
      .meta({
        description:
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      })
      .exactOptional(),
    name: ViasNameSchema.meta({ description: 'The name of the person.' }).exactOptional(),
    personalData: ViasPersonalDataSchema.meta({
      description: 'Contains information about the person.',
    }).exactOptional(),
    phoneNumber: ViasPhoneNumberSchema.meta({
      description: 'The phone number of the person.',
    }).exactOptional(),
    signatoryCode: z
      .string()
      .meta({
        description:
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
      })
      .exactOptional(),
    signatoryReference: z
      .string()
      .meta({ description: 'Your reference for the signatory.' })
      .exactOptional(),
    webAddress: z
      .string()
      .meta({ description: "The URL of the person's website." })
      .exactOptional(),
  })
  .meta({ ref: 'SignatoryContact' })

export type SignatoryContact = z.infer<typeof SignatoryContactSchema>

export const BusinessDetailsSchema = z
  .strictObject({
    doingBusinessAs: z
      .string()
      .meta({
        description:
          'The registered name of the company (if it differs from the legal name of the company).',
      })
      .exactOptional(),
    legalBusinessName: z
      .string()
      .meta({ description: 'The legal name of the company.' })
      .exactOptional(),
    listedUltimateParentCompany: z
      .array(UltimateParentCompanySchema)
      .meta({
        description:
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
      })
      .exactOptional(),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number of the company.' })
      .exactOptional(),
    shareholders: z
      .array(ShareholderContactSchema)
      .meta({
        description:
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
      })
      .exactOptional(),
    signatories: z
      .array(SignatoryContactSchema)
      .meta({
        description:
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
      })
      .exactOptional(),
    stockExchange: z
      .string()
      .meta({ description: 'Market Identifier Code (MIC).' })
      .exactOptional(),
    stockNumber: z
      .string()
      .meta({ description: 'International Securities Identification Number (ISIN).' })
      .exactOptional(),
    stockTicker: z.string().meta({ description: 'Stock Ticker symbol.' }).exactOptional(),
    taxId: z.string().meta({ description: 'The tax ID of the company.' }).exactOptional(),
  })
  .meta({ ref: 'BusinessDetails' })

export type BusinessDetails = z.infer<typeof BusinessDetailsSchema>

export const IndividualDetailsSchema = z
  .strictObject({
    name: ViasNameSchema.meta({
      description:
        'The name of the individual.\n>Make sure your account holder registers using the name shown on their Photo ID. \n Maximum length: 80 characters \n Cannot contain numbers. /n Cannot be empty.',
    }).exactOptional(),
    personalData: ViasPersonalDataSchema.meta({
      description: 'Personal information of the individual.',
    }).exactOptional(),
  })
  .meta({ ref: 'IndividualDetails' })

export type IndividualDetails = z.infer<typeof IndividualDetailsSchema>

export const LegalArrangementEntityDetailSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({ description: 'The address of the entity.' }).exactOptional(),
    businessDetails: BusinessDetailsSchema.meta({
      description:
        'Required when creating an entity with `legalEntityType` **Business**, **NonProfit**, **PublicCompany**, or **Partnership**.',
    }).exactOptional(),
    email: z.string().meta({ description: 'The e-mail address of the entity.' }).exactOptional(),
    fullPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      })
      .exactOptional(),
    individualDetails: IndividualDetailsSchema.meta({
      description: 'Required when creating an entity with `legalEntityType` **Individual**.',
    }).exactOptional(),
    legalArrangementEntityCode: z
      .string()
      .meta({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      })
      .exactOptional(),
    legalArrangementEntityReference: z
      .string()
      .meta({ description: 'Your reference for the legal arrangement entity.' })
      .exactOptional(),
    legalArrangementMembers: z
      .array(
        z.enum([
          'Beneficiary',
          'ControllingPerson',
          'Partner',
          'Protector',
          'Settlor',
          'Shareholder',
          'Trustee',
        ]),
      )
      .meta({
        description:
          'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
      })
      .exactOptional(),
    legalEntityType: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({
        description:
          'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
      })
      .exactOptional(),
    phoneNumber: ViasPhoneNumberSchema.meta({
      description: 'The phone number of the entity.',
    }).exactOptional(),
    webAddress: z
      .string()
      .meta({ description: 'The URL of the website of the contact.' })
      .exactOptional(),
  })
  .meta({ ref: 'LegalArrangementEntityDetail' })

export type LegalArrangementEntityDetail = z.infer<typeof LegalArrangementEntityDetailSchema>

export const LegalArrangementDetailSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({ description: 'The address of the legal arrangement.' }),
    legalArrangementCode: z
      .string()
      .meta({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      })
      .exactOptional(),
    legalArrangementEntities: z
      .array(LegalArrangementEntityDetailSchema)
      .meta({
        description:
          'An array containing information about other entities that are part of the legal arrangement.',
      })
      .exactOptional(),
    legalArrangementReference: z
      .string()
      .meta({
        description:
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
      })
      .exactOptional(),
    legalForm: z
      .enum([
        'CashManagementTrust',
        'CorporateUnitTrust',
        'DeceasedEstate',
        'DiscretionaryInvestmentTrust',
        'DiscretionaryServicesManagementTrust',
        'DiscretionaryTradingTrust',
        'FirstHomeSaverAccountsTrust',
        'FixedTrust',
        'FixedUnitTrust',
        'HybridTrust',
        'ListedPublicUnitTrust',
        'OtherTrust',
        'PooledSuperannuationTrust',
        'PublicTradingTrust',
        'UnlistedPublicUnitTrust',
        'LimitedPartnership',
        'FamilyPartnership',
        'OtherPartnership',
      ])
      .meta({
        description:
          'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The legal name of the legal arrangement. Minimum length: 3 characters.',
      }),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number of the legal arrangement.' })
      .exactOptional(),
    taxNumber: z
      .string()
      .meta({ description: 'The tax identification number of the legal arrangement.' })
      .exactOptional(),
    type: z
      .enum(['Association', 'Partnership', 'SoleProprietorship', 'Trust'])
      .meta({
        description:
          'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
      }),
  })
  .meta({ ref: 'LegalArrangementDetail' })

export type LegalArrangementDetail = z.infer<typeof LegalArrangementDetailSchema>

export const PayoutMethodSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({
        description:
          "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      }),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
      })
      .exactOptional(),
    payoutMethodReference: z
      .string()
      .meta({ description: 'Your reference for the payout method.' })
      .exactOptional(),
    recurringDetailReference: z
      .string()
      .meta({
        description:
          "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      }),
    shopperReference: z
      .string()
      .meta({
        description:
          "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      }),
  })
  .meta({ ref: 'PayoutMethod' })

export type PayoutMethod = z.infer<typeof PayoutMethodSchema>

export const StoreDetailSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({
      description:
        'The address of the physical store where the account holder will process payments from.',
    }),
    fullPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      })
      .exactOptional(),
    logo: z.string().meta({ description: 'Store logo for payment method setup.' }).exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The merchant account to which the store belongs.' }),
    merchantCategoryCode: z
      .string()
      .meta({
        description:
          'The merchant category code (MCC) that classifies the business of the account holder.',
      }),
    merchantHouseNumber: z
      .string()
      .meta({ description: 'Merchant house number for payment method setup.' })
      .exactOptional(),
    phoneNumber: ViasPhoneNumberSchema.meta({
      description: 'The phone number of the store.',
    }).exactOptional(),
    shopperInteraction: z
      .enum(['Ecommerce', 'POS'])
      .meta({ description: 'The sales channel. Possible values: **Ecommerce**, **POS**.' })
      .exactOptional(),
    splitConfigurationUUID: z
      .string()
      .meta({
        description:
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
      })
      .exactOptional(),
    status: z
      .enum(['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending'])
      .meta({
        description:
          'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
      })
      .exactOptional(),
    storeName: z
      .string()
      .meta({
        description:
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
      })
      .exactOptional(),
    storeReference: z
      .string()
      .meta({
        description:
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
      })
      .exactOptional(),
    virtualAccount: z
      .string()
      .meta({
        description:
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
      })
      .exactOptional(),
    webAddress: z.string().meta({ description: 'URL of the ecommerce store.' }).exactOptional(),
  })
  .meta({ ref: 'StoreDetail' })

export type StoreDetail = z.infer<typeof StoreDetailSchema>

export const AccountHolderDetailsSchema = z
  .strictObject({
    address: ViasAddressSchema.meta({ description: 'The address of the account holder.' }),
    bankAccountDetails: z
      .array(BankAccountDetailSchema)
      .meta({
        description:
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
      })
      .exactOptional(),
    bankAggregatorDataReference: z
      .string()
      .meta({
        description:
          'The opaque reference value returned by the Adyen API during bank account login.',
      })
      .exactOptional(),
    businessDetails: BusinessDetailsSchema.meta({
      description:
        'Details about the business or nonprofit account holder.\nRequired when creating an account holder with `legalEntity` **Business** or **NonProfit**.',
    }).exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the account holder.' })
      .exactOptional(),
    fullPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      })
      .exactOptional(),
    individualDetails: IndividualDetailsSchema.meta({
      description:
        'Details about the individual account holder.\nRequired when creating an account holder with `legalEntity` **Individual**.\n',
    }).exactOptional(),
    lastReviewDate: z
      .string()
      .meta({
        description:
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
      })
      .exactOptional(),
    legalArrangements: z
      .array(LegalArrangementDetailSchema)
      .meta({
        description:
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
      })
      .exactOptional(),
    merchantCategoryCode: z
      .string()
      .meta({
        description:
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      })
      .exactOptional(),
    payoutMethods: z
      .array(PayoutMethodSchema)
      .meta({
        description:
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
      })
      .exactOptional(),
    phoneNumber: ViasPhoneNumberSchema.meta({
      description:
        'The phone number of the account holder.\n> Required if a `fullPhoneNumber` is not provided.',
    }).exactOptional(),
    principalBusinessAddress: ViasAddressSchema.meta({
      description: 'The principal business address of the account holder.',
    }).exactOptional(),
    storeDetails: z
      .array(StoreDetailSchema)
      .meta({
        description:
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
      })
      .exactOptional(),
    webAddress: z
      .string()
      .meta({ description: 'The URL of the website of the account holder.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountHolderDetails' })

export type AccountHolderDetails = z.infer<typeof AccountHolderDetailsSchema>

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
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
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const AccountPayoutStateSchema = z
  .strictObject({
    allowPayout: z
      .boolean()
      .meta({
        description:
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
      })
      .exactOptional(),
    disableReason: z
      .string()
      .meta({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
      })
      .exactOptional(),
    notAllowedReason: z
      .string()
      .meta({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
      })
      .exactOptional(),
    payoutLimit: AmountSchema.meta({
      description:
        'The maximum amount that payouts are limited to. Only applies if payouts are allowed but limited.',
    }).exactOptional(),
    tierNumber: z
      .int32()
      .meta({ description: 'The payout tier that the account holder occupies.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountPayoutState' })

export type AccountPayoutState = z.infer<typeof AccountPayoutStateSchema>

export const AccountProcessingStateSchema = z
  .strictObject({
    disableReason: z
      .string()
      .meta({ description: 'The reason why processing has been disabled.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Indicates whether the processing of payments is allowed.' })
      .exactOptional(),
    processedFrom: AmountSchema.meta({
      description:
        'The lower bound of the processing tier (i.e., an account holder must have processed at least this amount of money in order to be placed into this tier).',
    }).exactOptional(),
    processedTo: AmountSchema.meta({
      description:
        'The upper bound of the processing tier (i.e., an account holder must have processed less than this amount of money in order to be placed into this tier).',
    }).exactOptional(),
    tierNumber: z
      .int32()
      .meta({ description: 'The processing tier that the account holder occupies.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountProcessingState' })

export type AccountProcessingState = z.infer<typeof AccountProcessingStateSchema>

export const AccountHolderStatusSchema = z
  .strictObject({
    events: z
      .array(AccountEventSchema)
      .meta({ description: 'A list of events scheduled for the account holder.' })
      .exactOptional(),
    payoutState: AccountPayoutStateSchema.meta({
      description: 'The payout state of the account holder.',
    }).exactOptional(),
    processingState: AccountProcessingStateSchema.meta({
      description: 'The processing state of the account holder.',
    }).exactOptional(),
    status: z
      .enum(['Active', 'Closed', 'Inactive', 'Suspended'])
      .meta({
        description:
          'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      }),
    statusReason: z
      .string()
      .meta({ description: 'The reason why the status was assigned to the account holder.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountHolderStatus' })

export type AccountHolderStatus = z.infer<typeof AccountHolderStatusSchema>

export const CloseAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder to be closed.' }),
  })
  .meta({ ref: 'CloseAccountHolderRequest' })

export type CloseAccountHolderRequest = z.infer<typeof CloseAccountHolderRequestSchema>

export const FieldTypeSchema = z
  .strictObject({
    field: z.string().meta({ description: 'The full name of the property.' }).exactOptional(),
    fieldName: z
      .enum([
        'accountCode',
        'accountHolderCode',
        'accountHolderDetails',
        'accountNumber',
        'accountStateType',
        'accountStatus',
        'accountType',
        'address',
        'balanceAccount',
        'balanceAccountActive',
        'balanceAccountCode',
        'balanceAccountId',
        'bankAccount',
        'bankAccountCode',
        'bankAccountName',
        'bankAccountUUID',
        'bankBicSwift',
        'bankCity',
        'bankCode',
        'bankName',
        'bankStatement',
        'branchCode',
        'businessContact',
        'cardToken',
        'checkCode',
        'city',
        'companyRegistration',
        'constitutionalDocument',
        'controller',
        'country',
        'countryCode',
        'currency',
        'currencyCode',
        'dateOfBirth',
        'description',
        'destinationAccountCode',
        'document',
        'documentContent',
        'documentExpirationDate',
        'documentIssuerCountry',
        'documentIssuerState',
        'documentName',
        'documentNumber',
        'documentType',
        'doingBusinessAs',
        'drivingLicence',
        'drivingLicenceBack',
        'drivingLicenceFront',
        'drivingLicense',
        'email',
        'firstName',
        'formType',
        'fullPhoneNumber',
        'gender',
        'hopWebserviceUser',
        'houseNumberOrName',
        'iban',
        'idCard',
        'idCardBack',
        'idCardFront',
        'idNumber',
        'identityDocument',
        'individualDetails',
        'infix',
        'jobTitle',
        'lastName',
        'lastReviewDate',
        'legalArrangement',
        'legalArrangementCode',
        'legalArrangementEntity',
        'legalArrangementEntityCode',
        'legalArrangementLegalForm',
        'legalArrangementMember',
        'legalArrangementMembers',
        'legalArrangementName',
        'legalArrangementReference',
        'legalArrangementRegistrationNumber',
        'legalArrangementTaxNumber',
        'legalArrangementType',
        'legalBusinessName',
        'legalEntity',
        'legalEntityType',
        'linkedViasVirtualAccount',
        'logo',
        'merchantAccount',
        'merchantCategoryCode',
        'merchantHouseNumber',
        'merchantReference',
        'microDeposit',
        'name',
        'nationality',
        'originalReference',
        'ownerCity',
        'ownerCountryCode',
        'ownerDateOfBirth',
        'ownerHouseNumberOrName',
        'ownerName',
        'ownerPostalCode',
        'ownerState',
        'ownerStreet',
        'passport',
        'passportNumber',
        'payoutMethod',
        'payoutMethodCode',
        'payoutSchedule',
        'pciSelfAssessment',
        'personalData',
        'phoneCountryCode',
        'phoneNumber',
        'postalCode',
        'primaryCurrency',
        'reason',
        'registrationNumber',
        'returnUrl',
        'schedule',
        'shareholder',
        'shareholderCode',
        'shareholderCodeAndSignatoryCode',
        'shareholderCodeOrSignatoryCode',
        'shareholderType',
        'shareholderTypes',
        'shopperInteraction',
        'signatory',
        'signatoryCode',
        'socialSecurityNumber',
        'sourceAccountCode',
        'splitAccount',
        'splitConfigurationUUID',
        'splitCurrency',
        'splitValue',
        'splits',
        'stateOrProvince',
        'status',
        'stockExchange',
        'stockNumber',
        'stockTicker',
        'store',
        'storeDetail',
        'storeName',
        'storeReference',
        'street',
        'taxId',
        'tier',
        'tierNumber',
        'transferCode',
        'ultimateParentCompany',
        'ultimateParentCompanyAddressDetails',
        'ultimateParentCompanyAddressDetailsCountry',
        'ultimateParentCompanyBusinessDetails',
        'ultimateParentCompanyBusinessDetailsLegalBusinessName',
        'ultimateParentCompanyBusinessDetailsRegistrationNumber',
        'ultimateParentCompanyCode',
        'ultimateParentCompanyStockExchange',
        'ultimateParentCompanyStockNumber',
        'ultimateParentCompanyStockNumberOrStockTicker',
        'ultimateParentCompanyStockTicker',
        'unknown',
        'value',
        'verificationType',
        'virtualAccount',
        'visaNumber',
        'webAddress',
        'year',
      ])
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FieldType' })

export type FieldType = z.infer<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = z
  .strictObject({
    errorCode: z.int32().meta({ description: 'The validation error code.' }).exactOptional(),
    errorDescription: z
      .string()
      .meta({ description: 'A description of the validation error.' })
      .exactOptional(),
    fieldType: FieldTypeSchema.meta({ description: 'The type of error field.' }).exactOptional(),
  })
  .meta({ ref: 'ErrorFieldType' })

export type ErrorFieldType = z.infer<typeof ErrorFieldTypeSchema>

export const CloseAccountHolderResponseSchema = z
  .strictObject({
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The new status of the Account Holder.',
    }).exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'CloseAccountHolderResponse' })

export type CloseAccountHolderResponse = z.infer<typeof CloseAccountHolderResponseSchema>

export const CloseAccountRequestSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of account to be closed.' }),
  })
  .meta({ ref: 'CloseAccountRequest' })

export type CloseAccountRequest = z.infer<typeof CloseAccountRequestSchema>

export const CloseAccountResponseSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The account code of the account that is closed.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    status: z
      .enum(['Active', 'Closed', 'Inactive', 'Suspended'])
      .meta({
        description:
          'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CloseAccountResponse' })

export type CloseAccountResponse = z.infer<typeof CloseAccountResponseSchema>

export const CloseStoresRequestSchema = z
  .strictObject({
    accountHolderCode: z.string().meta({ description: 'The code of the account holder.' }),
    stores: z.array(z.string()).meta({ description: 'List of stores to be closed.' }),
  })
  .meta({ ref: 'CloseStoresRequest' })

export type CloseStoresRequest = z.infer<typeof CloseStoresRequestSchema>

export const CreateAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description:
          'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
      }),
    accountHolderDetails: AccountHolderDetailsSchema.meta({
      description: 'The details of the prospective account holder.',
    }),
    createDefaultAccount: z
      .boolean()
      .meta({
        description:
          'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      })
      .exactOptional(),
    legalEntity: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
      }),
    primaryCurrency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      })
      .exactOptional(),
    processingTier: z
      .int32()
      .meta({
        description:
          'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
      })
      .exactOptional(),
    verificationProfile: z
      .string()
      .meta({ description: 'The identifier of the profile that applies to this entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountHolderRequest' })

export type CreateAccountHolderRequest = z.infer<typeof CreateAccountHolderRequestSchema>

export const KYCCheckSummarySchema = z
  .strictObject({
    kycCheckCode: z
      .int32()
      .meta({
        description:
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
      })
      .exactOptional(),
    kycCheckDescription: z
      .string()
      .meta({ description: 'A description of the check.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCCheckSummary' })

export type KYCCheckSummary = z.infer<typeof KYCCheckSummarySchema>

export const KYCCheckStatusDataSchema = z
  .strictObject({
    requiredFields: z
      .array(z.string())
      .meta({ description: 'A list of the fields required for execution of the check.' })
      .exactOptional(),
    status: z
      .enum([
        'AWAITING_DATA',
        'DATA_PROVIDED',
        'FAILED',
        'INVALID_DATA',
        'PASSED',
        'PENDING',
        'PENDING_REVIEW',
        'RETRY_LIMIT_REACHED',
        'UNCHECKED',
      ])
      .meta({
        description:
          'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
      }),
    summary: KYCCheckSummarySchema.meta({
      description: 'A summary of the execution of the check.',
    }).exactOptional(),
    type: z
      .enum([
        'BANK_ACCOUNT_VERIFICATION',
        'CARD_VERIFICATION',
        'COMPANY_VERIFICATION',
        'IDENTITY_VERIFICATION',
        'LEGAL_ARRANGEMENT_VERIFICATION',
        'NONPROFIT_VERIFICATION',
        'PASSPORT_VERIFICATION',
        'PAYOUT_METHOD_VERIFICATION',
        'PCI_VERIFICATION',
      ])
      .meta({
        description:
          'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
      }),
  })
  .meta({ ref: 'KYCCheckStatusData' })

export type KYCCheckStatusData = z.infer<typeof KYCCheckStatusDataSchema>

export const KYCCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCCheckResult' })

export type KYCCheckResult = z.infer<typeof KYCCheckResultSchema>

export const KYCLegalArrangementCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    legalArrangementCode: z
      .string()
      .meta({ description: 'The unique ID of the legal arrangement to which the check applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCLegalArrangementCheckResult' })

export type KYCLegalArrangementCheckResult = z.infer<typeof KYCLegalArrangementCheckResultSchema>

export const KYCLegalArrangementEntityCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    legalArrangementCode: z
      .string()
      .meta({ description: 'The unique ID of the legal arrangement to which the entity belongs.' })
      .exactOptional(),
    legalArrangementEntityCode: z
      .string()
      .meta({
        description: 'The unique ID of the legal arrangement entity to which the check applies.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'KYCLegalArrangementEntityCheckResult' })

export type KYCLegalArrangementEntityCheckResult = z.infer<
  typeof KYCLegalArrangementEntityCheckResultSchema
>

export const KYCPayoutMethodCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({ description: 'The unique ID of the payoput method to which the check applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCPayoutMethodCheckResult' })

export type KYCPayoutMethodCheckResult = z.infer<typeof KYCPayoutMethodCheckResultSchema>

export const KYCShareholderCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    legalArrangementCode: z
      .string()
      .meta({
        description:
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
      })
      .exactOptional(),
    legalArrangementEntityCode: z
      .string()
      .meta({
        description:
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
      })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({ description: 'The code of the shareholder to which the check applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCShareholderCheckResult' })

export type KYCShareholderCheckResult = z.infer<typeof KYCShareholderCheckResultSchema>

export const KYCSignatoryCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    signatoryCode: z
      .string()
      .meta({ description: 'The code of the signatory to which the check applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCSignatoryCheckResult' })

export type KYCSignatoryCheckResult = z.infer<typeof KYCSignatoryCheckResultSchema>

export const KYCUltimateParentCompanyCheckResultSchema = z
  .strictObject({
    checks: z
      .array(KYCCheckStatusDataSchema)
      .meta({ description: 'A list of the checks and their statuses.' })
      .exactOptional(),
    ultimateParentCompanyCode: z
      .string()
      .meta({ description: 'The code of the Ultimate Parent Company to which the check applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCUltimateParentCompanyCheckResult' })

export type KYCUltimateParentCompanyCheckResult = z.infer<
  typeof KYCUltimateParentCompanyCheckResultSchema
>

export const KYCVerificationResultSchema = z
  .strictObject({
    accountHolder: KYCCheckResultSchema.meta({
      description: 'The results of the checks on the account holder.',
    }).exactOptional(),
    legalArrangements: z
      .array(KYCLegalArrangementCheckResultSchema)
      .meta({ description: 'The results of the checks on the legal arrangements.' })
      .exactOptional(),
    legalArrangementsEntities: z
      .array(KYCLegalArrangementEntityCheckResultSchema)
      .meta({ description: 'The results of the checks on the legal arrangement entities.' })
      .exactOptional(),
    payoutMethods: z
      .array(KYCPayoutMethodCheckResultSchema)
      .meta({ description: 'The results of the checks on the payout methods.' })
      .exactOptional(),
    shareholders: z
      .array(KYCShareholderCheckResultSchema)
      .meta({ description: 'The results of the checks on the shareholders.' })
      .exactOptional(),
    signatories: z
      .array(KYCSignatoryCheckResultSchema)
      .meta({ description: 'The results of the checks on the signatories.' })
      .exactOptional(),
    ultimateParentCompany: z
      .array(KYCUltimateParentCompanyCheckResultSchema)
      .meta({ description: 'The result of the check on the Ultimate Parent Company.' })
      .exactOptional(),
  })
  .meta({ ref: 'KYCVerificationResult' })

export type KYCVerificationResult = z.infer<typeof KYCVerificationResultSchema>

export const CreateAccountHolderResponseSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The code of a new account created for the account holder.' })
      .exactOptional(),
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the new account holder.' })
      .exactOptional(),
    accountHolderDetails: AccountHolderDetailsSchema.meta({
      description: 'Details of the new account holder.',
    }).exactOptional(),
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The status of the new account holder.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the new account holder.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description: 'A list of fields that caused the `/createAccountHolder` request to fail.',
      })
      .exactOptional(),
    legalEntity: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({ description: 'The type of legal entity of the new account holder.' })
      .exactOptional(),
    primaryCurrency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    verification: KYCVerificationResultSchema.meta({
      description: 'The details of KYC Verification of the account holder.',
    }).exactOptional(),
    verificationProfile: z
      .string()
      .meta({ description: 'The identifier of the profile that applies to this entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountHolderResponse' })

export type CreateAccountHolderResponse = z.infer<typeof CreateAccountHolderResponseSchema>

export const CreateAccountRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of Account Holder under which to create the account.' }),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      })
      .exactOptional(),
    payoutSchedule: z
      .enum([
        'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT',
        'DAILY',
        'DAILY_AU',
        'DAILY_EU',
        'DAILY_SG',
        'DAILY_US',
        'HOLD',
        'MONTHLY',
        'WEEKLY',
        'WEEKLY_MON_TO_FRI_AU',
        'WEEKLY_MON_TO_FRI_EU',
        'WEEKLY_MON_TO_FRI_US',
        'WEEKLY_ON_TUE_FRI_MIDNIGHT',
        'WEEKLY_SUN_TO_THU_AU',
        'WEEKLY_SUN_TO_THU_US',
      ])
      .meta({
        description:
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      })
      .exactOptional(),
    payoutScheduleReason: z
      .string()
      .meta({
        description:
          'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
      })
      .exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .default('STANDARD')
      .meta({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountRequest' })

export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>

export const CreateAccountResponseSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of the new account.' }).exactOptional(),
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder.' })
      .exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the account.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({ description: 'A list of fields that caused the `/createAccount` request to fail.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of key and value pairs containing metadata.' })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      })
      .exactOptional(),
    payoutSchedule: PayoutScheduleResponseSchema.meta({
      description: 'The details of the payout schedule added to the account.',
    }).exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .meta({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    status: z
      .enum(['Active', 'Closed', 'Inactive', 'Suspended'])
      .meta({ description: 'The status of the account.\n>Permitted values: `Active`.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountResponse' })

export type CreateAccountResponse = z.infer<typeof CreateAccountResponseSchema>

export const DeleteBankAccountRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The code of the Account Holder from which to delete the Bank Account(s).',
      }),
    bankAccountUUIDs: z
      .array(z.string())
      .meta({ description: 'The code(s) of the Bank Accounts to be deleted.' }),
  })
  .meta({ ref: 'DeleteBankAccountRequest' })

export type DeleteBankAccountRequest = z.infer<typeof DeleteBankAccountRequestSchema>

export const LegalArrangementRequestSchema = z
  .strictObject({
    legalArrangementCode: z
      .string()
      .meta({
        description:
          'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
      }),
    legalArrangementEntityCodes: z
      .array(z.string())
      .meta({ description: 'List of legal arrangement entities to be deleted.' })
      .exactOptional(),
  })
  .meta({ ref: 'LegalArrangementRequest' })

export type LegalArrangementRequest = z.infer<typeof LegalArrangementRequestSchema>

export const DeleteLegalArrangementRequestSchema = z
  .strictObject({
    accountHolderCode: z.string().meta({ description: 'The code of the account holder.' }),
    legalArrangements: z
      .array(LegalArrangementRequestSchema)
      .meta({ description: 'List of legal arrangements.' }),
  })
  .meta({ ref: 'DeleteLegalArrangementRequest' })

export type DeleteLegalArrangementRequest = z.infer<typeof DeleteLegalArrangementRequestSchema>

export const DeletePayoutMethodRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The code of the account holder, from which to delete the payout methods.',
      }),
    payoutMethodCodes: z
      .array(z.string())
      .meta({ description: 'The codes of the payout methods to be deleted.' }),
  })
  .meta({ ref: 'DeletePayoutMethodRequest' })

export type DeletePayoutMethodRequest = z.infer<typeof DeletePayoutMethodRequestSchema>

export const DeleteShareholderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The code of the Account Holder from which to delete the Shareholders.',
      }),
    shareholderCodes: z
      .array(z.string())
      .meta({ description: 'The code(s) of the Shareholders to be deleted.' }),
  })
  .meta({ ref: 'DeleteShareholderRequest' })

export type DeleteShareholderRequest = z.infer<typeof DeleteShareholderRequestSchema>

export const DeleteSignatoriesRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The code of the account holder from which to delete the signatories.',
      }),
    signatoryCodes: z
      .array(z.string())
      .meta({ description: 'Array of codes of the signatories to be deleted.' }),
  })
  .meta({ ref: 'DeleteSignatoriesRequest' })

export type DeleteSignatoriesRequest = z.infer<typeof DeleteSignatoriesRequestSchema>

export const DocumentDetailSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of account holder, to which the document applies.' })
      .exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the document.' }).exactOptional(),
    documentType: z
      .enum([
        'BANK_STATEMENT',
        'BSN',
        'COMPANY_REGISTRATION_SCREENING',
        'CONSTITUTIONAL_DOCUMENT',
        'DRIVING_LICENCE',
        'DRIVING_LICENCE_BACK',
        'DRIVING_LICENCE_FRONT',
        'ID_CARD',
        'ID_CARD_BACK',
        'ID_CARD_FRONT',
        'PASSPORT',
        'PROOF_OF_RESIDENCY',
        'SSN',
        'SUPPORTING_DOCUMENTS',
      ])
      .meta({
        description:
          "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
      }),
    filename: z.string().meta({ description: 'Filename of the document.' }).exactOptional(),
    legalArrangementCode: z
      .string()
      .meta({
        description:
          'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
      })
      .exactOptional(),
    legalArrangementEntityCode: z
      .string()
      .meta({
        description:
          'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
      })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
      })
      .exactOptional(),
    signatoryCode: z
      .string()
      .meta({
        description:
          'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentDetail' })

export type DocumentDetail = z.infer<typeof DocumentDetailSchema>

export const GenericResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GenericResponse' })

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const GetAccountHolderRequestSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({
        description:
          'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
      })
      .exactOptional(),
    accountHolderCode: z
      .string()
      .meta({
        description:
          'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
      })
      .exactOptional(),
    showDetails: z
      .boolean()
      .meta({ description: 'True if the request should return the account holder details' })
      .exactOptional(),
  })
  .meta({ ref: 'GetAccountHolderRequest' })

export type GetAccountHolderRequest = z.infer<typeof GetAccountHolderRequestSchema>

export const MigratedAccountsSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
      })
      .exactOptional(),
    balanceAccountId: z
      .string()
      .meta({
        description:
          'The unique identifier of the account of the migrated account holder in the balance platform.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MigratedAccounts' })

export type MigratedAccounts = z.infer<typeof MigratedAccountsSchema>

export const MigratedShareholdersSchema = z
  .strictObject({
    legalEntityCode: z
      .string()
      .meta({
        description:
          'The unique identifier of the legal entity of that shareholder in the balance platform.',
      })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The unique identifier of the account of the migrated shareholder in the classic integration.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MigratedShareholders' })

export type MigratedShareholders = z.infer<typeof MigratedShareholdersSchema>

export const MigratedStoresSchema = z
  .strictObject({
    businessLineId: z
      .string()
      .meta({
        description:
          'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
      })
      .exactOptional(),
    storeCode: z
      .string()
      .meta({
        description:
          'The unique identifier of the store associated with the migrated account holder in the classic integration.',
      })
      .exactOptional(),
    storeId: z
      .string()
      .meta({
        description:
          'The unique identifier of the store associated with the migrated account holder in the balance platform.',
      })
      .exactOptional(),
    storeReference: z
      .string()
      .meta({
        description:
          'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MigratedStores' })

export type MigratedStores = z.infer<typeof MigratedStoresSchema>

export const MigrationDataSchema = z
  .strictObject({
    accountHolderId: z
      .string()
      .meta({ description: 'The unique identifier of the account holder in the balance platform.' })
      .exactOptional(),
    balancePlatform: z
      .string()
      .meta({
        description:
          'The unique identifier of the balance platfrom to which the account holder was migrated.',
      })
      .exactOptional(),
    migrated: z
      .boolean()
      .meta({ description: 'Set to **true** if the account holder has been migrated.' })
      .exactOptional(),
    migratedAccounts: z
      .array(MigratedAccountsSchema)
      .meta({
        description:
          'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
      })
      .exactOptional(),
    migratedShareholders: z
      .array(MigratedShareholdersSchema)
      .meta({
        description:
          'Contains the mapping of shareholders associated with the migrated legal entities.',
      })
      .exactOptional(),
    migratedStores: z
      .array(MigratedStoresSchema)
      .meta({
        description:
          'Contains the mapping of business lines and stores associated with the migrated account holder.',
      })
      .exactOptional(),
    migrationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when account holder was migrated.' })
      .exactOptional(),
  })
  .meta({ ref: 'MigrationData' })

export type MigrationData = z.infer<typeof MigrationDataSchema>

export const GetAccountHolderResponseSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder.' })
      .exactOptional(),
    accountHolderDetails: AccountHolderDetailsSchema.meta({
      description: 'Details of the account holder.',
    }).exactOptional(),
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The status of the account holder.',
    }).exactOptional(),
    accounts: z
      .array(AccountSchema)
      .meta({ description: 'A list of the accounts under the account holder.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the account holder.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    legalEntity: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({ description: 'The legal entity of the account holder.' })
      .exactOptional(),
    migrationData: MigrationDataSchema.meta({
      description: 'Details of the account holder migrated to the balance platform.',
    }).exactOptional(),
    primaryCurrency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    systemUpToDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time that shows how up to date is the information in the response.',
      })
      .exactOptional(),
    verification: KYCVerificationResultSchema.meta({
      description: 'The details of KYC Verification of the account holder.',
    }).exactOptional(),
    verificationProfile: z
      .string()
      .meta({ description: 'The identifier of the profile that applies to this entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetAccountHolderResponse' })

export type GetAccountHolderResponse = z.infer<typeof GetAccountHolderResponseSchema>

export const GetAccountHolderStatusResponseSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder.' })
      .exactOptional(),
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The status of the Account Holder.',
    }).exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetAccountHolderStatusResponse' })

export type GetAccountHolderStatusResponse = z.infer<typeof GetAccountHolderStatusResponseSchema>

export const GetTaxFormRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The account holder code you provided when you created the account holder.',
      }),
    formType: z
      .string()
      .meta({ description: 'Type of the requested tax form. For example, 1099-K.' }),
    year: z.int32().meta({ description: 'Applicable tax year in the YYYY format.' }),
  })
  .meta({ ref: 'GetTaxFormRequest' })

export type GetTaxFormRequest = z.infer<typeof GetTaxFormRequestSchema>

export const GetTaxFormResponseSchema = z
  .strictObject({
    content: z
      .string()
      .meta({ description: 'The content of the tax form in the Base64 binary format.' })
      .exactOptional(),
    contentType: z
      .string()
      .meta({ description: 'The content type of the tax form.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetTaxFormResponse' })

export type GetTaxFormResponse = z.infer<typeof GetTaxFormResponseSchema>

export const GetUploadedDocumentsRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder for which to retrieve the documents.' }),
    bankAccountUUID: z
      .string()
      .meta({ description: 'The code of the Bank Account for which to retrieve the documents.' })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({ description: 'The code of the Shareholder for which to retrieve the documents.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetUploadedDocumentsRequest' })

export type GetUploadedDocumentsRequest = z.infer<typeof GetUploadedDocumentsRequestSchema>

export const GetUploadedDocumentsResponseSchema = z
  .strictObject({
    documentDetails: z
      .array(DocumentDetailSchema)
      .meta({ description: 'A list of the documents and their details.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetUploadedDocumentsResponse' })

export type GetUploadedDocumentsResponse = z.infer<typeof GetUploadedDocumentsResponseSchema>

export const PerformVerificationRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder to verify.' }),
    accountStateType: z
      .enum([
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ])
      .meta({
        description:
          'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
      }),
    tier: z.int32().meta({ description: 'The tier required for the account holder.' }),
  })
  .meta({ ref: 'PerformVerificationRequest' })

export type PerformVerificationRequest = z.infer<typeof PerformVerificationRequestSchema>

export const ServiceErrorSchema = z
  .strictObject({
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

export const SuspendAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder to be suspended.' }),
  })
  .meta({ ref: 'SuspendAccountHolderRequest' })

export type SuspendAccountHolderRequest = z.infer<typeof SuspendAccountHolderRequestSchema>

export const SuspendAccountHolderResponseSchema = z
  .strictObject({
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The new status of the Account Holder.',
    }).exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'SuspendAccountHolderResponse' })

export type SuspendAccountHolderResponse = z.infer<typeof SuspendAccountHolderResponseSchema>

export const UnSuspendAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder to be reinstated.' }),
  })
  .meta({ ref: 'UnSuspendAccountHolderRequest' })

export type UnSuspendAccountHolderRequest = z.infer<typeof UnSuspendAccountHolderRequestSchema>

export const UnSuspendAccountHolderResponseSchema = z
  .strictObject({
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The new status of the Account Holder.',
    }).exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'UnSuspendAccountHolderResponse' })

export type UnSuspendAccountHolderResponse = z.infer<typeof UnSuspendAccountHolderResponseSchema>

export const UpdateAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder to be updated.' }),
    accountHolderDetails: AccountHolderDetailsSchema.meta({
      description:
        'The details to which the Account Holder should be updated.\n\nRequired if a processingTier is not provided.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      })
      .exactOptional(),
    legalEntity: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
      })
      .exactOptional(),
    primaryCurrency: z
      .string()
      .meta({
        description:
          'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
        deprecated: true,
      })
      .exactOptional(),
    processingTier: z
      .int32()
      .meta({
        description:
          'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
      })
      .exactOptional(),
    verificationProfile: z
      .string()
      .meta({ description: 'The identifier of the profile that applies to this entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAccountHolderRequest' })

export type UpdateAccountHolderRequest = z.infer<typeof UpdateAccountHolderRequestSchema>

export const UpdateAccountHolderResponseSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder.' })
      .exactOptional(),
    accountHolderDetails: AccountHolderDetailsSchema.meta({
      description: 'Details of the account holder.',
    }).exactOptional(),
    accountHolderStatus: AccountHolderStatusSchema.meta({
      description: 'The new status of the account holder.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the account holder.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      })
      .exactOptional(),
    legalEntity: z
      .enum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'])
      .meta({ description: 'The legal entity of the account holder.' })
      .exactOptional(),
    primaryCurrency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    verification: KYCVerificationResultSchema.meta({
      description: 'The details of KYC Verification of the account holder.',
    }).exactOptional(),
    verificationProfile: z
      .string()
      .meta({ description: 'The identifier of the profile that applies to this entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAccountHolderResponse' })

export type UpdateAccountHolderResponse = z.infer<typeof UpdateAccountHolderResponseSchema>

export const UpdateAccountHolderStateRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder on which to update the state.' }),
    disable: z
      .boolean()
      .meta({
        description: 'If true, disable the requested state.  If false, enable the requested state.',
      }),
    reason: z
      .string()
      .meta({
        description:
          'The reason that the state is being updated.\n>Required if the state is being disabled.',
      })
      .exactOptional(),
    stateType: z
      .enum([
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ])
      .meta({
        description: 'The state to be updated.\n>Permitted values are: `Processing`, `Payout`',
      }),
  })
  .meta({ ref: 'UpdateAccountHolderStateRequest' })

export type UpdateAccountHolderStateRequest = z.infer<typeof UpdateAccountHolderStateRequestSchema>

export const UpdatePayoutScheduleRequestSchema = z
  .strictObject({
    action: z
      .enum(['CLOSE', 'NOTHING', 'UPDATE'])
      .meta({
        description:
          'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
      })
      .exactOptional(),
    schedule: z
      .enum([
        'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT',
        'DAILY',
        'DAILY_AU',
        'DAILY_EU',
        'DAILY_SG',
        'DAILY_US',
        'HOLD',
        'MONTHLY',
        'WEEKLY',
        'WEEKLY_MON_TO_FRI_AU',
        'WEEKLY_MON_TO_FRI_EU',
        'WEEKLY_MON_TO_FRI_US',
        'WEEKLY_ON_TUE_FRI_MIDNIGHT',
        'WEEKLY_SUN_TO_THU_AU',
        'WEEKLY_SUN_TO_THU_US',
      ])
      .meta({
        description:
          'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      }),
  })
  .meta({ ref: 'UpdatePayoutScheduleRequest' })

export type UpdatePayoutScheduleRequest = z.infer<typeof UpdatePayoutScheduleRequestSchema>

export const UpdateAccountRequestSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of the account to update.' }),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      })
      .exactOptional(),
    payoutSchedule: UpdatePayoutScheduleRequestSchema.meta({
      description: 'The details of the payout schedule to which the account must be updated.',
    }).exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .meta({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAccountRequest' })

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UpdateAccountResponseSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of the account.' }),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the account.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({ description: 'A list of fields that caused the `/updateAccount` request to fail.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of key and value pairs containing metadata.' })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      })
      .exactOptional(),
    payoutSchedule: PayoutScheduleResponseSchema.meta({
      description: 'The details of the payout schedule to which the account is updated.',
    }).exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .meta({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'UpdateAccountResponse' })

export type UpdateAccountResponse = z.infer<typeof UpdateAccountResponseSchema>

export const UploadDocumentRequestSchema = z
  .strictObject({
    documentContent: z
      .string()
      .meta({
        description:
          'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
      }),
    documentDetail: DocumentDetailSchema.meta({
      description: 'Details of the document being submitted.',
    }),
  })
  .meta({ ref: 'UploadDocumentRequest' })

export type UploadDocumentRequest = z.infer<typeof UploadDocumentRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const Generic400Example = {
  summary: 'Response code 400. Bad Request.',
  value: { status: 400, errorCode: '702', message: 'Unexpected input: I', errorType: 'validation' },
}
export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '10_003',
    message: 'Failed to authorize user',
    errorType: 'security',
  },
}
export const PostCheckAccountHolderBasicExample = {
  summary: 'Check the account holder.',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', accountStateType: 'Processing', tier: '2' },
}
export const PostCloseAccountCloseAccountExample = {
  summary: 'Close an account',
  value: { accountCode: 'CODE_OF_ACCOUNT' },
}
export const PostCloseAccountHolderBasicExample = {
  summary: 'Close an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostCreateAccountBasicExample = {
  summary: 'Add an account to an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostCreateAccountHolderBusinessExample = {
  summary: 'Create business account holder',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            shareholderType: 'Controller',
            name: { firstName: 'John', lastName: 'Carpenter' },
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
          },
        ],
      },
      email: 'test@email.com',
      webAddress: 'https://www.your-website.com',
    },
    legalEntity: 'Business',
  },
}
export const PostCreateAccountHolderBusiness200Example = {
  summary: 'Business account holder created',
  value: {
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'test@email.com',
      merchantCategoryCode: 'MCC_DEFAULT_VALUE',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
      events: [],
    },
    legalEntity: 'Business',
    invalidFields: [],
    verification: {},
  },
}
export const PostCreateAccountHolderIndividualExample = {
  summary: 'Create individual account holder',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      address: { country: 'US' },
      webAddress: 'https://www.your-website.com',
    },
    legalEntity: 'Individual',
  },
}
export const PostCreateAccountHolderIndividual200Example = {
  summary: 'Individual account holder created',
  value: {
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [],
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      merchantCategoryCode: '5045',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
      events: [],
    },
    legalEntity: 'Individual',
    invalidFields: [],
    verification: {},
  },
}
export const PostDeleteBankAccountsBasicExample = {
  summary: 'Delete bank accounts',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    bankAccountUUIDs: ['eeb6ed22-3bae-483c-83b9-bc2097a75d40'],
  },
}
export const PostDeleteLegalArrangementsArrangementsExample = {
  summary: 'Delete legal arrangements',
  description: 'Example request for deleting legal arrangements',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    legalArrangements: [{ legalArrangementCode: 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c' }],
  },
}
export const PostDeleteLegalArrangementsArrangements200Example = {
  summary: 'Legal arrangement deleted',
  value: { invalidFields: [], pspReference: '8816080397613514' },
}
export const PostDeleteLegalArrangementsArrangements400Example = {
  summary: 'Response code 400. Bad Request.',
  value: {
    invalidFields: [
      {
        errorCode: 34,
        errorDescription:
          "An invalid legalArrangementCode code is provided for value 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c'",
        fieldType: {
          field: 'AccountHolderDetails.LegalArrangements.legalArrangementCode',
          fieldName: 'legalArrangementCode',
        },
      },
    ],
    pspReference: '9916613322577326',
  },
}
export const PostDeleteLegalArrangementsEntitiesExample = {
  summary: 'Delete legal arrangement entities',
  description: 'Example request for deleting legal arrangement entities',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    legalArrangements: [
      {
        legalArrangementCode: 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c',
        legalArrangementEntityCodes: ['755881d3-d6b0-4b34-8ace-1caceb8add63'],
      },
    ],
  },
}
export const PostDeleteLegalArrangementsEntities200Example = {
  summary: 'Legal arrangement entities deleted',
  value: { invalidFields: [], pspReference: '8816080397613514' },
}
export const PostDeleteLegalArrangementsEntities400Example = {
  summary: 'Response code 400. Bad Request.',
  value: {
    invalidFields: [
      {
        errorCode: 34,
        errorDescription:
          "An invalid legalArrangementEntityCode code is provided for value 'c92bb932-4867-4cef-bf9d-4ecde37745cf'",
        fieldType: {
          field:
            'AccountHolderDetails.LegalArrangements.LegalArrangementsEntities.legalArrangementEntityCode',
          fieldName: 'legalArrangementEntityCode',
        },
      },
    ],
    pspReference: '9916613324987358',
  },
}
export const PostDeletePayoutMethodsBasicExample = {
  summary: 'Delete a payout method',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    payoutMethodCodes: ['34b6ed22-3bae-483c-83b9-bc2097a75d40'],
  },
}
export const PostDeleteShareholdersBasicExample = {
  summary: 'Delete shareholders',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    shareholderCodes: ['9188218c-576e-4cbe-8e86-72722f453920'],
  },
}
export const PostGetAccountHolderAccountCodeExample = {
  summary: 'Get an account holder',
  value: { accountCode: 'CODE_OF_ACCOUNT' },
}
export const PostGetAccountHolderAccountHolderCodeExample = {
  summary: 'Get an account holder for the account',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostGetTaxFormBasicExample = {
  summary: 'Get a tax form',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', formType: '1099-K', year: 2020 },
}
export const PostGetUploadedDocumentsBasicExample = {
  summary: 'Get uploaded documents',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', bankAccountUUID: 'EXAMPLE_UUID' },
}
export const PostSuspendAccountHolderBasicExample = {
  summary: 'Suspend an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostUnSuspendAccountHolderBasicExample = {
  summary: 'Unsuspend an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostUpdateAccountBasicExample = {
  summary: 'Set a payout schedule',
  value: {
    accountCode: 'CODE_OF_ACCOUNT',
    payoutSchedule: { schedule: 'WEEKLY', action: 'CLOSE' },
  },
}
export const PostUpdateAccountHolderAddShareholdersExample = {
  summary: 'Add shareholders',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      businessDetails: {
        shareholders: [
          {
            shareholderType: 'Controller',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            address: {
              city: 'San Francisco',
              country: 'US',
              houseNumberOrName: '274',
              postalCode: '94107',
              stateOrProvince: 'CA',
              street: 'Brannan',
            },
            email: 'testshareholder2@email.com',
            personalData: {
              dateOfBirth: '1970-01-01',
              documentData: [{ number: '1234567890', type: 'ID' }],
            },
          },
        ],
        taxId: '123456789',
      },
      email: 'test@email.com',
      fullPhoneNumber: '+14154890281',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
}
export const PostUpdateAccountHolderAddShareholders200Example = {
  summary: 'Shareholders added',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      bankAccountDetails: [],
      businessDetails: {
        shareholders: [
          {
            address: {
              city: 'San Francisco',
              country: 'US',
              houseNumberOrName: '274',
              postalCode: '94107',
              stateOrProvince: 'CA',
              street: 'Brannan',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            personalData: {
              dateOfBirth: '1970-01-01',
              documentData: [{ number: '1234567890', type: 'ID' }],
            },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
        taxId: '123456789',
      },
      email: 'test@email.com',
      payoutMethods: [],
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
}
export const PostUpdateAccountHolderBankAccountDetailsExample = {
  summary: 'Update bank account details',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      bankAccountDetails: [
        {
          accountNumber: '1678116852',
          branchCode: '053101273',
          countryCode: 'US',
          currencyCode: 'USD',
          ownerName: 'Tim Green',
          ownerHouseNumberOrName: '100',
          ownerStreet: 'Main Street',
          ownerPostalCode: '02894',
          ownerCity: 'Springfield',
          ownerState: 'AZ',
          ownerCountryCode: 'US',
        },
      ],
    },
  },
}
export const PostUpdateAccountHolderBankAccountDetails200Example = {
  summary: 'Bank account details updated',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [
        {
          accountNumber: '######6852',
          bankAccountUUID: 'BANK_ACCOUNT_UUID',
          branchCode: '053101273',
          countryCode: 'US',
          currencyCode: 'USD',
          ownerCity: 'Springfield',
          ownerCountryCode: 'US',
          ownerHouseNumberOrName: '100',
          ownerName: 'Tim Green',
          ownerPostalCode: '02894',
          ownerState: 'AZ',
          ownerStreet: 'Main Street',
          primaryAccount: false,
        },
      ],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'tim@green.com',
      merchantCategoryCode: 'MCC_DEFAULT_VALUE',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
    },
    legalEntity: 'Business',
    verification: {},
  },
}
export const PostUpdateAccountHolderBusinessDetailsExample = {
  summary: 'Update business details',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      businessDetails: {
        shareholders: [
          {
            shareholderType: 'Owner',
            address: {
              city: 'Amsterdam',
              country: 'NL',
              houseNumberOrName: '1',
              postalCode: '1111AA',
              stateOrProvince: 'NH',
              street: 'Main Street',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
          },
        ],
        taxId: 'BV123456789',
      },
      email: 'test@email.com',
      fullPhoneNumber: '+31612345678',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
}
export const PostUpdateAccountHolderBusinessDetails200Example = {
  summary: 'Business details updated',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      bankAccountDetails: [],
      businessDetails: {
        shareholders: [
          {
            address: {
              city: 'Amsterdam',
              country: 'NL',
              houseNumberOrName: '1',
              postalCode: '1111AA',
              stateOrProvince: 'NH',
              street: 'Main Street',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Owner',
          },
        ],
        taxId: 'BV123456789',
      },
      email: 'test@email.com',
      payoutMethods: [],
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
}
export const PostUpdateAccountHolderGeneralExample = {
  summary: 'Update individual with documentData property',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: {
        city: 'NY',
        country: 'US',
        postalCode: '12345',
        stateOrProvince: 'NH',
        street: 'Main Street',
        houseNumberOrName: '100',
      },
      email: 'test@adyen.com',
      merchantCategoryCode: '7999',
      fullPhoneNumber: '+31612345678',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
}
export const PostUpdateAccountHolderGeneral200Example = {
  summary: 'Individual updated with documentData property',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: {
        city: 'NY',
        country: 'US',
        houseNumberOrName: '100',
        postalCode: '12345',
        stateOrProvince: 'NH',
        street: 'Main Street',
      },
      bankAccountDetails: [],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'test@adyen.com',
      merchantCategoryCode: 'UPDATE_MCC',
      payoutMethods: [],
      phoneNumber: { phoneCountryCode: 'NL', phoneNumber: '612345678', phoneType: 'Landline' },
      webAddress: 'http://www.accountholderwebsite.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
    },
    legalEntity: 'Business',
    verification: {},
  },
}
export const PostUpdateAccountHolderStateBasicExample = {
  summary: 'Update account holder state',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    disable: true,
    reason: 'test reason payout',
    stateType: 'Payout',
  },
}
export const PostUploadDocumentBasicExample = {
  summary: 'Upload a document',
  value: {
    documentContent: 'dGVzdCBkb2N1bWVudCBjb250ZW50',
    documentDetail: {
      accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
      documentType: 'PASSPORT',
      filename: 'passport.png',
      description: 'test passport description',
    },
  },
}
