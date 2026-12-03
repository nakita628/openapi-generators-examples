import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OBInternalAccountIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalAccountIdentification4Code =
  typeof OBInternalAccountIdentification4CodeSchema.infer

export const Identification0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  )

export type Identification0 = typeof Identification0Schema.infer

export const SecondaryIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  )

export type SecondaryIdentification = typeof SecondaryIdentificationSchema.infer

export const OBDomesticRefundAccount1Schema = type({
  Account: type({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
      .describe(
        'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
      ),
    'SecondaryIdentification?': SecondaryIdentificationSchema,
    '+': 'reject',
  }).describe('Provides the details to identify an account.'),
  '+': 'reject',
}).describe(
  'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
)

export type OBDomesticRefundAccount1 = typeof OBDomesticRefundAccount1Schema.infer

export const LEISchema = type('string')
  .and(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .describe(
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
  )

export type LEI = typeof LEISchema.infer

export const OBAddressType2CodeSchema = type(
  "'BIZZ' | 'DLVY' | 'MLTO' | 'PBOX' | 'ADDR' | 'HOME' | 'CORR' | 'STAT'",
).describe(
  'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
)

export type OBAddressType2Code = typeof OBAddressType2CodeSchema.infer

export const DepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a division of a large organisation or building.')

export type Department = typeof DepartmentSchema.infer

export const SubDepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a sub-division of a large organisation or building.')

export type SubDepartment = typeof SubDepartmentSchema.infer

export const StreetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a street or thoroughfare.')

export type StreetName = typeof StreetNameSchema.infer

export const BuildingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the position of a building on a street.')

export type BuildingNumber = typeof BuildingNumberSchema.infer

export const BuildingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a referenced building.')

export type BuildingName = typeof BuildingNameSchema.infer

export const FloorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Number that identifies the level within a building')

export type Floor = typeof FloorSchema.infer

export const UnitNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the unit of a specific address .')

export type UnitNumber = typeof UnitNumberSchema.infer

export const RoomSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Information that locates and identifies a room to form part of an address')

export type Room = typeof RoomSchema.infer

export const PostBoxSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  )

export type PostBox = typeof PostBoxSchema.infer

export const TownNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a built-up area, with defined boundaries, and a local government.')

export type TownName = typeof TownNameSchema.infer

export const DistrictNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Number that of the regional area, known as a district, which forms part of an address')

export type DistrictName = typeof DistrictNameSchema.infer

export const CareOfSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe(
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  )

export type CareOf = typeof CareOfSchema.infer

export const PostCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  )

export type PostCode = typeof PostCodeSchema.infer

export const CountrySubDivisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identifies a subdivision of a country such as state, region, county.')

export type CountrySubDivision = typeof CountrySubDivisionSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2,2}$/)
  .describe('Nation with its own government.')

export type CountryCode = typeof CountryCodeSchema.infer

export const OBPostalAddress7Schema = type({
  'AddressType?': OBAddressType2CodeSchema,
  'Department?': DepartmentSchema,
  'SubDepartment?': SubDepartmentSchema,
  'StreetName?': StreetNameSchema,
  'BuildingNumber?': BuildingNumberSchema,
  'BuildingName?': BuildingNameSchema,
  'Floor?': FloorSchema,
  'UnitNumber?': UnitNumberSchema,
  'Room?': RoomSchema,
  'PostBox?': PostBoxSchema,
  'TownLocationName?': TownNameSchema,
  'DistrictName?': DistrictNameSchema,
  'CareOf?': CareOfSchema,
  'PostCode?': PostCodeSchema,
  'TownName?': TownNameSchema,
  'CountrySubDivision?': CountrySubDivisionSchema,
  'Country?': CountryCodeSchema,
  'AddressLine?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
        .describe(
          'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        ),
    ).array(),
  ).and(type('0 <= unknown[] <= 7')),
  '+': 'reject',
}).describe(
  'Information that locates and identifies a specific address, as defined by postal services.',
)

export type OBPostalAddress7 = typeof OBPostalAddress7Schema.infer

export const OBUltimateCreditor1Schema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Name by which a party is known and which is usually used to identify that party.'),
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Identification assigned by an institution.'),
  'LEI?': LEISchema,
  'SchemeName?': OBInternalAccountIdentification4CodeSchema,
  'PostalAddress?': OBPostalAddress7Schema,
}).describe('Ultimate party to which an amount of money is due.')

export type OBUltimateCreditor1 = typeof OBUltimateCreditor1Schema.infer

export const OBUltimateDebtor1Schema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Name by which a party is known and which is usually used to identify that party.'),
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Identification assigned by an institution.'),
  'LEI?': LEISchema,
  'SchemeName?': OBInternalAccountIdentification4CodeSchema,
  'PostalAddress?': OBPostalAddress7Schema,
}).describe('Ultimate party that owes an amount of money to the (ultimate) creditor.')

