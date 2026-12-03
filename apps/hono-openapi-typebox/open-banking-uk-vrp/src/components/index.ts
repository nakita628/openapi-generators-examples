import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const OBInternalAccountIdentification4CodeSchema = Type.String({
  ref: 'OBInternalAccountIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalAccountIdentification4Code = Static<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = Type.String({
  ref: 'Identification_0',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Static<typeof Identification0Schema>

export const SecondaryIdentificationSchema = Type.String({
  ref: 'SecondaryIdentification',
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Static<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = Type.Object(
  {
    Account: Type.Object(
      {
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: Type.String({
          minLength: 1,
          maxLength: 350,
          description:
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
        }),
        SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
      },
      { additionalProperties: false, description: 'Provides the details to identify an account.' },
    ),
  },
  {
    ref: 'OBDomesticRefundAccount1',
    additionalProperties: false,
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  },
)

export type OBDomesticRefundAccount1 = Static<typeof OBDomesticRefundAccount1Schema>

export const LEISchema = Type.String({
  ref: 'LEI',
  pattern: '^[A-Z0-9]{18,18}[0-9]{2,2}$',
  minLength: 1,
  maxLength: 20,
  description:
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
  examples: ['IZ9Q00LZEVUKWCQY6X15'],
})

export type LEI = Static<typeof LEISchema>

export const OBAddressType2CodeSchema = Type.Union(
  [
    Type.Literal('BIZZ'),
    Type.Literal('DLVY'),
    Type.Literal('MLTO'),
    Type.Literal('PBOX'),
    Type.Literal('ADDR'),
    Type.Literal('HOME'),
    Type.Literal('CORR'),
    Type.Literal('STAT'),
  ],
  {
    ref: 'OBAddressType2Code',
    description:
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  },
)

export type OBAddressType2Code = Static<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = Type.String({
  ref: 'Department',
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a division of a large organisation or building.',
})

export type Department = Static<typeof DepartmentSchema>

export const SubDepartmentSchema = Type.String({
  ref: 'SubDepartment',
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a sub-division of a large organisation or building.',
})

export type SubDepartment = Static<typeof SubDepartmentSchema>

export const StreetNameSchema = Type.String({
  ref: 'StreetName',
  minLength: 1,
  maxLength: 140,
  description: 'Name of a street or thoroughfare.',
})

export type StreetName = Static<typeof StreetNameSchema>

export const BuildingNumberSchema = Type.String({
  ref: 'BuildingNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
})

export type BuildingNumber = Static<typeof BuildingNumberSchema>

export const BuildingNameSchema = Type.String({
  ref: 'BuildingName',
  minLength: 1,
  maxLength: 140,
  description: 'Name of a referenced building.',
})

export type BuildingName = Static<typeof BuildingNameSchema>

export const FloorSchema = Type.String({
  ref: 'Floor',
  minLength: 1,
  maxLength: 70,
  description: 'Number that identifies the level within a building',
})

export type Floor = Static<typeof FloorSchema>

export const UnitNumberSchema = Type.String({
  ref: 'UnitNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the unit of a specific address .',
})

export type UnitNumber = Static<typeof UnitNumberSchema>

export const RoomSchema = Type.String({
  ref: 'Room',
  minLength: 1,
  maxLength: 70,
  description: 'Information that locates and identifies a room to form part of an address',
})

export type Room = Static<typeof RoomSchema>

export const PostBoxSchema = Type.String({
  ref: 'PostBox',
  minLength: 1,
  maxLength: 16,
  description:
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
})

export type PostBox = Static<typeof PostBoxSchema>

export const TownNameSchema = Type.String({
  ref: 'TownName',
  minLength: 1,
  maxLength: 140,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Static<typeof TownNameSchema>

export const DistrictNameSchema = Type.String({
  ref: 'DistrictName',
  minLength: 1,
  maxLength: 140,
  description:
    'Number that of the regional area, known as a district, which forms part of an address',
})

export type DistrictName = Static<typeof DistrictNameSchema>

export const CareOfSchema = Type.String({
  ref: 'CareOf',
  minLength: 1,
  maxLength: 140,
  description:
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
})

export type CareOf = Static<typeof CareOfSchema>

export const PostCodeSchema = Type.String({
  ref: 'PostCode',
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Static<typeof PostCodeSchema>

export const CountrySubDivisionSchema = Type.String({
  ref: 'CountrySubDivision',
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country such as state, region, county.',
})

export type CountrySubDivision = Static<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government.',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = Type.Object(
  {
    AddressType: Type.Optional(OBAddressType2CodeSchema),
    Department: Type.Optional(DepartmentSchema),
    SubDepartment: Type.Optional(SubDepartmentSchema),
    StreetName: Type.Optional(StreetNameSchema),
    BuildingNumber: Type.Optional(BuildingNumberSchema),
    BuildingName: Type.Optional(BuildingNameSchema),
    Floor: Type.Optional(FloorSchema),
    UnitNumber: Type.Optional(UnitNumberSchema),
    Room: Type.Optional(RoomSchema),
    PostBox: Type.Optional(PostBoxSchema),
    TownLocationName: Type.Optional(TownNameSchema),
    DistrictName: Type.Optional(DistrictNameSchema),
    CareOf: Type.Optional(CareOfSchema),
    PostCode: Type.Optional(PostCodeSchema),
    TownName: Type.Optional(TownNameSchema),
    CountrySubDivision: Type.Optional(CountrySubDivisionSchema),
    Country: Type.Optional(CountryCodeSchema),
    AddressLine: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
        { minItems: 0, maxItems: 7 },
      ),
    ),
  },
  {
    ref: 'OBPostalAddress7',
    additionalProperties: false,
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export type OBPostalAddress7 = Static<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    ),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Identification assigned by an institution.',
      }),
    ),
    LEI: Type.Optional(LEISchema),
    SchemeName: Type.Optional(OBInternalAccountIdentification4CodeSchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
  },
  { ref: 'OBUltimateCreditor1', description: 'Ultimate party to which an amount of money is due.' },
)

export type OBUltimateCreditor1 = Static<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    ),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Identification assigned by an institution.',
      }),
    ),
    LEI: Type.Optional(LEISchema),
    SchemeName: Type.Optional(OBInternalAccountIdentification4CodeSchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
  },
  {
    ref: 'OBUltimateDebtor1',
    description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.',
  },
)

