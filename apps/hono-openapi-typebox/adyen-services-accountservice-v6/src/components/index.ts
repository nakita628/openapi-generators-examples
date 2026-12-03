import { Type, type Static } from 'typebox'

export const PayoutScheduleResponseSchema = Type.Object(
  {
    nextScheduledPayout: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date of the next scheduled payout.' }),
    ),
    schedule: Type.Optional(
      Type.Union(
        [
          Type.Literal('BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT'),
          Type.Literal('DAILY'),
          Type.Literal('DAILY_AU'),
          Type.Literal('DAILY_EU'),
          Type.Literal('DAILY_SG'),
          Type.Literal('DAILY_US'),
          Type.Literal('HOLD'),
          Type.Literal('MONTHLY'),
          Type.Literal('WEEKLY'),
          Type.Literal('WEEKLY_MON_TO_FRI_AU'),
          Type.Literal('WEEKLY_MON_TO_FRI_EU'),
          Type.Literal('WEEKLY_MON_TO_FRI_US'),
          Type.Literal('WEEKLY_ON_TUE_FRI_MIDNIGHT'),
          Type.Literal('WEEKLY_SUN_TO_THU_AU'),
          Type.Literal('WEEKLY_SUN_TO_THU_US'),
        ],
        {
          description:
            'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
        },
      ),
    ),
  },
  { ref: 'PayoutScheduleResponse', additionalProperties: false },
)

export type PayoutScheduleResponse = Static<typeof PayoutScheduleResponseSchema>

export const AccountSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String({ description: 'The code of the account.' })),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    beneficiaryAccount: Type.Optional(
      Type.String({ description: 'The beneficiary of the account.' }),
    ),
    beneficiaryMerchantReference: Type.Optional(
      Type.String({
        description:
          'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the account.' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Type.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      }),
    ),
  },
  { ref: 'Account', additionalProperties: false },
)

export type Account = Static<typeof AccountSchema>

export const AccountEventSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Union([Type.Literal('InactivateAccount'), Type.Literal('RefundNotPaidOutTransfers')], {
        description:
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
      }),
    ),
    executionDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which the event will take place.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason why this event has been created.' }),
    ),
  },
  { ref: 'AccountEvent', additionalProperties: false },
)

export type AccountEvent = Static<typeof AccountEventSchema>