export type OBUltimateDebtor1 = typeof OBUltimateDebtor1Schema.infer

export const OBInternalFinancialInstitutionIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list.',
)

export type OBInternalFinancialInstitutionIdentification4Code =
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema.infer

export const Identification1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Unique and unambiguous identification of the servicing institution.')

export type Identification1 = typeof Identification1Schema.infer

export const Name1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name by which an agent is known and which is usually used to identify that agent.')

export type Name1 = typeof Name1Schema.infer

export const OBBranchAndFinancialInstitutionIdentification60Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': Identification1Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress7Schema,
  'LEI?': LEISchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
)

export type OBBranchAndFinancialInstitutionIdentification60 =
  typeof OBBranchAndFinancialInstitutionIdentification60Schema.infer

export const ExternalProxyAccountType1CodeSchema = type
  .enumerated(
    'TELE',
    'EMAL',
    'DNAM',
    'CINC',
    'COTX',
    'COID',
    'CUST',
    'DRLC',
    'EIDN',
    'EWAL',
    'PVTX',
    'LEIC',
    'MBNO',
    'NIDN',
    'CCPT',
    'SHID',
    'SOSE',
    'TOKN',
    'UBIL',
    'VIPN',
    'BIID',
  )
  .describe(
    'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type ExternalProxyAccountType1Code = typeof ExternalProxyAccountType1CodeSchema.infer

export const OBProxy1Schema = type({
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'Identification used to indicate the account identification under another specified name.',
    ),
  Code: ExternalProxyAccountType1CodeSchema,
  'Type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Type of the proxy identification.'),
}).describe('Specifies an alternate assumed name for the identification of the account.')

export type OBProxy1 = typeof OBProxy1Schema.infer

