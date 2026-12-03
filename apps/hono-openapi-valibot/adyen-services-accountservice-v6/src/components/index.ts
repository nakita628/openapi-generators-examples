import * as v from 'valibot'

export const PayoutScheduleResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      nextScheduledPayout: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of the next scheduled payout.'),
      ),
      schedule: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PayoutScheduleResponse' }),
)

export type PayoutScheduleResponse = v.InferOutput<typeof PayoutScheduleResponseSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(v.string(), v.description('The code of the account.')),
      bankAccountUUID: v.pipe(
        v.string(),
        v.description(
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
        ),
      ),
      beneficiaryAccount: v.pipe(v.string(), v.description('The beneficiary of the account.')),
      beneficiaryMerchantReference: v.pipe(
        v.string(),
        v.description(
          'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A description of the account.')),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
        ),
      ),
      payoutMethodCode: v.pipe(
        v.string(),
        v.description(
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
        ),
      ),
      payoutSchedule: v.pipe(
        PayoutScheduleResponseSchema,
        v.description("The account's payout schedule."),
      ),
      payoutSpeed: v.pipe(
        v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']),
        v.description(
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      event: v.pipe(
        v.picklist(['InactivateAccount', 'RefundNotPaidOutTransfers']),
        v.description(
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
        ),
      ),
      executionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date on which the event will take place.'),
      ),
      reason: v.pipe(v.string(), v.description('The reason why this event has been created.')),
    }),
  ),
  v.metadata({ ref: 'AccountEvent' }),
)

export type AccountEvent = v.InferOutput<typeof AccountEventSchema>

export const ViasAddressSchema = v.pipe(
  v.strictObject({
    city: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
        ),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
      ),
    ),
    houseNumberOrName: v.optional(
      v.pipe(v.string(), v.description('The number or name of the house.')),
    ),
    postalCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
        ),
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
        ),
      ),
    ),
    street: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ViasAddress' }),
)

export type ViasAddress = v.InferOutput<typeof ViasAddressSchema>

