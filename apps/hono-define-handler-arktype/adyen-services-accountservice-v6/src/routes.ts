import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PayoutScheduleResponseSchema = type({
  'nextScheduledPayout?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of the next scheduled payout.'),
  'schedule?': type(
    "'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT' | 'DAILY' | 'DAILY_AU' | 'DAILY_EU' | 'DAILY_SG' | 'DAILY_US' | 'HOLD' | 'MONTHLY' | 'WEEKLY' | 'WEEKLY_MON_TO_FRI_AU' | 'WEEKLY_MON_TO_FRI_EU' | 'WEEKLY_MON_TO_FRI_US' | 'WEEKLY_ON_TUE_FRI_MIDNIGHT' | 'WEEKLY_SUN_TO_THU_AU' | 'WEEKLY_SUN_TO_THU_US'",
  ).describe(
    'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
  ),
  '+': 'reject',
})

export type PayoutScheduleResponse = typeof PayoutScheduleResponseSchema.infer

export const AccountSchema = type({
  'accountCode?': type('string').describe('The code of the account.'),
  'bankAccountUUID?': type('string').describe(
    'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
  ),
  'beneficiaryAccount?': type('string').describe('The beneficiary of the account.'),
  'beneficiaryMerchantReference?': type('string').describe(
    'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
  ),
  'description?': type('string').describe('A description of the account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
  ),
  'payoutSchedule?': PayoutScheduleResponseSchema.describe("The account's payout schedule."),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
  ),
  'status?': type('string').describe(
    'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
  ),
  '+': 'reject',
})

export type Account = typeof AccountSchema.infer

export const AccountEventSchema = type({
  'event?': type("'InactivateAccount' | 'RefundNotPaidOutTransfers'").describe(
    'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
  ),
  'executionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the event will take place.'),
  'reason?': type('string').describe('The reason why this event has been created.'),
  '+': 'reject',
})

export type AccountEvent = typeof AccountEventSchema.infer

export const ViasAddressSchema = type({
  'city?': type('string').describe(
    'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
  ),
  country: type('string').describe(
    'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
  ),
  'houseNumberOrName?': type('string').describe('The number or name of the house.'),
  'postalCode?': type('string').describe(
    'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
  ),
  'street?': type('string').describe(
    'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
  ),
  '+': 'reject',
})

export type ViasAddress = typeof ViasAddressSchema.infer