export const ViasAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
    country: Type.String({
      description:
        'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
    }),
    houseNumberOrName: Type.Optional(
      Type.String({ description: 'The number or name of the house.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
      }),
    ),
    street: Type.Optional(
      Type.String({
        description:
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
  },
  { ref: 'ViasAddress', additionalProperties: false },
)

export type ViasAddress = Static<typeof ViasAddressSchema>

export const BankAccountDetailSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.String({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: Type.Optional(Type.String({ description: 'The name of the bank account.' })),
    bankAccountReference: Type.Optional(
      Type.String({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: Type.Optional(
      Type.String({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: Type.Optional(
      Type.String({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: Type.Optional(
      Type.String({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: Type.Optional(
      Type.String({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: Type.Optional(
      Type.String({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: Type.Optional(
      Type.String({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: Type.Optional(
      Type.String({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: Type.Optional(
      Type.String({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: Type.Optional(
      Type.String({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      }),
    ),
    ownerHouseNumberOrName: Type.Optional(
      Type.String({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: Type.Optional(
      Type.String({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: Type.Optional(
      Type.String({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: Type.Optional(
      Type.String({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: Type.Optional(
      Type.String({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: Type.Optional(
      Type.Boolean({ description: 'If set to true, the bank account is a primary account.' }),
    ),
    taxId: Type.Optional(
      Type.String({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: Type.Optional(
      Type.String({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  },
  { ref: 'BankAccountDetail', additionalProperties: false },
)

export type BankAccountDetail = Static<typeof BankAccountDetailSchema>

export const UltimateParentCompanyBusinessDetailsSchema = Type.Object(
  {
    legalBusinessName: Type.Optional(
      Type.String({ description: 'The legal name of the company.' }),
    ),
    registrationNumber: Type.Optional(
      Type.String({ description: 'The registration number of the company.' }),
    ),
    stockExchange: Type.Optional(Type.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: Type.Optional(
      Type.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: Type.Optional(Type.String({ description: 'Stock Ticker symbol.' })),
  },
  { ref: 'UltimateParentCompanyBusinessDetails', additionalProperties: false },
)

export type UltimateParentCompanyBusinessDetails = Static<
  typeof UltimateParentCompanyBusinessDetailsSchema
>

export const UltimateParentCompanySchema = Type.Object(
  {
    address: Type.Optional(ViasAddressSchema),
    businessDetails: Type.Optional(UltimateParentCompanyBusinessDetailsSchema),
    ultimateParentCompanyCode: Type.Optional(
      Type.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
      }),
    ),
  },
  { ref: 'UltimateParentCompany', additionalProperties: false },
)

export type UltimateParentCompany = Static<typeof UltimateParentCompanySchema>

export const ViasNameSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ maxLength: 80, description: 'The first name.' })),
    gender: Type.Optional(
      Type.Union([Type.Literal('MALE'), Type.Literal('FEMALE'), Type.Literal('UNKNOWN')], {
        description:
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
      }),
    ),
    infix: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
      }),
    ),
    lastName: Type.Optional(Type.String({ maxLength: 80, description: 'The last name.' })),
  },
  { ref: 'ViasName', additionalProperties: false },
)

export type ViasName = Static<typeof ViasNameSchema>

export const PersonalDocumentDataSchema = Type.Object(
  {
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
      }),
    ),
    issuerCountry: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
      }),
    ),
    issuerState: Type.Optional(
      Type.String({ description: 'The state where the document was issued (if applicable).' }),
    ),
    number: Type.Optional(Type.String({ description: 'The number in the document.' })),
    type: Type.Union(
      [
        Type.Literal('DRIVINGLICENSE'),
        Type.Literal('ID'),
        Type.Literal('PASSPORT'),
        Type.Literal('SOCIALSECURITY'),
        Type.Literal('VISA'),
      ],
      {
        description:
          'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
      },
    ),
  },
  { ref: 'PersonalDocumentData', additionalProperties: false },
)

export type PersonalDocumentData = Static<typeof PersonalDocumentDataSchema>

export const ViasPersonalDataSchema = Type.Object(
  {
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
      }),
    ),
    documentData: Type.Optional(
      Type.Array(PersonalDocumentDataSchema, {
        description:
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
      }),
    ),
    nationality: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
      }),
    ),
  },
  { ref: 'ViasPersonalData', additionalProperties: false },
)

export type ViasPersonalData = Static<typeof ViasPersonalDataSchema>

export const ViasPhoneNumberSchema = Type.Object(
  {
    phoneCountryCode: Type.Optional(
      Type.String({
        description:
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Fax'),
          Type.Literal('Landline'),
          Type.Literal('Mobile'),
          Type.Literal('SIP'),
        ],
        {
          description:
            'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
        },
      ),
    ),
  },
  { ref: 'ViasPhoneNumber', additionalProperties: false },
)

export type ViasPhoneNumber = Static<typeof ViasPhoneNumberSchema>

export const ShareholderContactSchema = Type.Object(
  {
    address: Type.Optional(ViasAddressSchema),
    email: Type.Optional(Type.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: Type.Optional(
      Type.String({
        description:
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: Type.Optional(ViasNameSchema),
    personalData: Type.Optional(ViasPersonalDataSchema),
    phoneNumber: Type.Optional(ViasPhoneNumberSchema),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
      }),
    ),
    shareholderReference: Type.Optional(
      Type.String({ description: 'Your reference for the shareholder entry.' }),
    ),
    shareholderType: Type.Optional(
      Type.Union([Type.Literal('Controller'), Type.Literal('Owner'), Type.Literal('Signatory')], {
        description:
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
      }),
    ),
    webAddress: Type.Optional(Type.String({ description: "The URL of the person's website." })),
  },
  { ref: 'ShareholderContact', additionalProperties: false },
)

export type ShareholderContact = Static<typeof ShareholderContactSchema>

export const SignatoryContactSchema = Type.Object(
  {
    address: Type.Optional(ViasAddressSchema),
    email: Type.Optional(Type.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: Type.Optional(
      Type.String({
        description:
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: Type.Optional(ViasNameSchema),
    personalData: Type.Optional(ViasPersonalDataSchema),
    phoneNumber: Type.Optional(ViasPhoneNumberSchema),
    signatoryCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
      }),
    ),
    signatoryReference: Type.Optional(
      Type.String({ description: 'Your reference for the signatory.' }),
    ),
    webAddress: Type.Optional(Type.String({ description: "The URL of the person's website." })),
  },
  { ref: 'SignatoryContact', additionalProperties: false },
)

export type SignatoryContact = Static<typeof SignatoryContactSchema>

export const BusinessDetailsSchema = Type.Object(
  {
    doingBusinessAs: Type.Optional(
      Type.String({
        description:
          'The registered name of the company (if it differs from the legal name of the company).',
      }),
    ),
    legalBusinessName: Type.Optional(
      Type.String({ description: 'The legal name of the company.' }),
    ),
    listedUltimateParentCompany: Type.Optional(
      Type.Array(UltimateParentCompanySchema, {
        description:
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
      }),
    ),
    registrationNumber: Type.Optional(
      Type.String({ description: 'The registration number of the company.' }),
    ),
    shareholders: Type.Optional(
      Type.Array(ShareholderContactSchema, {
        description:
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
      }),
    ),
    signatories: Type.Optional(
      Type.Array(SignatoryContactSchema, {
        description:
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
      }),
    ),
    stockExchange: Type.Optional(Type.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: Type.Optional(
      Type.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: Type.Optional(Type.String({ description: 'Stock Ticker symbol.' })),
    taxId: Type.Optional(Type.String({ description: 'The tax ID of the company.' })),
  },
  { ref: 'BusinessDetails', additionalProperties: false },
)

export type BusinessDetails = Static<typeof BusinessDetailsSchema>

export const IndividualDetailsSchema = Type.Object(
  { name: Type.Optional(ViasNameSchema), personalData: Type.Optional(ViasPersonalDataSchema) },
  { ref: 'IndividualDetails', additionalProperties: false },
)

export type IndividualDetails = Static<typeof IndividualDetailsSchema>

export const LegalArrangementEntityDetailSchema = Type.Object(
  {
    address: Type.Optional(ViasAddressSchema),
    businessDetails: Type.Optional(BusinessDetailsSchema),
    email: Type.Optional(Type.String({ description: 'The e-mail address of the entity.' })),
    fullPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: Type.Optional(IndividualDetailsSchema),
    legalArrangementEntityCode: Type.Optional(
      Type.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntityReference: Type.Optional(
      Type.String({ description: 'Your reference for the legal arrangement entity.' }),
    ),
    legalArrangementMembers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Beneficiary'),
          Type.Literal('ControllingPerson'),
          Type.Literal('Partner'),
          Type.Literal('Protector'),
          Type.Literal('Settlor'),
          Type.Literal('Shareholder'),
          Type.Literal('Trustee'),
        ]),
        {
          description:
            'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
        },
      ),
    ),
    legalEntityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Business'),
          Type.Literal('Individual'),
          Type.Literal('NonProfit'),
          Type.Literal('Partnership'),
          Type.Literal('PublicCompany'),
        ],
        {
          description:
            'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
        },
      ),
    ),
    phoneNumber: Type.Optional(ViasPhoneNumberSchema),
    webAddress: Type.Optional(
      Type.String({ description: 'The URL of the website of the contact.' }),
    ),
  },
  { ref: 'LegalArrangementEntityDetail', additionalProperties: false },
)

export type LegalArrangementEntityDetail = Static<typeof LegalArrangementEntityDetailSchema>

export const LegalArrangementDetailSchema = Type.Object(
  {
    address: ViasAddressSchema,
    legalArrangementCode: Type.Optional(
      Type.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntities: Type.Optional(
      Type.Array(LegalArrangementEntityDetailSchema, {
        description:
          'An array containing information about other entities that are part of the legal arrangement.',
      }),
    ),
    legalArrangementReference: Type.Optional(
      Type.String({
        description:
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
      }),
    ),
    legalForm: Type.Optional(
      Type.Union(
        [
          Type.Literal('CashManagementTrust'),
          Type.Literal('CorporateUnitTrust'),
          Type.Literal('DeceasedEstate'),
          Type.Literal('DiscretionaryInvestmentTrust'),
          Type.Literal('DiscretionaryServicesManagementTrust'),
          Type.Literal('DiscretionaryTradingTrust'),
          Type.Literal('FirstHomeSaverAccountsTrust'),
          Type.Literal('FixedTrust'),
          Type.Literal('FixedUnitTrust'),
          Type.Literal('HybridTrust'),
          Type.Literal('ListedPublicUnitTrust'),
          Type.Literal('OtherTrust'),
          Type.Literal('PooledSuperannuationTrust'),
          Type.Literal('PublicTradingTrust'),
          Type.Literal('UnlistedPublicUnitTrust'),
          Type.Literal('LimitedPartnership'),
          Type.Literal('FamilyPartnership'),
          Type.Literal('OtherPartnership'),
        ],
        {
          description:
            'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
        },
      ),
    ),
    name: Type.String({
      description: 'The legal name of the legal arrangement. Minimum length: 3 characters.',
    }),
    registrationNumber: Type.Optional(
      Type.String({ description: 'The registration number of the legal arrangement.' }),
    ),
    taxNumber: Type.Optional(
      Type.String({ description: 'The tax identification number of the legal arrangement.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('Association'),
        Type.Literal('Partnership'),
        Type.Literal('SoleProprietorship'),
        Type.Literal('Trust'),
      ],
      {
        description:
          'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
      },
    ),
  },
  { ref: 'LegalArrangementDetail', additionalProperties: false },
)

export type LegalArrangementDetail = Static<typeof LegalArrangementDetailSchema>

export const PayoutMethodSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
      }),
    ),
    payoutMethodReference: Type.Optional(
      Type.String({ description: 'Your reference for the payout method.' }),
    ),
    recurringDetailReference: Type.String({
      description:
        "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    shopperReference: Type.String({
      description:
        "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
  },
  { ref: 'PayoutMethod', additionalProperties: false },
)

export type PayoutMethod = Static<typeof PayoutMethodSchema>

export const StoreDetailSchema = Type.Object(
  {
    address: ViasAddressSchema,
    fullPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    logo: Type.Optional(Type.String({ description: 'Store logo for payment method setup.' })),
    merchantAccount: Type.String({
      description: 'The merchant account to which the store belongs.',
    }),
    merchantCategoryCode: Type.String({
      description:
        'The merchant category code (MCC) that classifies the business of the account holder.',
    }),
    merchantHouseNumber: Type.Optional(
      Type.String({ description: 'Merchant house number for payment method setup.' }),
    ),
    phoneNumber: Type.Optional(ViasPhoneNumberSchema),
    shopperInteraction: Type.Optional(
      Type.Union([Type.Literal('Ecommerce'), Type.Literal('POS')], {
        description: 'The sales channel. Possible values: **Ecommerce**, **POS**.',
      }),
    ),
    splitConfigurationUUID: Type.Optional(
      Type.String({
        description:
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Active'),
          Type.Literal('Closed'),
          Type.Literal('Inactive'),
          Type.Literal('InactiveWithModifications'),
          Type.Literal('Pending'),
        ],
        {
          description:
            'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
        },
      ),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
      }),
    ),
    storeName: Type.Optional(
      Type.String({
        description:
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
      }),
    ),
    storeReference: Type.Optional(
      Type.String({
        description:
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
      }),
    ),
    virtualAccount: Type.Optional(
      Type.String({
        description:
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
      }),
    ),
    webAddress: Type.Optional(Type.String({ description: 'URL of the ecommerce store.' })),
  },
  { ref: 'StoreDetail', additionalProperties: false },
)

export type StoreDetail = Static<typeof StoreDetailSchema>

export const AccountHolderDetailsSchema = Type.Object(
  {
    address: ViasAddressSchema,
    bankAccountDetails: Type.Optional(
      Type.Array(BankAccountDetailSchema, {
        description:
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
      }),
    ),
    bankAggregatorDataReference: Type.Optional(
      Type.String({
        description:
          'The opaque reference value returned by the Adyen API during bank account login.',
      }),
    ),
    businessDetails: Type.Optional(BusinessDetailsSchema),
    email: Type.Optional(Type.String({ description: 'The email address of the account holder.' })),
    fullPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: Type.Optional(IndividualDetailsSchema),
    lastReviewDate: Type.Optional(
      Type.String({
        description:
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
      }),
    ),
    legalArrangements: Type.Optional(
      Type.Array(LegalArrangementDetailSchema, {
        description:
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
      }),
    ),
    merchantCategoryCode: Type.Optional(
      Type.String({
        description:
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethods: Type.Optional(
      Type.Array(PayoutMethodSchema, {
        description:
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
      }),
    ),
    phoneNumber: Type.Optional(ViasPhoneNumberSchema),
    principalBusinessAddress: Type.Optional(ViasAddressSchema),
    storeDetails: Type.Optional(
      Type.Array(StoreDetailSchema, {
        description:
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
      }),
    ),
    webAddress: Type.Optional(
      Type.String({ description: 'The URL of the website of the account holder.' }),
    ),
  },
  { ref: 'AccountHolderDetails', additionalProperties: false },
)

export type AccountHolderDetails = Static<typeof AccountHolderDetailsSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: Type.Integer({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const AccountPayoutStateSchema = Type.Object(
  {
    allowPayout: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
      }),
    ),
    disableReason: Type.Optional(
      Type.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
      }),
    ),
    notAllowedReason: Type.Optional(
      Type.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
      }),
    ),
    payoutLimit: Type.Optional(AmountSchema),
    tierNumber: Type.Optional(
      Type.Integer({ description: 'The payout tier that the account holder occupies.' }),
    ),
  },
  { ref: 'AccountPayoutState', additionalProperties: false },
)

export type AccountPayoutState = Static<typeof AccountPayoutStateSchema>

export const AccountProcessingStateSchema = Type.Object(
  {
    disableReason: Type.Optional(
      Type.String({ description: 'The reason why processing has been disabled.' }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the processing of payments is allowed.' }),
    ),
    processedFrom: Type.Optional(AmountSchema),
    processedTo: Type.Optional(AmountSchema),
    tierNumber: Type.Optional(
      Type.Integer({ description: 'The processing tier that the account holder occupies.' }),
    ),
  },
  { ref: 'AccountProcessingState', additionalProperties: false },
)

export type AccountProcessingState = Static<typeof AccountProcessingStateSchema>

export const AccountHolderStatusSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Array(AccountEventSchema, {
        description: 'A list of events scheduled for the account holder.',
      }),
    ),
    payoutState: Type.Optional(AccountPayoutStateSchema),
    processingState: Type.Optional(AccountProcessingStateSchema),
    status: Type.Union(
      [
        Type.Literal('Active'),
        Type.Literal('Closed'),
        Type.Literal('Inactive'),
        Type.Literal('Suspended'),
      ],
      {
        description:
          'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      },
    ),
    statusReason: Type.Optional(
      Type.String({ description: 'The reason why the status was assigned to the account holder.' }),
    ),
  },
  { ref: 'AccountHolderStatus', additionalProperties: false },
)

export type AccountHolderStatus = Static<typeof AccountHolderStatusSchema>

export const CloseAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({ description: 'The code of the Account Holder to be closed.' }),
  },
  { ref: 'CloseAccountHolderRequest', additionalProperties: false },
)

export type CloseAccountHolderRequest = Static<typeof CloseAccountHolderRequestSchema>

export const FieldTypeSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'The full name of the property.' })),
    fieldName: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountCode'),
          Type.Literal('accountHolderCode'),
          Type.Literal('accountHolderDetails'),
          Type.Literal('accountNumber'),
          Type.Literal('accountStateType'),
          Type.Literal('accountStatus'),
          Type.Literal('accountType'),
          Type.Literal('address'),
          Type.Literal('balanceAccount'),
          Type.Literal('balanceAccountActive'),
          Type.Literal('balanceAccountCode'),
          Type.Literal('balanceAccountId'),
          Type.Literal('bankAccount'),
          Type.Literal('bankAccountCode'),
          Type.Literal('bankAccountName'),
          Type.Literal('bankAccountUUID'),
          Type.Literal('bankBicSwift'),
          Type.Literal('bankCity'),
          Type.Literal('bankCode'),
          Type.Literal('bankName'),
          Type.Literal('bankStatement'),
          Type.Literal('branchCode'),
          Type.Literal('businessContact'),
          Type.Literal('cardToken'),
          Type.Literal('checkCode'),
          Type.Literal('city'),
          Type.Literal('companyRegistration'),
          Type.Literal('constitutionalDocument'),
          Type.Literal('controller'),
          Type.Literal('country'),
          Type.Literal('countryCode'),
          Type.Literal('currency'),
          Type.Literal('currencyCode'),
          Type.Literal('dateOfBirth'),
          Type.Literal('description'),
          Type.Literal('destinationAccountCode'),
          Type.Literal('document'),
          Type.Literal('documentContent'),
          Type.Literal('documentExpirationDate'),
          Type.Literal('documentIssuerCountry'),
          Type.Literal('documentIssuerState'),
          Type.Literal('documentName'),
          Type.Literal('documentNumber'),
          Type.Literal('documentType'),
          Type.Literal('doingBusinessAs'),
          Type.Literal('drivingLicence'),
          Type.Literal('drivingLicenceBack'),
          Type.Literal('drivingLicenceFront'),
          Type.Literal('drivingLicense'),
          Type.Literal('email'),
          Type.Literal('firstName'),
          Type.Literal('formType'),
          Type.Literal('fullPhoneNumber'),
          Type.Literal('gender'),
          Type.Literal('hopWebserviceUser'),
          Type.Literal('houseNumberOrName'),
          Type.Literal('iban'),
          Type.Literal('idCard'),
          Type.Literal('idCardBack'),
          Type.Literal('idCardFront'),
          Type.Literal('idNumber'),
          Type.Literal('identityDocument'),
          Type.Literal('individualDetails'),
          Type.Literal('infix'),
          Type.Literal('jobTitle'),
          Type.Literal('lastName'),
          Type.Literal('lastReviewDate'),
          Type.Literal('legalArrangement'),
          Type.Literal('legalArrangementCode'),
          Type.Literal('legalArrangementEntity'),
          Type.Literal('legalArrangementEntityCode'),
          Type.Literal('legalArrangementLegalForm'),
          Type.Literal('legalArrangementMember'),
          Type.Literal('legalArrangementMembers'),
          Type.Literal('legalArrangementName'),
          Type.Literal('legalArrangementReference'),
          Type.Literal('legalArrangementRegistrationNumber'),
          Type.Literal('legalArrangementTaxNumber'),
          Type.Literal('legalArrangementType'),
          Type.Literal('legalBusinessName'),
          Type.Literal('legalEntity'),
          Type.Literal('legalEntityType'),
          Type.Literal('linkedViasVirtualAccount'),
          Type.Literal('logo'),
          Type.Literal('merchantAccount'),
          Type.Literal('merchantCategoryCode'),
          Type.Literal('merchantHouseNumber'),
          Type.Literal('merchantReference'),
          Type.Literal('microDeposit'),
          Type.Literal('name'),
          Type.Literal('nationality'),
          Type.Literal('originalReference'),
          Type.Literal('ownerCity'),
          Type.Literal('ownerCountryCode'),
          Type.Literal('ownerDateOfBirth'),
          Type.Literal('ownerHouseNumberOrName'),
          Type.Literal('ownerName'),
          Type.Literal('ownerPostalCode'),
          Type.Literal('ownerState'),
          Type.Literal('ownerStreet'),
          Type.Literal('passport'),
          Type.Literal('passportNumber'),
          Type.Literal('payoutMethod'),
          Type.Literal('payoutMethodCode'),
          Type.Literal('payoutSchedule'),
          Type.Literal('pciSelfAssessment'),
          Type.Literal('personalData'),
          Type.Literal('phoneCountryCode'),
          Type.Literal('phoneNumber'),
          Type.Literal('postalCode'),
          Type.Literal('primaryCurrency'),
          Type.Literal('reason'),
          Type.Literal('registrationNumber'),
          Type.Literal('returnUrl'),
          Type.Literal('schedule'),
          Type.Literal('shareholder'),
          Type.Literal('shareholderCode'),
          Type.Literal('shareholderCodeAndSignatoryCode'),
          Type.Literal('shareholderCodeOrSignatoryCode'),
          Type.Literal('shareholderType'),
          Type.Literal('shareholderTypes'),
          Type.Literal('shopperInteraction'),
          Type.Literal('signatory'),
          Type.Literal('signatoryCode'),
          Type.Literal('socialSecurityNumber'),
          Type.Literal('sourceAccountCode'),
          Type.Literal('splitAccount'),
          Type.Literal('splitConfigurationUUID'),
          Type.Literal('splitCurrency'),
          Type.Literal('splitValue'),
          Type.Literal('splits'),
          Type.Literal('stateOrProvince'),
          Type.Literal('status'),
          Type.Literal('stockExchange'),
          Type.Literal('stockNumber'),
          Type.Literal('stockTicker'),
          Type.Literal('store'),
          Type.Literal('storeDetail'),
          Type.Literal('storeName'),
          Type.Literal('storeReference'),
          Type.Literal('street'),
          Type.Literal('taxId'),
          Type.Literal('tier'),
          Type.Literal('tierNumber'),
          Type.Literal('transferCode'),
          Type.Literal('ultimateParentCompany'),
          Type.Literal('ultimateParentCompanyAddressDetails'),
          Type.Literal('ultimateParentCompanyAddressDetailsCountry'),
          Type.Literal('ultimateParentCompanyBusinessDetails'),
          Type.Literal('ultimateParentCompanyBusinessDetailsLegalBusinessName'),
          Type.Literal('ultimateParentCompanyBusinessDetailsRegistrationNumber'),
          Type.Literal('ultimateParentCompanyCode'),
          Type.Literal('ultimateParentCompanyStockExchange'),
          Type.Literal('ultimateParentCompanyStockNumber'),
          Type.Literal('ultimateParentCompanyStockNumberOrStockTicker'),
          Type.Literal('ultimateParentCompanyStockTicker'),
          Type.Literal('unknown'),
          Type.Literal('value'),
          Type.Literal('verificationType'),
          Type.Literal('virtualAccount'),
          Type.Literal('visaNumber'),
          Type.Literal('webAddress'),
          Type.Literal('year'),
        ],
        { description: 'The type of the field.' },
      ),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { ref: 'FieldType', additionalProperties: false },
)

export type FieldType = Static<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.Integer({ description: 'The validation error code.' })),
    errorDescription: Type.Optional(
      Type.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: Type.Optional(FieldTypeSchema),
  },
  { ref: 'ErrorFieldType', additionalProperties: false },
)

export type ErrorFieldType = Static<typeof ErrorFieldTypeSchema>

export const CloseAccountHolderResponseSchema = Type.Object(
  {
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'CloseAccountHolderResponse', additionalProperties: false },
)

export type CloseAccountHolderResponse = Static<typeof CloseAccountHolderResponseSchema>

export const CloseAccountRequestSchema = Type.Object(
  { accountCode: Type.String({ description: 'The code of account to be closed.' }) },
  { ref: 'CloseAccountRequest', additionalProperties: false },
)

export type CloseAccountRequest = Static<typeof CloseAccountRequestSchema>

export const CloseAccountResponseSchema = Type.Object(
  {
    accountCode: Type.Optional(
      Type.String({ description: 'The account code of the account that is closed.' }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Active'),
          Type.Literal('Closed'),
          Type.Literal('Inactive'),
          Type.Literal('Suspended'),
        ],
        {
          description:
            'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
        },
      ),
    ),
  },
  { ref: 'CloseAccountResponse', additionalProperties: false },
)

export type CloseAccountResponse = Static<typeof CloseAccountResponseSchema>

export const CloseStoresRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({ description: 'The code of the account holder.' }),
    stores: Type.Array(Type.String(), { description: 'List of stores to be closed.' }),
  },
  { ref: 'CloseStoresRequest', additionalProperties: false },
)

export type CloseStoresRequest = Static<typeof CloseStoresRequestSchema>

export const CreateAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description:
        'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
    }),
    accountHolderDetails: AccountHolderDetailsSchema,
    createDefaultAccount: Type.Optional(
      Type.Boolean({
        description:
          'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: Type.Union(
      [
        Type.Literal('Business'),
        Type.Literal('Individual'),
        Type.Literal('NonProfit'),
        Type.Literal('Partnership'),
        Type.Literal('PublicCompany'),
      ],
      {
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
      },
    ),
    primaryCurrency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    processingTier: Type.Optional(
      Type.Integer({
        description:
          'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
      }),
    ),
    verificationProfile: Type.Optional(
      Type.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { ref: 'CreateAccountHolderRequest', additionalProperties: false },
)

export type CreateAccountHolderRequest = Static<typeof CreateAccountHolderRequestSchema>

export const KYCCheckSummarySchema = Type.Object(
  {
    kycCheckCode: Type.Optional(
      Type.Integer({
        description:
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
      }),
    ),
    kycCheckDescription: Type.Optional(Type.String({ description: 'A description of the check.' })),
  },
  { ref: 'KYCCheckSummary', additionalProperties: false },
)

export type KYCCheckSummary = Static<typeof KYCCheckSummarySchema>

export const KYCCheckStatusDataSchema = Type.Object(
  {
    requiredFields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of the fields required for execution of the check.',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('AWAITING_DATA'),
        Type.Literal('DATA_PROVIDED'),
        Type.Literal('FAILED'),
        Type.Literal('INVALID_DATA'),
        Type.Literal('PASSED'),
        Type.Literal('PENDING'),
        Type.Literal('PENDING_REVIEW'),
        Type.Literal('RETRY_LIMIT_REACHED'),
        Type.Literal('UNCHECKED'),
      ],
      {
        description:
          'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
      },
    ),
    summary: Type.Optional(KYCCheckSummarySchema),
    type: Type.Union(
      [
        Type.Literal('BANK_ACCOUNT_VERIFICATION'),
        Type.Literal('CARD_VERIFICATION'),
        Type.Literal('COMPANY_VERIFICATION'),
        Type.Literal('IDENTITY_VERIFICATION'),
        Type.Literal('LEGAL_ARRANGEMENT_VERIFICATION'),
        Type.Literal('NONPROFIT_VERIFICATION'),
        Type.Literal('PASSPORT_VERIFICATION'),
        Type.Literal('PAYOUT_METHOD_VERIFICATION'),
        Type.Literal('PCI_VERIFICATION'),
      ],
      {
        description:
          'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
      },
    ),
  },
  { ref: 'KYCCheckStatusData', additionalProperties: false },
)

export type KYCCheckStatusData = Static<typeof KYCCheckStatusDataSchema>

export const KYCCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
  },
  { ref: 'KYCCheckResult', additionalProperties: false },
)

export type KYCCheckResult = Static<typeof KYCCheckResultSchema>

export const KYCLegalArrangementCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Type.Optional(
      Type.String({
        description: 'The unique ID of the legal arrangement to which the check applies.',
      }),
    ),
  },
  { ref: 'KYCLegalArrangementCheckResult', additionalProperties: false },
)

export type KYCLegalArrangementCheckResult = Static<typeof KYCLegalArrangementCheckResultSchema>

export const KYCLegalArrangementEntityCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Type.Optional(
      Type.String({
        description: 'The unique ID of the legal arrangement to which the entity belongs.',
      }),
    ),
    legalArrangementEntityCode: Type.Optional(
      Type.String({
        description: 'The unique ID of the legal arrangement entity to which the check applies.',
      }),
    ),
  },
  { ref: 'KYCLegalArrangementEntityCheckResult', additionalProperties: false },
)