export const BankAccountDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankAccountName: v.pipe(v.string(), v.description('The name of the bank account.')),
      bankAccountReference: v.pipe(
        v.string(),
        v.description('Merchant reference to the bank account.'),
      ),
      bankAccountUUID: v.pipe(
        v.string(),
        v.description(
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
        ),
      ),
      bankBicSwift: v.pipe(
        v.string(),
        v.description(
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankCity: v.pipe(
        v.string(),
        v.description(
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankCode: v.pipe(
        v.string(),
        v.description(
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankName: v.pipe(
        v.string(),
        v.description(
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      branchCode: v.pipe(
        v.string(),
        v.description(
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      checkCode: v.pipe(
        v.string(),
        v.description(
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
        ),
      ),
      iban: v.pipe(
        v.string(),
        v.description(
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerCity: v.pipe(
        v.string(),
        v.description(
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerCountryCode: v.pipe(
        v.string(),
        v.description(
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      ownerDateOfBirth: v.pipe(
        v.string(),
        v.description(
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        ),
        v.metadata({ deprecated: true }),
      ),
      ownerHouseNumberOrName: v.pipe(
        v.string(),
        v.description(
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description(
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerNationality: v.pipe(
        v.string(),
        v.description(
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      ownerPostalCode: v.pipe(
        v.string(),
        v.description(
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerState: v.pipe(
        v.string(),
        v.description(
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerStreet: v.pipe(
        v.string(),
        v.description(
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      primaryAccount: v.pipe(
        v.boolean(),
        v.description('If set to true, the bank account is a primary account.'),
      ),
      taxId: v.pipe(
        v.string(),
        v.description(
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      urlForVerification: v.pipe(
        v.string(),
        v.description(
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BankAccountDetail' }),
)

export type BankAccountDetail = v.InferOutput<typeof BankAccountDetailSchema>

export const UltimateParentCompanyBusinessDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      legalBusinessName: v.pipe(v.string(), v.description('The legal name of the company.')),
      registrationNumber: v.pipe(
        v.string(),
        v.description('The registration number of the company.'),
      ),
      stockExchange: v.pipe(v.string(), v.description('Market Identifier Code (MIC).')),
      stockNumber: v.pipe(
        v.string(),
        v.description('International Securities Identification Number (ISIN).'),
      ),
      stockTicker: v.pipe(v.string(), v.description('Stock Ticker symbol.')),
    }),
  ),
  v.metadata({ ref: 'UltimateParentCompanyBusinessDetails' }),
)

export type UltimateParentCompanyBusinessDetails = v.InferOutput<
  typeof UltimateParentCompanyBusinessDetailsSchema
>

export const UltimateParentCompanySchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(ViasAddressSchema, v.description('Address of the ultimate parent company.')),
      businessDetails: v.pipe(
        UltimateParentCompanyBusinessDetailsSchema,
        v.description("Details about the ultimate parent company's business."),
      ),
      ultimateParentCompanyCode: v.pipe(
        v.string(),
        v.description(
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UltimateParentCompany' }),
)

export type UltimateParentCompany = v.InferOutput<typeof UltimateParentCompanySchema>

export const ViasNameSchema = v.pipe(
  v.partial(
    v.strictObject({
      firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
      gender: v.pipe(
        v.picklist(['MALE', 'FEMALE', 'UNKNOWN']),
        v.description(
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
        ),
      ),
      infix: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20)),
        v.description(
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
        ),
      ),
      lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
    }),
  ),
  v.metadata({ ref: 'ViasName' }),
)

export type ViasName = v.InferOutput<typeof ViasNameSchema>

export const PersonalDocumentDataSchema = v.pipe(
  v.strictObject({
    expirationDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
        ),
      ),
    ),
    issuerCountry: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description(
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
        ),
      ),
    ),
    issuerState: v.optional(
      v.pipe(v.string(), v.description('The state where the document was issued (if applicable).')),
    ),
    number: v.optional(v.pipe(v.string(), v.description('The number in the document.'))),
    type: v.pipe(
      v.picklist(['DRIVINGLICENSE', 'ID', 'PASSPORT', 'SOCIALSECURITY', 'VISA']),
      v.description(
        'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
      ),
    ),
  }),
  v.metadata({ ref: 'PersonalDocumentData' }),
)

export type PersonalDocumentData = v.InferOutput<typeof PersonalDocumentDataSchema>

export const ViasPersonalDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateOfBirth: v.pipe(
        v.string(),
        v.description(
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
        ),
      ),
      documentData: v.pipe(
        v.array(PersonalDocumentDataSchema),
        v.description(
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
        ),
      ),
      nationality: v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description(
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ViasPersonalData' }),
)

export type ViasPersonalData = v.InferOutput<typeof ViasPersonalDataSchema>

export const ViasPhoneNumberSchema = v.pipe(
  v.partial(
    v.strictObject({
      phoneCountryCode: v.pipe(
        v.string(),
        v.description(
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
        ),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
        ),
      ),
      phoneType: v.pipe(
        v.picklist(['Fax', 'Landline', 'Mobile', 'SIP']),
        v.description(
          'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ViasPhoneNumber' }),
)

export type ViasPhoneNumber = v.InferOutput<typeof ViasPhoneNumberSchema>

export const ShareholderContactSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(ViasAddressSchema, v.description('The address of the person.')),
      email: v.pipe(v.string(), v.description('The e-mail address of the person.')),
      fullPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
        ),
      ),
      jobTitle: v.pipe(
        v.string(),
        v.description(
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
        ),
      ),
      name: v.pipe(ViasNameSchema, v.description('The name of the person.')),
      personalData: v.pipe(
        ViasPersonalDataSchema,
        v.description('Contains information about the person.'),
      ),
      phoneNumber: v.pipe(ViasPhoneNumberSchema, v.description('The phone number of the person.')),
      shareholderCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
        ),
      ),
      shareholderReference: v.pipe(
        v.string(),
        v.description('Your reference for the shareholder entry.'),
      ),
      shareholderType: v.pipe(
        v.picklist(['Controller', 'Owner', 'Signatory']),
        v.description(
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
        ),
      ),
      webAddress: v.pipe(v.string(), v.description("The URL of the person's website.")),
    }),
  ),
  v.metadata({ ref: 'ShareholderContact' }),
)

export type ShareholderContact = v.InferOutput<typeof ShareholderContactSchema>

export const SignatoryContactSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(ViasAddressSchema, v.description('The address of the person.')),
      email: v.pipe(v.string(), v.description('The e-mail address of the person.')),
      fullPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
        ),
      ),
      jobTitle: v.pipe(
        v.string(),
        v.description(
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
        ),
      ),
      name: v.pipe(ViasNameSchema, v.description('The name of the person.')),
      personalData: v.pipe(
        ViasPersonalDataSchema,
        v.description('Contains information about the person.'),
      ),
      phoneNumber: v.pipe(ViasPhoneNumberSchema, v.description('The phone number of the person.')),
      signatoryCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
        ),
      ),
      signatoryReference: v.pipe(v.string(), v.description('Your reference for the signatory.')),
      webAddress: v.pipe(v.string(), v.description("The URL of the person's website.")),
    }),
  ),
  v.metadata({ ref: 'SignatoryContact' }),
)

export type SignatoryContact = v.InferOutput<typeof SignatoryContactSchema>

export const BusinessDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      doingBusinessAs: v.pipe(
        v.string(),
        v.description(
          'The registered name of the company (if it differs from the legal name of the company).',
        ),
      ),
      legalBusinessName: v.pipe(v.string(), v.description('The legal name of the company.')),
      listedUltimateParentCompany: v.pipe(
        v.array(UltimateParentCompanySchema),
        v.description(
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
        ),
      ),
      registrationNumber: v.pipe(
        v.string(),
        v.description('The registration number of the company.'),
      ),
      shareholders: v.pipe(
        v.array(ShareholderContactSchema),
        v.description(
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
        ),
      ),
      signatories: v.pipe(
        v.array(SignatoryContactSchema),
        v.description(
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
        ),
      ),
      stockExchange: v.pipe(v.string(), v.description('Market Identifier Code (MIC).')),
      stockNumber: v.pipe(
        v.string(),
        v.description('International Securities Identification Number (ISIN).'),
      ),
      stockTicker: v.pipe(v.string(), v.description('Stock Ticker symbol.')),
      taxId: v.pipe(v.string(), v.description('The tax ID of the company.')),
    }),
  ),
  v.metadata({ ref: 'BusinessDetails' }),
)

export type BusinessDetails = v.InferOutput<typeof BusinessDetailsSchema>

export const IndividualDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        ViasNameSchema,
        v.description(
          'The name of the individual.\n>Make sure your account holder registers using the name shown on their Photo ID. \n Maximum length: 80 characters \n Cannot contain numbers. /n Cannot be empty.',
        ),
      ),
      personalData: v.pipe(
        ViasPersonalDataSchema,
        v.description('Personal information of the individual.'),
      ),
    }),
  ),
  v.metadata({ ref: 'IndividualDetails' }),
)

export type IndividualDetails = v.InferOutput<typeof IndividualDetailsSchema>

