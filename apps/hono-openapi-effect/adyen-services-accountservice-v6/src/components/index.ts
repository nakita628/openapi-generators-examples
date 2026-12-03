import { Effect, Schema, SchemaTransformation } from 'effect'

export const PayoutScheduleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    nextScheduledPayout: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date of the next scheduled payout.' }),
    ),
    schedule: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextScheduledPayout', 'schedule'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PayoutScheduleResponse' })

export type PayoutScheduleResponse = Schema.Schema.Type<typeof PayoutScheduleResponseSchema>

export const AccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account.' }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    beneficiaryAccount: Schema.optionalKey(
      Schema.String.annotate({ description: 'The beneficiary of the account.' }),
    ),
    beneficiaryMerchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason that a beneficiary has been set up for this account. This may have been supplied during the setup of a beneficiary at the discretion of the executing user.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the account.' }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Schema.optionalKey(
      PayoutScheduleResponseSchema.annotate({ description: "The account's payout schedule." }),
    ),
    payoutSpeed: Schema.optionalKey(
      Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD']).annotate({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the account. Possible values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'bankAccountUUID',
          'beneficiaryAccount',
          'beneficiaryMerchantReference',
          'description',
          'metadata',
          'payoutMethodCode',
          'payoutSchedule',
          'payoutSpeed',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountEventSchema = Schema.StructWithRest(
  Schema.Struct({
    event: Schema.optionalKey(
      Schema.Literals(['InactivateAccount', 'RefundNotPaidOutTransfers']).annotate({
        description:
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
      }),
    ),
    executionDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date on which the event will take place.' }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason why this event has been created.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['event', 'executionDate', 'reason'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AccountEvent' })

export type AccountEvent = Schema.Schema.Type<typeof AccountEventSchema>

export const ViasAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
    country: Schema.String.annotate({
      description:
        'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
    }),
    houseNumberOrName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The number or name of the house.' }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
      }),
    ),
    street: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'city',
          'country',
          'houseNumberOrName',
          'postalCode',
          'stateOrProvince',
          'street',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ViasAddress' })

export type ViasAddress = Schema.Schema.Type<typeof ViasAddressSchema>

export const BankAccountDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account.' }),
    ),
    bankAccountReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        jsonSchemaDeprecated: true,
      }),
    ),
    ownerHouseNumberOrName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set to true, the bank account is a primary account.',
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountNumber',
          'accountType',
          'bankAccountName',
          'bankAccountReference',
          'bankAccountUUID',
          'bankBicSwift',
          'bankCity',
          'bankCode',
          'bankName',
          'branchCode',
          'checkCode',
          'countryCode',
          'currencyCode',
          'iban',
          'ownerCity',
          'ownerCountryCode',
          'ownerDateOfBirth',
          'ownerHouseNumberOrName',
          'ownerName',
          'ownerNationality',
          'ownerPostalCode',
          'ownerState',
          'ownerStreet',
          'primaryAccount',
          'taxId',
          'urlForVerification',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BankAccountDetail' })

export type BankAccountDetail = Schema.Schema.Type<typeof BankAccountDetailSchema>

export const UltimateParentCompanyBusinessDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    legalBusinessName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The legal name of the company.' }),
    ),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number of the company.' }),
    ),
    stockExchange: Schema.optionalKey(
      Schema.String.annotate({ description: 'Market Identifier Code (MIC).' }),
    ),
    stockNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'International Securities Identification Number (ISIN).',
      }),
    ),
    stockTicker: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stock Ticker symbol.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'legalBusinessName',
          'registrationNumber',
          'stockExchange',
          'stockNumber',
          'stockTicker',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UltimateParentCompanyBusinessDetails' })

export type UltimateParentCompanyBusinessDetails = Schema.Schema.Type<
  typeof UltimateParentCompanyBusinessDetailsSchema
>

export const UltimateParentCompanySchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      ViasAddressSchema.annotate({ description: 'Address of the ultimate parent company.' }),
    ),
    businessDetails: Schema.optionalKey(
      UltimateParentCompanyBusinessDetailsSchema.annotate({
        description: "Details about the ultimate parent company's business.",
      }),
    ),
    ultimateParentCompanyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['address', 'businessDetails', 'ultimateParentCompanyCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UltimateParentCompany' })

export type UltimateParentCompany = Schema.Schema.Type<typeof UltimateParentCompanySchema>

export const ViasNameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'The first name.' }),
    ),
    gender: Schema.optionalKey(
      Schema.Literals(['MALE', 'FEMALE', 'UNKNOWN']).annotate({
        description:
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
      }),
    ),
    infix: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description:
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'The last name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['firstName', 'gender', 'infix', 'lastName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ViasName' })

export type ViasName = Schema.Schema.Type<typeof ViasNameSchema>

export const PersonalDocumentDataSchema = Schema.StructWithRest(
  Schema.Struct({
    expirationDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
      }),
    ),
    issuerCountry: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
      }),
    ),
    issuerState: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The state where the document was issued (if applicable).',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({ description: 'The number in the document.' }),
    ),
    type: Schema.Literals(['DRIVINGLICENSE', 'ID', 'PASSPORT', 'SOCIALSECURITY', 'VISA']).annotate({
      description:
        'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['expirationDate', 'issuerCountry', 'issuerState', 'number', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PersonalDocumentData' })

export type PersonalDocumentData = Schema.Schema.Type<typeof PersonalDocumentDataSchema>