export type KYCLegalArrangementEntityCheckResult = Static<
  typeof KYCLegalArrangementEntityCheckResultSchema
>

export const KYCPayoutMethodCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description: 'The unique ID of the payoput method to which the check applies.',
      }),
    ),
  },
  { ref: 'KYCPayoutMethodCheckResult', additionalProperties: false },
)

export type KYCPayoutMethodCheckResult = Static<typeof KYCPayoutMethodCheckResultSchema>

export const KYCShareholderCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Type.Optional(
      Type.String({
        description:
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
      }),
    ),
    legalArrangementEntityCode: Type.Optional(
      Type.String({
        description:
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
      }),
    ),
    shareholderCode: Type.Optional(
      Type.String({ description: 'The code of the shareholder to which the check applies.' }),
    ),
  },
  { ref: 'KYCShareholderCheckResult', additionalProperties: false },
)

export type KYCShareholderCheckResult = Static<typeof KYCShareholderCheckResultSchema>

export const KYCSignatoryCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    signatoryCode: Type.Optional(
      Type.String({ description: 'The code of the signatory to which the check applies.' }),
    ),
  },
  { ref: 'KYCSignatoryCheckResult', additionalProperties: false },
)

export type KYCSignatoryCheckResult = Static<typeof KYCSignatoryCheckResultSchema>

export const KYCUltimateParentCompanyCheckResultSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    ultimateParentCompanyCode: Type.Optional(
      Type.String({
        description: 'The code of the Ultimate Parent Company to which the check applies.',
      }),
    ),
  },
  { ref: 'KYCUltimateParentCompanyCheckResult', additionalProperties: false },
)

export type KYCUltimateParentCompanyCheckResult = Static<
  typeof KYCUltimateParentCompanyCheckResultSchema
>

export const KYCVerificationResultSchema = Type.Object(
  {
    accountHolder: Type.Optional(KYCCheckResultSchema),
    legalArrangements: Type.Optional(
      Type.Array(KYCLegalArrangementCheckResultSchema, {
        description: 'The results of the checks on the legal arrangements.',
      }),
    ),
    legalArrangementsEntities: Type.Optional(
      Type.Array(KYCLegalArrangementEntityCheckResultSchema, {
        description: 'The results of the checks on the legal arrangement entities.',
      }),
    ),
    payoutMethods: Type.Optional(
      Type.Array(KYCPayoutMethodCheckResultSchema, {
        description: 'The results of the checks on the payout methods.',
      }),
    ),
    shareholders: Type.Optional(
      Type.Array(KYCShareholderCheckResultSchema, {
        description: 'The results of the checks on the shareholders.',
      }),
    ),
    signatories: Type.Optional(
      Type.Array(KYCSignatoryCheckResultSchema, {
        description: 'The results of the checks on the signatories.',
      }),
    ),
    ultimateParentCompany: Type.Optional(
      Type.Array(KYCUltimateParentCompanyCheckResultSchema, {
        description: 'The result of the check on the Ultimate Parent Company.',
      }),
    ),
  },
  { ref: 'KYCVerificationResult', additionalProperties: false },
)