export const BankAccountDetailSchema = type({
  'accountNumber?': type('string').describe(
    'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'accountType?': type('string').describe(
    'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankAccountName?': type('string').describe('The name of the bank account.'),
  'bankAccountReference?': type('string').describe('Merchant reference to the bank account.'),
  'bankAccountUUID?': type('string').describe(
    'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
  ),
  'bankBicSwift?': type('string').describe(
    'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankCity?': type('string').describe(
    'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankCode?': type('string').describe(
    'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankName?': type('string').describe(
    'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'branchCode?': type('string').describe(
    'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'checkCode?': type('string').describe(
    'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'countryCode?': type('string').describe(
    "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'currencyCode?': type('string').describe(
    "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
  ),
  'iban?': type('string').describe(
    'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerCity?': type('string').describe(
    'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerCountryCode?': type('string').describe(
    "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'ownerDateOfBirth?': type('string').describe(
    'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
  ),
  'ownerHouseNumberOrName?': type('string').describe(
    'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerName?': type('string').describe(
    'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerNationality?': type('string').describe(
    "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'ownerPostalCode?': type('string').describe(
    'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerState?': type('string').describe(
    'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerStreet?': type('string').describe(
    'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'primaryAccount?': type('boolean').describe(
    'If set to true, the bank account is a primary account.',
  ),
  'taxId?': type('string').describe(
    'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'urlForVerification?': type('string').describe(
    'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  '+': 'reject',
})

export type BankAccountDetail = typeof BankAccountDetailSchema.infer

export const UltimateParentCompanyBusinessDetailsSchema = type({
  'legalBusinessName?': type('string').describe('The legal name of the company.'),
  'registrationNumber?': type('string').describe('The registration number of the company.'),
  'stockExchange?': type('string').describe('Market Identifier Code (MIC).'),
  'stockNumber?': type('string').describe('International Securities Identification Number (ISIN).'),
  'stockTicker?': type('string').describe('Stock Ticker symbol.'),
  '+': 'reject',
})

export type UltimateParentCompanyBusinessDetails =
  typeof UltimateParentCompanyBusinessDetailsSchema.infer

export const UltimateParentCompanySchema = type({
  'address?': ViasAddressSchema.describe('Address of the ultimate parent company.'),
  'businessDetails?': UltimateParentCompanyBusinessDetailsSchema.describe(
    "Details about the ultimate parent company's business.",
  ),
  'ultimateParentCompanyCode?': type('string').describe(
    'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
  ),
  '+': 'reject',
})

export type UltimateParentCompany = typeof UltimateParentCompanySchema.infer

export const ViasNameSchema = type({
  'firstName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  'gender?': type("'MALE' | 'FEMALE' | 'UNKNOWN'").describe(
    'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
  ),
  'infix?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
    ),
  'lastName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type ViasName = typeof ViasNameSchema.infer

export const PersonalDocumentDataSchema = type({
  'expirationDate?': type('string').describe(
    'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
  ),
  'issuerCountry?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
    ),
  'issuerState?': type('string').describe(
    'The state where the document was issued (if applicable).',
  ),
  'number?': type('string').describe('The number in the document.'),
  type: type("'DRIVINGLICENSE' | 'ID' | 'PASSPORT' | 'SOCIALSECURITY' | 'VISA'").describe(
    'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
  ),
  '+': 'reject',
})

export type PersonalDocumentData = typeof PersonalDocumentDataSchema.infer

export const ViasPersonalDataSchema = type({
  'dateOfBirth?': type('string').describe(
    "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
  ),
  'documentData?': type(PersonalDocumentDataSchema)
    .array()
    .describe(
      "Array that contains information about the person's identification document. You can submit only one entry per document type.",
    ),
  'nationality?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
    ),
  '+': 'reject',
})

export type ViasPersonalData = typeof ViasPersonalDataSchema.infer

export const ViasPhoneNumberSchema = type({
  'phoneCountryCode?': type('string').describe(
    "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
  ),
  'phoneNumber?': type('string').describe(
    'The phone number.\n>The inclusion of the phone number country code is not necessary.',
  ),
  'phoneType?': type("'Fax' | 'Landline' | 'Mobile' | 'SIP'").describe(
    'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
  ),
  '+': 'reject',
})

export type ViasPhoneNumber = typeof ViasPhoneNumberSchema.infer

export const ShareholderContactSchema = type({
  'address?': ViasAddressSchema.describe('The address of the person.'),
  'email?': type('string').describe('The e-mail address of the person.'),
  'fullPhoneNumber?': type('string').describe(
    'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  'jobTitle?': type('string').describe(
    'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
  ),
  'name?': ViasNameSchema.describe('The name of the person.'),
  'personalData?': ViasPersonalDataSchema.describe('Contains information about the person.'),
  'phoneNumber?': ViasPhoneNumberSchema.describe('The phone number of the person.'),
  'shareholderCode?': type('string').describe(
    'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
  ),
  'shareholderReference?': type('string').describe('Your reference for the shareholder entry.'),
  'shareholderType?': type("'Controller' | 'Owner' | 'Signatory'").describe(
    'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
  ),
  'webAddress?': type('string').describe("The URL of the person's website."),
  '+': 'reject',
})

export type ShareholderContact = typeof ShareholderContactSchema.infer

export const SignatoryContactSchema = type({
  'address?': ViasAddressSchema.describe('The address of the person.'),
  'email?': type('string').describe('The e-mail address of the person.'),
  'fullPhoneNumber?': type('string').describe(
    'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  'jobTitle?': type('string').describe(
    'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
  ),
  'name?': ViasNameSchema.describe('The name of the person.'),
  'personalData?': ViasPersonalDataSchema.describe('Contains information about the person.'),
  'phoneNumber?': ViasPhoneNumberSchema.describe('The phone number of the person.'),
  'signatoryCode?': type('string').describe(
    'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
  ),
  'signatoryReference?': type('string').describe('Your reference for the signatory.'),
  'webAddress?': type('string').describe("The URL of the person's website."),
  '+': 'reject',
})

export type SignatoryContact = typeof SignatoryContactSchema.infer

export const BusinessDetailsSchema = type({
  'doingBusinessAs?': type('string').describe(
    'The registered name of the company (if it differs from the legal name of the company).',
  ),
  'legalBusinessName?': type('string').describe('The legal name of the company.'),
  'listedUltimateParentCompany?': type(UltimateParentCompanySchema)
    .array()
    .describe(
      'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
    ),
  'registrationNumber?': type('string').describe('The registration number of the company.'),
  'shareholders?': type(ShareholderContactSchema)
    .array()
    .describe(
      'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
    ),
  'signatories?': type(SignatoryContactSchema)
    .array()
    .describe(
      'Signatories associated with the company.\nEach array entry should represent one signatory.',
    ),
  'stockExchange?': type('string').describe('Market Identifier Code (MIC).'),
  'stockNumber?': type('string').describe('International Securities Identification Number (ISIN).'),
  'stockTicker?': type('string').describe('Stock Ticker symbol.'),
  'taxId?': type('string').describe('The tax ID of the company.'),
  '+': 'reject',
})

export type BusinessDetails = typeof BusinessDetailsSchema.infer

export const IndividualDetailsSchema = type({
  'name?': ViasNameSchema.describe(
    'The name of the individual.\n>Make sure your account holder registers using the name shown on their Photo ID. \n Maximum length: 80 characters \n Cannot contain numbers. /n Cannot be empty.',
  ),
  'personalData?': ViasPersonalDataSchema.describe('Personal information of the individual.'),
  '+': 'reject',
})

export type IndividualDetails = typeof IndividualDetailsSchema.infer

export const LegalArrangementEntityDetailSchema = type({
  'address?': ViasAddressSchema.describe('The address of the entity.'),
  'businessDetails?': BusinessDetailsSchema.describe(
    'Required when creating an entity with `legalEntityType` **Business**, **NonProfit**, **PublicCompany**, or **Partnership**.',
  ),
  'email?': type('string').describe('The e-mail address of the entity.'),
  'fullPhoneNumber?': type('string').describe(
    'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  'individualDetails?': IndividualDetailsSchema.describe(
    'Required when creating an entity with `legalEntityType` **Individual**.',
  ),
  'legalArrangementEntityCode?': type('string').describe(
    'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
  ),
  'legalArrangementEntityReference?': type('string').describe(
    'Your reference for the legal arrangement entity.',
  ),
  'legalArrangementMembers?': type(
    "'Beneficiary' | 'ControllingPerson' | 'Partner' | 'Protector' | 'Settlor' | 'Shareholder' | 'Trustee'",
  )
    .array()
    .describe(
      'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
    ),
  'legalEntityType?': type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe(
    'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
  ),
  'phoneNumber?': ViasPhoneNumberSchema.describe('The phone number of the entity.'),
  'webAddress?': type('string').describe('The URL of the website of the contact.'),
  '+': 'reject',
})

export type LegalArrangementEntityDetail = typeof LegalArrangementEntityDetailSchema.infer

export const LegalArrangementDetailSchema = type({
  address: ViasAddressSchema.describe('The address of the legal arrangement.'),
  'legalArrangementCode?': type('string').describe(
    'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
  ),
  'legalArrangementEntities?': type(LegalArrangementEntityDetailSchema)
    .array()
    .describe(
      'An array containing information about other entities that are part of the legal arrangement.',
    ),
  'legalArrangementReference?': type('string').describe(
    'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
  ),
  'legalForm?': type
    .enumerated(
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
    )
    .describe(
      'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
    ),
  name: type('string').describe(
    'The legal name of the legal arrangement. Minimum length: 3 characters.',
  ),
  'registrationNumber?': type('string').describe(
    'The registration number of the legal arrangement.',
  ),
  'taxNumber?': type('string').describe('The tax identification number of the legal arrangement.'),
  type: type("'Association' | 'Partnership' | 'SoleProprietorship' | 'Trust'").describe(
    'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
  ),
  '+': 'reject',
})

export type LegalArrangementDetail = typeof LegalArrangementDetailSchema.infer

export const PayoutMethodSchema = type({
  merchantAccount: type('string').describe(
    "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
  ),
  'payoutMethodCode?': type('string').describe(
    'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
  ),
  'payoutMethodReference?': type('string').describe('Your reference for the payout method.'),
  recurringDetailReference: type('string').describe(
    "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
  ),
  shopperReference: type('string').describe(
    "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
  ),
  '+': 'reject',
})

export type PayoutMethod = typeof PayoutMethodSchema.infer

export const StoreDetailSchema = type({
  address: ViasAddressSchema.describe(
    'The address of the physical store where the account holder will process payments from.',
  ),
  'fullPhoneNumber?': type('string').describe(
    'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  'logo?': type('string').describe('Store logo for payment method setup.'),
  merchantAccount: type('string').describe('The merchant account to which the store belongs.'),
  merchantCategoryCode: type('string').describe(
    'The merchant category code (MCC) that classifies the business of the account holder.',
  ),
  'merchantHouseNumber?': type('string').describe(
    'Merchant house number for payment method setup.',
  ),
  'phoneNumber?': ViasPhoneNumberSchema.describe('The phone number of the store.'),
  'shopperInteraction?': type("'Ecommerce' | 'POS'").describe(
    'The sales channel. Possible values: **Ecommerce**, **POS**.',
  ),
  'splitConfigurationUUID?': type('string').describe(
    'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
  ),
  'status?': type(
    "'Active' | 'Closed' | 'Inactive' | 'InactiveWithModifications' | 'Pending'",
  ).describe(
    'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
  ),
  'store?': type('string').describe(
    'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
  ),
  'storeName?': type('string').describe(
    "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
  ),
  'storeReference?': type('string').describe(
    'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
  ),
  'virtualAccount?': type('string').describe(
    "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
  ),
  'webAddress?': type('string').describe('URL of the ecommerce store.'),
  '+': 'reject',
})

export type StoreDetail = typeof StoreDetailSchema.infer

export const AccountHolderDetailsSchema = type({
  address: ViasAddressSchema.describe('The address of the account holder.'),
  'bankAccountDetails?': type(BankAccountDetailSchema)
    .array()
    .describe(
      'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
    ),
  'bankAggregatorDataReference?': type('string').describe(
    'The opaque reference value returned by the Adyen API during bank account login.',
  ),
  'businessDetails?': BusinessDetailsSchema.describe(
    'Details about the business or nonprofit account holder.\nRequired when creating an account holder with `legalEntity` **Business** or **NonProfit**.',
  ),
  'email?': type('string').describe('The email address of the account holder.'),
  'fullPhoneNumber?': type('string').describe(
    'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  'individualDetails?': IndividualDetailsSchema.describe(
    'Details about the individual account holder.\nRequired when creating an account holder with `legalEntity` **Individual**.\n',
  ),
  'lastReviewDate?': type('string').describe(
    "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
  ),
  'legalArrangements?': type(LegalArrangementDetailSchema)
    .array()
    .describe(
      "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
    ),
  'merchantCategoryCode?': type('string').describe(
    'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'payoutMethods?': type(PayoutMethodSchema)
    .array()
    .describe(
      'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
    ),
  'phoneNumber?': ViasPhoneNumberSchema.describe(
    'The phone number of the account holder.\n> Required if a `fullPhoneNumber` is not provided.',
  ),
  'principalBusinessAddress?': ViasAddressSchema.describe(
    'The principal business address of the account holder.',
  ),
  'storeDetails?': type(StoreDetailSchema)
    .array()
    .describe(
      'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
    ),
  'webAddress?': type('string').describe('The URL of the website of the account holder.'),
  '+': 'reject',
})

export type AccountHolderDetails = typeof AccountHolderDetailsSchema.infer

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const AccountPayoutStateSchema = type({
  'allowPayout?': type('boolean').describe(
    "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
  ),
  'disableReason?': type('string').describe(
    "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
  ),
  'disabled?': type('boolean').describe(
    "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
  ),
  'notAllowedReason?': type('string').describe(
    "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
  ),
  'payoutLimit?': AmountSchema.describe(
    'The maximum amount that payouts are limited to. Only applies if payouts are allowed but limited.',
  ),
  'tierNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The payout tier that the account holder occupies.',
  ),
  '+': 'reject',
})

export type AccountPayoutState = typeof AccountPayoutStateSchema.infer

export const AccountProcessingStateSchema = type({
  'disableReason?': type('string').describe('The reason why processing has been disabled.'),
  'disabled?': type('boolean').describe('Indicates whether the processing of payments is allowed.'),
  'processedFrom?': AmountSchema.describe(
    'The lower bound of the processing tier (i.e., an account holder must have processed at least this amount of money in order to be placed into this tier).',
  ),
  'processedTo?': AmountSchema.describe(
    'The upper bound of the processing tier (i.e., an account holder must have processed less than this amount of money in order to be placed into this tier).',
  ),
  'tierNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The processing tier that the account holder occupies.',
  ),
  '+': 'reject',
})

export type AccountProcessingState = typeof AccountProcessingStateSchema.infer

export const AccountHolderStatusSchema = type({
  'events?': type(AccountEventSchema)
    .array()
    .describe('A list of events scheduled for the account holder.'),
  'payoutState?': AccountPayoutStateSchema.describe('The payout state of the account holder.'),
  'processingState?': AccountProcessingStateSchema.describe(
    'The processing state of the account holder.',
  ),
  status: type("'Active' | 'Closed' | 'Inactive' | 'Suspended'").describe(
    'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
  ),
  'statusReason?': type('string').describe(
    'The reason why the status was assigned to the account holder.',
  ),
  '+': 'reject',
})

export type AccountHolderStatus = typeof AccountHolderStatusSchema.infer

export const CloseAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the Account Holder to be closed.'),
  '+': 'reject',
})

export type CloseAccountHolderRequest = typeof CloseAccountHolderRequestSchema.infer

export const FieldTypeSchema = type({
  'field?': type('string').describe('The full name of the property.'),
  'fieldName?': type
    .enumerated(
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
    )
    .describe('The type of the field.'),
  'shareholderCode?': type('string').describe(
    'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
  ),
  '+': 'reject',
})

export type FieldType = typeof FieldTypeSchema.infer

export const ErrorFieldTypeSchema = type({
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The validation error code.',
  ),
  'errorDescription?': type('string').describe('A description of the validation error.'),
  'fieldType?': FieldTypeSchema.describe('The type of error field.'),
  '+': 'reject',
})

export type ErrorFieldType = typeof ErrorFieldTypeSchema.infer

export const CloseAccountHolderResponseSchema = type({
  'accountHolderStatus?': AccountHolderStatusSchema.describe(
    'The new status of the Account Holder.',
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type CloseAccountHolderResponse = typeof CloseAccountHolderResponseSchema.infer

export const CloseAccountRequestSchema = type({
  accountCode: type('string').describe('The code of account to be closed.'),
  '+': 'reject',
})

export type CloseAccountRequest = typeof CloseAccountRequestSchema.infer

export const CloseAccountResponseSchema = type({
  'accountCode?': type('string').describe('The account code of the account that is closed.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'status?': type("'Active' | 'Closed' | 'Inactive' | 'Suspended'").describe(
    'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
  ),
  '+': 'reject',
})

export type CloseAccountResponse = typeof CloseAccountResponseSchema.infer

export const CloseStoresRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder.'),
  stores: type('string[]').describe('List of stores to be closed.'),
  '+': 'reject',
})

export type CloseStoresRequest = typeof CloseStoresRequestSchema.infer

export const CreateAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe(
    'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
  ),
  accountHolderDetails: AccountHolderDetailsSchema.describe(
    'The details of the prospective account holder.',
  ),
  'createDefaultAccount?': type('boolean').describe(
    'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
  ),
  'description?': type('string').describe(
    'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
  ),
  legalEntity: type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe(
    'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
  ),
  'primaryCurrency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
  ),
  'processingTier?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
  ),
  'verificationProfile?': type('string').describe(
    'The identifier of the profile that applies to this entity.',
  ),
  '+': 'reject',
})

export type CreateAccountHolderRequest = typeof CreateAccountHolderRequestSchema.infer

export const KYCCheckSummarySchema = type({
  'kycCheckCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
  ),
  'kycCheckDescription?': type('string').describe('A description of the check.'),
  '+': 'reject',
})

export type KYCCheckSummary = typeof KYCCheckSummarySchema.infer

export const KYCCheckStatusDataSchema = type({
  'requiredFields?': type('string[]').describe(
    'A list of the fields required for execution of the check.',
  ),
  status: type(
    "'AWAITING_DATA' | 'DATA_PROVIDED' | 'FAILED' | 'INVALID_DATA' | 'PASSED' | 'PENDING' | 'PENDING_REVIEW' | 'RETRY_LIMIT_REACHED' | 'UNCHECKED'",
  ).describe(
    'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
  ),
  'summary?': KYCCheckSummarySchema.describe('A summary of the execution of the check.'),
  type: type(
    "'BANK_ACCOUNT_VERIFICATION' | 'CARD_VERIFICATION' | 'COMPANY_VERIFICATION' | 'IDENTITY_VERIFICATION' | 'LEGAL_ARRANGEMENT_VERIFICATION' | 'NONPROFIT_VERIFICATION' | 'PASSPORT_VERIFICATION' | 'PAYOUT_METHOD_VERIFICATION' | 'PCI_VERIFICATION'",
  ).describe(
    'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
  ),
  '+': 'reject',
})

export type KYCCheckStatusData = typeof KYCCheckStatusDataSchema.infer

export const KYCCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  '+': 'reject',
})