export const ViasPersonalDataSchema = Schema.StructWithRest(
  Schema.Struct({
    dateOfBirth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
      }),
    ),
    documentData: Schema.optionalKey(
      Schema.Array(PersonalDocumentDataSchema).annotate({
        description:
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
      }),
    ),
    nationality: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['dateOfBirth', 'documentData', 'nationality'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ViasPersonalData' })

export type ViasPersonalData = Schema.Schema.Type<typeof ViasPersonalDataSchema>

export const ViasPhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    phoneCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: Schema.optionalKey(
      Schema.Literals(['Fax', 'Landline', 'Mobile', 'SIP']).annotate({
        description:
          'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['phoneCountryCode', 'phoneNumber', 'phoneType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ViasPhoneNumber' })

export type ViasPhoneNumber = Schema.Schema.Type<typeof ViasPhoneNumberSchema>

export const ShareholderContactSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      ViasAddressSchema.annotate({ description: 'The address of the person.' }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The e-mail address of the person.' }),
    ),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: Schema.optionalKey(ViasNameSchema.annotate({ description: 'The name of the person.' })),
    personalData: Schema.optionalKey(
      ViasPersonalDataSchema.annotate({ description: 'Contains information about the person.' }),
    ),
    phoneNumber: Schema.optionalKey(
      ViasPhoneNumberSchema.annotate({ description: 'The phone number of the person.' }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
      }),
    ),
    shareholderReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the shareholder entry.' }),
    ),
    shareholderType: Schema.optionalKey(
      Schema.Literals(['Controller', 'Owner', 'Signatory']).annotate({
        description:
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
      }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The URL of the person's website." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'email',
          'fullPhoneNumber',
          'jobTitle',
          'name',
          'personalData',
          'phoneNumber',
          'shareholderCode',
          'shareholderReference',
          'shareholderType',
          'webAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ShareholderContact' })

export type ShareholderContact = Schema.Schema.Type<typeof ShareholderContactSchema>

export const SignatoryContactSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      ViasAddressSchema.annotate({ description: 'The address of the person.' }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The e-mail address of the person.' }),
    ),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: Schema.optionalKey(ViasNameSchema.annotate({ description: 'The name of the person.' })),
    personalData: Schema.optionalKey(
      ViasPersonalDataSchema.annotate({ description: 'Contains information about the person.' }),
    ),
    phoneNumber: Schema.optionalKey(
      ViasPhoneNumberSchema.annotate({ description: 'The phone number of the person.' }),
    ),
    signatoryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
      }),
    ),
    signatoryReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the signatory.' }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The URL of the person's website." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'email',
          'fullPhoneNumber',
          'jobTitle',
          'name',
          'personalData',
          'phoneNumber',
          'signatoryCode',
          'signatoryReference',
          'webAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SignatoryContact' })

export type SignatoryContact = Schema.Schema.Type<typeof SignatoryContactSchema>

export const BusinessDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    doingBusinessAs: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The registered name of the company (if it differs from the legal name of the company).',
      }),
    ),
    legalBusinessName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The legal name of the company.' }),
    ),
    listedUltimateParentCompany: Schema.optionalKey(
      Schema.Array(UltimateParentCompanySchema).annotate({
        description:
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
      }),
    ),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number of the company.' }),
    ),
    shareholders: Schema.optionalKey(
      Schema.Array(ShareholderContactSchema).annotate({
        description:
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
      }),
    ),
    signatories: Schema.optionalKey(
      Schema.Array(SignatoryContactSchema).annotate({
        description:
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
      }),
    ),
    stockExchange: Schema.optionalKey(
      Schema.String.annotate({ description: 'Market Identifier Code (MIC).' }),
    ),
    stockNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'International Securities Identification Number (ISIN).',
      }),
    ),
    stockTicker: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stock Ticker symbol.' }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tax ID of the company.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'doingBusinessAs',
          'legalBusinessName',
          'listedUltimateParentCompany',
          'registrationNumber',
          'shareholders',
          'signatories',
          'stockExchange',
          'stockNumber',
          'stockTicker',
          'taxId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessDetails' })

export type BusinessDetails = Schema.Schema.Type<typeof BusinessDetailsSchema>

export const IndividualDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      ViasNameSchema.annotate({
        description:
          'The name of the individual.\n>Make sure your account holder registers using the name shown on their Photo ID. \n Maximum length: 80 characters \n Cannot contain numbers. /n Cannot be empty.',
      }),
    ),
    personalData: Schema.optionalKey(
      ViasPersonalDataSchema.annotate({ description: 'Personal information of the individual.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'personalData'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IndividualDetails' })

export type IndividualDetails = Schema.Schema.Type<typeof IndividualDetailsSchema>

export const LegalArrangementEntityDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      ViasAddressSchema.annotate({ description: 'The address of the entity.' }),
    ),
    businessDetails: Schema.optionalKey(
      BusinessDetailsSchema.annotate({
        description:
          'Required when creating an entity with `legalEntityType` **Business**, **NonProfit**, **PublicCompany**, or **Partnership**.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The e-mail address of the entity.' }),
    ),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: Schema.optionalKey(
      IndividualDetailsSchema.annotate({
        description: 'Required when creating an entity with `legalEntityType` **Individual**.',
      }),
    ),
    legalArrangementEntityCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntityReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the legal arrangement entity.' }),
    ),
    legalArrangementMembers: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'Beneficiary',
          'ControllingPerson',
          'Partner',
          'Protector',
          'Settlor',
          'Shareholder',
          'Trustee',
        ]),
      ).annotate({
        description:
          'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
      }),
    ),
    legalEntityType: Schema.optionalKey(
      Schema.Literals([
        'Business',
        'Individual',
        'NonProfit',
        'Partnership',
        'PublicCompany',
      ]).annotate({
        description:
          'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      ViasPhoneNumberSchema.annotate({ description: 'The phone number of the entity.' }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the website of the contact.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'businessDetails',
          'email',
          'fullPhoneNumber',
          'individualDetails',
          'legalArrangementEntityCode',
          'legalArrangementEntityReference',
          'legalArrangementMembers',
          'legalEntityType',
          'phoneNumber',
          'webAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LegalArrangementEntityDetail' })

export type LegalArrangementEntityDetail = Schema.Schema.Type<
  typeof LegalArrangementEntityDetailSchema
>

export const LegalArrangementDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    address: ViasAddressSchema.annotate({ description: 'The address of the legal arrangement.' }),
    legalArrangementCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntities: Schema.optionalKey(
      Schema.Array(LegalArrangementEntityDetailSchema).annotate({
        description:
          'An array containing information about other entities that are part of the legal arrangement.',
      }),
    ),
    legalArrangementReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
      }),
    ),
    legalForm: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
      }),
    ),
    name: Schema.String.annotate({
      description: 'The legal name of the legal arrangement. Minimum length: 3 characters.',
    }),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number of the legal arrangement.' }),
    ),
    taxNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tax identification number of the legal arrangement.',
      }),
    ),
    type: Schema.Literals(['Association', 'Partnership', 'SoleProprietorship', 'Trust']).annotate({
      description:
        'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'legalArrangementCode',
          'legalArrangementEntities',
          'legalArrangementReference',
          'legalForm',
          'name',
          'registrationNumber',
          'taxNumber',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LegalArrangementDetail' })

export type LegalArrangementDetail = Schema.Schema.Type<typeof LegalArrangementDetailSchema>

export const PayoutMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
      }),
    ),
    payoutMethodReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the payout method.' }),
    ),
    recurringDetailReference: Schema.String.annotate({
      description:
        "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    shopperReference: Schema.String.annotate({
      description:
        "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'merchantAccount',
          'payoutMethodCode',
          'payoutMethodReference',
          'recurringDetailReference',
          'shopperReference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PayoutMethod' })