export const OBExternalStatusReason1CodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe(
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type OBExternalStatusReason1Code = typeof OBExternalStatusReason1CodeSchema.infer

export const OBError1Schema = type({
  ErrorCode: OBExternalStatusReason1CodeSchema,
  'Message?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
    ),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
  'Url?': type('string').describe(
    'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type OBError1 = typeof OBError1Schema.infer

export const OBErrorResponse1Schema = type({
  'Id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
    ),
  'Code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Deprecated <br>High level textual error code, to help categorise the errors.'),
  'Message?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Deprecated <br>Brief Error message'),
  Errors: type(type(OBError1Schema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).describe(
  'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
)

export type OBErrorResponse1 = typeof OBErrorResponse1Schema.infer

export const OBInternalConsentStatus1CodeSchema = type(
  "'AWAU' | 'RJCT' | 'AUTH' | 'CANC' | 'EXPD'",
).describe(
  'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalConsentStatus1Code = typeof OBInternalConsentStatus1CodeSchema.infer

export const OBStatusReasonSchema = type({
  'StatusReasonCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  'StatusReasonDescription?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Description supporting the StatusReasonCode.'),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
})

export type OBStatusReason = typeof OBStatusReasonSchema.infer

export const OBActiveCurrencyAndAmountSimpleTypeSchema = type('string')
  .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .describe(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  )

export type OBActiveCurrencyAndAmountSimpleType =
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema.infer

export const ActiveOrHistoricCurrencyCodeSchema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  )

export type ActiveOrHistoricCurrencyCode = typeof ActiveOrHistoricCurrencyCodeSchema.infer

export const OBActiveOrHistoricCurrencyAndAmountSchema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
})

export type OBActiveOrHistoricCurrencyAndAmount =
  typeof OBActiveOrHistoricCurrencyAndAmountSchema.infer

export const OBVRPConsentTypeSchema = type('string')

export type OBVRPConsentType = typeof OBVRPConsentTypeSchema.infer

export const OBVRPAuthenticationMethodsSchema = type('string')

export type OBVRPAuthenticationMethods = typeof OBVRPAuthenticationMethodsSchema.infer

export const OBVRPInteractionTypesSchema = type("'InSession' | 'OffSession'").describe(
  'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
)

export type OBVRPInteractionTypes = typeof OBVRPInteractionTypesSchema.infer

export const OBDomesticVRPControlParametersSchema = type({
  'ValidFromDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('^ Start date time for which the consent remains valid.'),
  'ValidToDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('^ End date time for which the consent remains valid.'),
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  PeriodicLimits: type(
    type(
      type({
        PeriodType: type("'Day' | 'Week' | 'Fortnight' | 'Month' | 'Half-year' | 'Year'").describe(
          '^ Period type for this period limit',
        ),
        PeriodAlignment: type("'Consent' | 'Calendar'").describe(
          'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
        ),
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
  VRPType: type(type(OBVRPConsentTypeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
    ),
  PSUAuthenticationMethods: type(type(OBVRPAuthenticationMethodsSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('^ Indicates that the PSU authentication methods supported.'),
  'PSUInteractionTypes?': type(OBVRPInteractionTypesSchema)
    .array()
    .describe(
      'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
    ),
  'SupplementaryData?': type({}).describe(
    '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
  ),
})

export type OBDomesticVRPControlParameters = typeof OBDomesticVRPControlParametersSchema.infer

export const OBCashAccountDebtorWithNameSchema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
    .describe(
      '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    ),
  'SecondaryIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    ),
  'Proxy?': OBProxy1Schema,
})

export type OBCashAccountDebtorWithName = typeof OBCashAccountDebtorWithNameSchema.infer

export const OBCashAccountCreditor3Schema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  Name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
    ),
  'SecondaryIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    ),
  'Proxy?': OBProxy1Schema,
})

export type OBCashAccountCreditor3 = typeof OBCashAccountCreditor3Schema.infer

export const ExternalDocumentType1CodeSchema = type
  .enumerated(
    'CINV',
    'CNFA',
    'CONT',
    'CREN',
    'DEBN',
    'DISP',
    'DNFA',
    'HIRI',
    'INVS',
    'MSIN',
    'PROF',
    'PUOR',
    'QUOT',
    'SBIN',
    'SPRR',
    'TISH',
    'USAR',
    'AROI',
    'BOLD',
    'CMCN',
    'SOAC',
    'TSUT',
    'VCHR',
  )
  .describe(
    'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type ExternalDocumentType1Code = typeof ExternalDocumentType1CodeSchema.infer

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ISODateTime = typeof ISODateTimeSchema.infer

export const OBReferredDocumentInformationSchema = type({
  'Code?': ExternalDocumentType1CodeSchema,
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of the issuer of the reference document type.'),
  'Number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of the type specified for the referred document line.'),
  'RelatedDate?': ISODateTimeSchema.describe('Date associated with the referred document line.'),
  'LineDetails?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  )
    .array()
    .describe('Set of elements used to provide the content of the referred document line.'),
})

export type OBReferredDocumentInformation = typeof OBReferredDocumentInformationSchema.infer

export const ExternalCreditorReferenceType1CodeSchema = type(
  "'DISP' | 'FXDR' | 'PUOR' | 'RPIN' | 'RADM' | 'SCOR'",
).describe(
  'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type ExternalCreditorReferenceType1Code =
  typeof ExternalCreditorReferenceType1CodeSchema.infer

export const OBRemittanceInformationStructuredSchema = type({
  'ReferredDocumentInformation?': type(OBReferredDocumentInformationSchema)
    .array()
    .describe('Provides the identification and the content of the referred document.'),
  'ReferredDocumentAmount?': OBActiveCurrencyAndAmountSimpleTypeSchema,
  'CreditorReferenceInformation?': type({
    'Code?': ExternalCreditorReferenceType1CodeSchema,
    'Issuer?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe('Entity that assigns the identification.'),
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe(
        'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
      ),
  }).describe(
    'Reference information provided by the creditor to allow the identification of the underlying documents.',
  ),
  'Invoicer?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    ),
  'Invoicee?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    ),
  'TaxRemittance?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  'AdditionalRemittanceInformation?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    ).array(),
  ).and(type('unknown[] <= 3')),
})

export type OBRemittanceInformationStructured = typeof OBRemittanceInformationStructuredSchema.infer

export const OBRemittanceInformation2Schema = type({
  'Structured?': type(OBRemittanceInformationStructuredSchema).array(),
  'Unstructured?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  )
    .array()
    .describe(
      "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
    ),
}).describe(
  "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
)

export type OBRemittanceInformation2 = typeof OBRemittanceInformation2Schema.infer

export const OBRegulatoryAuthority2Schema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Name of the entity requiring the regulatory reporting information.'),
  'CountryCode?': CountryCodeSchema.describe(
    'Country of the entity that requires the regulatory reporting information.',
  ),
}).describe('Entity requiring the regulatory reporting information. ')

export type OBRegulatoryAuthority2 = typeof OBRegulatoryAuthority2Schema.infer

export const OBStructuredRegulatoryReporting3Schema = type({
  'Type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Specifies the type of the information supplied in the regulatory reporting details'),
  'Date?': ISODateTimeSchema.describe(
    'Date related to the specified type of regulatory reporting details.',
  ),
  'Country?': CountryCodeSchema.describe(
    'Country related to the specified type of regulatory reporting details.',
  ),
  'Amount?': OBActiveOrHistoricCurrencyAndAmountSchema.describe(
    'Amount of money to be reported for regulatory and statutory requirements.',
  ),
  'Information?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .array()
    .describe('Additional details that cater for specific domestic regulatory requirements. '),
}).describe('Set of elements used to provide details on the regulatory reporting information.')

export type OBStructuredRegulatoryReporting3 = typeof OBStructuredRegulatoryReporting3Schema.infer