export type KYCCheckResult = typeof KYCCheckResultSchema.infer

export const KYCLegalArrangementCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'legalArrangementCode?': type('string').describe(
    'The unique ID of the legal arrangement to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCLegalArrangementCheckResult = typeof KYCLegalArrangementCheckResultSchema.infer

export const KYCLegalArrangementEntityCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'legalArrangementCode?': type('string').describe(
    'The unique ID of the legal arrangement to which the entity belongs.',
  ),
  'legalArrangementEntityCode?': type('string').describe(
    'The unique ID of the legal arrangement entity to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCLegalArrangementEntityCheckResult =
  typeof KYCLegalArrangementEntityCheckResultSchema.infer

export const KYCPayoutMethodCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'payoutMethodCode?': type('string').describe(
    'The unique ID of the payoput method to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCPayoutMethodCheckResult = typeof KYCPayoutMethodCheckResultSchema.infer

export const KYCShareholderCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'legalArrangementCode?': type('string').describe(
    'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
  ),
  'legalArrangementEntityCode?': type('string').describe(
    'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
  ),
  'shareholderCode?': type('string').describe(
    'The code of the shareholder to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCShareholderCheckResult = typeof KYCShareholderCheckResultSchema.infer

export const KYCSignatoryCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'signatoryCode?': type('string').describe(
    'The code of the signatory to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCSignatoryCheckResult = typeof KYCSignatoryCheckResultSchema.infer

export const KYCUltimateParentCompanyCheckResultSchema = type({
  'checks?': type(KYCCheckStatusDataSchema)
    .array()
    .describe('A list of the checks and their statuses.'),
  'ultimateParentCompanyCode?': type('string').describe(
    'The code of the Ultimate Parent Company to which the check applies.',
  ),
  '+': 'reject',
})

export type KYCUltimateParentCompanyCheckResult =
  typeof KYCUltimateParentCompanyCheckResultSchema.infer

export const KYCVerificationResultSchema = type({
  'accountHolder?': KYCCheckResultSchema.describe(
    'The results of the checks on the account holder.',
  ),
  'legalArrangements?': type(KYCLegalArrangementCheckResultSchema)
    .array()
    .describe('The results of the checks on the legal arrangements.'),
  'legalArrangementsEntities?': type(KYCLegalArrangementEntityCheckResultSchema)
    .array()
    .describe('The results of the checks on the legal arrangement entities.'),
  'payoutMethods?': type(KYCPayoutMethodCheckResultSchema)
    .array()
    .describe('The results of the checks on the payout methods.'),
  'shareholders?': type(KYCShareholderCheckResultSchema)
    .array()
    .describe('The results of the checks on the shareholders.'),
  'signatories?': type(KYCSignatoryCheckResultSchema)
    .array()
    .describe('The results of the checks on the signatories.'),
  'ultimateParentCompany?': type(KYCUltimateParentCompanyCheckResultSchema)
    .array()
    .describe('The result of the check on the Ultimate Parent Company.'),
  '+': 'reject',
})

export type KYCVerificationResult = typeof KYCVerificationResultSchema.infer

export const CreateAccountHolderResponseSchema = type({
  'accountCode?': type('string').describe(
    'The code of a new account created for the account holder.',
  ),
  'accountHolderCode?': type('string').describe('The code of the new account holder.'),
  'accountHolderDetails?': AccountHolderDetailsSchema.describe(
    'Details of the new account holder.',
  ),
  'accountHolderStatus?': AccountHolderStatusSchema.describe(
    'The status of the new account holder.',
  ),
  'description?': type('string').describe('The description of the new account holder.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('A list of fields that caused the `/createAccountHolder` request to fail.'),
  'legalEntity?': type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe('The type of legal entity of the new account holder.'),
  'primaryCurrency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'verification?': KYCVerificationResultSchema.describe(
    'The details of KYC Verification of the account holder.',
  ),
  'verificationProfile?': type('string').describe(
    'The identifier of the profile that applies to this entity.',
  ),
  '+': 'reject',
})

export type CreateAccountHolderResponse = typeof CreateAccountHolderResponseSchema.infer

export const CreateAccountRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of Account Holder under which to create the account.',
  ),
  'bankAccountUUID?': type('string').describe(
    'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
  ),
  'description?': type('string').describe(
    'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
  ),
  'payoutSchedule?': type(
    "'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT' | 'DAILY' | 'DAILY_AU' | 'DAILY_EU' | 'DAILY_SG' | 'DAILY_US' | 'HOLD' | 'MONTHLY' | 'WEEKLY' | 'WEEKLY_MON_TO_FRI_AU' | 'WEEKLY_MON_TO_FRI_EU' | 'WEEKLY_MON_TO_FRI_US' | 'WEEKLY_ON_TUE_FRI_MIDNIGHT' | 'WEEKLY_SUN_TO_THU_AU' | 'WEEKLY_SUN_TO_THU_US'",
  ).describe(
    'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
  ),
  'payoutScheduleReason?': type('string').describe(
    'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
  ),
  '+': 'reject',
})

export type CreateAccountRequest = typeof CreateAccountRequestSchema.infer

export const CreateAccountResponseSchema = type({
  'accountCode?': type('string').describe('The code of the new account.'),
  'accountHolderCode?': type('string').describe('The code of the account holder.'),
  'bankAccountUUID?': type('string').describe(
    'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
  ),
  'description?': type('string').describe('The description of the account.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('A list of fields that caused the `/createAccount` request to fail.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs containing metadata.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
  ),
  'payoutSchedule?': PayoutScheduleResponseSchema.describe(
    'The details of the payout schedule added to the account.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'status?': type("'Active' | 'Closed' | 'Inactive' | 'Suspended'").describe(
    'The status of the account.\n>Permitted values: `Active`.',
  ),
  '+': 'reject',
})

export type CreateAccountResponse = typeof CreateAccountResponseSchema.infer

export const DeleteBankAccountRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the Account Holder from which to delete the Bank Account(s).',
  ),
  bankAccountUUIDs: type('string[]').describe('The code(s) of the Bank Accounts to be deleted.'),
  '+': 'reject',
})