export type PayoutMethod = Schema.Schema.Type<typeof PayoutMethodSchema>

export const StoreDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    address: ViasAddressSchema.annotate({
      description:
        'The address of the physical store where the account holder will process payments from.',
    }),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    logo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Store logo for payment method setup.' }),
    ),
    merchantAccount: Schema.String.annotate({
      description: 'The merchant account to which the store belongs.',
    }),
    merchantCategoryCode: Schema.String.annotate({
      description:
        'The merchant category code (MCC) that classifies the business of the account holder.',
    }),
    merchantHouseNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant house number for payment method setup.' }),
    ),
    phoneNumber: Schema.optionalKey(
      ViasPhoneNumberSchema.annotate({ description: 'The phone number of the store.' }),
    ),
    shopperInteraction: Schema.optionalKey(
      Schema.Literals(['Ecommerce', 'POS']).annotate({
        description: 'The sales channel. Possible values: **Ecommerce**, **POS**.',
      }),
    ),
    splitConfigurationUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'Active',
        'Closed',
        'Inactive',
        'InactiveWithModifications',
        'Pending',
      ]).annotate({
        description:
          'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
      }),
    ),
    storeName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
      }),
    ),
    storeReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
      }),
    ),
    virtualAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
      }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL of the ecommerce store.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'fullPhoneNumber',
          'logo',
          'merchantAccount',
          'merchantCategoryCode',
          'merchantHouseNumber',
          'phoneNumber',
          'shopperInteraction',
          'splitConfigurationUUID',
          'status',
          'store',
          'storeName',
          'storeReference',
          'virtualAccount',
          'webAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'StoreDetail' })

export type StoreDetail = Schema.Schema.Type<typeof StoreDetailSchema>

export const AccountHolderDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    address: ViasAddressSchema.annotate({ description: 'The address of the account holder.' }),
    bankAccountDetails: Schema.optionalKey(
      Schema.Array(BankAccountDetailSchema).annotate({
        description:
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
      }),
    ),
    bankAggregatorDataReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The opaque reference value returned by the Adyen API during bank account login.',
      }),
    ),
    businessDetails: Schema.optionalKey(
      BusinessDetailsSchema.annotate({
        description:
          'Details about the business or nonprofit account holder.\nRequired when creating an account holder with `legalEntity` **Business** or **NonProfit**.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the account holder.' }),
    ),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: Schema.optionalKey(
      IndividualDetailsSchema.annotate({
        description:
          'Details about the individual account holder.\nRequired when creating an account holder with `legalEntity` **Individual**.\n',
      }),
    ),
    lastReviewDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
      }),
    ),
    legalArrangements: Schema.optionalKey(
      Schema.Array(LegalArrangementDetailSchema).annotate({
        description:
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
      }),
    ),
    merchantCategoryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethods: Schema.optionalKey(
      Schema.Array(PayoutMethodSchema).annotate({
        description:
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      ViasPhoneNumberSchema.annotate({
        description:
          'The phone number of the account holder.\n> Required if a `fullPhoneNumber` is not provided.',
      }),
    ),
    principalBusinessAddress: Schema.optionalKey(
      ViasAddressSchema.annotate({
        description: 'The principal business address of the account holder.',
      }),
    ),
    storeDetails: Schema.optionalKey(
      Schema.Array(StoreDetailSchema).annotate({
        description:
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
      }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the website of the account holder.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'bankAccountDetails',
          'bankAggregatorDataReference',
          'businessDetails',
          'email',
          'fullPhoneNumber',
          'individualDetails',
          'lastReviewDate',
          'legalArrangements',
          'merchantCategoryCode',
          'metadata',
          'payoutMethods',
          'phoneNumber',
          'principalBusinessAddress',
          'storeDetails',
          'webAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountHolderDetails' })

export type AccountHolderDetails = Schema.Schema.Type<typeof AccountHolderDetailsSchema>

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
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
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AccountPayoutStateSchema = Schema.StructWithRest(
  Schema.Struct({
    allowPayout: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
      }),
    ),
    disableReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
      }),
    ),
    notAllowedReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
      }),
    ),
    payoutLimit: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The maximum amount that payouts are limited to. Only applies if payouts are allowed but limited.',
      }),
    ),
    tierNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The payout tier that the account holder occupies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowPayout',
          'disableReason',
          'disabled',
          'notAllowedReason',
          'payoutLimit',
          'tierNumber',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountPayoutState' })

export type AccountPayoutState = Schema.Schema.Type<typeof AccountPayoutStateSchema>