export const LegalArrangementEntityDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(ViasAddressSchema, v.description('The address of the entity.')),
      businessDetails: v.pipe(
        BusinessDetailsSchema,
        v.description(
          'Required when creating an entity with `legalEntityType` **Business**, **NonProfit**, **PublicCompany**, or **Partnership**.',
        ),
      ),
      email: v.pipe(v.string(), v.description('The e-mail address of the entity.')),
      fullPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
        ),
      ),
      individualDetails: v.pipe(
        IndividualDetailsSchema,
        v.description('Required when creating an entity with `legalEntityType` **Individual**.'),
      ),
      legalArrangementEntityCode: v.pipe(
        v.string(),
        v.description(
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
        ),
      ),
      legalArrangementEntityReference: v.pipe(
        v.string(),
        v.description('Your reference for the legal arrangement entity.'),
      ),
      legalArrangementMembers: v.pipe(
        v.array(
          v.picklist([
            'Beneficiary',
            'ControllingPerson',
            'Partner',
            'Protector',
            'Settlor',
            'Shareholder',
            'Trustee',
          ]),
        ),
        v.description(
          'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
        ),
      ),
      legalEntityType: v.pipe(
        v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
        v.description(
          'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
        ),
      ),
      phoneNumber: v.pipe(ViasPhoneNumberSchema, v.description('The phone number of the entity.')),
      webAddress: v.pipe(v.string(), v.description('The URL of the website of the contact.')),
    }),
  ),
  v.metadata({ ref: 'LegalArrangementEntityDetail' }),
)

export type LegalArrangementEntityDetail = v.InferOutput<typeof LegalArrangementEntityDetailSchema>

export const LegalArrangementDetailSchema = v.pipe(
  v.strictObject({
    address: v.pipe(ViasAddressSchema, v.description('The address of the legal arrangement.')),
    legalArrangementCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
        ),
      ),
    ),
    legalArrangementEntities: v.optional(
      v.pipe(
        v.array(LegalArrangementEntityDetailSchema),
        v.description(
          'An array containing information about other entities that are part of the legal arrangement.',
        ),
      ),
    ),
    legalArrangementReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
        ),
      ),
    ),
    legalForm: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The legal name of the legal arrangement. Minimum length: 3 characters.'),
    ),
    registrationNumber: v.optional(
      v.pipe(v.string(), v.description('The registration number of the legal arrangement.')),
    ),
    taxNumber: v.optional(
      v.pipe(v.string(), v.description('The tax identification number of the legal arrangement.')),
    ),
    type: v.pipe(
      v.picklist(['Association', 'Partnership', 'SoleProprietorship', 'Trust']),
      v.description(
        'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
      ),
    ),
  }),
  v.metadata({ ref: 'LegalArrangementDetail' }),
)

export type LegalArrangementDetail = v.InferOutput<typeof LegalArrangementDetailSchema>

export const PayoutMethodSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      ),
    ),
    payoutMethodCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
        ),
      ),
    ),
    payoutMethodReference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the payout method.')),
    ),
    recurringDetailReference: v.pipe(
      v.string(),
      v.description(
        "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description(
        "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
      ),
    ),
  }),
  v.metadata({ ref: 'PayoutMethod' }),
)

export type PayoutMethod = v.InferOutput<typeof PayoutMethodSchema>

export const StoreDetailSchema = v.pipe(
  v.strictObject({
    address: v.pipe(
      ViasAddressSchema,
      v.description(
        'The address of the physical store where the account holder will process payments from.',
      ),
    ),
    fullPhoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
        ),
      ),
    ),
    logo: v.optional(v.pipe(v.string(), v.description('Store logo for payment method setup.'))),
    merchantAccount: v.pipe(
      v.string(),
      v.description('The merchant account to which the store belongs.'),
    ),
    merchantCategoryCode: v.pipe(
      v.string(),
      v.description(
        'The merchant category code (MCC) that classifies the business of the account holder.',
      ),
    ),
    merchantHouseNumber: v.optional(
      v.pipe(v.string(), v.description('Merchant house number for payment method setup.')),
    ),
    phoneNumber: v.optional(
      v.pipe(ViasPhoneNumberSchema, v.description('The phone number of the store.')),
    ),
    shopperInteraction: v.optional(
      v.pipe(
        v.picklist(['Ecommerce', 'POS']),
        v.description('The sales channel. Possible values: **Ecommerce**, **POS**.'),
      ),
    ),
    splitConfigurationUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending']),
        v.description(
          'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
        ),
      ),
    ),
    storeName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
        ),
      ),
    ),
    storeReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
        ),
      ),
    ),
    virtualAccount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
        ),
      ),
    ),
    webAddress: v.optional(v.pipe(v.string(), v.description('URL of the ecommerce store.'))),
  }),
  v.metadata({ ref: 'StoreDetail' }),
)

export type StoreDetail = v.InferOutput<typeof StoreDetailSchema>

export const AccountHolderDetailsSchema = v.pipe(
  v.strictObject({
    address: v.pipe(ViasAddressSchema, v.description('The address of the account holder.')),
    bankAccountDetails: v.optional(
      v.pipe(
        v.array(BankAccountDetailSchema),
        v.description(
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
        ),
      ),
    ),
    bankAggregatorDataReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The opaque reference value returned by the Adyen API during bank account login.',
        ),
      ),
    ),
    businessDetails: v.optional(
      v.pipe(
        BusinessDetailsSchema,
        v.description(
          'Details about the business or nonprofit account holder.\nRequired when creating an account holder with `legalEntity` **Business** or **NonProfit**.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(v.string(), v.description('The email address of the account holder.')),
    ),
    fullPhoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
        ),
      ),
    ),
    individualDetails: v.optional(
      v.pipe(
        IndividualDetailsSchema,
        v.description(
          'Details about the individual account holder.\nRequired when creating an account holder with `legalEntity` **Individual**.\n',
        ),
      ),
    ),
    lastReviewDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
        ),
      ),
    ),
    legalArrangements: v.optional(
      v.pipe(
        v.array(LegalArrangementDetailSchema),
        v.description(
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
        ),
      ),
    ),
    merchantCategoryCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
        ),
      ),
    ),
    payoutMethods: v.optional(
      v.pipe(
        v.array(PayoutMethodSchema),
        v.description(
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
        ),
      ),
    ),
    phoneNumber: v.optional(
      v.pipe(
        ViasPhoneNumberSchema,
        v.description(
          'The phone number of the account holder.\n> Required if a `fullPhoneNumber` is not provided.',
        ),
      ),
    ),
    principalBusinessAddress: v.optional(
      v.pipe(
        ViasAddressSchema,
        v.description('The principal business address of the account holder.'),
      ),
    ),
    storeDetails: v.optional(
      v.pipe(
        v.array(StoreDetailSchema),
        v.description(
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
        ),
      ),
    ),
    webAddress: v.optional(
      v.pipe(v.string(), v.description('The URL of the website of the account holder.')),
    ),
  }),
  v.metadata({ ref: 'AccountHolderDetails' }),
)