export type DeleteBankAccountRequest = typeof DeleteBankAccountRequestSchema.infer

export const LegalArrangementRequestSchema = type({
  legalArrangementCode: type('string').describe(
    'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
  ),
  'legalArrangementEntityCodes?': type('string[]').describe(
    'List of legal arrangement entities to be deleted.',
  ),
  '+': 'reject',
})

export type LegalArrangementRequest = typeof LegalArrangementRequestSchema.infer

export const DeleteLegalArrangementRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder.'),
  legalArrangements: type(LegalArrangementRequestSchema)
    .array()
    .describe('List of legal arrangements.'),
  '+': 'reject',
})

export type DeleteLegalArrangementRequest = typeof DeleteLegalArrangementRequestSchema.infer

export const DeletePayoutMethodRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the account holder, from which to delete the payout methods.',
  ),
  payoutMethodCodes: type('string[]').describe('The codes of the payout methods to be deleted.'),
  '+': 'reject',
})

export type DeletePayoutMethodRequest = typeof DeletePayoutMethodRequestSchema.infer

export const DeleteShareholderRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the Account Holder from which to delete the Shareholders.',
  ),
  shareholderCodes: type('string[]').describe('The code(s) of the Shareholders to be deleted.'),
  '+': 'reject',
})

export type DeleteShareholderRequest = typeof DeleteShareholderRequestSchema.infer