export const AccountProcessingStateSchema = Schema.StructWithRest(
  Schema.Struct({
    disableReason: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason why processing has been disabled.' }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the processing of payments is allowed.',
      }),
    ),
    processedFrom: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The lower bound of the processing tier (i.e., an account holder must have processed at least this amount of money in order to be placed into this tier).',
      }),
    ),
    processedTo: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The upper bound of the processing tier (i.e., an account holder must have processed less than this amount of money in order to be placed into this tier).',
      }),
    ),
    tierNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The processing tier that the account holder occupies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['disableReason', 'disabled', 'processedFrom', 'processedTo', 'tierNumber'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountProcessingState' })

export type AccountProcessingState = Schema.Schema.Type<typeof AccountProcessingStateSchema>

export const AccountHolderStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.optionalKey(
      Schema.Array(AccountEventSchema).annotate({
        description: 'A list of events scheduled for the account holder.',
      }),
    ),
    payoutState: Schema.optionalKey(
      AccountPayoutStateSchema.annotate({ description: 'The payout state of the account holder.' }),
    ),
    processingState: Schema.optionalKey(
      AccountProcessingStateSchema.annotate({
        description: 'The processing state of the account holder.',
      }),
    ),
    status: Schema.Literals(['Active', 'Closed', 'Inactive', 'Suspended']).annotate({
      description:
        'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
    }),
    statusReason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reason why the status was assigned to the account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['events', 'payoutState', 'processingState', 'status', 'statusReason'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountHolderStatus' })

export type AccountHolderStatus = Schema.Schema.Type<typeof AccountHolderStatusSchema>

export const CloseAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder to be closed.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CloseAccountHolderRequest' })

export type CloseAccountHolderRequest = Schema.Schema.Type<typeof CloseAccountHolderRequestSchema>

export const FieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full name of the property.' }),
    ),
    fieldName: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of the field.' }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'fieldName', 'shareholderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FieldType' })

export type FieldType = Schema.Schema.Type<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The validation error code.' }),
    ),
    errorDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the validation error.' }),
    ),
    fieldType: Schema.optionalKey(
      FieldTypeSchema.annotate({ description: 'The type of error field.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorDescription', 'fieldType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ErrorFieldType' })

export type ErrorFieldType = Schema.Schema.Type<typeof ErrorFieldTypeSchema>

export const CloseAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The new status of the Account Holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderStatus', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CloseAccountHolderResponse' })

export type CloseAccountHolderResponse = Schema.Schema.Type<typeof CloseAccountHolderResponseSchema>

export const CloseAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({ description: 'The code of account to be closed.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['accountCode'].includes(key))),
  )
  .annotate({ identifier: 'CloseAccountRequest' })

export type CloseAccountRequest = Schema.Schema.Type<typeof CloseAccountRequestSchema>

export const CloseAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The account code of the account that is closed.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    status: Schema.optionalKey(
      Schema.Literals(['Active', 'Closed', 'Inactive', 'Suspended']).annotate({
        description:
          'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountCode', 'invalidFields', 'pspReference', 'resultCode', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CloseAccountResponse' })

export type CloseAccountResponse = Schema.Schema.Type<typeof CloseAccountResponseSchema>

export const CloseStoresRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({ description: 'The code of the account holder.' }),
    stores: Schema.Array(Schema.String).annotate({ description: 'List of stores to be closed.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'stores'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CloseStoresRequest' })

export type CloseStoresRequest = Schema.Schema.Type<typeof CloseStoresRequestSchema>

export const CreateAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description:
        'Your unique identifier for the prospective account holder.\nThe length must be between three (3) and fifty (50) characters long. Only letters, digits, and hyphens (-) are allowed.',
    }),
    accountHolderDetails: AccountHolderDetailsSchema.annotate({
      description: 'The details of the prospective account holder.',
    }),
    createDefaultAccount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to **true**, an account with the default options is automatically created for the account holder.\nBy default, this field is set to **true**.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the prospective account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: Schema.Literals([
      'Business',
      'Individual',
      'NonProfit',
      'Partnership',
      'PublicCompany',
    ]).annotate({
      description:
        'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
    }),
    primaryCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        jsonSchemaDeprecated: true,
      }),
    ),
    processingTier: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The starting [processing tier](https://docs.adyen.com/classic-platforms/onboarding-and-verification/precheck-kyc-information) for the prospective account holder.',
      }),
    ),
    verificationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the profile that applies to this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'accountHolderDetails',
          'createDefaultAccount',
          'description',
          'legalEntity',
          'primaryCurrency',
          'processingTier',
          'verificationProfile',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateAccountHolderRequest' })

export type CreateAccountHolderRequest = Schema.Schema.Type<typeof CreateAccountHolderRequestSchema>

export const KYCCheckSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    kycCheckCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
      }),
    ),
    kycCheckDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the check.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['kycCheckCode', 'kycCheckDescription'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KYCCheckSummary' })

export type KYCCheckSummary = Schema.Schema.Type<typeof KYCCheckSummarySchema>

export const KYCCheckStatusDataSchema = Schema.StructWithRest(
  Schema.Struct({
    requiredFields: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of the fields required for execution of the check.',
      }),
    ),
    status: Schema.Literals([
      'AWAITING_DATA',
      'DATA_PROVIDED',
      'FAILED',
      'INVALID_DATA',
      'PASSED',
      'PENDING',
      'PENDING_REVIEW',
      'RETRY_LIMIT_REACHED',
      'UNCHECKED',
    ]).annotate({
      description:
        'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
    }),
    summary: Schema.optionalKey(
      KYCCheckSummarySchema.annotate({ description: 'A summary of the execution of the check.' }),
    ),
    type: Schema.Literals([
      'BANK_ACCOUNT_VERIFICATION',
      'CARD_VERIFICATION',
      'COMPANY_VERIFICATION',
      'IDENTITY_VERIFICATION',
      'LEGAL_ARRANGEMENT_VERIFICATION',
      'NONPROFIT_VERIFICATION',
      'PASSPORT_VERIFICATION',
      'PAYOUT_METHOD_VERIFICATION',
      'PCI_VERIFICATION',
    ]).annotate({
      description:
        'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['requiredFields', 'status', 'summary', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KYCCheckStatusData' })

export type KYCCheckStatusData = Schema.Schema.Type<typeof KYCCheckStatusDataSchema>

export const KYCCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['checks'].includes(key))))
  .annotate({ identifier: 'KYCCheckResult' })

export type KYCCheckResult = Schema.Schema.Type<typeof KYCCheckResultSchema>

export const KYCLegalArrangementCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the legal arrangement to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['checks', 'legalArrangementCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KYCLegalArrangementCheckResult' })

export type KYCLegalArrangementCheckResult = Schema.Schema.Type<
  typeof KYCLegalArrangementCheckResultSchema
>

export const KYCLegalArrangementEntityCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the legal arrangement to which the entity belongs.',
      }),
    ),
    legalArrangementEntityCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the legal arrangement entity to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['checks', 'legalArrangementCode', 'legalArrangementEntityCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KYCLegalArrangementEntityCheckResult' })

export type KYCLegalArrangementEntityCheckResult = Schema.Schema.Type<
  typeof KYCLegalArrangementEntityCheckResultSchema
>

export const KYCPayoutMethodCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the payoput method to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['checks', 'payoutMethodCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KYCPayoutMethodCheckResult' })

export type KYCPayoutMethodCheckResult = Schema.Schema.Type<typeof KYCPayoutMethodCheckResultSchema>