export type OBUltimateDebtor1 = Static<typeof OBUltimateDebtor1Schema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = Type.String({
  ref: 'OBInternalFinancialInstitutionIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBInternalFinancialInstitutionIdentification4Code = Static<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const Identification1Schema = Type.String({
  ref: 'Identification_1',
  minLength: 1,
  maxLength: 35,
  description: 'Unique and unambiguous identification of the servicing institution.',
})

export type Identification1 = Static<typeof Identification1Schema>

export const Name1Schema = Type.String({
  ref: 'Name_1',
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name1 = Static<typeof Name1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: Type.Optional(Identification1Schema),
    Name: Type.Optional(Name1Schema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
    LEI: Type.Optional(LEISchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_0',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification60 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ExternalProxyAccountType1CodeSchema = Type.Union(
  [
    Type.Literal('TELE'),
    Type.Literal('EMAL'),
    Type.Literal('DNAM'),
    Type.Literal('CINC'),
    Type.Literal('COTX'),
    Type.Literal('COID'),
    Type.Literal('CUST'),
    Type.Literal('DRLC'),
    Type.Literal('EIDN'),
    Type.Literal('EWAL'),
    Type.Literal('PVTX'),
    Type.Literal('LEIC'),
    Type.Literal('MBNO'),
    Type.Literal('NIDN'),
    Type.Literal('CCPT'),
    Type.Literal('SHID'),
    Type.Literal('SOSE'),
    Type.Literal('TOKN'),
    Type.Literal('UBIL'),
    Type.Literal('VIPN'),
    Type.Literal('BIID'),
  ],
  {
    ref: 'ExternalProxyAccountType1Code',
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalProxyAccountType1Code = Static<typeof ExternalProxyAccountType1CodeSchema>

export const OBProxy1Schema = Type.Object(
  {
    Identification: Type.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'Identification used to indicate the account identification under another specified name.',
    }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Type of the proxy identification.',
      }),
    ),
  },
  {
    ref: 'OBProxy1',
    description: 'Specifies an alternate assumed name for the identification of the account.',
  },
)

export type OBProxy1 = Static<typeof OBProxy1Schema>

export const OBExternalStatusReason1CodeSchema = Type.String({
  ref: 'OBExternalStatusReason1Code',
  minLength: 4,
  maxLength: 4,
  description:
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['U001'],
})

export type OBExternalStatusReason1Code = Static<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = Type.Object(
  {
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      }),
    ),
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Type.Optional(
      Type.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { ref: 'OBError1', additionalProperties: false, minProperties: 1 },
)

export type OBError1 = Static<typeof OBError1Schema>

export const OBErrorResponse1Schema = Type.Object(
  {
    Id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
        examples: ['400 BadRequest'],
      }),
    ),
    Message: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Deprecated <br>Brief Error message',
        examples: ['There is something wrong with the request parameters provided'],
      }),
    ),
    Errors: Type.Array(OBError1Schema, { minItems: 1 }),
  },
  {
    ref: 'OBErrorResponse1',
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export type OBErrorResponse1 = Static<typeof OBErrorResponse1Schema>

export const OBInternalConsentStatus1CodeSchema = Type.Union(
  [
    Type.Literal('AWAU'),
    Type.Literal('RJCT'),
    Type.Literal('AUTH'),
    Type.Literal('CANC'),
    Type.Literal('EXPD'),
  ],
  {
    ref: 'OBInternalConsentStatus1Code',
    description:
      'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBInternalConsentStatus1Code = Static<typeof OBInternalConsentStatus1CodeSchema>

export const OBStatusReasonSchema = Type.Object(
  {
    StatusReasonCode: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 4,
        description:
          'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['ERIN'],
      }),
    ),
    StatusReasonDescription: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Description supporting the StatusReasonCode.',
      }),
    ),
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
  },
  { ref: 'OBStatusReason' },
)

export type OBStatusReason = Static<typeof OBStatusReasonSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Type.String({
  ref: 'OBActiveCurrencyAndAmount_SimpleType',
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Static<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const ActiveOrHistoricCurrencyCodeSchema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode',
  pattern: '^[A-Z]{3,3}$',
  minLength: 3,
  maxLength: 3,
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Static<typeof ActiveOrHistoricCurrencyCodeSchema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  },
  { ref: 'OBActiveOrHistoricCurrencyAndAmount' },
)

export type OBActiveOrHistoricCurrencyAndAmount = Static<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBVRPConsentTypeSchema = Type.String({ ref: 'OBVRPConsentType' })

export type OBVRPConsentType = Static<typeof OBVRPConsentTypeSchema>

export const OBVRPAuthenticationMethodsSchema = Type.String({ ref: 'OBVRPAuthenticationMethods' })

export type OBVRPAuthenticationMethods = Static<typeof OBVRPAuthenticationMethodsSchema>

export const OBVRPInteractionTypesSchema = Type.Union(
  [Type.Literal('InSession'), Type.Literal('OffSession')],
  {
    ref: 'OBVRPInteractionTypes',
    description:
      'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
  },
)

export type OBVRPInteractionTypes = Static<typeof OBVRPInteractionTypesSchema>

export const OBDomesticVRPControlParametersSchema = Type.Object(
  {
    ValidFromDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '^ Start date time for which the consent remains valid.',
      }),
    ),
    ValidToDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '^ End date time for which the consent remains valid.',
      }),
    ),
    MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    PeriodicLimits: Type.Array(
      Type.Object({
        PeriodType: Type.Union(
          [
            Type.Literal('Day'),
            Type.Literal('Week'),
            Type.Literal('Fortnight'),
            Type.Literal('Month'),
            Type.Literal('Half-year'),
            Type.Literal('Year'),
          ],
          { description: '^ Period type for this period limit' },
        ),
        PeriodAlignment: Type.Union([Type.Literal('Consent'), Type.Literal('Calendar')], {
          description:
            'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
        }),
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
      }),
      { minItems: 1 },
    ),
    VRPType: Type.Array(OBVRPConsentTypeSchema, {
      minItems: 1,
      description:
        '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
    }),
    PSUAuthenticationMethods: Type.Array(OBVRPAuthenticationMethodsSchema, {
      minItems: 1,
      description: '^ Indicates that the PSU authentication methods supported.',
    }),
    PSUInteractionTypes: Type.Optional(
      Type.Array(OBVRPInteractionTypesSchema, {
        description:
          'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
      }),
    ),
    SupplementaryData: Type.Optional(
      Type.Object(
        {},
        {
          description:
            '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
        },
      ),
    ),
  },
  { ref: 'OBDomesticVRPControlParameters' },
)