export const DeleteSignatoriesRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the account holder from which to delete the signatories.',
  ),
  signatoryCodes: type('string[]').describe('Array of codes of the signatories to be deleted.'),
  '+': 'reject',
})

export type DeleteSignatoriesRequest = typeof DeleteSignatoriesRequestSchema.infer

export const DocumentDetailSchema = type({
  'accountHolderCode?': type('string').describe(
    'The code of account holder, to which the document applies.',
  ),
  'bankAccountUUID?': type('string').describe(
    'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
  ),
  'description?': type('string').describe('Description of the document.'),
  documentType: type(
    "'BANK_STATEMENT' | 'BSN' | 'COMPANY_REGISTRATION_SCREENING' | 'CONSTITUTIONAL_DOCUMENT' | 'DRIVING_LICENCE' | 'DRIVING_LICENCE_BACK' | 'DRIVING_LICENCE_FRONT' | 'ID_CARD' | 'ID_CARD_BACK' | 'ID_CARD_FRONT' | 'PASSPORT' | 'PROOF_OF_RESIDENCY' | 'SSN' | 'SUPPORTING_DOCUMENTS'",
  ).describe(
    "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
  ),
  'filename?': type('string').describe('Filename of the document.'),
  'legalArrangementCode?': type('string').describe(
    'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
  ),
  'legalArrangementEntityCode?': type('string').describe(
    'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
  ),
  'shareholderCode?': type('string').describe(
    'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
  ),
  'signatoryCode?': type('string').describe(
    'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
  ),
  '+': 'reject',
})