export type AccountHolderDetails = v.InferOutput<typeof AccountHolderDetailsSchema>

export const AmountSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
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
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const AccountPayoutStateSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowPayout: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
        ),
      ),
      disableReason: v.pipe(
        v.string(),
        v.description(
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
        ),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
        ),
      ),
      notAllowedReason: v.pipe(
        v.string(),
        v.description(
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
        ),
      ),
      payoutLimit: v.pipe(
        AmountSchema,
        v.description(
          'The maximum amount that payouts are limited to. Only applies if payouts are allowed but limited.',
        ),
      ),
      tierNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The payout tier that the account holder occupies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountPayoutState' }),
)

export type AccountPayoutState = v.InferOutput<typeof AccountPayoutStateSchema>

export const AccountProcessingStateSchema = v.pipe(
  v.partial(
    v.strictObject({
      disableReason: v.pipe(
        v.string(),
        v.description('The reason why processing has been disabled.'),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Indicates whether the processing of payments is allowed.'),
      ),
      processedFrom: v.pipe(
        AmountSchema,
        v.description(
          'The lower bound of the processing tier (i.e., an account holder must have processed at least this amount of money in order to be placed into this tier).',
        ),
      ),
      processedTo: v.pipe(
        AmountSchema,
        v.description(
          'The upper bound of the processing tier (i.e., an account holder must have processed less than this amount of money in order to be placed into this tier).',
        ),
      ),
      tierNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The processing tier that the account holder occupies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountProcessingState' }),
)

export type AccountProcessingState = v.InferOutput<typeof AccountProcessingStateSchema>

export const AccountHolderStatusSchema = v.pipe(
  v.strictObject({
    events: v.optional(
      v.pipe(
        v.array(AccountEventSchema),
        v.description('A list of events scheduled for the account holder.'),
      ),
    ),
    payoutState: v.optional(
      v.pipe(AccountPayoutStateSchema, v.description('The payout state of the account holder.')),
    ),
    processingState: v.optional(
      v.pipe(
        AccountProcessingStateSchema,
        v.description('The processing state of the account holder.'),
      ),
    ),
    status: v.pipe(
      v.picklist(['Active', 'Closed', 'Inactive', 'Suspended']),
      v.description(
        'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      ),
    ),
    statusReason: v.optional(
      v.pipe(
        v.string(),
        v.description('The reason why the status was assigned to the account holder.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AccountHolderStatus' }),
)

export type AccountHolderStatus = v.InferOutput<typeof AccountHolderStatusSchema>

export const CloseAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder to be closed.'),
    ),
  }),
  v.metadata({ ref: 'CloseAccountHolderRequest' }),
)

export type CloseAccountHolderRequest = v.InferOutput<typeof CloseAccountHolderRequestSchema>

export const FieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.pipe(v.string(), v.description('The full name of the property.')),
      fieldName: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of the field.'),
      ),
      shareholderCode: v.pipe(
        v.string(),
        v.description(
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FieldType' }),
)

export type FieldType = v.InferOutput<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The validation error code.'),
      ),
      errorDescription: v.pipe(v.string(), v.description('A description of the validation error.')),
      fieldType: v.pipe(FieldTypeSchema, v.description('The type of error field.')),
    }),
  ),
  v.metadata({ ref: 'ErrorFieldType' }),
)

export type ErrorFieldType = v.InferOutput<typeof ErrorFieldTypeSchema>

export const CloseAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The new status of the Account Holder.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'CloseAccountHolderResponse' }),
)

export type CloseAccountHolderResponse = v.InferOutput<typeof CloseAccountHolderResponseSchema>

export const CloseAccountRequestSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(v.string(), v.description('The code of account to be closed.')),
  }),
  v.metadata({ ref: 'CloseAccountRequest' }),
)

export type CloseAccountRequest = v.InferOutput<typeof CloseAccountRequestSchema>

export const CloseAccountResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(
        v.string(),
        v.description('The account code of the account that is closed.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      status: v.pipe(
        v.picklist(['Active', 'Closed', 'Inactive', 'Suspended']),
        v.description(
          'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CloseAccountResponse' }),
)

export type CloseAccountResponse = v.InferOutput<typeof CloseAccountResponseSchema>

export const CloseStoresRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
    stores: v.pipe(v.array(v.string()), v.description('List of stores to be closed.')),
  }),
  v.metadata({ ref: 'CloseStoresRequest' }),
)

export type CloseStoresRequest = v.InferOutput<typeof CloseStoresRequestSchema>