export type OBDomesticVRPControlParameters = Static<typeof OBDomesticVRPControlParametersSchema>

export const OBCashAccountDebtorWithNameSchema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Type.String({
      minLength: 1,
      maxLength: 256,
      description:
        '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 350,
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    ),
    SecondaryIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 34,
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      }),
    ),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  { ref: 'OBCashAccountDebtorWithName' },
)

export type OBCashAccountDebtorWithName = Static<typeof OBCashAccountDebtorWithNameSchema>

export const OBCashAccountCreditor3Schema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Type.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Type.String({
      minLength: 1,
      maxLength: 70,
      description:
        'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
    }),
    SecondaryIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 34,
        description:
          'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      }),
    ),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  { ref: 'OBCashAccountCreditor3' },
)

export type OBCashAccountCreditor3 = Static<typeof OBCashAccountCreditor3Schema>

export const ExternalDocumentType1CodeSchema = Type.Union(
  [
    Type.Literal('CINV'),
    Type.Literal('CNFA'),
    Type.Literal('CONT'),
    Type.Literal('CREN'),
    Type.Literal('DEBN'),
    Type.Literal('DISP'),
    Type.Literal('DNFA'),
    Type.Literal('HIRI'),
    Type.Literal('INVS'),
    Type.Literal('MSIN'),
    Type.Literal('PROF'),
    Type.Literal('PUOR'),
    Type.Literal('QUOT'),
    Type.Literal('SBIN'),
    Type.Literal('SPRR'),
    Type.Literal('TISH'),
    Type.Literal('USAR'),
    Type.Literal('AROI'),
    Type.Literal('BOLD'),
    Type.Literal('CMCN'),
    Type.Literal('SOAC'),
    Type.Literal('TSUT'),
    Type.Literal('VCHR'),
  ],
  {
    ref: 'ExternalDocumentType1Code',
    description:
      'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalDocumentType1Code = Static<typeof ExternalDocumentType1CodeSchema>

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

export const OBReferredDocumentInformationSchema = Type.Object(
  {
    Code: Type.Optional(ExternalDocumentType1CodeSchema),
    Issuer: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the reference document type.',
      }),
    ),
    Number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the type specified for the referred document line.',
      }),
    ),
    RelatedDate: Type.Optional(ISODateTimeSchema),
    LineDetails: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 2048 }), {
        description: 'Set of elements used to provide the content of the referred document line.',
      }),
    ),
  },
  { ref: 'OBReferredDocumentInformation' },
)

export type OBReferredDocumentInformation = Static<typeof OBReferredDocumentInformationSchema>

export const ExternalCreditorReferenceType1CodeSchema = Type.Union(
  [
    Type.Literal('DISP'),
    Type.Literal('FXDR'),
    Type.Literal('PUOR'),
    Type.Literal('RPIN'),
    Type.Literal('RADM'),
    Type.Literal('SCOR'),
  ],
  {
    ref: 'ExternalCreditorReferenceType1Code',
    description:
      'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalCreditorReferenceType1Code = Static<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const OBRemittanceInformationStructuredSchema = Type.Object(
  {
    ReferredDocumentInformation: Type.Optional(
      Type.Array(OBReferredDocumentInformationSchema, {
        description: 'Provides the identification and the content of the referred document.',
      }),
    ),
    ReferredDocumentAmount: Type.Optional(OBActiveCurrencyAndAmountSimpleTypeSchema),
    CreditorReferenceInformation: Type.Optional(
      Type.Object(
        {
          Code: Type.Optional(ExternalCreditorReferenceType1CodeSchema),
          Issuer: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 35,
              description: 'Entity that assigns the identification.',
            }),
          ),
          Reference: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
            }),
          ),
        },
        {
          description:
            'Reference information provided by the creditor to allow the identification of the underlying documents.',
        },
      ),
    ),
    Invoicer: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
      }),
    ),
    Invoicee: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
      }),
    ),
    TaxRemittance: Type.Optional(Type.String({ minLength: 1, maxLength: 140 })),
    AdditionalRemittanceInformation: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 140 }), { maxItems: 3 }),
    ),
  },
  { ref: 'OBRemittanceInformationStructured' },
)

export type OBRemittanceInformationStructured = Static<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = Type.Object(
  {
    Structured: Type.Optional(Type.Array(OBRemittanceInformationStructuredSchema)),
    Unstructured: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 140 }), {
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      }),
    ),
  },
  {
    ref: 'OBRemittanceInformation2',
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  },
)

export type OBRemittanceInformation2 = Static<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description: 'Name of the entity requiring the regulatory reporting information.',
      }),
    ),
    CountryCode: Type.Optional(CountryCodeSchema),
  },
  {
    ref: 'OBRegulatoryAuthority2',
    description: 'Entity requiring the regulatory reporting information. ',
  },
)

export type OBRegulatoryAuthority2 = Static<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = Type.Object(
  {
    Type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Specifies the type of the information supplied in the regulatory reporting details',
      }),
    ),
    Date: Type.Optional(ISODateTimeSchema),
    Country: Type.Optional(CountryCodeSchema),
    Amount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    Information: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 35 }), {
        description:
          'Additional details that cater for specific domestic regulatory requirements. ',
      }),
    ),
  },
  {
    ref: 'OBStructuredRegulatoryReporting3',
    description: 'Set of elements used to provide details on the regulatory reporting information.',
  },
)

export type OBStructuredRegulatoryReporting3 = Static<typeof OBStructuredRegulatoryReporting3Schema>

export const OBRegulatoryReporting1Schema = Type.Object(
  {
    DebitCreditReportingIndicator: Type.Optional(
      Type.Union([Type.Literal('CRED'), Type.Literal('DEBT'), Type.Literal('BOTH')], {
        description:
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      }),
    ),
    Authority: Type.Optional(OBRegulatoryAuthority2Schema),
    Details: Type.Optional(
      Type.Array(OBStructuredRegulatoryReporting3Schema, {
        description:
          'Set of elements used to provide details on the regulatory reporting information.',
      }),
    ),
  },
  {
    ref: 'OBRegulatoryReporting1',
    description: 'Information needed due to regulatory and statutory requirements',
  },
)

export type OBRegulatoryReporting1 = Static<typeof OBRegulatoryReporting1Schema>