export type DocumentDetail = typeof DocumentDetailSchema.infer

export const GenericResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GenericResponse = typeof GenericResponseSchema.infer

export const GetAccountHolderRequestSchema = type({
  'accountCode?': type('string').describe(
    'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
  ),
  'accountHolderCode?': type('string').describe(
    'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
  ),
  'showDetails?': type('boolean').describe(
    'True if the request should return the account holder details',
  ),
  '+': 'reject',
})

export type GetAccountHolderRequest = typeof GetAccountHolderRequestSchema.infer

export const MigratedAccountsSchema = type({
  'accountCode?': type('string').describe(
    'The unique identifier of the account of the migrated account holder in the classic integration.',
  ),
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the account of the migrated account holder in the balance platform.',
  ),
  '+': 'reject',
})

export type MigratedAccounts = typeof MigratedAccountsSchema.infer

export const MigratedShareholdersSchema = type({
  'legalEntityCode?': type('string').describe(
    'The unique identifier of the legal entity of that shareholder in the balance platform.',
  ),
  'shareholderCode?': type('string').describe(
    'The unique identifier of the account of the migrated shareholder in the classic integration.',
  ),
  '+': 'reject',
})

export type MigratedShareholders = typeof MigratedShareholdersSchema.infer

export const MigratedStoresSchema = type({
  'businessLineId?': type('string').describe(
    'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
  ),
  'storeCode?': type('string').describe(
    'The unique identifier of the store associated with the migrated account holder in the classic integration.',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store associated with the migrated account holder in the balance platform.',
  ),
  'storeReference?': type('string').describe(
    'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
  ),
  '+': 'reject',
})

export type MigratedStores = typeof MigratedStoresSchema.infer

export const MigrationDataSchema = type({
  'accountHolderId?': type('string').describe(
    'The unique identifier of the account holder in the balance platform.',
  ),
  'balancePlatform?': type('string').describe(
    'The unique identifier of the balance platfrom to which the account holder was migrated.',
  ),
  'migrated?': type('boolean').describe('Set to **true** if the account holder has been migrated.'),
  'migratedAccounts?': type(MigratedAccountsSchema)
    .array()
    .describe(
      'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
    ),
  'migratedShareholders?': type(MigratedShareholdersSchema)
    .array()
    .describe('Contains the mapping of shareholders associated with the migrated legal entities.'),
  'migratedStores?': type(MigratedStoresSchema)
    .array()
    .describe(
      'Contains the mapping of business lines and stores associated with the migrated account holder.',
    ),
  'migrationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when account holder was migrated.'),
  '+': 'reject',
})

export type MigrationData = typeof MigrationDataSchema.infer