export const OBRegulatoryReporting1Schema = type({
  'DebitCreditReportingIndicator?': type("'CRED' | 'DEBT' | 'BOTH'").describe(
    'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'Authority?': OBRegulatoryAuthority2Schema,
  'Details?': type(OBStructuredRegulatoryReporting3Schema)
    .array()
    .describe('Set of elements used to provide details on the regulatory reporting information.'),
}).describe('Information needed due to regulatory and statutory requirements')

export type OBRegulatoryReporting1 = typeof OBRegulatoryReporting1Schema.infer

export const OBDomesticVRPInitiationSchema = type({
  'DebtorAccount?': OBCashAccountDebtorWithNameSchema,
  'CreditorAccount?': OBCashAccountCreditor3Schema,
  'CreditorPostalAddress?': OBPostalAddress7Schema,
  'UltimateCreditor?': OBUltimateCreditor1Schema,
  'UltimateDebtor?': OBUltimateDebtor1Schema,
  'RemittanceInformation?': OBRemittanceInformation2Schema,
  'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
    type('unknown[] <= 10'),
  ),
})

export type OBDomesticVRPInitiation = typeof OBDomesticVRPInitiationSchema.infer

export const OBExternalPurpose1CodeSchema = type
  .enumerated(
    'BKDF',
    'BKFE',
    'BKFM',
    'BKIP',
    'BKPP',
    'CBLK',
    'CDCB',
    'CDCD',
    'CDCS',
    'CDDP',
    'CDOC',
    'CDQC',
    'ETUP',
    'FCOL',
    'MTUP',
    'ACCT',
    'CASH',
    'COLL',
    'CSDB',
    'DEPT',
    'INTC',
    'INTP',
    'LIMA',
    'NETT',
    'BFWD',
    'CCIR',
    'CCPC',
    'CCPM',
    'CCSM',
    'CRDS',
    'CRPR',
    'CRSP',
    'CRTL',
    'EQPT',
    'EQUS',
    'EXPT',
    'EXTD',
    'FIXI',
    'FWBC',
    'FWCC',
    'FWSB',
    'FWSC',
    'MARG',
    'MBSB',
    'MBSC',
    'MGCC',
    'MGSC',
    'OCCC',
    'OPBC',
    'OPCC',
    'OPSB',
    'OPSC',
    'OPTN',
    'OTCD',
    'REPO',
    'RPBC',
    'RPCC',
    'RPSB',
    'RPSC',
    'RVPO',
    'SBSC',
    'SCIE',
    'SCIR',
    'SCRP',
    'SHBC',
    'SHCC',
    'SHSL',
    'SLEB',
    'SLOA',
    'SWBC',
    'SWCC',
    'SWPT',
    'SWSB',
    'SWSC',
    'TBAS',
    'TBBC',
    'TBCC',
    'TRCP',
    'AGRT',
    'AREN',
    'BEXP',
    'BOCE',
    'COMC',
    'CPYR',
    'GDDS',
    'GDSV',
    'GSCB',
    'LICF',
    'MP2B',
    'POPE',
    'ROYA',
    'SCVE',
    'SERV',
    'SUBS',
    'SUPP',
    'TRAD',
    'CHAR',
    'COMT',
    'MP2P',
    'ECPG',
    'ECPR',
    'ECPU',
    'EPAY',
    'CLPR',
    'COMP',
    'DBTC',
    'GOVI',
    'HLRP',
    'HLST',
    'INPC',
    'INPR',
    'INSC',
    'INSU',
    'INTE',
    'LBRI',
    'LIFI',
    'LOAN',
    'LOAR',
    'PENO',
    'PPTI',
    'RELG',
    'RINP',
    'TRFD',
    'FORW',
    'FXNT',
    'ADMG',
    'ADVA',
    'BCDM',
    'BCFG',
    'BLDM',
    'BNET',
    'CBFF',
    'CBFR',
    'CCRD',
    'CDBL',
    'CFEE',
    'CGDD',
    'CORT',
    'COST',
    'CPKC',
    'DCRD',
    'DSMT',
    'DVPM',
    'EDUC',
    'FACT',
    'FAND',
    'FCPM',
    'FEES',
    'GIFT',
    'GOVT',
    'ICCP',
    'IDCP',
    'IHRP',
    'INSM',
    'IVPT',
    'MCDM',
    'MCFG',
    'MSVC',
    'NOWS',
    'OCDM',
    'OCFG',
    'OFEE',
    'OTHR',
    'PADD',
    'PTSP',
    'RCKE',
    'RCPT',
    'REBT',
    'REFU',
    'RENT',
    'REOD',
    'RIMB',
    'RPNT',
    'RRBN',
    'RRCT',
    'RRTP',
    'RVPM',
    'SLPI',
    'SPLT',
    'STDY',
    'TBAN',
    'TBIL',
    'TCSC',
    'TELI',
    'TMPG',
    'TPRI',
    'TPRP',
    'TRNC',
    'TRVC',
    'WEBI',
    'IPAY',
    'IPCA',
    'IPDO',
    'IPEA',
    'IPEC',
    'IPEW',
    'IPPS',
    'IPRT',
    'IPU2',
    'IPUW',
    'ANNI',
    'CAFI',
    'CFDI',
    'CMDT',
    'DERI',
    'DIVD',
    'FREX',
    'HEDG',
    'INVS',
    'PRME',
    'SAVG',
    'SECU',
    'SEPI',
    'TREA',
    'UNIT',
    'FNET',
    'FUTR',
    'ANTS',
    'CVCF',
    'DMEQ',
    'DNTS',
    'HLTC',
    'HLTI',
    'HSPC',
    'ICRF',
    'LTCF',
    'MAFC',
    'MARF',
    'MDCS',
    'VIEW',
    'CDEP',
    'SWFP',
    'SWPP',
    'SWRS',
    'SWUF',
    'ADCS',
    'AEMP',
    'ALLW',
    'ALMY',
    'BBSC',
    'BECH',
    'BENE',
    'BONU',
    'CCHD',
    'COMM',
    'CSLP',
    'GFRP',
    'GVEA',
    'GVEB',
    'GVEC',
    'GVED',
    'GWLT',
    'HREC',
    'PAYR',
    'PEFC',
    'PENS',
    'PRCP',
    'RHBS',
    'SALA',
    'SPSP',
    'SSBE',
    'LBIN',
    'LCOL',
    'LFEE',
    'LMEQ',
    'LMFI',
    'LMRK',
    'LREB',
    'LREV',
    'LSFL',
    'ESTX',
    'FWLV',
    'GSTX',
    'HSTX',
    'INTX',
    'NITX',
    'PTXP',
    'RDTX',
    'TAXS',
    'VATX',
    'WHLD',
    'TAXR',
    'B112',
    'BR12',
    'TLRF',
    'TLRR',
    'AIRB',
    'BUSB',
    'FERB',
    'RLWY',
    'TRPT',
    'CBTV',
    'ELEC',
    'ENRG',
    'GASB',
    'NWCH',
    'NWCM',
    'OTLC',
    'PHON',
    'UBIL',
    'WTER',
    'BOND',
    'CABD',
    'CAEQ',
    'CBCR',
    'DBCR',
    'DICL',
    'EQTS',
    'FLCR',
    'EFTC',
    'EFTD',
    'MOMA',
    'RAPI',
    'GAMB',
    'LOTT',
    'AMEX',
    'SASW',
    'AUCO',
    'PCOM',
    'PDEP',
    'PLDS',
    'PLRF',
    'GAFA',
    'GAHO',
    'CPEN',
    'DEPD',
    'RETL',
    'DEBT',
    'CRYP',
  )
  .describe(
    'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type OBExternalPurpose1Code = typeof OBExternalPurpose1CodeSchema.infer

export const ExternalCategoryPurpose1CodeSchema = type
  .enumerated(
    'BONU',
    'CASH',
    'CBLK',
    'CCRD',
    'CGWV',
    'CIPC',
    'CONC',
    'CORT',
    'DCRD',
    'DIVI',
    'DVPM',
    'EPAY',
    'FCDT',
    'FCIN',
    'FCOL',
    'GOVT',
    'GP2P',
    'HEDG',
    'ICCP',
    'IDCP',
    'INTC',
    'INTE',
    'LBOX',
    'LOAN',
    'MP2B',
    'MP2P',
    'OTHR',
    'PENS',
    'RPRE',
    'RRCT',
    'RVPM',
    'SALA',
    'SECU',
    'SSBE',
    'SUPP',
    'SWEP',
    'TAXS',
    'TOPG',
    'TRAD',
    'TREA',
    'VATX',
    'VOST',
    'WHLD',
    'ZABA',
  )
  .describe(
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type ExternalCategoryPurpose1Code = typeof ExternalCategoryPurpose1CodeSchema.infer

export const OBInternalExtendedAccountType1CodeSchema = type(
  "'Business' | 'BusinessSavingsAccount' | 'Charity' | 'Collection' | 'Corporate' | 'Ewallet' | 'Government' | 'Investment' | 'ISA' | 'JointPersonal' | 'Pension' | 'Personal' | 'PersonalSavingsAccount' | 'Premier' | 'Wealth'",
).describe(
  'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalExtendedAccountType1Code =
  typeof OBInternalExtendedAccountType1CodeSchema.infer

export const OBRisk1Schema = type({
  'PaymentContextCode?': type(
    "'BillingGoodsAndServicesInAdvance' | 'BillingGoodsAndServicesInArrears' | 'EcommerceMerchantInitiatedPayment' | 'FaceToFacePointOfSale' | 'TransferToSelf' | 'TransferToThirdParty' | 'BillPayment' | 'EcommerceGoods' | 'EcommerceServices' | 'PartyToParty' | 'PispPayee' | 'Other'",
  ).describe(
    'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
  ),
  'MerchantCategoryCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
    ),
  'MerchantCustomerIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('The unique customer identifier of the PSU with the merchant.'),
  'ContractPresentIndicator?': type('boolean').describe(
    'Indicates if Payee has a contractual relationship with the PISP.',
  ),
  'BeneficiaryPrepopulatedIndicator?': type('boolean').describe(
    'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
  ),
  'PaymentPurposeCode?': OBExternalPurpose1CodeSchema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'BeneficiaryAccountType?': OBInternalExtendedAccountType1CodeSchema,
  'DeliveryAddress?': OBPostalAddress7Schema,
  '+': 'reject',
}).describe(
  'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
)

export type OBRisk1 = typeof OBRisk1Schema.infer

export const LinksSchema = type({
  Self: 'string.url',
  'First?': 'string.url',
  'Prev?': 'string.url',
  'Next?': 'string.url',
  'Last?': 'string.url',
}).describe('Links relevant to the payload')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({}).describe(
  'Meta Data relevant to the payload. At present no fields are used for VRP.',
)

export type Meta = typeof MetaSchema.infer

export const OBDomesticVRPConsentResponseSchema = type({
  Data: type({
    'ReadRefundAccount?': type("'Yes' | 'No'").describe(
      'Indicates whether information about RefundAccount should be included in the payment response.\n',
    ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time at which the resource was created.\n'),
    Status: OBInternalConsentStatus1CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time at which the resource status was updated.\n'),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    'DebtorAccount?': type(OBCashAccountDebtorWithNameSchema).and(
      type('unknown').describe(
        'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
})

export type OBDomesticVRPConsentResponse = typeof OBDomesticVRPConsentResponseSchema.infer

export const OBDomesticVRPConsentRequestSchema = type({
  Data: type({
    'ReadRefundAccount?': type("'Yes' | 'No'").describe(
      'Indicates whether the `RefundAccount` object should be included in the response\n',
    ),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPConsentRequest = typeof OBDomesticVRPConsentRequestSchema.infer

export const OBBranchAndFinancialInstitutionIdentification6Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      '^ Name by which an agent is known and which is usually used to identify that agent.',
    ),
  'LEI?': LEISchema,
  'PostalAddress?': OBPostalAddress7Schema,
})

export type OBBranchAndFinancialInstitutionIdentification6 =
  typeof OBBranchAndFinancialInstitutionIdentification6Schema.infer

export const OBInternalLocalInstrument1CodeSchema = type('string').describe(
  'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalLocalInstrument1Code = typeof OBInternalLocalInstrument1CodeSchema.infer

export const OBDomesticVRPInstructionSchema = type({
  InstructionIdentification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
    ),
  EndToEndIdentification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
    ),
  'RemittanceInformation?': OBRemittanceInformation2Schema,
  'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  'CreditorPostalAddress?': OBPostalAddress7Schema,
  CreditorAccount: OBCashAccountCreditor3Schema,
  'UltimateCreditor?': OBUltimateCreditor1Schema,
  'SupplementaryData?': type({}).describe(
    'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
  ),
})

export type OBDomesticVRPInstruction = typeof OBDomesticVRPInstructionSchema.infer

export const OBDomesticVRPRequestSchema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe('Identifier for the Domestic VRP Consent that this payment is made under.'),
    PSUAuthenticationMethod: type(OBVRPAuthenticationMethodsSchema).and(
      type('unknown').describe('The authentication method that was used to authenticate the PSU.'),
    ),
    'PSUInteractionType?': type(OBVRPInteractionTypesSchema).and(
      type('unknown').describe(
        'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
      ),
    ),
    VRPType: OBVRPConsentTypeSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPRequest = typeof OBDomesticVRPRequestSchema.infer

export const ExternalPaymentTransactionStatus5CodeSchema = type(
  "'RCVD' | 'PDNG' | 'ACTC' | 'ACCP' | 'ACFC' | 'ACSP' | 'ACWC' | 'ACSC' | 'BLCK' | 'ACCC' | 'ACWP' | 'RJCT'",
).describe(
  'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
)

export type ExternalPaymentTransactionStatus5Code =
  typeof ExternalPaymentTransactionStatus5CodeSchema.infer

export const OBInternalChargeBearerType1CodeSchema = type(
  "'BorneByCreditor' | 'BorneByDebtor' | 'FollowingServiceLevel' | 'Shared'",
).describe(
  'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
)

export type OBInternalChargeBearerType1Code = typeof OBInternalChargeBearerType1CodeSchema.infer

export const OBInternalPaymentChargeType1CodeSchema = type(
  "'UK.OBIE.CHAPSOut' | 'UK.OBIE.BalanceTransferOut' | 'UK.OBIE.MoneyTransferOut'",
)

export type OBInternalPaymentChargeType1Code = typeof OBInternalPaymentChargeType1CodeSchema.infer

export const OBDomesticVRPResponseSchema = type({
  Data: type({
    DomesticVRPId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe('Identifier for the Domestic VRP Consent that this payment is made under.\n'),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time at which the resource was created.\n'),
    Status: ExternalPaymentTransactionStatus5CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time at which the resource status was updated.\n'),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expected execution date and time for the payment resource.\n'),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expected settlement date and time for the payment resource.\n'),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
    'DebtorAccount?': OBCashAccountDebtorWithNameSchema,
  }).describe(
    '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
  ),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
})

export type OBDomesticVRPResponse = typeof OBDomesticVRPResponseSchema.infer

export const ExternalPaymentTransactionStatus1CodeSchema = type(
  "'CANC' | 'RCVD' | 'ACTC' | 'PATC' | 'PDNG' | 'RJCT' | 'INFA' | 'INCO' | 'ACCP' | 'ACFC' | 'ACSP' | 'ACWC' | 'ACSC' | 'BLCK' | 'ACCC' | 'ACWP'",
).describe(
  'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
)

export type ExternalPaymentTransactionStatus1Code =
  typeof ExternalPaymentTransactionStatus1CodeSchema.infer

export const OBDomesticVRPDetailsSchema = type({
  Data: type({
    'PaymentStatus?': type(
      type({
        PaymentTransactionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
          .describe(
            'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
          ),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date and time at which the status was assigned to the transfer.\n'),
        'StatusDetail?': type({
          'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
          Status: ExternalPaymentTransactionStatus1CodeSchema,
          'StatusReason?': type('string').describe(
            'Reason Code provided for the status of a transfer.',
          ),
          'StatusReasonDescription?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Reason provided for the status of a transfer.'),
        }),
      }),
    ).array(),
  }),
})

export type OBDomesticVRPDetails = typeof OBDomesticVRPDetailsSchema.infer

export const OBVRPFundsConfirmationRequestSchema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      ),
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe(
        'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
      ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  }),
}).describe(
  'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
)