export const KYCShareholderCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
      }),
    ),
    legalArrangementEntityCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
      }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the shareholder to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'checks',
          'legalArrangementCode',
          'legalArrangementEntityCode',
          'shareholderCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KYCShareholderCheckResult' })

export type KYCShareholderCheckResult = Schema.Schema.Type<typeof KYCShareholderCheckResultSchema>

export const KYCSignatoryCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    signatoryCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the signatory to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['checks', 'signatoryCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KYCSignatoryCheckResult' })

export type KYCSignatoryCheckResult = Schema.Schema.Type<typeof KYCSignatoryCheckResultSchema>

export const KYCUltimateParentCompanyCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    checks: Schema.optionalKey(
      Schema.Array(KYCCheckStatusDataSchema).annotate({
        description: 'A list of the checks and their statuses.',
      }),
    ),
    ultimateParentCompanyCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the Ultimate Parent Company to which the check applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['checks', 'ultimateParentCompanyCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KYCUltimateParentCompanyCheckResult' })

export type KYCUltimateParentCompanyCheckResult = Schema.Schema.Type<
  typeof KYCUltimateParentCompanyCheckResultSchema
>

export const KYCVerificationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolder: Schema.optionalKey(
      KYCCheckResultSchema.annotate({
        description: 'The results of the checks on the account holder.',
      }),
    ),
    legalArrangements: Schema.optionalKey(
      Schema.Array(KYCLegalArrangementCheckResultSchema).annotate({
        description: 'The results of the checks on the legal arrangements.',
      }),
    ),
    legalArrangementsEntities: Schema.optionalKey(
      Schema.Array(KYCLegalArrangementEntityCheckResultSchema).annotate({
        description: 'The results of the checks on the legal arrangement entities.',
      }),
    ),
    payoutMethods: Schema.optionalKey(
      Schema.Array(KYCPayoutMethodCheckResultSchema).annotate({
        description: 'The results of the checks on the payout methods.',
      }),
    ),
    shareholders: Schema.optionalKey(
      Schema.Array(KYCShareholderCheckResultSchema).annotate({
        description: 'The results of the checks on the shareholders.',
      }),
    ),
    signatories: Schema.optionalKey(
      Schema.Array(KYCSignatoryCheckResultSchema).annotate({
        description: 'The results of the checks on the signatories.',
      }),
    ),
    ultimateParentCompany: Schema.optionalKey(
      Schema.Array(KYCUltimateParentCompanyCheckResultSchema).annotate({
        description: 'The result of the check on the Ultimate Parent Company.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolder',
          'legalArrangements',
          'legalArrangementsEntities',
          'payoutMethods',
          'shareholders',
          'signatories',
          'ultimateParentCompany',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KYCVerificationResult' })

export type KYCVerificationResult = Schema.Schema.Type<typeof KYCVerificationResultSchema>

export const CreateAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of a new account created for the account holder.',
      }),
    ),
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the new account holder.' }),
    ),
    accountHolderDetails: Schema.optionalKey(
      AccountHolderDetailsSchema.annotate({ description: 'Details of the new account holder.' }),
    ),
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The status of the new account holder.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the new account holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description: 'A list of fields that caused the `/createAccountHolder` request to fail.',
      }),
    ),
    legalEntity: Schema.optionalKey(
      Schema.Literals([
        'Business',
        'Individual',
        'NonProfit',
        'Partnership',
        'PublicCompany',
      ]).annotate({ description: 'The type of legal entity of the new account holder.' }),
    ),
    primaryCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        jsonSchemaDeprecated: true,
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    verification: Schema.optionalKey(
      KYCVerificationResultSchema.annotate({
        description: 'The details of KYC Verification of the account holder.',
      }),
    ),
    verificationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the profile that applies to this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'accountHolderCode',
          'accountHolderDetails',
          'accountHolderStatus',
          'description',
          'invalidFields',
          'legalEntity',
          'primaryCurrency',
          'pspReference',
          'resultCode',
          'verification',
          'verificationProfile',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateAccountHolderResponse' })

export type CreateAccountHolderResponse = Schema.Schema.Type<
  typeof CreateAccountHolderResponseSchema
>

export const CreateAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of Account Holder under which to create the account.',
    }),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the account, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
      }),
    ),
    payoutScheduleReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason for the payout schedule choice.\n> This field is required when the `payoutSchedule` parameter is set to `HOLD`.',
      }),
    ),
    payoutSpeed: Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('STANDARD')))
      .annotate({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'bankAccountUUID',
          'description',
          'metadata',
          'payoutMethodCode',
          'payoutSchedule',
          'payoutScheduleReason',
          'payoutSpeed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateAccountRequest' })

export type CreateAccountRequest = Schema.Schema.Type<typeof CreateAccountRequestSchema>

export const CreateAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the new account.' }),
    ),
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account holder.' }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the account.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description: 'A list of fields that caused the `/createAccount` request to fail.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Schema.optionalKey(
      PayoutScheduleResponseSchema.annotate({
        description: 'The details of the payout schedule added to the account.',
      }),
    ),
    payoutSpeed: Schema.optionalKey(
      Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD']).annotate({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    status: Schema.optionalKey(
      Schema.Literals(['Active', 'Closed', 'Inactive', 'Suspended']).annotate({
        description: 'The status of the account.\n>Permitted values: `Active`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'accountHolderCode',
          'bankAccountUUID',
          'description',
          'invalidFields',
          'metadata',
          'payoutMethodCode',
          'payoutSchedule',
          'payoutSpeed',
          'pspReference',
          'resultCode',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateAccountResponse' })

export type CreateAccountResponse = Schema.Schema.Type<typeof CreateAccountResponseSchema>

export const DeleteBankAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder from which to delete the Bank Account(s).',
    }),
    bankAccountUUIDs: Schema.Array(Schema.String).annotate({
      description: 'The code(s) of the Bank Accounts to be deleted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'bankAccountUUIDs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteBankAccountRequest' })

export type DeleteBankAccountRequest = Schema.Schema.Type<typeof DeleteBankAccountRequestSchema>

export const LegalArrangementRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    legalArrangementCode: Schema.String.annotate({
      description:
        'The code of the legal arrangement to be deleted. If you also send `legalArrangementEntityCodes`, only the entities listed will be deleted.',
    }),
    legalArrangementEntityCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of legal arrangement entities to be deleted.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['legalArrangementCode', 'legalArrangementEntityCodes'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LegalArrangementRequest' })

export type LegalArrangementRequest = Schema.Schema.Type<typeof LegalArrangementRequestSchema>

export const DeleteLegalArrangementRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({ description: 'The code of the account holder.' }),
    legalArrangements: Schema.Array(LegalArrangementRequestSchema).annotate({
      description: 'List of legal arrangements.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'legalArrangements'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteLegalArrangementRequest' })

export type DeleteLegalArrangementRequest = Schema.Schema.Type<
  typeof DeleteLegalArrangementRequestSchema
>

export const DeletePayoutMethodRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the account holder, from which to delete the payout methods.',
    }),
    payoutMethodCodes: Schema.Array(Schema.String).annotate({
      description: 'The codes of the payout methods to be deleted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'payoutMethodCodes'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeletePayoutMethodRequest' })

export type DeletePayoutMethodRequest = Schema.Schema.Type<typeof DeletePayoutMethodRequestSchema>

export const DeleteShareholderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder from which to delete the Shareholders.',
    }),
    shareholderCodes: Schema.Array(Schema.String).annotate({
      description: 'The code(s) of the Shareholders to be deleted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'shareholderCodes'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteShareholderRequest' })