export type KYCVerificationResult = Static<typeof KYCVerificationResultSchema>

export const CreateAccountHolderResponseSchema = Type.Object(
  {
    accountCode: Type.Optional(
      Type.String({ description: 'The code of a new account created for the account holder.' }),
    ),
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the new account holder.' }),
    ),
    accountHolderDetails: Type.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the new account holder.' }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccountHolder` request to fail.',
      }),
    ),
    legalEntity: Type.Optional(
      Type.Union(
        [
          Type.Literal('Business'),
          Type.Literal('Individual'),
          Type.Literal('NonProfit'),
          Type.Literal('Partnership'),
          Type.Literal('PublicCompany'),
        ],
        { description: 'The type of legal entity of the new account holder.' },
      ),
    ),
    primaryCurrency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    verification: Type.Optional(KYCVerificationResultSchema),
    verificationProfile: Type.Optional(
      Type.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { ref: 'CreateAccountHolderResponse', additionalProperties: false },
)

export type CreateAccountHolderResponse = Static<typeof CreateAccountHolderResponseSchema>

export const CreateAccountRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of Account Holder under which to create the account.',
    }),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Type.Optional(
      Type.Union(
        [
          Type.Literal('BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT'),
          Type.Literal('DAILY'),
          Type.Literal('DAILY_AU'),
          Type.Literal('DAILY_EU'),
          Type.Literal('DAILY_SG'),
          Type.Literal('DAILY_US'),
          Type.Literal('HOLD'),
          Type.Literal('MONTHLY'),
          Type.Literal('WEEKLY'),
          Type.Literal('WEEKLY_MON_TO_FRI_AU'),
          Type.Literal('WEEKLY_MON_TO_FRI_EU'),
          Type.Literal('WEEKLY_MON_TO_FRI_US'),
          Type.Literal('WEEKLY_ON_TUE_FRI_MIDNIGHT'),
          Type.Literal('WEEKLY_SUN_TO_THU_AU'),
          Type.Literal('WEEKLY_SUN_TO_THU_US'),
        ],
        {
          description:
            'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
        },
      ),
    ),
    payoutScheduleReason: Type.Optional(
      Type.String({
        description:
          'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
      }),
    ),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
  },
  { ref: 'CreateAccountRequest', additionalProperties: false },
)

