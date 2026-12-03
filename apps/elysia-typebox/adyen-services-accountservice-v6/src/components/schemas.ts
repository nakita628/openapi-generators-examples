import { t } from 'elysia'

export const PayoutScheduleResponseSchema = t.Object(
  {
    nextScheduledPayout: t.Optional(
      t.Date({ description: 'The date of the next scheduled payout.' }),
    ),
    schedule: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AccountSchema = t.Object(
  {
    accountCode: t.Optional(t.String({ description: 'The code of the account.' })),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    beneficiaryAccount: t.Optional(t.String({ description: 'The beneficiary of the account.' })),
    beneficiaryMerchantReference: t.Optional(
      t.String({
        description:
          'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the account.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountEventSchema = t.Object(
  {
    event: t.Optional(
      t.UnionEnum(['InactivateAccount', 'RefundNotPaidOutTransfers'], {
        description:
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
        default: undefined,
      }),
    ),
    executionDate: t.Optional(
      t.Date({ description: 'The date on which the event will take place.' }),
    ),
    reason: t.Optional(t.String({ description: 'The reason why this event has been created.' })),
  },
  { additionalProperties: false },
)

export const ViasAddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
    country: t.String({
      description:
        'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
    }),
    houseNumberOrName: t.Optional(t.String({ description: 'The number or name of the house.' })),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
      }),
    ),
    street: t.Optional(
      t.String({
        description:
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BankAccountDetailSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: t.Optional(
      t.String({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: t.Optional(t.String({ description: 'The name of the bank account.' })),
    bankAccountReference: t.Optional(
      t.String({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: t.Optional(
      t.String({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: t.Optional(
      t.String({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: t.Optional(
      t.String({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: t.Optional(
      t.String({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: t.Optional(
      t.String({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: t.Optional(
      t.String({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: t.Optional(
      t.String({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: t.Optional(
      t.String({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: t.Optional(
      t.String({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      }),
    ),
    ownerHouseNumberOrName: t.Optional(
      t.String({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: t.Optional(
      t.String({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: t.Optional(
      t.String({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: t.Optional(
      t.String({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: t.Optional(
      t.String({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: t.Optional(
      t.Boolean({ description: 'If set to true, the bank account is a primary account.' }),
    ),
    taxId: t.Optional(
      t.String({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: t.Optional(
      t.String({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UltimateParentCompanyBusinessDetailsSchema = t.Object(
  {
    legalBusinessName: t.Optional(t.String({ description: 'The legal name of the company.' })),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the company.' }),
    ),
    stockExchange: t.Optional(t.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: t.Optional(
      t.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: t.Optional(t.String({ description: 'Stock Ticker symbol.' })),
  },
  { additionalProperties: false },
)

export const UltimateParentCompanySchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    businessDetails: t.Optional(UltimateParentCompanyBusinessDetailsSchema),
    ultimateParentCompanyCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ViasNameSchema = t.Object(
  {
    firstName: t.Optional(t.String({ maxLength: 80, description: 'The first name.' })),
    gender: t.Optional(
      t.UnionEnum(['MALE', 'FEMALE', 'UNKNOWN'], {
        description:
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
        default: undefined,
      }),
    ),
    infix: t.Optional(
      t.String({
        maxLength: 20,
        description:
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
      }),
    ),
    lastName: t.Optional(t.String({ maxLength: 80, description: 'The last name.' })),
  },
  { additionalProperties: false },
)

export const PersonalDocumentDataSchema = t.Object(
  {
    expirationDate: t.Optional(
      t.String({
        description:
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
      }),
    ),
    issuerCountry: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
      }),
    ),
    issuerState: t.Optional(
      t.String({ description: 'The state where the document was issued (if applicable).' }),
    ),
    number: t.Optional(t.String({ description: 'The number in the document.' })),
    type: t.UnionEnum(['DRIVINGLICENSE', 'ID', 'PASSPORT', 'SOCIALSECURITY', 'VISA'], {
      description:
        'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ViasPersonalDataSchema = t.Object(
  {
    dateOfBirth: t.Optional(
      t.String({
        description:
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
      }),
    ),
    documentData: t.Optional(
      t.Array(PersonalDocumentDataSchema, {
        description:
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
      }),
    ),
    nationality: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ViasPhoneNumberSchema = t.Object(
  {
    phoneCountryCode: t.Optional(
      t.String({
        description:
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: t.Optional(
      t.UnionEnum(['Fax', 'Landline', 'Mobile', 'SIP'], {
        description:
          'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ShareholderContactSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: t.Optional(
      t.String({
        description:
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: t.Optional(ViasNameSchema),
    personalData: t.Optional(ViasPersonalDataSchema),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
      }),
    ),
    shareholderReference: t.Optional(
      t.String({ description: 'Your reference for the shareholder entry.' }),
    ),
    shareholderType: t.Optional(
      t.UnionEnum(['Controller', 'Owner', 'Signatory'], {
        description:
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
        default: undefined,
      }),
    ),
    webAddress: t.Optional(t.String({ description: "The URL of the person's website." })),
  },
  { additionalProperties: false },
)

export const SignatoryContactSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: t.Optional(
      t.String({
        description:
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: t.Optional(ViasNameSchema),
    personalData: t.Optional(ViasPersonalDataSchema),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    signatoryCode: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
      }),
    ),
    signatoryReference: t.Optional(t.String({ description: 'Your reference for the signatory.' })),
    webAddress: t.Optional(t.String({ description: "The URL of the person's website." })),
  },
  { additionalProperties: false },
)

export const BusinessDetailsSchema = t.Object(
  {
    doingBusinessAs: t.Optional(
      t.String({
        description:
          'The registered name of the company (if it differs from the legal name of the company).',
      }),
    ),
    legalBusinessName: t.Optional(t.String({ description: 'The legal name of the company.' })),
    listedUltimateParentCompany: t.Optional(
      t.Array(UltimateParentCompanySchema, {
        description:
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
      }),
    ),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the company.' }),
    ),
    shareholders: t.Optional(
      t.Array(ShareholderContactSchema, {
        description:
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
      }),
    ),
    signatories: t.Optional(
      t.Array(SignatoryContactSchema, {
        description:
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
      }),
    ),
    stockExchange: t.Optional(t.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: t.Optional(
      t.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: t.Optional(t.String({ description: 'Stock Ticker symbol.' })),
    taxId: t.Optional(t.String({ description: 'The tax ID of the company.' })),
  },
  { additionalProperties: false },
)

export const IndividualDetailsSchema = t.Object(
  { name: t.Optional(ViasNameSchema), personalData: t.Optional(ViasPersonalDataSchema) },
  { additionalProperties: false },
)

export const LegalArrangementEntityDetailSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    businessDetails: t.Optional(BusinessDetailsSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the entity.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: t.Optional(IndividualDetailsSchema),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntityReference: t.Optional(
      t.String({ description: 'Your reference for the legal arrangement entity.' }),
    ),
    legalArrangementMembers: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Beneficiary',
            'ControllingPerson',
            'Partner',
            'Protector',
            'Settlor',
            'Shareholder',
            'Trustee',
          ],
          { default: undefined },
        ),
        {
          description:
            'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
        },
      ),
    ),
    legalEntityType: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description:
          'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
        default: undefined,
      }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    webAddress: t.Optional(t.String({ description: 'The URL of the website of the contact.' })),
  },
  { additionalProperties: false },
)

export const LegalArrangementDetailSchema = t.Object(
  {
    address: ViasAddressSchema,
    legalArrangementCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntities: t.Optional(
      t.Array(LegalArrangementEntityDetailSchema, {
        description:
          'An array containing information about other entities that are part of the legal arrangement.',
      }),
    ),
    legalArrangementReference: t.Optional(
      t.String({
        description:
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
      }),
    ),
    legalForm: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
          default: undefined,
        },
      ),
    ),
    name: t.String({
      description: 'The legal name of the legal arrangement. Minimum length: 3 characters.',
    }),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the legal arrangement.' }),
    ),
    taxNumber: t.Optional(
      t.String({ description: 'The tax identification number of the legal arrangement.' }),
    ),
    type: t.UnionEnum(['Association', 'Partnership', 'SoleProprietorship', 'Trust'], {
      description:
        'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PayoutMethodSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
      }),
    ),
    payoutMethodReference: t.Optional(
      t.String({ description: 'Your reference for the payout method.' }),
    ),
    recurringDetailReference: t.String({
      description:
        "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    shopperReference: t.String({
      description:
        "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
  },
  { additionalProperties: false },
)

export const StoreDetailSchema = t.Object(
  {
    address: ViasAddressSchema,
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    logo: t.Optional(t.String({ description: 'Store logo for payment method setup.' })),
    merchantAccount: t.String({ description: 'The merchant account to which the store belongs.' }),
    merchantCategoryCode: t.String({
      description:
        'The merchant category code (MCC) that classifies the business of the account holder.',
    }),
    merchantHouseNumber: t.Optional(
      t.String({ description: 'Merchant house number for payment method setup.' }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'POS'], {
        description: 'The sales channel. Possible values: **Ecommerce**, **POS**.',
        default: undefined,
      }),
    ),
    splitConfigurationUUID: t.Optional(
      t.String({
        description:
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending'], {
        description:
          'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
        default: undefined,
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
      }),
    ),
    storeName: t.Optional(
      t.String({
        description:
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
      }),
    ),
    storeReference: t.Optional(
      t.String({
        description:
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
      }),
    ),
    virtualAccount: t.Optional(
      t.String({
        description:
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
      }),
    ),
    webAddress: t.Optional(t.String({ description: 'URL of the ecommerce store.' })),
  },
  { additionalProperties: false },
)

export const AccountHolderDetailsSchema = t.Object(
  {
    address: ViasAddressSchema,
    bankAccountDetails: t.Optional(
      t.Array(BankAccountDetailSchema, {
        description:
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
      }),
    ),
    bankAggregatorDataReference: t.Optional(
      t.String({
        description:
          'The opaque reference value returned by the Adyen API during bank account login.',
      }),
    ),
    businessDetails: t.Optional(BusinessDetailsSchema),
    email: t.Optional(t.String({ description: 'The email address of the account holder.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: t.Optional(IndividualDetailsSchema),
    lastReviewDate: t.Optional(
      t.String({
        description:
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
      }),
    ),
    legalArrangements: t.Optional(
      t.Array(LegalArrangementDetailSchema, {
        description:
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
      }),
    ),
    merchantCategoryCode: t.Optional(
      t.String({
        description:
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethods: t.Optional(
      t.Array(PayoutMethodSchema, {
        description:
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
      }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    principalBusinessAddress: t.Optional(ViasAddressSchema),
    storeDetails: t.Optional(
      t.Array(StoreDetailSchema, {
        description:
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
      }),
    ),
    webAddress: t.Optional(
      t.String({ description: 'The URL of the website of the account holder.' }),
    ),
  },
  { additionalProperties: false },
)

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { additionalProperties: false },
)

export const AccountPayoutStateSchema = t.Object(
  {
    allowPayout: t.Optional(
      t.Boolean({
        description:
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
      }),
    ),
    disableReason: t.Optional(
      t.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        description:
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
      }),
    ),
    notAllowedReason: t.Optional(
      t.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
      }),
    ),
    payoutLimit: t.Optional(AmountSchema),
    tierNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The payout tier that the account holder occupies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountProcessingStateSchema = t.Object(
  {
    disableReason: t.Optional(
      t.String({ description: 'The reason why processing has been disabled.' }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Indicates whether the processing of payments is allowed.' }),
    ),
    processedFrom: t.Optional(AmountSchema),
    processedTo: t.Optional(AmountSchema),
    tierNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The processing tier that the account holder occupies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderStatusSchema = t.Object(
  {
    events: t.Optional(
      t.Array(AccountEventSchema, {
        description: 'A list of events scheduled for the account holder.',
      }),
    ),
    payoutState: t.Optional(AccountPayoutStateSchema),
    processingState: t.Optional(AccountProcessingStateSchema),
    status: t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
      description:
        'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      default: undefined,
    }),
    statusReason: t.Optional(
      t.String({ description: 'The reason why the status was assigned to the account holder.' }),
    ),
  },
  { additionalProperties: false },
)

export const CloseAccountHolderRequestSchema = t.Object(
  { accountHolderCode: t.String({ description: 'The code of the Account Holder to be closed.' }) },
  { additionalProperties: false },
)

export const FieldTypeSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'The full name of the property.' })),
    fieldName: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the field.', default: undefined },
      ),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorFieldTypeSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The validation error code.',
      }),
    ),
    errorDescription: t.Optional(
      t.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: t.Optional(FieldTypeSchema),
  },
  { additionalProperties: false },
)

export const CloseAccountHolderResponseSchema = t.Object(
  {
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const CloseAccountRequestSchema = t.Object(
  { accountCode: t.String({ description: 'The code of account to be closed.' }) },
  { additionalProperties: false },
)

export const CloseAccountResponseSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The account code of the account that is closed.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
        description:
          'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CloseStoresRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder.' }),
    stores: t.Array(t.String(), { description: 'List of stores to be closed.' }),
  },
  { additionalProperties: false },
)

export const CreateAccountHolderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description:
        'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
    }),
    accountHolderDetails: AccountHolderDetailsSchema,
    createDefaultAccount: t.Optional(
      t.Boolean({
        description:
          'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: t.UnionEnum(
      ['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'],
      {
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
        default: undefined,
      },
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    processingTier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
      }),
    ),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCCheckSummarySchema = t.Object(
  {
    kycCheckCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
      }),
    ),
    kycCheckDescription: t.Optional(t.String({ description: 'A description of the check.' })),
  },
  { additionalProperties: false },
)

export const KYCCheckStatusDataSchema = t.Object(
  {
    requiredFields: t.Optional(
      t.Array(t.String(), {
        description: 'A list of the fields required for execution of the check.',
      }),
    ),
    status: t.UnionEnum(
      [
        'AWAITING_DATA',
        'DATA_PROVIDED',
        'FAILED',
        'INVALID_DATA',
        'PASSED',
        'PENDING',
        'PENDING_REVIEW',
        'RETRY_LIMIT_REACHED',
        'UNCHECKED',
      ],
      {
        description:
          'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
        default: undefined,
      },
    ),
    summary: t.Optional(KYCCheckSummarySchema),
    type: t.UnionEnum(
      [
        'BANK_ACCOUNT_VERIFICATION',
        'CARD_VERIFICATION',
        'COMPANY_VERIFICATION',
        'IDENTITY_VERIFICATION',
        'LEGAL_ARRANGEMENT_VERIFICATION',
        'NONPROFIT_VERIFICATION',
        'PASSPORT_VERIFICATION',
        'PAYOUT_METHOD_VERIFICATION',
        'PCI_VERIFICATION',
      ],
      {
        description:
          'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const KYCCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCLegalArrangementCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCLegalArrangementEntityCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement to which the entity belongs.',
      }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement entity to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCPayoutMethodCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({ description: 'The unique ID of the payoput method to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCShareholderCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description:
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
      }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description:
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
      }),
    ),
    shareholderCode: t.Optional(
      t.String({ description: 'The code of the shareholder to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCSignatoryCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    signatoryCode: t.Optional(
      t.String({ description: 'The code of the signatory to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCUltimateParentCompanyCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    ultimateParentCompanyCode: t.Optional(
      t.String({
        description: 'The code of the Ultimate Parent Company to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCVerificationResultSchema = t.Object(
  {
    accountHolder: t.Optional(KYCCheckResultSchema),
    legalArrangements: t.Optional(
      t.Array(KYCLegalArrangementCheckResultSchema, {
        description: 'The results of the checks on the legal arrangements.',
      }),
    ),
    legalArrangementsEntities: t.Optional(
      t.Array(KYCLegalArrangementEntityCheckResultSchema, {
        description: 'The results of the checks on the legal arrangement entities.',
      }),
    ),
    payoutMethods: t.Optional(
      t.Array(KYCPayoutMethodCheckResultSchema, {
        description: 'The results of the checks on the payout methods.',
      }),
    ),
    shareholders: t.Optional(
      t.Array(KYCShareholderCheckResultSchema, {
        description: 'The results of the checks on the shareholders.',
      }),
    ),
    signatories: t.Optional(
      t.Array(KYCSignatoryCheckResultSchema, {
        description: 'The results of the checks on the signatories.',
      }),
    ),
    ultimateParentCompany: t.Optional(
      t.Array(KYCUltimateParentCompanyCheckResultSchema, {
        description: 'The result of the check on the Ultimate Parent Company.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountHolderResponseSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of a new account created for the account holder.' }),
    ),
    accountHolderCode: t.Optional(t.String({ description: 'The code of the new account holder.' })),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    description: t.Optional(
      t.String({ description: 'The description of the new account holder.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccountHolder` request to fail.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description: 'The type of legal entity of the new account holder.',
        default: undefined,
      }),
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    verification: t.Optional(KYCVerificationResultSchema),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of Account Holder under which to create the account.',
    }),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
          default: undefined,
        },
      ),
    ),
    payoutScheduleReason: t.Optional(
      t.String({
        description:
          'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
      }),
    ),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountResponseSchema = t.Object(
  {
    accountCode: t.Optional(t.String({ description: 'The code of the new account.' })),
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the account.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccount` request to fail.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
        description: 'The status of the account.\n>Permitted values: `Active`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteBankAccountRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the Account Holder from which to delete the Bank Account(s).',
    }),
    bankAccountUUIDs: t.Array(t.String(), {
      description: 'The code(s) of the Bank Accounts to be deleted.',
    }),
  },
  { additionalProperties: false },
)

export const LegalArrangementRequestSchema = t.Object(
  {
    legalArrangementCode: t.String({
      description:
        'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
    }),
    legalArrangementEntityCodes: t.Optional(
      t.Array(t.String(), { description: 'List of legal arrangement entities to be deleted.' }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteLegalArrangementRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder.' }),
    legalArrangements: t.Array(LegalArrangementRequestSchema, {
      description: 'List of legal arrangements.',
    }),
  },
  { additionalProperties: false },
)

export const DeletePayoutMethodRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the account holder, from which to delete the payout methods.',
    }),
    payoutMethodCodes: t.Array(t.String(), {
      description: 'The codes of the payout methods to be deleted.',
    }),
  },
  { additionalProperties: false },
)

export const DeleteShareholderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the Account Holder from which to delete the Shareholders.',
    }),
    shareholderCodes: t.Array(t.String(), {
      description: 'The code(s) of the Shareholders to be deleted.',
    }),
  },
  { additionalProperties: false },
)

export const DeleteSignatoriesRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the account holder from which to delete the signatories.',
    }),
    signatoryCodes: t.Array(t.String(), {
      description: 'Array of codes of the signatories to be deleted.',
    }),
  },
  { additionalProperties: false },
)

export const DocumentDetailSchema = t.Object(
  {
    accountHolderCode: t.Optional(
      t.String({ description: 'The code of account holder, to which the document applies.' }),
    ),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the document.' })),
    documentType: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
        default: undefined,
      },
    ),
    filename: t.Optional(t.String({ description: 'Filename of the document.' })),
    legalArrangementCode: t.Optional(
      t.String({
        description:
          'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
      }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description:
          'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
      }),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
      }),
    ),
    signatoryCode: t.Optional(
      t.String({
        description:
          'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GenericResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetAccountHolderRequestSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({
        description:
          'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
      }),
    ),
    accountHolderCode: t.Optional(
      t.String({
        description:
          'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
      }),
    ),
    showDetails: t.Optional(
      t.Boolean({ description: 'True if the request should return the account holder details' }),
    ),
  },
  { additionalProperties: false },
)

export const MigratedAccountsSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
      }),
    ),
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the account of the migrated account holder in the balance platform.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MigratedShareholdersSchema = t.Object(
  {
    legalEntityCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the legal entity of that shareholder in the balance platform.',
      }),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the account of the migrated shareholder in the classic integration.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MigratedStoresSchema = t.Object(
  {
    businessLineId: t.Optional(
      t.String({
        description:
          'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the store associated with the migrated account holder in the classic integration.',
      }),
    ),
    storeId: t.Optional(
      t.String({
        description:
          'The unique identifier of the store associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeReference: t.Optional(
      t.String({
        description:
          'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MigrationDataSchema = t.Object(
  {
    accountHolderId: t.Optional(
      t.String({
        description: 'The unique identifier of the account holder in the balance platform.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance platfrom to which the account holder was migrated.',
      }),
    ),
    migrated: t.Optional(
      t.Boolean({ description: 'Set to **true** if the account holder has been migrated.' }),
    ),
    migratedAccounts: t.Optional(
      t.Array(MigratedAccountsSchema, {
        description:
          'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
      }),
    ),
    migratedShareholders: t.Optional(
      t.Array(MigratedShareholdersSchema, {
        description:
          'Contains the mapping of shareholders associated with the migrated legal entities.',
      }),
    ),
    migratedStores: t.Optional(
      t.Array(MigratedStoresSchema, {
        description:
          'Contains the mapping of business lines and stores associated with the migrated account holder.',
      }),
    ),
    migrationDate: t.Optional(
      t.Date({ description: 'The date when account holder was migrated.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetAccountHolderResponseSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    accounts: t.Optional(
      t.Array(AccountSchema, { description: 'A list of the accounts under the account holder.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the account holder.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description: 'The legal entity of the account holder.',
        default: undefined,
      }),
    ),
    migrationData: t.Optional(MigrationDataSchema),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    systemUpToDateTime: t.Optional(
      t.Date({
        description: 'The time that shows how up to date is the information in the response.',
      }),
    ),
    verification: t.Optional(KYCVerificationResultSchema),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetAccountHolderStatusResponseSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the Account Holder.' })),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetTaxFormRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    formType: t.String({ description: 'Type of the requested tax form. For example, 1099-K.' }),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Applicable tax year in the YYYY format.',
    }),
  },
  { additionalProperties: false },
)

export const GetTaxFormResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description: 'The content of the tax form in the Base64 binary format.',
      }),
    ),
    contentType: t.Optional(t.String({ description: 'The content type of the tax form.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetUploadedDocumentsRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the Account Holder for which to retrieve the documents.',
    }),
    bankAccountUUID: t.Optional(
      t.String({
        description: 'The code of the Bank Account for which to retrieve the documents.',
      }),
    ),
    shareholderCode: t.Optional(
      t.String({ description: 'The code of the Shareholder for which to retrieve the documents.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetUploadedDocumentsResponseSchema = t.Object(
  {
    documentDetails: t.Optional(
      t.Array(DocumentDetailSchema, { description: 'A list of the documents and their details.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const PerformVerificationRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder to verify.' }),
    accountStateType: t.UnionEnum(
      [
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ],
      {
        description:
          'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
        default: undefined,
      },
    ),
    tier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The tier required for the account holder.',
    }),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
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

export const SuspendAccountHolderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder to be suspended.' }),
  },
  { additionalProperties: false },
)

export const SuspendAccountHolderResponseSchema = t.Object(
  {
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const UnSuspendAccountHolderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the account holder to be reinstated.',
    }),
  },
  { additionalProperties: false },
)

export const UnSuspendAccountHolderResponseSchema = t.Object(
  {
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const UpdateAccountHolderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the Account Holder to be updated.' }),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    description: t.Optional(
      t.String({
        description:
          'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
        default: undefined,
      }),
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
        deprecated: true,
      }),
    ),
    processingTier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
      }),
    ),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateAccountHolderResponseSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    description: t.Optional(t.String({ description: 'The description of the account holder.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description: 'The legal entity of the account holder.',
        default: undefined,
      }),
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    verification: t.Optional(KYCVerificationResultSchema),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateAccountHolderStateRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the Account Holder on which to update the state.',
    }),
    disable: t.Boolean({
      description: 'If true, disable the requested state.  If false, enable the requested state.',
    }),
    reason: t.Optional(
      t.String({
        description:
          'The reason that the state is being updated.\n>Required if the state is being disabled.',
      }),
    ),
    stateType: t.UnionEnum(
      [
        'LimitedPayout',
        'LimitedProcessing',
        'LimitlessPayout',
        'LimitlessProcessing',
        'Payout',
        'Processing',
      ],
      {
        description: 'The state to be updated.\n>Permitted values are: `Processing`, `Payout`',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const UpdatePayoutScheduleRequestSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['CLOSE', 'NOTHING', 'UPDATE'], {
        description:
          'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
        default: undefined,
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
      }),
    ),
    schedule: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const UpdateAccountRequestSchema = t.Object(
  {
    accountCode: t.String({ description: 'The code of the account to update.' }),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(UpdatePayoutScheduleRequestSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateAccountResponseSchema = t.Object(
  {
    accountCode: t.String({ description: 'The code of the account.' }),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the account.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/updateAccount` request to fail.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const UploadDocumentRequestSchema = t.Object(
  {
    documentContent: t.String({
      format: 'byte',
      description:
        'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
    }),
    documentDetail: DocumentDetailSchema,
  },
  { additionalProperties: false },
)