export type DeleteShareholderRequest = Schema.Schema.Type<typeof DeleteShareholderRequestSchema>

export const DeleteSignatoriesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the account holder from which to delete the signatories.',
    }),
    signatoryCodes: Schema.Array(Schema.String).annotate({
      description: 'Array of codes of the signatories to be deleted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'signatoryCodes'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteSignatoriesRequest' })

export type DeleteSignatoriesRequest = Schema.Schema.Type<typeof DeleteSignatoriesRequestSchema>

export const DocumentDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of account holder, to which the document applies.',
      }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen-generated [`bankAccountUUID`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-bankAccountDetails-bankAccountUUID) to which the document must be linked. Refer to [Bank account check](https://docs.adyen.com/classic-platforms/verification-checks/bank-account-check#uploading-a-bank-statement) for details on when a document should be submitted.\n>Required if the `documentType` is **BANK_STATEMENT**, where a document is being submitted in order to verify a bank account.\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the document.' }),
    ),
    documentType: Schema.Literals([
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
    ]).annotate({
      description:
        "The type of the document. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when each document type should be submitted and for the accepted file formats.\n\nPermitted values:\n* **BANK_STATEMENT**: A file containing a bank statement or other document proving ownership of a specific bank account.\n* **COMPANY_REGISTRATION_SCREENING** (Supported from v5 and later): A file containing a company registration document.\n* **CONSTITUTIONAL_DOCUMENT**: A file containing information about the account holder's legal arrangement.\n* **PASSPORT**: A file containing the identity page(s) of a passport.\n* **ID_CARD_FRONT**: A file containing only the front of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **ID_CARD_BACK**: A file containing only the back of the ID card. In order for a document to be usable, both the **ID_CARD_FRONT** and **ID_CARD_BACK** must be submitted.\n* **DRIVING_LICENCE_FRONT**: A file containing only the front of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_BACK** must be submitted.\n* **DRIVING_LICENCE_BACK**: A file containing only the back of the driving licence. In order for a document to be usable, both the **DRIVING_LICENCE_FRONT** and **DRIVING_LICENCE_FRONT** must be submitted.\n",
    }),
    filename: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filename of the document.' }),
    ),
    legalArrangementCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen-generated [`legalArrangementCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementCode) to which the document must be linked.',
      }),
    ),
    legalArrangementEntityCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen-generated [`legalArrangementEntityCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-legalArrangements-legalArrangementEntities-legalArrangementEntityCode)  to which the document must be linked.',
      }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen-generated [`shareholderCode`](https://docs.adyen.com/api-explorer/#/Account/latest/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-shareholders-shareholderCode) to which the document must be linked. Refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks) for details on when a document should be submitted.\n>Required if the account holder has a `legalEntity` of type **Business** and the `documentType` is either **PASSPORT**, **ID_CARD_FRONT**, **ID_CARD_BACK**, **DRIVING_LICENCE_FRONT**, or **DRIVING_LICENCE_BACK**. ',
      }),
    ),
    signatoryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Adyen-generated [`signatoryCode`](https://docs.adyen.com/api-explorer/#/Account/v6/post/createAccountHolder__resParam_accountHolderDetails-businessDetails-signatories-signatoryCode) to which the document must be linked.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'bankAccountUUID',
          'description',
          'documentType',
          'filename',
          'legalArrangementCode',
          'legalArrangementEntityCode',
          'shareholderCode',
          'signatoryCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DocumentDetail' })

export type DocumentDetail = Schema.Schema.Type<typeof DocumentDetailSchema>

export const GenericResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GenericResponse' })

export type GenericResponse = Schema.Schema.Type<typeof GenericResponseSchema>

export const GetAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the account of which to retrieve the details.\n> Required if no `accountHolderCode` is provided.',
      }),
    ),
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the account holder of which to retrieve the details.\n> Required if no `accountCode` is provided.',
      }),
    ),
    showDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the request should return the account holder details',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountCode', 'accountHolderCode', 'showDetails'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetAccountHolderRequest' })

export type GetAccountHolderRequest = Schema.Schema.Type<typeof GetAccountHolderRequestSchema>

export const MigratedAccountsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
      }),
    ),
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated account holder in the balance platform.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountCode', 'balanceAccountId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MigratedAccounts' })

export type MigratedAccounts = Schema.Schema.Type<typeof MigratedAccountsSchema>