export const OBDomesticVRPInitiationSchema = Type.Object(
  {
    DebtorAccount: Type.Optional(OBCashAccountDebtorWithNameSchema),
    CreditorAccount: Type.Optional(OBCashAccountCreditor3Schema),
    CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
    UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
    UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
    RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
    RegulatoryReporting: Type.Optional(Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 })),
  },
  { ref: 'OBDomesticVRPInitiation' },
)

export type OBDomesticVRPInitiation = Static<typeof OBDomesticVRPInitiationSchema>

export const OBExternalPurpose1CodeSchema = Type.Union(
  [
    Type.Literal('BKDF'),
    Type.Literal('BKFE'),
    Type.Literal('BKFM'),
    Type.Literal('BKIP'),
    Type.Literal('BKPP'),
    Type.Literal('CBLK'),
    Type.Literal('CDCB'),
    Type.Literal('CDCD'),
    Type.Literal('CDCS'),
    Type.Literal('CDDP'),
    Type.Literal('CDOC'),
    Type.Literal('CDQC'),
    Type.Literal('ETUP'),
    Type.Literal('FCOL'),
    Type.Literal('MTUP'),
    Type.Literal('ACCT'),
    Type.Literal('CASH'),
    Type.Literal('COLL'),
    Type.Literal('CSDB'),
    Type.Literal('DEPT'),
    Type.Literal('INTC'),
    Type.Literal('INTP'),
    Type.Literal('LIMA'),
    Type.Literal('NETT'),
    Type.Literal('BFWD'),
    Type.Literal('CCIR'),
    Type.Literal('CCPC'),
    Type.Literal('CCPM'),
    Type.Literal('CCSM'),
    Type.Literal('CRDS'),
    Type.Literal('CRPR'),
    Type.Literal('CRSP'),
    Type.Literal('CRTL'),
    Type.Literal('EQPT'),
    Type.Literal('EQUS'),
    Type.Literal('EXPT'),
    Type.Literal('EXTD'),
    Type.Literal('FIXI'),
    Type.Literal('FWBC'),
    Type.Literal('FWCC'),
    Type.Literal('FWSB'),
    Type.Literal('FWSC'),
    Type.Literal('MARG'),
    Type.Literal('MBSB'),
    Type.Literal('MBSC'),
    Type.Literal('MGCC'),
    Type.Literal('MGSC'),
    Type.Literal('OCCC'),
    Type.Literal('OPBC'),
    Type.Literal('OPCC'),
    Type.Literal('OPSB'),
    Type.Literal('OPSC'),
    Type.Literal('OPTN'),
    Type.Literal('OTCD'),
    Type.Literal('REPO'),
    Type.Literal('RPBC'),
    Type.Literal('RPCC'),
    Type.Literal('RPSB'),
    Type.Literal('RPSC'),
    Type.Literal('RVPO'),
    Type.Literal('SBSC'),
    Type.Literal('SCIE'),
    Type.Literal('SCIR'),
    Type.Literal('SCRP'),
    Type.Literal('SHBC'),
    Type.Literal('SHCC'),
    Type.Literal('SHSL'),
    Type.Literal('SLEB'),
    Type.Literal('SLOA'),
    Type.Literal('SWBC'),
    Type.Literal('SWCC'),
    Type.Literal('SWPT'),
    Type.Literal('SWSB'),
    Type.Literal('SWSC'),
    Type.Literal('TBAS'),
    Type.Literal('TBBC'),
    Type.Literal('TBCC'),
    Type.Literal('TRCP'),
    Type.Literal('AGRT'),
    Type.Literal('AREN'),
    Type.Literal('BEXP'),
    Type.Literal('BOCE'),
    Type.Literal('COMC'),
    Type.Literal('CPYR'),
    Type.Literal('GDDS'),
    Type.Literal('GDSV'),
    Type.Literal('GSCB'),
    Type.Literal('LICF'),
    Type.Literal('MP2B'),
    Type.Literal('POPE'),
    Type.Literal('ROYA'),
    Type.Literal('SCVE'),
    Type.Literal('SERV'),
    Type.Literal('SUBS'),
    Type.Literal('SUPP'),
    Type.Literal('TRAD'),
    Type.Literal('CHAR'),
    Type.Literal('COMT'),
    Type.Literal('MP2P'),
    Type.Literal('ECPG'),
    Type.Literal('ECPR'),
    Type.Literal('ECPU'),
    Type.Literal('EPAY'),
    Type.Literal('CLPR'),
    Type.Literal('COMP'),
    Type.Literal('DBTC'),
    Type.Literal('GOVI'),
    Type.Literal('HLRP'),
    Type.Literal('HLST'),
    Type.Literal('INPC'),
    Type.Literal('INPR'),
    Type.Literal('INSC'),
    Type.Literal('INSU'),
    Type.Literal('INTE'),
    Type.Literal('LBRI'),
    Type.Literal('LIFI'),
    Type.Literal('LOAN'),
    Type.Literal('LOAR'),
    Type.Literal('PENO'),
    Type.Literal('PPTI'),
    Type.Literal('RELG'),
    Type.Literal('RINP'),
    Type.Literal('TRFD'),
    Type.Literal('FORW'),
    Type.Literal('FXNT'),
    Type.Literal('ADMG'),
    Type.Literal('ADVA'),
    Type.Literal('BCDM'),
    Type.Literal('BCFG'),
    Type.Literal('BLDM'),
    Type.Literal('BNET'),
    Type.Literal('CBFF'),
    Type.Literal('CBFR'),
    Type.Literal('CCRD'),
    Type.Literal('CDBL'),
    Type.Literal('CFEE'),
    Type.Literal('CGDD'),
    Type.Literal('CORT'),
    Type.Literal('COST'),
    Type.Literal('CPKC'),
    Type.Literal('DCRD'),
    Type.Literal('DSMT'),
    Type.Literal('DVPM'),
    Type.Literal('EDUC'),
    Type.Literal('FACT'),
    Type.Literal('FAND'),
    Type.Literal('FCPM'),
    Type.Literal('FEES'),
    Type.Literal('GIFT'),
    Type.Literal('GOVT'),
    Type.Literal('ICCP'),
    Type.Literal('IDCP'),
    Type.Literal('IHRP'),
    Type.Literal('INSM'),
    Type.Literal('IVPT'),
    Type.Literal('MCDM'),
    Type.Literal('MCFG'),
    Type.Literal('MSVC'),
    Type.Literal('NOWS'),
    Type.Literal('OCDM'),
    Type.Literal('OCFG'),
    Type.Literal('OFEE'),
    Type.Literal('OTHR'),
    Type.Literal('PADD'),
    Type.Literal('PTSP'),
    Type.Literal('RCKE'),
    Type.Literal('RCPT'),
    Type.Literal('REBT'),
    Type.Literal('REFU'),
    Type.Literal('RENT'),
    Type.Literal('REOD'),
    Type.Literal('RIMB'),
    Type.Literal('RPNT'),
    Type.Literal('RRBN'),
    Type.Literal('RRCT'),
    Type.Literal('RRTP'),
    Type.Literal('RVPM'),
    Type.Literal('SLPI'),
    Type.Literal('SPLT'),
    Type.Literal('STDY'),
    Type.Literal('TBAN'),
    Type.Literal('TBIL'),
    Type.Literal('TCSC'),
    Type.Literal('TELI'),
    Type.Literal('TMPG'),
    Type.Literal('TPRI'),
    Type.Literal('TPRP'),
    Type.Literal('TRNC'),
    Type.Literal('TRVC'),
    Type.Literal('WEBI'),
    Type.Literal('IPAY'),
    Type.Literal('IPCA'),
    Type.Literal('IPDO'),
    Type.Literal('IPEA'),
    Type.Literal('IPEC'),
    Type.Literal('IPEW'),
    Type.Literal('IPPS'),
    Type.Literal('IPRT'),
    Type.Literal('IPU2'),
    Type.Literal('IPUW'),
    Type.Literal('ANNI'),
    Type.Literal('CAFI'),
    Type.Literal('CFDI'),
    Type.Literal('CMDT'),
    Type.Literal('DERI'),
    Type.Literal('DIVD'),
    Type.Literal('FREX'),
    Type.Literal('HEDG'),
    Type.Literal('INVS'),
    Type.Literal('PRME'),
    Type.Literal('SAVG'),
    Type.Literal('SECU'),
    Type.Literal('SEPI'),
    Type.Literal('TREA'),
    Type.Literal('UNIT'),
    Type.Literal('FNET'),
    Type.Literal('FUTR'),
    Type.Literal('ANTS'),
    Type.Literal('CVCF'),
    Type.Literal('DMEQ'),
    Type.Literal('DNTS'),
    Type.Literal('HLTC'),
    Type.Literal('HLTI'),
    Type.Literal('HSPC'),
    Type.Literal('ICRF'),
    Type.Literal('LTCF'),
    Type.Literal('MAFC'),
    Type.Literal('MARF'),
    Type.Literal('MDCS'),
    Type.Literal('VIEW'),
    Type.Literal('CDEP'),
    Type.Literal('SWFP'),
    Type.Literal('SWPP'),
    Type.Literal('SWRS'),
    Type.Literal('SWUF'),
    Type.Literal('ADCS'),
    Type.Literal('AEMP'),
    Type.Literal('ALLW'),
    Type.Literal('ALMY'),
    Type.Literal('BBSC'),
    Type.Literal('BECH'),
    Type.Literal('BENE'),
    Type.Literal('BONU'),
    Type.Literal('CCHD'),
    Type.Literal('COMM'),
    Type.Literal('CSLP'),
    Type.Literal('GFRP'),
    Type.Literal('GVEA'),
    Type.Literal('GVEB'),
    Type.Literal('GVEC'),
    Type.Literal('GVED'),
    Type.Literal('GWLT'),
    Type.Literal('HREC'),
    Type.Literal('PAYR'),
    Type.Literal('PEFC'),
    Type.Literal('PENS'),
    Type.Literal('PRCP'),
    Type.Literal('RHBS'),
    Type.Literal('SALA'),
    Type.Literal('SPSP'),
    Type.Literal('SSBE'),
    Type.Literal('LBIN'),
    Type.Literal('LCOL'),
    Type.Literal('LFEE'),
    Type.Literal('LMEQ'),
    Type.Literal('LMFI'),
    Type.Literal('LMRK'),
    Type.Literal('LREB'),
    Type.Literal('LREV'),
    Type.Literal('LSFL'),
    Type.Literal('ESTX'),
    Type.Literal('FWLV'),
    Type.Literal('GSTX'),
    Type.Literal('HSTX'),
    Type.Literal('INTX'),
    Type.Literal('NITX'),
    Type.Literal('PTXP'),
    Type.Literal('RDTX'),
    Type.Literal('TAXS'),
    Type.Literal('VATX'),
    Type.Literal('WHLD'),
    Type.Literal('TAXR'),
    Type.Literal('B112'),
    Type.Literal('BR12'),
    Type.Literal('TLRF'),
    Type.Literal('TLRR'),
    Type.Literal('AIRB'),
    Type.Literal('BUSB'),
    Type.Literal('FERB'),
    Type.Literal('RLWY'),
    Type.Literal('TRPT'),
    Type.Literal('CBTV'),
    Type.Literal('ELEC'),
    Type.Literal('ENRG'),
    Type.Literal('GASB'),
    Type.Literal('NWCH'),
    Type.Literal('NWCM'),
    Type.Literal('OTLC'),
    Type.Literal('PHON'),
    Type.Literal('UBIL'),
    Type.Literal('WTER'),
    Type.Literal('BOND'),
    Type.Literal('CABD'),
    Type.Literal('CAEQ'),
    Type.Literal('CBCR'),
    Type.Literal('DBCR'),
    Type.Literal('DICL'),
    Type.Literal('EQTS'),
    Type.Literal('FLCR'),
    Type.Literal('EFTC'),
    Type.Literal('EFTD'),
    Type.Literal('MOMA'),
    Type.Literal('RAPI'),
    Type.Literal('GAMB'),
    Type.Literal('LOTT'),
    Type.Literal('AMEX'),
    Type.Literal('SASW'),
    Type.Literal('AUCO'),
    Type.Literal('PCOM'),
    Type.Literal('PDEP'),
    Type.Literal('PLDS'),
    Type.Literal('PLRF'),
    Type.Literal('GAFA'),
    Type.Literal('GAHO'),
    Type.Literal('CPEN'),
    Type.Literal('DEPD'),
    Type.Literal('RETL'),
    Type.Literal('DEBT'),
    Type.Literal('CRYP'),
  ],
  {
    ref: 'OBExternalPurpose1Code',
    description:
      'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBExternalPurpose1Code = Static<typeof OBExternalPurpose1CodeSchema>

export const ExternalCategoryPurpose1CodeSchema = Type.Union(
  [
    Type.Literal('BONU'),
    Type.Literal('CASH'),
    Type.Literal('CBLK'),
    Type.Literal('CCRD'),
    Type.Literal('CGWV'),
    Type.Literal('CIPC'),
    Type.Literal('CONC'),
    Type.Literal('CORT'),
    Type.Literal('DCRD'),
    Type.Literal('DIVI'),
    Type.Literal('DVPM'),
    Type.Literal('EPAY'),
    Type.Literal('FCDT'),
    Type.Literal('FCIN'),
    Type.Literal('FCOL'),
    Type.Literal('GOVT'),
    Type.Literal('GP2P'),
    Type.Literal('HEDG'),
    Type.Literal('ICCP'),
    Type.Literal('IDCP'),
    Type.Literal('INTC'),
    Type.Literal('INTE'),
    Type.Literal('LBOX'),
    Type.Literal('LOAN'),
    Type.Literal('MP2B'),
    Type.Literal('MP2P'),
    Type.Literal('OTHR'),
    Type.Literal('PENS'),
    Type.Literal('RPRE'),
    Type.Literal('RRCT'),
    Type.Literal('RVPM'),
    Type.Literal('SALA'),
    Type.Literal('SECU'),
    Type.Literal('SSBE'),
    Type.Literal('SUPP'),
    Type.Literal('SWEP'),
    Type.Literal('TAXS'),
    Type.Literal('TOPG'),
    Type.Literal('TRAD'),
    Type.Literal('TREA'),
    Type.Literal('VATX'),
    Type.Literal('VOST'),
    Type.Literal('WHLD'),
    Type.Literal('ZABA'),
  ],
  {
    ref: 'ExternalCategoryPurpose1Code',
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalCategoryPurpose1Code = Static<typeof ExternalCategoryPurpose1CodeSchema>

export const OBInternalExtendedAccountType1CodeSchema = Type.Union(
  [
    Type.Literal('Business'),
    Type.Literal('BusinessSavingsAccount'),
    Type.Literal('Charity'),
    Type.Literal('Collection'),
    Type.Literal('Corporate'),
    Type.Literal('Ewallet'),
    Type.Literal('Government'),
    Type.Literal('Investment'),
    Type.Literal('ISA'),
    Type.Literal('JointPersonal'),
    Type.Literal('Pension'),
    Type.Literal('Personal'),
    Type.Literal('PersonalSavingsAccount'),
    Type.Literal('Premier'),
    Type.Literal('Wealth'),
  ],
  {
    ref: 'OBInternalExtendedAccountType1Code',
    description:
      'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBInternalExtendedAccountType1Code = Static<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBRisk1Schema = Type.Object(
  {
    PaymentContextCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('BillingGoodsAndServicesInAdvance'),
          Type.Literal('BillingGoodsAndServicesInArrears'),
          Type.Literal('EcommerceMerchantInitiatedPayment'),
          Type.Literal('FaceToFacePointOfSale'),
          Type.Literal('TransferToSelf'),
          Type.Literal('TransferToThirdParty'),
          Type.Literal('BillPayment'),
          Type.Literal('EcommerceGoods'),
          Type.Literal('EcommerceServices'),
          Type.Literal('PartyToParty'),
          Type.Literal('PispPayee'),
          Type.Literal('Other'),
        ],
        {
          description:
            'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
        },
      ),
    ),
    MerchantCategoryCode: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'The unique customer identifier of the PSU with the merchant.',
      }),
    ),
    ContractPresentIndicator: Type.Optional(
      Type.Boolean({
        description: 'Indicates if Payee has a contractual relationship with the PISP.',
      }),
    ),
    BeneficiaryPrepopulatedIndicator: Type.Optional(
      Type.Boolean({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      }),
    ),
    PaymentPurposeCode: Type.Optional(OBExternalPurpose1CodeSchema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    BeneficiaryAccountType: Type.Optional(OBInternalExtendedAccountType1CodeSchema),
    DeliveryAddress: Type.Optional(OBPostalAddress7Schema),
  },
  {
    ref: 'OBRisk1',
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  },
)