export const CreateAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description(
        'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
      ),
    ),
    accountHolderDetails: v.pipe(
      AccountHolderDetailsSchema,
      v.description('The details of the prospective account holder.'),
    ),
    createDefaultAccount: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
        ),
      ),
    ),
    legalEntity: v.pipe(
      v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
      v.description(
        'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
      ),
    ),
    primaryCurrency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    processingTier: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
        ),
      ),
    ),
    verificationProfile: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the profile that applies to this entity.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateAccountHolderRequest' }),
)

export type CreateAccountHolderRequest = v.InferOutput<typeof CreateAccountHolderRequestSchema>

export const KYCCheckSummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      kycCheckCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
        ),
      ),
      kycCheckDescription: v.pipe(v.string(), v.description('A description of the check.')),
    }),
  ),
  v.metadata({ ref: 'KYCCheckSummary' }),
)

export type KYCCheckSummary = v.InferOutput<typeof KYCCheckSummarySchema>

export const KYCCheckStatusDataSchema = v.pipe(
  v.strictObject({
    requiredFields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of the fields required for execution of the check.'),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'AWAITING_DATA',
        'DATA_PROVIDED',
        'FAILED',
        'INVALID_DATA',
        'PASSED',
        'PENDING',
        'PENDING_REVIEW',
        'RETRY_LIMIT_REACHED',
        'UNCHECKED',
      ]),
      v.description(
        'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
      ),
    ),
    summary: v.optional(
      v.pipe(KYCCheckSummarySchema, v.description('A summary of the execution of the check.')),
    ),
    type: v.pipe(
      v.picklist([
        'BANK_ACCOUNT_VERIFICATION',
        'CARD_VERIFICATION',
        'COMPANY_VERIFICATION',
        'IDENTITY_VERIFICATION',
        'LEGAL_ARRANGEMENT_VERIFICATION',
        'NONPROFIT_VERIFICATION',
        'PASSPORT_VERIFICATION',
        'PAYOUT_METHOD_VERIFICATION',
        'PCI_VERIFICATION',
      ]),
      v.description(
        'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
      ),
    ),
  }),
  v.metadata({ ref: 'KYCCheckStatusData' }),
)

export type KYCCheckStatusData = v.InferOutput<typeof KYCCheckStatusDataSchema>

export const KYCCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCCheckResult' }),
)

export type KYCCheckResult = v.InferOutput<typeof KYCCheckResultSchema>

export const KYCLegalArrangementCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      legalArrangementCode: v.pipe(
        v.string(),
        v.description('The unique ID of the legal arrangement to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCLegalArrangementCheckResult' }),
)

export type KYCLegalArrangementCheckResult = v.InferOutput<
  typeof KYCLegalArrangementCheckResultSchema
>

export const KYCLegalArrangementEntityCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      legalArrangementCode: v.pipe(
        v.string(),
        v.description('The unique ID of the legal arrangement to which the entity belongs.'),
      ),
      legalArrangementEntityCode: v.pipe(
        v.string(),
        v.description('The unique ID of the legal arrangement entity to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCLegalArrangementEntityCheckResult' }),
)

export type KYCLegalArrangementEntityCheckResult = v.InferOutput<
  typeof KYCLegalArrangementEntityCheckResultSchema
>

export const KYCPayoutMethodCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      payoutMethodCode: v.pipe(
        v.string(),
        v.description('The unique ID of the payoput method to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCPayoutMethodCheckResult' }),
)

export type KYCPayoutMethodCheckResult = v.InferOutput<typeof KYCPayoutMethodCheckResultSchema>

export const KYCShareholderCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      legalArrangementCode: v.pipe(
        v.string(),
        v.description(
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
        ),
      ),
      legalArrangementEntityCode: v.pipe(
        v.string(),
        v.description(
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
        ),
      ),
      shareholderCode: v.pipe(
        v.string(),
        v.description('The code of the shareholder to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCShareholderCheckResult' }),
)

export type KYCShareholderCheckResult = v.InferOutput<typeof KYCShareholderCheckResultSchema>

export const KYCSignatoryCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      signatoryCode: v.pipe(
        v.string(),
        v.description('The code of the signatory to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCSignatoryCheckResult' }),
)

export type KYCSignatoryCheckResult = v.InferOutput<typeof KYCSignatoryCheckResultSchema>

export const KYCUltimateParentCompanyCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      checks: v.pipe(
        v.array(KYCCheckStatusDataSchema),
        v.description('A list of the checks and their statuses.'),
      ),
      ultimateParentCompanyCode: v.pipe(
        v.string(),
        v.description('The code of the Ultimate Parent Company to which the check applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCUltimateParentCompanyCheckResult' }),
)

export type KYCUltimateParentCompanyCheckResult = v.InferOutput<
  typeof KYCUltimateParentCompanyCheckResultSchema
>

export const KYCVerificationResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolder: v.pipe(
        KYCCheckResultSchema,
        v.description('The results of the checks on the account holder.'),
      ),
      legalArrangements: v.pipe(
        v.array(KYCLegalArrangementCheckResultSchema),
        v.description('The results of the checks on the legal arrangements.'),
      ),
      legalArrangementsEntities: v.pipe(
        v.array(KYCLegalArrangementEntityCheckResultSchema),
        v.description('The results of the checks on the legal arrangement entities.'),
      ),
      payoutMethods: v.pipe(
        v.array(KYCPayoutMethodCheckResultSchema),
        v.description('The results of the checks on the payout methods.'),
      ),
      shareholders: v.pipe(
        v.array(KYCShareholderCheckResultSchema),
        v.description('The results of the checks on the shareholders.'),
      ),
      signatories: v.pipe(
        v.array(KYCSignatoryCheckResultSchema),
        v.description('The results of the checks on the signatories.'),
      ),
      ultimateParentCompany: v.pipe(
        v.array(KYCUltimateParentCompanyCheckResultSchema),
        v.description('The result of the check on the Ultimate Parent Company.'),
      ),
    }),
  ),
  v.metadata({ ref: 'KYCVerificationResult' }),
)