export const MigratedShareholdersSchema = Schema.StructWithRest(
  Schema.Struct({
    legalEntityCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the legal entity of that shareholder in the balance platform.',
      }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated shareholder in the classic integration.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['legalEntityCode', 'shareholderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MigratedShareholders' })

export type MigratedShareholders = Schema.Schema.Type<typeof MigratedShareholdersSchema>

export const MigratedStoresSchema = Schema.StructWithRest(
  Schema.Struct({
    businessLineId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the business line associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store associated with the migrated account holder in the classic integration.',
      }),
    ),
    storeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store associated with the migrated account holder in the balance platform.',
      }),
    ),
    storeReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your reference for the store in the classic integration. The [Customer Area](https://ca-test.adyen.com/) uses this value for the store description.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['businessLineId', 'storeCode', 'storeId', 'storeReference'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MigratedStores' })

export type MigratedStores = Schema.Schema.Type<typeof MigratedStoresSchema>

export const MigrationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the account holder in the balance platform.',
      }),
    ),
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the balance platfrom to which the account holder was migrated.',
      }),
    ),
    migrated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to **true** if the account holder has been migrated.',
      }),
    ),
    migratedAccounts: Schema.optionalKey(
      Schema.Array(MigratedAccountsSchema).annotate({
        description:
          'Contains the mapping of virtual account codes (classic integration) to the balance account codes (balance platform) associated with the migrated account holder.',
      }),
    ),
    migratedShareholders: Schema.optionalKey(
      Schema.Array(MigratedShareholdersSchema).annotate({
        description:
          'Contains the mapping of shareholders associated with the migrated legal entities.',
      }),
    ),
    migratedStores: Schema.optionalKey(
      Schema.Array(MigratedStoresSchema).annotate({
        description:
          'Contains the mapping of business lines and stores associated with the migrated account holder.',
      }),
    ),
    migrationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when account holder was migrated.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderId',
          'balancePlatform',
          'migrated',
          'migratedAccounts',
          'migratedShareholders',
          'migratedStores',
          'migrationDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MigrationData' })

export type MigrationData = Schema.Schema.Type<typeof MigrationDataSchema>

export const GetAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account holder.' }),
    ),
    accountHolderDetails: Schema.optionalKey(
      AccountHolderDetailsSchema.annotate({ description: 'Details of the account holder.' }),
    ),
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The status of the account holder.' }),
    ),
    accounts: Schema.optionalKey(
      Schema.Array(AccountSchema).annotate({
        description: 'A list of the accounts under the account holder.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the account holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    legalEntity: Schema.optionalKey(
      Schema.Literals([
        'Business',
        'Individual',
        'NonProfit',
        'Partnership',
        'PublicCompany',
      ]).annotate({ description: 'The legal entity of the account holder.' }),
    ),
    migrationData: Schema.optionalKey(
      MigrationDataSchema.annotate({
        description: 'Details of the account holder migrated to the balance platform.',
      }),
    ),
    primaryCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    systemUpToDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time that shows how up to date is the information in the response.',
      }),
    ),
    verification: Schema.optionalKey(
      KYCVerificationResultSchema.annotate({
        description: 'The details of KYC Verification of the account holder.',
      }),
    ),
    verificationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the profile that applies to this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'accountHolderDetails',
          'accountHolderStatus',
          'accounts',
          'description',
          'invalidFields',
          'legalEntity',
          'migrationData',
          'primaryCurrency',
          'pspReference',
          'resultCode',
          'systemUpToDateTime',
          'verification',
          'verificationProfile',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetAccountHolderResponse' })

export type GetAccountHolderResponse = Schema.Schema.Type<typeof GetAccountHolderResponseSchema>

export const GetAccountHolderStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the Account Holder.' }),
    ),
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The status of the Account Holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'accountHolderStatus',
          'invalidFields',
          'pspReference',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetAccountHolderStatusResponse' })

export type GetAccountHolderStatusResponse = Schema.Schema.Type<
  typeof GetAccountHolderStatusResponseSchema
>

export const GetTaxFormRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    formType: Schema.String.annotate({
      description: 'Type of the requested tax form. For example, 1099-K.',
    }),
    year: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Applicable tax year in the YYYY format.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'formType', 'year'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetTaxFormRequest' })

export type GetTaxFormRequest = Schema.Schema.Type<typeof GetTaxFormRequestSchema>

export const GetTaxFormResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The content of the tax form in the Base64 binary format.',
      }),
    ),
    contentType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The content type of the tax form.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['content', 'contentType', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetTaxFormResponse' })

export type GetTaxFormResponse = Schema.Schema.Type<typeof GetTaxFormResponseSchema>

export const GetUploadedDocumentsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder for which to retrieve the documents.',
    }),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the Bank Account for which to retrieve the documents.',
      }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the Shareholder for which to retrieve the documents.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderCode', 'bankAccountUUID', 'shareholderCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetUploadedDocumentsRequest' })

export type GetUploadedDocumentsRequest = Schema.Schema.Type<
  typeof GetUploadedDocumentsRequestSchema
>

export const GetUploadedDocumentsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    documentDetails: Schema.optionalKey(
      Schema.Array(DocumentDetailSchema).annotate({
        description: 'A list of the documents and their details.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['documentDetails', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetUploadedDocumentsResponse' })

export type GetUploadedDocumentsResponse = Schema.Schema.Type<
  typeof GetUploadedDocumentsResponseSchema
>

export const PerformVerificationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the account holder to verify.',
    }),
    accountStateType: Schema.Literals([
      'LimitedPayout',
      'LimitedProcessing',
      'LimitlessPayout',
      'LimitlessProcessing',
      'Payout',
      'Processing',
    ]).annotate({
      description:
        'The state required for the account holder.\n> Permitted values: `Processing`, `Payout`.',
    }),
    tier: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The tier required for the account holder.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderCode', 'accountStateType', 'tier'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PerformVerificationRequest' })

export type PerformVerificationRequest = Schema.Schema.Type<typeof PerformVerificationRequestSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SuspendAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the account holder to be suspended.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SuspendAccountHolderRequest' })

export type SuspendAccountHolderRequest = Schema.Schema.Type<
  typeof SuspendAccountHolderRequestSchema
>

export const SuspendAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The new status of the Account Holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderStatus', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SuspendAccountHolderResponse' })

export type SuspendAccountHolderResponse = Schema.Schema.Type<
  typeof SuspendAccountHolderResponseSchema
>

export const UnSuspendAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the account holder to be reinstated.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UnSuspendAccountHolderRequest' })

export type UnSuspendAccountHolderRequest = Schema.Schema.Type<
  typeof UnSuspendAccountHolderRequestSchema
>

export const UnSuspendAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The new status of the Account Holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderStatus', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UnSuspendAccountHolderResponse' })

export type UnSuspendAccountHolderResponse = Schema.Schema.Type<
  typeof UnSuspendAccountHolderResponseSchema
>