export type OBRisk1 = Static<typeof OBRisk1Schema>

export const LinksSchema = Type.Object(
  {
    Self: Type.String({ format: 'uri' }),
    First: Type.Optional(Type.String({ format: 'uri' })),
    Prev: Type.Optional(Type.String({ format: 'uri' })),
    Next: Type.Optional(Type.String({ format: 'uri' })),
    Last: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'Links', description: 'Links relevant to the payload' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {},
  {
    ref: 'Meta',
    description: 'Meta Data relevant to the payload. At present no fields are used for VRP.',
  },
)

export type Meta = Static<typeof MetaSchema>

export const OBDomesticVRPConsentResponseSchema = Type.Object(
  {
    Data: Type.Object({
      ReadRefundAccount: Type.Optional(
        Type.Union([Type.Literal('Yes'), Type.Literal('No')], {
          description:
            'Indicates whether information about RefundAccount should be included in the payment response.\n',
        }),
      ),
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
      }),
      CreationDateTime: Type.String({
        format: 'date-time',
        description: 'Date and time at which the resource was created.\n',
      }),
      Status: OBInternalConsentStatus1CodeSchema,
      StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
      StatusUpdateDateTime: Type.String({
        format: 'date-time',
        description: 'Date and time at which the resource status was updated.\n',
      }),
      ControlParameters: OBDomesticVRPControlParametersSchema,
      Initiation: OBDomesticVRPInitiationSchema,
      DebtorAccount: Type.Optional(
        Type.Intersect([
          OBCashAccountDebtorWithNameSchema,
          Type.Any({
            description:
              'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
          }),
        ]),
      ),
    }),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBDomesticVRPConsentResponse' },
)