export type KYCVerificationResult = v.InferOutput<typeof KYCVerificationResultSchema>

export const CreateAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(
        v.string(),
        v.description('The code of a new account created for the account holder.'),
      ),
      accountHolderCode: v.pipe(v.string(), v.description('The code of the new account holder.')),
      accountHolderDetails: v.pipe(
        AccountHolderDetailsSchema,
        v.description('Details of the new account holder.'),
      ),
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The status of the new account holder.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the new account holder.')),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description('A list of fields that caused the `/createAccountHolder` request to fail.'),
      ),
      legalEntity: v.pipe(
        v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
        v.description('The type of legal entity of the new account holder.'),
      ),
      primaryCurrency: v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        ),
        v.metadata({ deprecated: true }),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      verification: v.pipe(
        KYCVerificationResultSchema,
        v.description('The details of KYC Verification of the account holder.'),
      ),
      verificationProfile: v.pipe(
        v.string(),
        v.description('The identifier of the profile that applies to this entity.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateAccountHolderResponse' }),
)

export type CreateAccountHolderResponse = v.InferOutput<typeof CreateAccountHolderResponseSchema>

export const CreateAccountRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of Account Holder under which to create the account.'),
    ),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
        ),
      ),
    ),
    payoutMethodCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
        ),
      ),
    ),
    payoutSchedule: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
        ),
      ),
    ),
    payoutScheduleReason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
        ),
      ),
    ),
    payoutSpeed: v.pipe(
      v.optional(v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']), 'STANDARD'),
      v.description(
        'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateAccountRequest' }),
)

export type CreateAccountRequest = v.InferOutput<typeof CreateAccountRequestSchema>

export const CreateAccountResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(v.string(), v.description('The code of the new account.')),
      accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
      bankAccountUUID: v.pipe(
        v.string(),
        v.description(
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the account.')),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description('A list of fields that caused the `/createAccount` request to fail.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A set of key and value pairs containing metadata.'),
      ),
      payoutMethodCode: v.pipe(
        v.string(),
        v.description(
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
        ),
      ),
      payoutSchedule: v.pipe(
        PayoutScheduleResponseSchema,
        v.description('The details of the payout schedule added to the account.'),
      ),
      payoutSpeed: v.pipe(
        v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']),
        v.description(
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      status: v.pipe(
        v.picklist(['Active', 'Closed', 'Inactive', 'Suspended']),
        v.description('The status of the account.\n>Permitted values: `Active`.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateAccountResponse' }),
)

export type CreateAccountResponse = v.InferOutput<typeof CreateAccountResponseSchema>

export const DeleteBankAccountRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder from which to delete the Bank Account(s).'),
    ),
    bankAccountUUIDs: v.pipe(
      v.array(v.string()),
      v.description('The code(s) of the Bank Accounts to be deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteBankAccountRequest' }),
)

export type DeleteBankAccountRequest = v.InferOutput<typeof DeleteBankAccountRequestSchema>

export const LegalArrangementRequestSchema = v.pipe(
  v.strictObject({
    legalArrangementCode: v.pipe(
      v.string(),
      v.description(
        'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
      ),
    ),
    legalArrangementEntityCodes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of legal arrangement entities to be deleted.'),
      ),
    ),
  }),
  v.metadata({ ref: 'LegalArrangementRequest' }),
)

export type LegalArrangementRequest = v.InferOutput<typeof LegalArrangementRequestSchema>

export const DeleteLegalArrangementRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
    legalArrangements: v.pipe(
      v.array(LegalArrangementRequestSchema),
      v.description('List of legal arrangements.'),
    ),
  }),
  v.metadata({ ref: 'DeleteLegalArrangementRequest' }),
)

export type DeleteLegalArrangementRequest = v.InferOutput<
  typeof DeleteLegalArrangementRequestSchema
>

export const DeletePayoutMethodRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the account holder, from which to delete the payout methods.'),
    ),
    payoutMethodCodes: v.pipe(
      v.array(v.string()),
      v.description('The codes of the payout methods to be deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeletePayoutMethodRequest' }),
)

export type DeletePayoutMethodRequest = v.InferOutput<typeof DeletePayoutMethodRequestSchema>

export const DeleteShareholderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder from which to delete the Shareholders.'),
    ),
    shareholderCodes: v.pipe(
      v.array(v.string()),
      v.description('The code(s) of the Shareholders to be deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteShareholderRequest' }),
)

export type DeleteShareholderRequest = v.InferOutput<typeof DeleteShareholderRequestSchema>

export const DeleteSignatoriesRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the account holder from which to delete the signatories.'),
    ),
    signatoryCodes: v.pipe(
      v.array(v.string()),
      v.description('Array of codes of the signatories to be deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteSignatoriesRequest' }),
)

export type DeleteSignatoriesRequest = v.InferOutput<typeof DeleteSignatoriesRequestSchema>

export const DocumentDetailSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The code of account holder, to which the document applies.'),
      ),
    ),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of the document.'))),
    documentType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
      ),
    ),
    filename: v.optional(v.pipe(v.string(), v.description('Filename of the document.'))),
    legalArrangementCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
        ),
      ),
    ),
    legalArrangementEntityCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
        ),
      ),
    ),
    shareholderCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
        ),
      ),
    ),
    signatoryCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DocumentDetail' }),
)

export type DocumentDetail = v.InferOutput<typeof DocumentDetailSchema>

export const GenericResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GenericResponse' }),
)

export type GenericResponse = v.InferOutput<typeof GenericResponseSchema>