export type OBVRPFundsConfirmationRequest = typeof OBVRPFundsConfirmationRequestSchema.infer

export const OBPAFundsAvailableResult1Schema = type({
  FundsAvailableDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time at which the funds availability check was generated.'),
  FundsAvailable: type("'Available' | 'NotAvailable'").describe(
    'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  ),
}).describe(
  'Availability result, clearly indicating the availability of funds given the Amount in the request.',
)

export type OBPAFundsAvailableResult1 = typeof OBPAFundsAvailableResult1Schema.infer

export const OBVRPFundsConfirmationResponseSchema = type({
  Data: type({
    FundsConfirmationId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time at which the resource was created.'),
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe(
        'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
      ),
    FundsAvailableResult: OBPAFundsAvailableResult1Schema,
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  }),
}).describe('The confirmation of funds response contains the result of a funds availability check.')

export type OBVRPFundsConfirmationResponse = typeof OBVRPFundsConfirmationResponseSchema.infer

export const OBCharge2Schema = type({
  ChargeBearer: OBInternalChargeBearerType1CodeSchema,
  Type: 'unknown',
  Amount: 'unknown',
})

export type OBCharge2 = typeof OBCharge2Schema.infer

export const OBExternalStatus2CodeSchema = type("'AUTH' | 'AWAU' | 'RJCT'")

export type OBExternalStatus2Code = typeof OBExternalStatus2CodeSchema.infer

export const OBExternalCreditorReferenceType1CodeSchema = type(
  "'DISP' | 'FXDR' | 'PUOR' | 'RPIN' | 'RADM' | 'SCOR'",
).describe(
  'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
)

export type OBExternalCreditorReferenceType1Code =
  typeof OBExternalCreditorReferenceType1CodeSchema.infer

export const OBVRPRemittanceInformationSchema = type({
  'Code?': ExternalDocumentType1CodeSchema,
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  'Number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  'RelatedDate?': ISODateTimeSchema,
  'LineDetails?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).array(),
}).describe(
  "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
)

export type OBVRPRemittanceInformation = typeof OBVRPRemittanceInformationSchema.infer

export const OBExternalAccountType1CodeSchema = type("'Business' | 'Personal'").describe(
  'Specifies the type of account (personal or business).',
)

export type OBExternalAccountType1Code = typeof OBExternalAccountType1CodeSchema.infer

export const OBPaymentStatusReasonSchema = type({
  'StatusReasonCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  'StatusReasonDescription?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Description supporting the StatusReasonCode.'),
})

export type OBPaymentStatusReason = typeof OBPaymentStatusReasonSchema.infer

export const OBAddressTypeCodeSchema = type(
  "'Business' | 'Correspondence' | 'DeliveryTo' | 'MailTo' | 'POBox' | 'Postal' | 'Residential' | 'Statement'",
).describe('Identifies the nature of the postal address.')

export type OBAddressTypeCode = typeof OBAddressTypeCodeSchema.infer

export const OBVRPStatusReasonCodeSchema = type('string').describe(
  'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
)

export type OBVRPStatusReasonCode = typeof OBVRPStatusReasonCodeSchema.infer

export const ConsentIdParamsSchema = type('string')
export const DomesticVRPIdParamsSchema = type('string')
export const AuthorizationParamsSchema = type('string')
export const XCustomerUserAgentParamsSchema = type('string')
export const XFapiCustomerIpAddressParamsSchema = type('string')
export const XFapiAuthDateParamsSchema = type('string').and(
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
)
export const XFapiInteractionIdParamsSchema = type('string')
export const XIdempotencyKeyParamsSchema = type('string')
  .and(/^(?!\s)(.*)(\S)$/)
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
export const XJwsSignatureParamsSchema = type('string')
export const PayloadVersionParamsSchema = type('string')
export const XClientIdParamsSchema = type('string')

export const RateLimitPolicyHeaderSchema = type('string')
export const RateLimitHeaderSchema = type('string')

export const TPPOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://authserver.example/token',
      scopes: { payments: 'Generic payment scope' },
    },
  },
}
export const PSUOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      tokenUrl: 'https://authserver.example/token',
      scopes: { payments: 'Generic payment scope' },
    },
  },
}