export type CreateAccountRequest = Static<typeof CreateAccountRequestSchema>

export const CreateAccountResponseSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String({ description: 'The code of the new account.' })),
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the account holder.' }),
    ),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the account.' })),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccount` request to fail.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Type.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Active'),
          Type.Literal('Closed'),
          Type.Literal('Inactive'),
          Type.Literal('Suspended'),
        ],
        { description: 'The status of the account.\n>Permitted values: `Active`.' },
      ),
    ),
  },
  { ref: 'CreateAccountResponse', additionalProperties: false },
)

export type CreateAccountResponse = Static<typeof CreateAccountResponseSchema>

export const DeleteBankAccountRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder from which to delete the Bank Account(s).',
    }),
    bankAccountUUIDs: Type.Array(Type.String(), {
      description: 'The code(s) of the Bank Accounts to be deleted.',
    }),
  },
  { ref: 'DeleteBankAccountRequest', additionalProperties: false },
)

export type DeleteBankAccountRequest = Static<typeof DeleteBankAccountRequestSchema>

export const LegalArrangementRequestSchema = Type.Object(
  {
    legalArrangementCode: Type.String({
      description:
        'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
    }),
    legalArrangementEntityCodes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of legal arrangement entities to be deleted.',
      }),
    ),
  },
  { ref: 'LegalArrangementRequest', additionalProperties: false },
)

export type LegalArrangementRequest = Static<typeof LegalArrangementRequestSchema>

export const DeleteLegalArrangementRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({ description: 'The code of the account holder.' }),
    legalArrangements: Type.Array(LegalArrangementRequestSchema, {
      description: 'List of legal arrangements.',
    }),
  },
  { ref: 'DeleteLegalArrangementRequest', additionalProperties: false },
)

export type DeleteLegalArrangementRequest = Static<typeof DeleteLegalArrangementRequestSchema>

export const DeletePayoutMethodRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the account holder, from which to delete the payout methods.',
    }),
    payoutMethodCodes: Type.Array(Type.String(), {
      description: 'The codes of the payout methods to be deleted.',
    }),
  },
  { ref: 'DeletePayoutMethodRequest', additionalProperties: false },
)

export type DeletePayoutMethodRequest = Static<typeof DeletePayoutMethodRequestSchema>

export const DeleteShareholderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder from which to delete the Shareholders.',
    }),
    shareholderCodes: Type.Array(Type.String(), {
      description: 'The code(s) of the Shareholders to be deleted.',
    }),
  },
  { ref: 'DeleteShareholderRequest', additionalProperties: false },
)

export type DeleteShareholderRequest = Static<typeof DeleteShareholderRequestSchema>

export const DeleteSignatoriesRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the account holder from which to delete the signatories.',
    }),
    signatoryCodes: Type.Array(Type.String(), {
      description: 'Array of codes of the signatories to be deleted.',
    }),
  },
  { ref: 'DeleteSignatoriesRequest', additionalProperties: false },
)

export type DeleteSignatoriesRequest = Static<typeof DeleteSignatoriesRequestSchema>