export type OBDomesticVRPConsentResponse = Static<typeof OBDomesticVRPConsentResponseSchema>

export const OBDomesticVRPConsentRequestSchema = Type.Object(
  {
    Data: Type.Object({
      ReadRefundAccount: Type.Optional(
        Type.Union([Type.Literal('Yes'), Type.Literal('No')], {
          description:
            'Indicates whether the `RefundAccount` object should be included in the response\n',
        }),
      ),
      ControlParameters: OBDomesticVRPControlParametersSchema,
      Initiation: OBDomesticVRPInitiationSchema,
    }),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBDomesticVRPConsentRequest' },
)

export type OBDomesticVRPConsentRequest = Static<typeof OBDomesticVRPConsentRequestSchema>

export const OBBranchAndFinancialInstitutionIdentification6Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description:
          '^ Name by which an agent is known and which is usually used to identify that agent.',
      }),
    ),
    LEI: Type.Optional(LEISchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
  },
  { ref: 'OBBranchAndFinancialInstitutionIdentification6' },
)

export type OBBranchAndFinancialInstitutionIdentification6 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification6Schema
>

export const OBInternalLocalInstrument1CodeSchema = Type.String({
  ref: 'OBInternalLocalInstrument1Code',
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalLocalInstrument1Code = Static<typeof OBInternalLocalInstrument1CodeSchema>

export const OBDomesticVRPInstructionSchema = Type.Object(
  {
    InstructionIdentification: Type.String({
      minLength: 1,
      maxLength: 35,
      description:
        'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
    }),
    EndToEndIdentification: Type.String({
      minLength: 1,
      maxLength: 35,
      description:
        'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
    }),
    RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
    LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
    CreditorAccount: OBCashAccountCreditor3Schema,
    UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
    SupplementaryData: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
        },
      ),
    ),
  },
  { ref: 'OBDomesticVRPInstruction' },
)