export const _204VRPConsentsConsentIdDeletedResponse = {
  description: 'VRP Consent Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
}
export const _400ErrorResponse = {
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': { description: 'Number in seconds to wait', schema: type('number.integer') },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _20XOBDomesticVRPConsentResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
    'payload-version': {
      description:
        'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPConsentResponseSchema },
    'application/json': { schema: OBDomesticVRPConsentResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPConsentResponseSchema },
  },
}
export const _201OBDomesticVRPFundsConfirmationResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/json': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/jose+jwe': { schema: OBVRPFundsConfirmationResponseSchema },
  },
}
export const _20XOBDomesticVRPResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPResponseSchema },
    'application/json': { schema: OBDomesticVRPResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPResponseSchema },
  },
}
export const _20XOBDomesticVRPRequestDetailResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPDetailsSchema },
    'application/json': { schema: OBDomesticVRPDetailsSchema },
    'application/jose+jwe': { schema: OBDomesticVRPDetailsSchema },
  },
}

export const postDomesticVrpConsentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-idempotency-key': type('string')
        .and(/^(?!\s)(.*)(\S)$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'x-jws-signature': 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': OBDomesticVRPConsentRequestSchema['~standard'] },
  response: { '~standard': OBDomesticVRPConsentResponseSchema['~standard'] },
})