export const DocumentDetailSchema = Type.Object(
  {
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of account holder, to which the document applies.' }),
    ),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the document.' })),
    documentType: Type.Union(
      [
        Type.Literal('BANK_STATEMENT'),
        Type.Literal('BSN'),
        Type.Literal('COMPANY_REGISTRATION_SCREENING'),
        Type.Literal('CONSTITUTIONAL_DOCUMENT'),
        Type.Literal('DRIVING_LICENCE'),
        Type.Literal('DRIVING_LICENCE_BACK'),
        Type.Literal('DRIVING_LICENCE_FRONT'),
        Type.Literal('ID_CARD'),
        Type.Literal('ID_CARD_BACK'),
        Type.Literal('ID_CARD_FRONT'),
        Type.Literal('PASSPORT'),
        Type.Literal('PROOF_OF_RESIDENCY'),
        Type.Literal('SSN'),
        Type.Literal('SUPPORTING_DOCUMENTS'),
      ],
      {
        description:
          "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
      },
    ),
    filename: Type.Optional(Type.String({ description: 'Filename of the document.' })),
    legalArrangementCode: Type.Optional(
      Type.String({
        description:
          'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
      }),
    ),
    legalArrangementEntityCode: Type.Optional(
      Type.String({
        description:
          'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
      }),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
      }),
    ),
    signatoryCode: Type.Optional(
      Type.String({
        description:
          'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
      }),
    ),
  },
  { ref: 'DocumentDetail', additionalProperties: false },
)

export type DocumentDetail = Static<typeof DocumentDetailSchema>

export const GenericResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GenericResponse', additionalProperties: false },
)

export type GenericResponse = Static<typeof GenericResponseSchema>

export const GetAccountHolderRequestSchema = Type.Object(
  {
    accountCode: Type.Optional(
      Type.String({
        description:
          'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
      }),
    ),
    accountHolderCode: Type.Optional(
      Type.String({
        description:
          'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
      }),
    ),
    showDetails: Type.Optional(
      Type.Boolean({ description: 'True if the request should return the account holder details' }),
    ),
  },
  { ref: 'GetAccountHolderRequest', additionalProperties: false },
)

export type GetAccountHolderRequest = Static<typeof GetAccountHolderRequestSchema>

export const MigratedAccountsSchema = Type.Object(
  {
    accountCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
      }),
    ),
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the account of the migrated account holder in the balance platform.',
      }),
    ),
  },
  { ref: 'MigratedAccounts', additionalProperties: false },
)

export type MigratedAccounts = Static<typeof MigratedAccountsSchema>

export const MigratedShareholdersSchema = Type.Object(
  {
    legalEntityCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the legal entity of that shareholder in the balance platform.',
      }),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the account of the migrated shareholder in the classic integration.',
      }),
    ),
  },
  { ref: 'MigratedShareholders', additionalProperties: false },
)

export type MigratedShareholders = Static<typeof MigratedShareholdersSchema>

export const MigratedStoresSchema = Type.Object(
  {
    businessLineId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store associated with the migrated account holder in the classic integration.',
      }),
    ),
    storeId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeReference: Type.Optional(
      Type.String({
        description:
          'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
      }),
    ),
  },
  { ref: 'MigratedStores', additionalProperties: false },
)

export type MigratedStores = Static<typeof MigratedStoresSchema>

export const MigrationDataSchema = Type.Object(
  {
    accountHolderId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the account holder in the balance platform.',
      }),
    ),
    balancePlatform: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the balance platfrom to which the account holder was migrated.',
      }),
    ),
    migrated: Type.Optional(
      Type.Boolean({ description: 'Set to **true** if the account holder has been migrated.' }),
    ),
    migratedAccounts: Type.Optional(
      Type.Array(MigratedAccountsSchema, {
        description:
          'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
      }),
    ),
    migratedShareholders: Type.Optional(
      Type.Array(MigratedShareholdersSchema, {
        description:
          'Contains the mapping of shareholders associated with the migrated legal entities.',
      }),
    ),
    migratedStores: Type.Optional(
      Type.Array(MigratedStoresSchema, {
        description:
          'Contains the mapping of business lines and stores associated with the migrated account holder.',
      }),
    ),
    migrationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when account holder was migrated.',
      }),
    ),
  },
  { ref: 'MigrationData', additionalProperties: false },
)

export type MigrationData = Static<typeof MigrationDataSchema>

export const GetAccountHolderResponseSchema = Type.Object(
  {
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the account holder.' }),
    ),
    accountHolderDetails: Type.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    accounts: Type.Optional(
      Type.Array(AccountSchema, {
        description: 'A list of the accounts under the account holder.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the account holder.' }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    legalEntity: Type.Optional(
      Type.Union(
        [
          Type.Literal('Business'),
          Type.Literal('Individual'),
          Type.Literal('NonProfit'),
          Type.Literal('Partnership'),
          Type.Literal('PublicCompany'),
        ],
        { description: 'The legal entity of the account holder.' },
      ),
    ),
    migrationData: Type.Optional(MigrationDataSchema),
    primaryCurrency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    systemUpToDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time that shows how up to date is the information in the response.',
      }),
    ),
    verification: Type.Optional(KYCVerificationResultSchema),
    verificationProfile: Type.Optional(
      Type.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { ref: 'GetAccountHolderResponse', additionalProperties: false },
)

export type GetAccountHolderResponse = Static<typeof GetAccountHolderResponseSchema>

export const GetAccountHolderStatusResponseSchema = Type.Object(
  {
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the Account Holder.' }),
    ),
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetAccountHolderStatusResponse', additionalProperties: false },
)

export type GetAccountHolderStatusResponse = Static<typeof GetAccountHolderStatusResponseSchema>

export const GetTaxFormRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    formType: Type.String({ description: 'Type of the requested tax form. For example, 1099-K.' }),
    year: Type.Integer({ description: 'Applicable tax year in the YYYY format.' }),
  },
  { ref: 'GetTaxFormRequest', additionalProperties: false },
)

export type GetTaxFormRequest = Static<typeof GetTaxFormRequestSchema>

export const GetTaxFormResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the tax form in the Base64 binary format.' }),
    ),
    contentType: Type.Optional(Type.String({ description: 'The content type of the tax form.' })),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetTaxFormResponse', additionalProperties: false },
)

export type GetTaxFormResponse = Static<typeof GetTaxFormResponseSchema>

export const GetUploadedDocumentsRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder for which to retrieve the documents.',
    }),
    bankAccountUUID: Type.Optional(
      Type.String({
        description: 'The code of the Bank Account for which to retrieve the documents.',
      }),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description: 'The code of the Shareholder for which to retrieve the documents.',
      }),
    ),
  },
  { ref: 'GetUploadedDocumentsRequest', additionalProperties: false },
)

export type GetUploadedDocumentsRequest = Static<typeof GetUploadedDocumentsRequestSchema>