export type OBDomesticVRPInstruction = Static<typeof OBDomesticVRPInstructionSchema>

export const OBDomesticVRPRequestSchema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description: 'Identifier for the Domestic VRP Consent that this payment is made under.',
      }),
      PSUAuthenticationMethod: Type.Intersect([
        OBVRPAuthenticationMethodsSchema,
        Type.Any({
          description: 'The authentication method that was used to authenticate the PSU.',
        }),
      ]),
      PSUInteractionType: Type.Optional(
        Type.Intersect([
          OBVRPInteractionTypesSchema,
          Type.Any({
            description:
              'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
          }),
        ]),
      ),
      VRPType: OBVRPConsentTypeSchema,
      Initiation: OBDomesticVRPInitiationSchema,
      Instruction: OBDomesticVRPInstructionSchema,
    }),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBDomesticVRPRequest' },
)

export type OBDomesticVRPRequest = Static<typeof OBDomesticVRPRequestSchema>

export const ExternalPaymentTransactionStatus5CodeSchema = Type.Union(
  [
    Type.Literal('RCVD'),
    Type.Literal('PDNG'),
    Type.Literal('ACTC'),
    Type.Literal('ACCP'),
    Type.Literal('ACFC'),
    Type.Literal('ACSP'),
    Type.Literal('ACWC'),
    Type.Literal('ACSC'),
    Type.Literal('BLCK'),
    Type.Literal('ACCC'),
    Type.Literal('ACWP'),
    Type.Literal('RJCT'),
  ],
  {
    ref: 'ExternalPaymentTransactionStatus5Code',
    description:
      'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
  },
)

export type ExternalPaymentTransactionStatus5Code = Static<
  typeof ExternalPaymentTransactionStatus5CodeSchema
>

export const OBInternalChargeBearerType1CodeSchema = Type.Union(
  [
    Type.Literal('BorneByCreditor'),
    Type.Literal('BorneByDebtor'),
    Type.Literal('FollowingServiceLevel'),
    Type.Literal('Shared'),
  ],
  {
    ref: 'OBInternalChargeBearerType1Code',
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  },
)

export type OBInternalChargeBearerType1Code = Static<typeof OBInternalChargeBearerType1CodeSchema>

export const OBInternalPaymentChargeType1CodeSchema = Type.Union(
  [
    Type.Literal('UK.OBIE.CHAPSOut'),
    Type.Literal('UK.OBIE.BalanceTransferOut'),
    Type.Literal('UK.OBIE.MoneyTransferOut'),
  ],
  { ref: 'OBInternalPaymentChargeType1Code' },
)

export type OBInternalPaymentChargeType1Code = Static<typeof OBInternalPaymentChargeType1CodeSchema>

export const OBDomesticVRPResponseSchema = Type.Object(
  {
    Data: Type.Object(
      {
        DomesticVRPId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'Identifier for the Domestic VRP Consent that this payment is made under.\n',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description: 'Date and time at which the resource was created.\n',
        }),
        Status: ExternalPaymentTransactionStatus5CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description: 'Date and time at which the resource status was updated.\n',
        }),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Expected execution date and time for the payment resource.\n',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Expected settlement date and time for the payment resource.\n',
          }),
        ),
        Refund: Type.Optional(OBDomesticRefundAccount1Schema),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: OBDomesticVRPInitiationSchema,
        Instruction: OBDomesticVRPInstructionSchema,
        DebtorAccount: Type.Optional(OBCashAccountDebtorWithNameSchema),
      },
      {
        description:
          '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
      },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBDomesticVRPResponse' },
)

export type OBDomesticVRPResponse = Static<typeof OBDomesticVRPResponseSchema>