export const GetAccountHolderResponseSchema = type({
  'accountHolderCode?': type('string').describe('The code of the account holder.'),
  'accountHolderDetails?': AccountHolderDetailsSchema.describe('Details of the account holder.'),
  'accountHolderStatus?': AccountHolderStatusSchema.describe('The status of the account holder.'),
  'accounts?': type(AccountSchema)
    .array()
    .describe('A list of the accounts under the account holder.'),
  'description?': type('string').describe('The description of the account holder.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'legalEntity?': type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe('The legal entity of the account holder.'),
  'migrationData?': MigrationDataSchema.describe(
    'Details of the account holder migrated to the balance platform.',
  ),
  'primaryCurrency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'systemUpToDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that shows how up to date is the information in the response.'),
  'verification?': KYCVerificationResultSchema.describe(
    'The details of KYC Verification of the account holder.',
  ),
  'verificationProfile?': type('string').describe(
    'The identifier of the profile that applies to this entity.',
  ),
  '+': 'reject',
})

export type GetAccountHolderResponse = typeof GetAccountHolderResponseSchema.infer

export const GetAccountHolderStatusResponseSchema = type({
  'accountHolderCode?': type('string').describe('The code of the Account Holder.'),
  'accountHolderStatus?': AccountHolderStatusSchema.describe('The status of the Account Holder.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetAccountHolderStatusResponse = typeof GetAccountHolderStatusResponseSchema.infer

export const GetTaxFormRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The account holder code you provided when you created the account holder.',
  ),
  formType: type('string').describe('Type of the requested tax form. For example, 1099-K.'),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Applicable tax year in the YYYY format.',
  ),
  '+': 'reject',
})

export type GetTaxFormRequest = typeof GetTaxFormRequestSchema.infer

export const GetTaxFormResponseSchema = type({
  'content?': type('string').describe('The content of the tax form in the Base64 binary format.'),
  'contentType?': type('string').describe('The content type of the tax form.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetTaxFormResponse = typeof GetTaxFormResponseSchema.infer

export const GetUploadedDocumentsRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the Account Holder for which to retrieve the documents.',
  ),
  'bankAccountUUID?': type('string').describe(
    'The code of the Bank Account for which to retrieve the documents.',
  ),
  'shareholderCode?': type('string').describe(
    'The code of the Shareholder for which to retrieve the documents.',
  ),
  '+': 'reject',
})

export type GetUploadedDocumentsRequest = typeof GetUploadedDocumentsRequestSchema.infer

export const GetUploadedDocumentsResponseSchema = type({
  'documentDetails?': type(DocumentDetailSchema)
    .array()
    .describe('A list of the documents and their details.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetUploadedDocumentsResponse = typeof GetUploadedDocumentsResponseSchema.infer

export const PerformVerificationRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder to verify.'),
  accountStateType: type(
    "'LimitedPayout' | 'LimitedProcessing' | 'LimitlessPayout' | 'LimitlessProcessing' | 'Payout' | 'Processing'",
  ).describe(
    'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
  ),
  tier: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The tier required for the account holder.',
  ),
  '+': 'reject',
})

export type PerformVerificationRequest = typeof PerformVerificationRequestSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SuspendAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder to be suspended.'),
  '+': 'reject',
})

export type SuspendAccountHolderRequest = typeof SuspendAccountHolderRequestSchema.infer

export const SuspendAccountHolderResponseSchema = type({
  'accountHolderStatus?': AccountHolderStatusSchema.describe(
    'The new status of the Account Holder.',
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type SuspendAccountHolderResponse = typeof SuspendAccountHolderResponseSchema.infer

export const UnSuspendAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder to be reinstated.'),
  '+': 'reject',
})

export type UnSuspendAccountHolderRequest = typeof UnSuspendAccountHolderRequestSchema.infer

export const UnSuspendAccountHolderResponseSchema = type({
  'accountHolderStatus?': AccountHolderStatusSchema.describe(
    'The new status of the Account Holder.',
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type UnSuspendAccountHolderResponse = typeof UnSuspendAccountHolderResponseSchema.infer

export const UpdateAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the Account Holder to be updated.'),
  'accountHolderDetails?': AccountHolderDetailsSchema.describe(
    'The details to which the Account Holder should be updated.\n\nRequired if a processingTier is not provided.',
  ),
  'description?': type('string').describe(
    'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
  ),
  'legalEntity?': type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe(
    'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
  ),
  'primaryCurrency?': type('string').describe(
    'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
  ),
  'processingTier?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
  ),
  'verificationProfile?': type('string').describe(
    'The identifier of the profile that applies to this entity.',
  ),
  '+': 'reject',
})

export type UpdateAccountHolderRequest = typeof UpdateAccountHolderRequestSchema.infer

export const UpdateAccountHolderResponseSchema = type({
  'accountHolderCode?': type('string').describe('The code of the account holder.'),
  'accountHolderDetails?': AccountHolderDetailsSchema.describe('Details of the account holder.'),
  'accountHolderStatus?': AccountHolderStatusSchema.describe(
    'The new status of the account holder.',
  ),
  'description?': type('string').describe('The description of the account holder.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe(
      'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
    ),
  'legalEntity?': type(
    "'Business' | 'Individual' | 'NonProfit' | 'Partnership' | 'PublicCompany'",
  ).describe('The legal entity of the account holder.'),
  'primaryCurrency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'verification?': KYCVerificationResultSchema.describe(
    'The details of KYC Verification of the account holder.',
  ),
  'verificationProfile?': type('string').describe(
    'The identifier of the profile that applies to this entity.',
  ),
  '+': 'reject',
})

export type UpdateAccountHolderResponse = typeof UpdateAccountHolderResponseSchema.infer

export const UpdateAccountHolderStateRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the Account Holder on which to update the state.',
  ),
  disable: type('boolean').describe(
    'If true, disable the requested state.  If false, enable the requested state.',
  ),
  'reason?': type('string').describe(
    'The reason that the state is being updated.\n>Required if the state is being disabled.',
  ),
  stateType: type(
    "'LimitedPayout' | 'LimitedProcessing' | 'LimitlessPayout' | 'LimitlessProcessing' | 'Payout' | 'Processing'",
  ).describe('The state to be updated.\n>Permitted values are: `Processing`, `Payout`'),
  '+': 'reject',
})

export type UpdateAccountHolderStateRequest = typeof UpdateAccountHolderStateRequestSchema.infer