export const UpdateAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder to be updated.',
    }),
    accountHolderDetails: Schema.optionalKey(
      AccountHolderDetailsSchema.annotate({
        description:
          'The details to which the Account Holder should be updated.\n\nRequired if a processingTier is not provided.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the account holder, maximum 256 characters. You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    legalEntity: Schema.optionalKey(
      Schema.Literals([
        'Business',
        'Individual',
        'NonProfit',
        'Partnership',
        'PublicCompany',
      ]).annotate({
        description:
          'The legal entity type of the account holder. This determines the information that should be provided in the request.\n\nPossible values: **Business**, **Individual**, or **NonProfit**.\n\n* If set to **Business** or **NonProfit**, then `accountHolderDetails.businessDetails` must be provided, with at least one entry in the `accountHolderDetails.businessDetails.shareholders` list.\n\n* If set to **Individual**, then `accountHolderDetails.individualDetails` must be provided.',
      }),
    ),
    primaryCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The primary three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), to which the account holder should be updated.',
        jsonSchemaDeprecated: true,
      }),
    ),
    processingTier: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The processing tier to which the Account Holder should be updated.\n>The processing tier can not be lowered through this request.\n\n>Required if accountHolderDetails are not provided.',
      }),
    ),
    verificationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the profile that applies to this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'accountHolderDetails',
          'description',
          'legalEntity',
          'primaryCurrency',
          'processingTier',
          'verificationProfile',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateAccountHolderRequest' })

export type UpdateAccountHolderRequest = Schema.Schema.Type<typeof UpdateAccountHolderRequestSchema>

export const UpdateAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account holder.' }),
    ),
    accountHolderDetails: Schema.optionalKey(
      AccountHolderDetailsSchema.annotate({ description: 'Details of the account holder.' }),
    ),
    accountHolderStatus: Schema.optionalKey(
      AccountHolderStatusSchema.annotate({ description: 'The new status of the account holder.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the account holder.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      }),
    ),
    legalEntity: Schema.optionalKey(
      Schema.Literals([
        'Business',
        'Individual',
        'NonProfit',
        'Partnership',
        'PublicCompany',
      ]).annotate({ description: 'The legal entity of the account holder.' }),
    ),
    primaryCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        jsonSchemaDeprecated: true,
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    verification: Schema.optionalKey(
      KYCVerificationResultSchema.annotate({
        description: 'The details of KYC Verification of the account holder.',
      }),
    ),
    verificationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the profile that applies to this entity.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'accountHolderDetails',
          'accountHolderStatus',
          'description',
          'invalidFields',
          'legalEntity',
          'primaryCurrency',
          'pspReference',
          'resultCode',
          'verification',
          'verificationProfile',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateAccountHolderResponse' })

export type UpdateAccountHolderResponse = Schema.Schema.Type<
  typeof UpdateAccountHolderResponseSchema
>

export const UpdateAccountHolderStateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder on which to update the state.',
    }),
    disable: Schema.Boolean.annotate({
      description: 'If true, disable the requested state.  If false, enable the requested state.',
    }),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason that the state is being updated.\n>Required if the state is being disabled.',
      }),
    ),
    stateType: Schema.Literals([
      'LimitedPayout',
      'LimitedProcessing',
      'LimitlessPayout',
      'LimitlessProcessing',
      'Payout',
      'Processing',
    ]).annotate({
      description: 'The state to be updated.\n>Permitted values are: `Processing`, `Payout`',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderCode', 'disable', 'reason', 'stateType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateAccountHolderStateRequest' })

export type UpdateAccountHolderStateRequest = Schema.Schema.Type<
  typeof UpdateAccountHolderStateRequestSchema
>

export const UpdatePayoutScheduleRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Literals(['CLOSE', 'NOTHING', 'UPDATE']).annotate({
        description:
          'Direction on how to handle any payouts that have already been scheduled.\n\nPossible values:\n* `CLOSE`: close the existing batch of payouts.\n* `UPDATE`: reschedule the existing batch to the new schedule.\n* `NOTHING` (**default**): allow the payout to proceed.',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason for the payout schedule update.\n> This field is required when the `schedule` parameter is set to `HOLD`.',
      }),
    ),
    schedule: Schema.Literals([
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
    ]).annotate({
      description:
        'The new payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action', 'reason', 'schedule'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdatePayoutScheduleRequest' })

export type UpdatePayoutScheduleRequest = Schema.Schema.Type<
  typeof UpdatePayoutScheduleRequestSchema
>

export const UpdateAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({ description: 'The code of the account to update.' }),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the account, maximum 256 characters.You can use alphanumeric characters (A-Z, a-z, 0-9), white spaces, and underscores `_`.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use by the merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Schema.optionalKey(
      UpdatePayoutScheduleRequestSchema.annotate({
        description: 'The details of the payout schedule to which the account must be updated.',
      }),
    ),
    payoutSpeed: Schema.optionalKey(
      Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD']).annotate({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD` (default), `SAME_DAY`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'bankAccountUUID',
          'description',
          'metadata',
          'payoutMethodCode',
          'payoutSchedule',
          'payoutSpeed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateAccountRequest' })

export type UpdateAccountRequest = Schema.Schema.Type<typeof UpdateAccountRequestSchema>

export const UpdateAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({ description: 'The code of the account.' }),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the account.' }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description: 'A list of fields that caused the `/updateAccount` request to fail.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: Schema.optionalKey(
      PayoutScheduleResponseSchema.annotate({
        description: 'The details of the payout schedule to which the account is updated.',
      }),
    ),
    payoutSpeed: Schema.optionalKey(
      Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD']).annotate({
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'bankAccountUUID',
          'description',
          'invalidFields',
          'metadata',
          'payoutMethodCode',
          'payoutSchedule',
          'payoutSpeed',
          'pspReference',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateAccountResponse' })

export type UpdateAccountResponse = Schema.Schema.Type<typeof UpdateAccountResponseSchema>

export const UploadDocumentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    documentContent: Schema.String.annotate({
      description:
        'The content of the document, in Base64-encoded string format.\n\nTo learn about document requirements, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-checks).',
    }),
    documentDetail: DocumentDetailSchema.annotate({
      description: 'Details of the document being submitted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['documentContent', 'documentDetail'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UploadDocumentRequest' })

export type UploadDocumentRequest = Schema.Schema.Type<typeof UploadDocumentRequestSchema>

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