export const ExternalPaymentTransactionStatus1CodeSchema = Type.Union(
  [
    Type.Literal('CANC'),
    Type.Literal('RCVD'),
    Type.Literal('ACTC'),
    Type.Literal('PATC'),
    Type.Literal('PDNG'),
    Type.Literal('RJCT'),
    Type.Literal('INFA'),
    Type.Literal('INCO'),
    Type.Literal('ACCP'),
    Type.Literal('ACFC'),
    Type.Literal('ACSP'),
    Type.Literal('ACWC'),
    Type.Literal('ACSC'),
    Type.Literal('BLCK'),
    Type.Literal('ACCC'),
    Type.Literal('ACWP'),
  ],
  {
    ref: 'ExternalPaymentTransactionStatus1Code',
    description:
      'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  },
)

export type ExternalPaymentTransactionStatus1Code = Static<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBDomesticVRPDetailsSchema = Type.Object(
  {
    Data: Type.Object({
      PaymentStatus: Type.Optional(
        Type.Array(
          Type.Object({
            PaymentTransactionId: Type.String({
              minLength: 1,
              maxLength: 210,
              description:
                'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
            }),
            Status: ExternalPaymentTransactionStatus1CodeSchema,
            StatusUpdateDateTime: Type.String({
              format: 'date-time',
              description: 'Date and time at which the status was assigned to the transfer.\n',
            }),
            StatusDetail: Type.Optional(
              Type.Object({
                LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
                Status: ExternalPaymentTransactionStatus1CodeSchema,
                StatusReason: Type.Optional(
                  Type.String({
                    description: 'Reason Code provided for the status of a transfer.',
                  }),
                ),
                StatusReasonDescription: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 256,
                    description: 'Reason provided for the status of a transfer.',
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  },
  { ref: 'OBDomesticVRPDetails' },
)

export type OBDomesticVRPDetails = Static<typeof OBDomesticVRPDetailsSchema>

export const OBVRPFundsConfirmationRequestSchema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      Reference: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
        }),
      ),
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  },
  {
    ref: 'OBVRPFundsConfirmationRequest',
    description:
      'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
  },
)

export type OBVRPFundsConfirmationRequest = Static<typeof OBVRPFundsConfirmationRequestSchema>

export const OBPAFundsAvailableResult1Schema = Type.Object(
  {
    FundsAvailableDateTime: Type.String({
      format: 'date-time',
      description: 'Date and time at which the funds availability check was generated.',
    }),
    FundsAvailable: Type.Union([Type.Literal('Available'), Type.Literal('NotAvailable')], {
      description:
        'Availability result, clearly indicating the availability of funds given the Amount in the request.',
    }),
  },
  {
    ref: 'OBPAFundsAvailableResult1',
    description:
      'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  },
)

export type OBPAFundsAvailableResult1 = Static<typeof OBPAFundsAvailableResult1Schema>

export const OBVRPFundsConfirmationResponseSchema = Type.Object(
  {
    Data: Type.Object({
      FundsConfirmationId: Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      CreationDateTime: Type.String({
        format: 'date-time',
        description: 'Date and time at which the resource was created.',
      }),
      Reference: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
        }),
      ),
      FundsAvailableResult: OBPAFundsAvailableResult1Schema,
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  },
  {
    ref: 'OBVRPFundsConfirmationResponse',
    description:
      'The confirmation of funds response contains the result of a funds availability check.',
  },
)

export type OBVRPFundsConfirmationResponse = Static<typeof OBVRPFundsConfirmationResponseSchema>

export const OBCharge2Schema = Type.Object(
  {
    ChargeBearer: OBInternalChargeBearerType1CodeSchema,
    Type: Type.Unknown(),
    Amount: Type.Unknown(),
  },
  { ref: 'OBCharge2' },
)

export type OBCharge2 = Static<typeof OBCharge2Schema>

export const OBExternalStatus2CodeSchema = Type.Union(
  [Type.Literal('AUTH'), Type.Literal('AWAU'), Type.Literal('RJCT')],
  { ref: 'OBExternalStatus2Code' },
)

export type OBExternalStatus2Code = Static<typeof OBExternalStatus2CodeSchema>

export const OBExternalCreditorReferenceType1CodeSchema = Type.Union(
  [
    Type.Literal('DISP'),
    Type.Literal('FXDR'),
    Type.Literal('PUOR'),
    Type.Literal('RPIN'),
    Type.Literal('RADM'),
    Type.Literal('SCOR'),
  ],
  {
    ref: 'OBExternalCreditorReferenceType1Code',
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
  },
)

export type OBExternalCreditorReferenceType1Code = Static<
  typeof OBExternalCreditorReferenceType1CodeSchema
>

export const OBVRPRemittanceInformationSchema = Type.Object(
  {
    Code: Type.Optional(ExternalDocumentType1CodeSchema),
    Issuer: Type.Optional(Type.String({ minLength: 1, maxLength: 140 })),
    Number: Type.Optional(Type.String({ minLength: 1, maxLength: 140 })),
    RelatedDate: Type.Optional(ISODateTimeSchema),
    LineDetails: Type.Optional(Type.Array(Type.String({ minLength: 1, maxLength: 256 }))),
  },
  {
    ref: 'OBVRPRemittanceInformation',
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
  },
)

export type OBVRPRemittanceInformation = Static<typeof OBVRPRemittanceInformationSchema>

export const OBExternalAccountType1CodeSchema = Type.Union(
  [Type.Literal('Business'), Type.Literal('Personal')],
  {
    ref: 'OBExternalAccountType1Code',
    description: 'Specifies the type of account (personal or business).',
  },
)

export type OBExternalAccountType1Code = Static<typeof OBExternalAccountType1CodeSchema>

export const OBPaymentStatusReasonSchema = Type.Object(
  {
    StatusReasonCode: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 4,
        description:
          'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['ERIN'],
      }),
    ),
    StatusReasonDescription: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Description supporting the StatusReasonCode.',
      }),
    ),
  },
  { ref: 'OBPaymentStatusReason' },
)

export type OBPaymentStatusReason = Static<typeof OBPaymentStatusReasonSchema>

export const OBAddressTypeCodeSchema = Type.Union(
  [
    Type.Literal('Business'),
    Type.Literal('Correspondence'),
    Type.Literal('DeliveryTo'),
    Type.Literal('MailTo'),
    Type.Literal('POBox'),
    Type.Literal('Postal'),
    Type.Literal('Residential'),
    Type.Literal('Statement'),
  ],
  { ref: 'OBAddressTypeCode', description: 'Identifies the nature of the postal address.' },
)

export type OBAddressTypeCode = Static<typeof OBAddressTypeCodeSchema>

export const OBVRPStatusReasonCodeSchema = Type.String({
  ref: 'OBVRPStatusReasonCode',
  description:
    'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
})

export type OBVRPStatusReasonCode = Static<typeof OBVRPStatusReasonCodeSchema>

export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticVRPIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XCustomerUserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiCustomerIpAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiAuthDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
    }),
  ),
)
export const XFapiInteractionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XIdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 })),
)
export const XJwsSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PayloadVersionParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['3.1.11'] })),
)
export const XClientIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const RateLimitPolicyHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const RateLimitHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(toStandardSchemaV1(Type.String())),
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
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
export const _20XOBDomesticVRPConsentResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'payload-version': {
      description:
        'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['3.1.11'] }))),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBDomesticVRPConsentResponseSchema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBDomesticVRPConsentResponseSchema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBDomesticVRPConsentResponseSchema)),
    },
  },
}
export const _201OBDomesticVRPFundsConfirmationResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBVRPFundsConfirmationResponseSchema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBVRPFundsConfirmationResponseSchema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBVRPFundsConfirmationResponseSchema)),
    },
  },
}
export const _20XOBDomesticVRPResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBDomesticVRPResponseSchema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBDomesticVRPResponseSchema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBDomesticVRPResponseSchema)) },
  },
}
export const _20XOBDomesticVRPRequestDetailResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBDomesticVRPDetailsSchema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBDomesticVRPDetailsSchema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBDomesticVRPDetailsSchema)) },
  },
}