export const UpdatePayoutScheduleRequestSchema = type({
  'action?': type("'CLOSE' | 'NOTHING' | 'UPDATE'").describe(
    'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
  ),
  'reason?': type('string').describe(
    'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
  ),
  schedule: type(
    "'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT' | 'DAILY' | 'DAILY_AU' | 'DAILY_EU' | 'DAILY_SG' | 'DAILY_US' | 'HOLD' | 'MONTHLY' | 'WEEKLY' | 'WEEKLY_MON_TO_FRI_AU' | 'WEEKLY_MON_TO_FRI_EU' | 'WEEKLY_MON_TO_FRI_US' | 'WEEKLY_ON_TUE_FRI_MIDNIGHT' | 'WEEKLY_SUN_TO_THU_AU' | 'WEEKLY_SUN_TO_THU_US'",
  ).describe(
    'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
  ),
  '+': 'reject',
})

export type UpdatePayoutScheduleRequest = typeof UpdatePayoutScheduleRequestSchema.infer

export const UpdateAccountRequestSchema = type({
  accountCode: type('string').describe('The code of the account to update.'),
  'bankAccountUUID?': type('string').describe(
    'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
  ),
  'description?': type('string').describe(
    'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
  ),
  'payoutSchedule?': UpdatePayoutScheduleRequestSchema.describe(
    'The details of the payout schedule to which the account must be updated.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
  ),
  '+': 'reject',
})

export type UpdateAccountRequest = typeof UpdateAccountRequestSchema.infer

export const UpdateAccountResponseSchema = type({
  accountCode: type('string').describe('The code of the account.'),
  'bankAccountUUID?': type('string').describe(
    'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
  ),
  'description?': type('string').describe('The description of the account.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('A list of fields that caused the `/updateAccount` request to fail.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs containing metadata.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
  ),
  'payoutSchedule?': PayoutScheduleResponseSchema.describe(
    'The details of the payout schedule to which the account is updated.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type UpdateAccountResponse = typeof UpdateAccountResponseSchema.infer

export const UploadDocumentRequestSchema = type({
  documentContent: type('string').describe(
    'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
  ),
  documentDetail: DocumentDetailSchema.describe('Details of the document being submitted.'),
  '+': 'reject',
})

export type UploadDocumentRequest = typeof UploadDocumentRequestSchema.infer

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

export const postCheckAccountHolderHandler = defineHandler({
  json: { '~standard': PerformVerificationRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postCloseAccountHandler = defineHandler({
  json: { '~standard': CloseAccountRequestSchema['~standard'] },
  response: { '~standard': CloseAccountResponseSchema['~standard'] },
})

export const postCloseAccountHolderHandler = defineHandler({
  json: { '~standard': CloseAccountHolderRequestSchema['~standard'] },
  response: { '~standard': CloseAccountHolderResponseSchema['~standard'] },
})

export const postCloseStoresHandler = defineHandler({
  json: { '~standard': CloseStoresRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postCreateAccountHandler = defineHandler({
  json: { '~standard': CreateAccountRequestSchema['~standard'] },
  response: { '~standard': CreateAccountResponseSchema['~standard'] },
})

export const postCreateAccountHolderHandler = defineHandler({
  json: { '~standard': CreateAccountHolderRequestSchema['~standard'] },
  response: { '~standard': CreateAccountHolderResponseSchema['~standard'] },
})

export const postDeleteBankAccountsHandler = defineHandler({
  json: { '~standard': DeleteBankAccountRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postDeleteLegalArrangementsHandler = defineHandler({
  json: { '~standard': DeleteLegalArrangementRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postDeletePayoutMethodsHandler = defineHandler({
  json: { '~standard': DeletePayoutMethodRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postDeleteShareholdersHandler = defineHandler({
  json: { '~standard': DeleteShareholderRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postDeleteSignatoriesHandler = defineHandler({
  json: { '~standard': DeleteSignatoriesRequestSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postGetAccountHolderHandler = defineHandler({
  json: { '~standard': GetAccountHolderRequestSchema['~standard'] },
  response: { '~standard': GetAccountHolderResponseSchema['~standard'] },
})

export const postGetTaxFormHandler = defineHandler({
  json: { '~standard': GetTaxFormRequestSchema['~standard'] },
  response: { '~standard': GetTaxFormResponseSchema['~standard'] },
})

export const postGetUploadedDocumentsHandler = defineHandler({
  json: { '~standard': GetUploadedDocumentsRequestSchema['~standard'] },
  response: { '~standard': GetUploadedDocumentsResponseSchema['~standard'] },
})

export const postSuspendAccountHolderHandler = defineHandler({
  json: { '~standard': SuspendAccountHolderRequestSchema['~standard'] },
  response: { '~standard': SuspendAccountHolderResponseSchema['~standard'] },
})

export const postUnSuspendAccountHolderHandler = defineHandler({
  json: { '~standard': UnSuspendAccountHolderRequestSchema['~standard'] },
  response: { '~standard': UnSuspendAccountHolderResponseSchema['~standard'] },
})

export const postUpdateAccountHandler = defineHandler({
  json: { '~standard': UpdateAccountRequestSchema['~standard'] },
  response: { '~standard': UpdateAccountResponseSchema['~standard'] },
})

export const postUpdateAccountHolderHandler = defineHandler({
  json: { '~standard': UpdateAccountHolderRequestSchema['~standard'] },
  response: { '~standard': UpdateAccountHolderResponseSchema['~standard'] },
})

export const postUpdateAccountHolderStateHandler = defineHandler({
  json: { '~standard': UpdateAccountHolderStateRequestSchema['~standard'] },
  response: { '~standard': GetAccountHolderStatusResponseSchema['~standard'] },
})

export const postUploadDocumentHandler = defineHandler({
  json: { '~standard': UploadDocumentRequestSchema['~standard'] },
  response: { '~standard': UpdateAccountHolderResponseSchema['~standard'] },
})