export const GetUploadedDocumentsResponseSchema = Type.Object(
  {
    documentDetails: Type.Optional(
      Type.Array(DocumentDetailSchema, {
        description: 'A list of the documents and their details.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetUploadedDocumentsResponse', additionalProperties: false },
)

export type GetUploadedDocumentsResponse = Static<typeof GetUploadedDocumentsResponseSchema>

export const PerformVerificationRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({ description: 'The code of the account holder to verify.' }),
    accountStateType: Type.Union(
      [
        Type.Literal('LimitedPayout'),
        Type.Literal('LimitedProcessing'),
        Type.Literal('LimitlessPayout'),
        Type.Literal('LimitlessProcessing'),
        Type.Literal('Payout'),
        Type.Literal('Processing'),
      ],
      {
        description:
          'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
      },
    ),
    tier: Type.Integer({ description: 'The tier required for the account holder.' }),
  },
  { ref: 'PerformVerificationRequest', additionalProperties: false },
)

export type PerformVerificationRequest = Static<typeof PerformVerificationRequestSchema>

export const ServiceErrorSchema = Type.Object(
  {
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

export const SuspendAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the account holder to be suspended.',
    }),
  },
  { ref: 'SuspendAccountHolderRequest', additionalProperties: false },
)

export type SuspendAccountHolderRequest = Static<typeof SuspendAccountHolderRequestSchema>

export const SuspendAccountHolderResponseSchema = Type.Object(
  {
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'SuspendAccountHolderResponse', additionalProperties: false },
)

export type SuspendAccountHolderResponse = Static<typeof SuspendAccountHolderResponseSchema>

export const UnSuspendAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the account holder to be reinstated.',
    }),
  },
  { ref: 'UnSuspendAccountHolderRequest', additionalProperties: false },
)

export type UnSuspendAccountHolderRequest = Static<typeof UnSuspendAccountHolderRequestSchema>

export const UnSuspendAccountHolderResponseSchema = Type.Object(
  {
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'UnSuspendAccountHolderResponse', additionalProperties: false },
)

export type UnSuspendAccountHolderResponse = Static<typeof UnSuspendAccountHolderResponseSchema>

export const UpdateAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder to be updated.',
    }),
    accountHolderDetails: Type.Optional(AccountHolderDetailsSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: Type.Optional(
      Type.Union(
        [
          Type.Literal('Business'),
          Type.Literal('Individual'),
          Type.Literal('NonProfit'),
          Type.Literal('Partnership'),
          Type.Literal('PublicCompany'),
        ],
        {
          description:
            'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
        },
      ),
    ),
    primaryCurrency: Type.Optional(
      Type.String({
        description:
          'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
        deprecated: true,
      }),
    ),
    processingTier: Type.Optional(
      Type.Integer({
        description:
          'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
      }),
    ),
    verificationProfile: Type.Optional(
      Type.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { ref: 'UpdateAccountHolderRequest', additionalProperties: false },
)

export type UpdateAccountHolderRequest = Static<typeof UpdateAccountHolderRequestSchema>

export const UpdateAccountHolderResponseSchema = Type.Object(
  {
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the account holder.' }),
    ),
    accountHolderDetails: Type.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: Type.Optional(AccountHolderStatusSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the account holder.' }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      }),
    ),
    legalEntity: Type.Optional(
      Type.Union(
        [
          Type.Literal('Business'),
          Type.Literal('Individual'),
          Type.Literal('NonProfit'),
          Type.Literal('Partnership'),
          Type.Literal('PublicCompany'),
        ],
        { description: 'The legal entity of the account holder.' },
      ),
    ),
    primaryCurrency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    verification: Type.Optional(KYCVerificationResultSchema),
    verificationProfile: Type.Optional(
      Type.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { ref: 'UpdateAccountHolderResponse', additionalProperties: false },
)

export type UpdateAccountHolderResponse = Static<typeof UpdateAccountHolderResponseSchema>

export const UpdateAccountHolderStateRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder on which to update the state.',
    }),
    disable: Type.Boolean({
      description: 'If true, disable the requested state.  If false, enable the requested state.',
    }),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason that the state is being updated.\n>Required if the state is being disabled.',
      }),
    ),
    stateType: Type.Union(
      [
        Type.Literal('LimitedPayout'),
        Type.Literal('LimitedProcessing'),
        Type.Literal('LimitlessPayout'),
        Type.Literal('LimitlessProcessing'),
        Type.Literal('Payout'),
        Type.Literal('Processing'),
      ],
      { description: 'The state to be updated.\n>Permitted values are: `Processing`, `Payout`' },
    ),
  },
  { ref: 'UpdateAccountHolderStateRequest', additionalProperties: false },
)

export type UpdateAccountHolderStateRequest = Static<typeof UpdateAccountHolderStateRequestSchema>

export const UpdatePayoutScheduleRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('CLOSE'), Type.Literal('NOTHING'), Type.Literal('UPDATE')], {
        description:
          'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
      }),
    ),
    schedule: Type.Union(
      [
        Type.Literal('BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT'),
        Type.Literal('DAILY'),
        Type.Literal('DAILY_AU'),
        Type.Literal('DAILY_EU'),
        Type.Literal('DAILY_SG'),
        Type.Literal('DAILY_US'),
        Type.Literal('HOLD'),
        Type.Literal('MONTHLY'),
        Type.Literal('WEEKLY'),
        Type.Literal('WEEKLY_MON_TO_FRI_AU'),
        Type.Literal('WEEKLY_MON_TO_FRI_EU'),
        Type.Literal('WEEKLY_MON_TO_FRI_US'),
        Type.Literal('WEEKLY_ON_TUE_FRI_MIDNIGHT'),
        Type.Literal('WEEKLY_SUN_TO_THU_AU'),
        Type.Literal('WEEKLY_SUN_TO_THU_US'),
      ],
      {
        description:
          'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      },
    ),
  },
  { ref: 'UpdatePayoutScheduleRequest', additionalProperties: false },
)

export type UpdatePayoutScheduleRequest = Static<typeof UpdatePayoutScheduleRequestSchema>

export const UpdateAccountRequestSchema = Type.Object(
  {
    accountCode: Type.String({ description: 'The code of the account to update.' }),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Type.Optional(UpdatePayoutScheduleRequestSchema),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      }),
    ),
  },
  { ref: 'UpdateAccountRequest', additionalProperties: false },
)

export type UpdateAccountRequest = Static<typeof UpdateAccountRequestSchema>

export const UpdateAccountResponseSchema = Type.Object(
  {
    accountCode: Type.String({ description: 'The code of the account.' }),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the account.' })),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/updateAccount` request to fail.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Type.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'UpdateAccountResponse', additionalProperties: false },
)

export type UpdateAccountResponse = Static<typeof UpdateAccountResponseSchema>

export const UploadDocumentRequestSchema = Type.Object(
  {
    documentContent: Type.String({
      description:
        'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
    }),
    documentDetail: DocumentDetailSchema,
  },
  { ref: 'UploadDocumentRequest', additionalProperties: false },
)

export type UploadDocumentRequest = Static<typeof UploadDocumentRequestSchema>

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