export const GetAccountHolderRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(
        v.string(),
        v.description(
          'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
        ),
      ),
      accountHolderCode: v.pipe(
        v.string(),
        v.description(
          'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
        ),
      ),
      showDetails: v.pipe(
        v.boolean(),
        v.description('True if the request should return the account holder details'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetAccountHolderRequest' }),
)

export type GetAccountHolderRequest = v.InferOutput<typeof GetAccountHolderRequestSchema>

export const MigratedAccountsSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the account of the migrated account holder in the classic integration.',
        ),
      ),
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the account of the migrated account holder in the balance platform.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MigratedAccounts' }),
)

export type MigratedAccounts = v.InferOutput<typeof MigratedAccountsSchema>

export const MigratedShareholdersSchema = v.pipe(
  v.partial(
    v.strictObject({
      legalEntityCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the legal entity of that shareholder in the balance platform.',
        ),
      ),
      shareholderCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the account of the migrated shareholder in the classic integration.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MigratedShareholders' }),
)

export type MigratedShareholders = v.InferOutput<typeof MigratedShareholdersSchema>

export const MigratedStoresSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessLineId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
        ),
      ),
      storeCode: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the store associated with the migrated account holder in the classic integration.',
        ),
      ),
      storeId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the store associated with the migrated account holder in the balance platform.',
        ),
      ),
      storeReference: v.pipe(
        v.string(),
        v.description(
          'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MigratedStores' }),
)

export type MigratedStores = v.InferOutput<typeof MigratedStoresSchema>

export const MigrationDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderId: v.pipe(
        v.string(),
        v.description('The unique identifier of the account holder in the balance platform.'),
      ),
      balancePlatform: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the balance platfrom to which the account holder was migrated.',
        ),
      ),
      migrated: v.pipe(
        v.boolean(),
        v.description('Set to **true** if the account holder has been migrated.'),
      ),
      migratedAccounts: v.pipe(
        v.array(MigratedAccountsSchema),
        v.description(
          'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
        ),
      ),
      migratedShareholders: v.pipe(
        v.array(MigratedShareholdersSchema),
        v.description(
          'Contains the mapping of shareholders associated with the migrated legal entities.',
        ),
      ),
      migratedStores: v.pipe(
        v.array(MigratedStoresSchema),
        v.description(
          'Contains the mapping of business lines and stores associated with the migrated account holder.',
        ),
      ),
      migrationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when account holder was migrated.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MigrationData' }),
)

export type MigrationData = v.InferOutput<typeof MigrationDataSchema>

export const GetAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
      accountHolderDetails: v.pipe(
        AccountHolderDetailsSchema,
        v.description('Details of the account holder.'),
      ),
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The status of the account holder.'),
      ),
      accounts: v.pipe(
        v.array(AccountSchema),
        v.description('A list of the accounts under the account holder.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the account holder.')),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      legalEntity: v.pipe(
        v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
        v.description('The legal entity of the account holder.'),
      ),
      migrationData: v.pipe(
        MigrationDataSchema,
        v.description('Details of the account holder migrated to the balance platform.'),
      ),
      primaryCurrency: v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      systemUpToDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time that shows how up to date is the information in the response.'),
      ),
      verification: v.pipe(
        KYCVerificationResultSchema,
        v.description('The details of KYC Verification of the account holder.'),
      ),
      verificationProfile: v.pipe(
        v.string(),
        v.description('The identifier of the profile that applies to this entity.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetAccountHolderResponse' }),
)

export type GetAccountHolderResponse = v.InferOutput<typeof GetAccountHolderResponseSchema>

export const GetAccountHolderStatusResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderCode: v.pipe(v.string(), v.description('The code of the Account Holder.')),
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The status of the Account Holder.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GetAccountHolderStatusResponse' }),
)

export type GetAccountHolderStatusResponse = v.InferOutput<
  typeof GetAccountHolderStatusResponseSchema
>

export const GetTaxFormRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The account holder code you provided when you created the account holder.'),
    ),
    formType: v.pipe(
      v.string(),
      v.description('Type of the requested tax form. For example, 1099-K.'),
    ),
    year: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Applicable tax year in the YYYY format.'),
    ),
  }),
  v.metadata({ ref: 'GetTaxFormRequest' }),
)

export type GetTaxFormRequest = v.InferOutput<typeof GetTaxFormRequestSchema>

export const GetTaxFormResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.pipe(
        v.string(),
        v.description('The content of the tax form in the Base64 binary format.'),
      ),
      contentType: v.pipe(v.string(), v.description('The content type of the tax form.')),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GetTaxFormResponse' }),
)

export type GetTaxFormResponse = v.InferOutput<typeof GetTaxFormResponseSchema>

export const GetUploadedDocumentsRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder for which to retrieve the documents.'),
    ),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description('The code of the Bank Account for which to retrieve the documents.'),
      ),
    ),
    shareholderCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The code of the Shareholder for which to retrieve the documents.'),
      ),
    ),
  }),
  v.metadata({ ref: 'GetUploadedDocumentsRequest' }),
)

export type GetUploadedDocumentsRequest = v.InferOutput<typeof GetUploadedDocumentsRequestSchema>

export const GetUploadedDocumentsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      documentDetails: v.pipe(
        v.array(DocumentDetailSchema),
        v.description('A list of the documents and their details.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'GetUploadedDocumentsResponse' }),
)

export type GetUploadedDocumentsResponse = v.InferOutput<typeof GetUploadedDocumentsResponseSchema>

export const PerformVerificationRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the account holder to verify.'),
    ),
    accountStateType: v.pipe(
      v.picklist([
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ]),
      v.description(
        'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
      ),
    ),
    tier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The tier required for the account holder.'),
    ),
  }),
  v.metadata({ ref: 'PerformVerificationRequest' }),
)