export const getDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBDomesticVRPConsentResponseSchema['~standard'] },
})

export const putDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-idempotency-key': type('string')
        .and(/^(?!\s)(.*)(\S)$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'x-jws-signature': 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': OBDomesticVRPConsentRequestSchema['~standard'] },
  response: { '~standard': OBDomesticVRPConsentResponseSchema['~standard'] },
})

export const deleteDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
})

export const patchDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-idempotency-key': type('string')
        .and(/^(?!\s)(.*)(\S)$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'x-jws-signature': 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe(
          'The operation to perform',
        ),
        path: type('string').describe(
          'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
        ),
        'from?': type('string').describe(
          'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
        ),
        'value?': type('unknown').describe(
          'The value to add, replace, or test against. This may be a single string or an array of strings',
        ),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
  response: { '~standard': OBDomesticVRPConsentResponseSchema['~standard'] },
})

export const postDomesticVrpConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-jws-signature': 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': OBVRPFundsConfirmationRequestSchema['~standard'] },
  response: { '~standard': OBVRPFundsConfirmationResponseSchema['~standard'] },
})

export const postDomesticVrpsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-jws-signature': 'string',
      'x-customer-user-agent?': 'string',
      'x-idempotency-key': type('string')
        .and(/^(?!\s)(.*)(\S)$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'payload-version?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': OBDomesticVRPRequestSchema['~standard'] },
  response: { '~standard': OBDomesticVRPResponseSchema['~standard'] },
})

export const getDomesticVrpsDomesticVRPIdHandler = defineHandler({
  param: { '~standard': type({ DomesticVRPId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBDomesticVRPResponseSchema['~standard'] },
})

export const getDomesticVrpsDomesticVRPIdPaymentDetailsHandler = defineHandler({
  param: { '~standard': type({ DomesticVRPId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
      'x-client-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBDomesticVRPDetailsSchema['~standard'] },
})