export type PerformVerificationRequest = v.InferOutput<typeof PerformVerificationRequestSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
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

export const SuspendAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the account holder to be suspended.'),
    ),
  }),
  v.metadata({ ref: 'SuspendAccountHolderRequest' }),
)

export type SuspendAccountHolderRequest = v.InferOutput<typeof SuspendAccountHolderRequestSchema>

export const SuspendAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The new status of the Account Holder.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'SuspendAccountHolderResponse' }),
)

export type SuspendAccountHolderResponse = v.InferOutput<typeof SuspendAccountHolderResponseSchema>

export const UnSuspendAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the account holder to be reinstated.'),
    ),
  }),
  v.metadata({ ref: 'UnSuspendAccountHolderRequest' }),
)

export type UnSuspendAccountHolderRequest = v.InferOutput<
  typeof UnSuspendAccountHolderRequestSchema
>

export const UnSuspendAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The new status of the Account Holder.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'UnSuspendAccountHolderResponse' }),
)

export type UnSuspendAccountHolderResponse = v.InferOutput<
  typeof UnSuspendAccountHolderResponseSchema
>

export const UpdateAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder to be updated.'),
    ),
    accountHolderDetails: v.optional(
      v.pipe(
        AccountHolderDetailsSchema,
        v.description(
          'The details to which the Account Holder should be updated.\n\nRequired if a processingTier is not provided.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
        ),
      ),
    ),
    legalEntity: v.optional(
      v.pipe(
        v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
        v.description(
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
        ),
      ),
    ),
    primaryCurrency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    processingTier: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
        ),
      ),
    ),
    verificationProfile: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the profile that applies to this entity.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateAccountHolderRequest' }),
)

export type UpdateAccountHolderRequest = v.InferOutput<typeof UpdateAccountHolderRequestSchema>

export const UpdateAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
      accountHolderDetails: v.pipe(
        AccountHolderDetailsSchema,
        v.description('Details of the account holder.'),
      ),
      accountHolderStatus: v.pipe(
        AccountHolderStatusSchema,
        v.description('The new status of the account holder.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the account holder.')),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
        ),
      ),
      legalEntity: v.pipe(
        v.picklist(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany']),
        v.description('The legal entity of the account holder.'),
      ),
      primaryCurrency: v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        ),
        v.metadata({ deprecated: true }),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      verification: v.pipe(
        KYCVerificationResultSchema,
        v.description('The details of KYC Verification of the account holder.'),
      ),
      verificationProfile: v.pipe(
        v.string(),
        v.description('The identifier of the profile that applies to this entity.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountHolderResponse' }),
)

export type UpdateAccountHolderResponse = v.InferOutput<typeof UpdateAccountHolderResponseSchema>

export const UpdateAccountHolderStateRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder on which to update the state.'),
    ),
    disable: v.pipe(
      v.boolean(),
      v.description('If true, disable the requested state.  If false, enable the requested state.'),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason that the state is being updated.\n>Required if the state is being disabled.',
        ),
      ),
    ),
    stateType: v.pipe(
      v.picklist([
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ]),
      v.description('The state to be updated.\n>Permitted values are: `Processing`, `Payout`'),
    ),
  }),
  v.metadata({ ref: 'UpdateAccountHolderStateRequest' }),
)

export type UpdateAccountHolderStateRequest = v.InferOutput<
  typeof UpdateAccountHolderStateRequestSchema
>

export const UpdatePayoutScheduleRequestSchema = v.pipe(
  v.strictObject({
    action: v.optional(
      v.pipe(
        v.picklist(['CLOSE', 'NOTHING', 'UPDATE']),
        v.description(
          'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
        ),
      ),
    ),
    schedule: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdatePayoutScheduleRequest' }),
)

export type UpdatePayoutScheduleRequest = v.InferOutput<typeof UpdatePayoutScheduleRequestSchema>

export const UpdateAccountRequestSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(v.string(), v.description('The code of the account to update.')),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
        ),
      ),
    ),
    payoutMethodCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
        ),
      ),
    ),
    payoutSchedule: v.optional(
      v.pipe(
        UpdatePayoutScheduleRequestSchema,
        v.description('The details of the payout schedule to which the account must be updated.'),
      ),
    ),
    payoutSpeed: v.optional(
      v.pipe(
        v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']),
        v.description(
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateAccountRequest' }),
)

export type UpdateAccountRequest = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UpdateAccountResponseSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(v.string(), v.description('The code of the account.')),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of the account.'))),
    invalidFields: v.optional(
      v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description('A list of fields that caused the `/updateAccount` request to fail.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('A set of key and value pairs containing metadata.'),
      ),
    ),
    payoutMethodCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
        ),
      ),
    ),
    payoutSchedule: v.optional(
      v.pipe(
        PayoutScheduleResponseSchema,
        v.description('The details of the payout schedule to which the account is updated.'),
      ),
    ),
    payoutSpeed: v.optional(
      v.pipe(
        v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']),
        v.description(
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
        ),
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
    ),
    resultCode: v.optional(v.pipe(v.string(), v.description('The result code.'))),
  }),
  v.metadata({ ref: 'UpdateAccountResponse' }),
)

export type UpdateAccountResponse = v.InferOutput<typeof UpdateAccountResponseSchema>

export const UploadDocumentRequestSchema = v.pipe(
  v.strictObject({
    documentContent: v.pipe(
      v.string(),
      v.description(
        'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
      ),
    ),
    documentDetail: v.pipe(
      DocumentDetailSchema,
      v.description('Details of the document being submitted.'),
    ),
  }),
  v.metadata({ ref: 'UploadDocumentRequest' }),
)

export type UploadDocumentRequest = v.InferOutput<typeof UploadDocumentRequestSchema>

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
