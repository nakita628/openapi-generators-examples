import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const OBInternalAccountIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalAccountIdentification4Code = Schema.Schema.Type<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Schema.Schema.Type<typeof Identification0Schema>

export const SecondaryIdentificationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Schema.Schema.Type<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = Schema.StructWithRest(
  Schema.Struct({
    Account: Schema.StructWithRest(
      Schema.Struct({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 350, {
            expected: 'a string of at most 350 characters',
          }),
        ).annotate({
          description:
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
        }),
        SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['SchemeName', 'Identification', 'Name', 'SecondaryIdentification'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Provides the details to identify an account.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Account'].includes(key))))
  .annotate({
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  })

export type OBDomesticRefundAccount1 = Schema.Schema.Type<typeof OBDomesticRefundAccount1Schema>

export const LEISchema = Schema.String.check(
  Schema.isPattern(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 20, {
    expected: 'a string of at most 20 characters',
  }),
).annotate({
  description:
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
  jsonSchemaExamples: ['IZ9Q00LZEVUKWCQY6X15'],
})

export type LEI = Schema.Schema.Type<typeof LEISchema>

export const OBAddressType2CodeSchema = Schema.Literals([
  'BIZZ',
  'DLVY',
  'MLTO',
  'PBOX',
  'ADDR',
  'HOME',
  'CORR',
  'STAT',
]).annotate({
  description:
    'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
})

export type OBAddressType2Code = Schema.Schema.Type<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Identification of a division of a large organisation or building.' })

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const SubDepartmentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Identification of a sub-division of a large organisation or building.' })

export type SubDepartment = Schema.Schema.Type<typeof SubDepartmentSchema>

export const StreetNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({ description: 'Name of a street or thoroughfare.' })

export type StreetName = Schema.Schema.Type<typeof StreetNameSchema>

export const BuildingNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({ description: 'Number that identifies the position of a building on a street.' })

export type BuildingNumber = Schema.Schema.Type<typeof BuildingNumberSchema>

export const BuildingNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({ description: 'Name of a referenced building.' })

export type BuildingName = Schema.Schema.Type<typeof BuildingNameSchema>

export const FloorSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Number that identifies the level within a building' })

export type Floor = Schema.Schema.Type<typeof FloorSchema>

export const UnitNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({ description: 'Number that identifies the unit of a specific address .' })

export type UnitNumber = Schema.Schema.Type<typeof UnitNumberSchema>

export const RoomSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({
  description: 'Information that locates and identifies a room to form part of an address',
})

export type Room = Schema.Schema.Type<typeof RoomSchema>

export const PostBoxSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({
  description:
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
})

export type PostBox = Schema.Schema.Type<typeof PostBoxSchema>

export const TownNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Schema.Schema.Type<typeof TownNameSchema>

export const DistrictNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description:
    'Number that of the regional area, known as a district, which forms part of an address',
})

export type DistrictName = Schema.Schema.Type<typeof DistrictNameSchema>

export const CareOfSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description:
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
})

export type CareOf = Schema.Schema.Type<typeof CareOfSchema>

export const PostCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Schema.Schema.Type<typeof PostCodeSchema>

export const CountrySubDivisionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Identifies a subdivision of a country such as state, region, county.' })

export type CountrySubDivision = Schema.Schema.Type<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
  description: 'Nation with its own government.',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = Schema.StructWithRest(
  Schema.Struct({
    AddressType: Schema.optionalKey(OBAddressType2CodeSchema),
    Department: Schema.optionalKey(DepartmentSchema),
    SubDepartment: Schema.optionalKey(SubDepartmentSchema),
    StreetName: Schema.optionalKey(StreetNameSchema),
    BuildingNumber: Schema.optionalKey(BuildingNumberSchema),
    BuildingName: Schema.optionalKey(BuildingNameSchema),
    Floor: Schema.optionalKey(FloorSchema),
    UnitNumber: Schema.optionalKey(UnitNumberSchema),
    Room: Schema.optionalKey(RoomSchema),
    PostBox: Schema.optionalKey(PostBoxSchema),
    TownLocationName: Schema.optionalKey(TownNameSchema),
    DistrictName: Schema.optionalKey(DistrictNameSchema),
    CareOf: Schema.optionalKey(CareOfSchema),
    PostCode: Schema.optionalKey(PostCodeSchema),
    TownName: Schema.optionalKey(TownNameSchema),
    CountrySubDivision: Schema.optionalKey(CountrySubDivisionSchema),
    Country: Schema.optionalKey(CountryCodeSchema),
    AddressLine: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ).annotate({
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(7)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AddressType',
          'Department',
          'SubDepartment',
          'StreetName',
          'BuildingNumber',
          'BuildingName',
          'Floor',
          'UnitNumber',
          'Room',
          'PostBox',
          'TownLocationName',
          'DistrictName',
          'CareOf',
          'PostCode',
          'TownName',
          'CountrySubDivision',
          'Country',
          'AddressLine',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })

export type OBPostalAddress7 = Schema.Schema.Type<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        'Name by which a party is known and which is usually used to identify that party.',
    }),
  ),
  Identification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Identification assigned by an institution.' }),
  ),
  LEI: Schema.optionalKey(LEISchema),
  SchemeName: Schema.optionalKey(OBInternalAccountIdentification4CodeSchema),
  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
}).annotate({ description: 'Ultimate party to which an amount of money is due.' })

export type OBUltimateCreditor1 = Schema.Schema.Type<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        'Name by which a party is known and which is usually used to identify that party.',
    }),
  ),
  Identification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Identification assigned by an institution.' }),
  ),
  LEI: Schema.optionalKey(LEISchema),
  SchemeName: Schema.optionalKey(OBInternalAccountIdentification4CodeSchema),
  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
}).annotate({
  description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.',
})

export type OBUltimateDebtor1 = Schema.Schema.Type<typeof OBUltimateDebtor1Schema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBInternalFinancialInstitutionIdentification4Code = Schema.Schema.Type<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const Identification1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Unique and unambiguous identification of the servicing institution.' })

export type Identification1 = Schema.Schema.Type<typeof Identification1Schema>

export const Name1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name1 = Schema.Schema.Type<typeof Name1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Schema.Struct({
  SchemeName: Schema.optionalKey(OBInternalFinancialInstitutionIdentification4CodeSchema),
  Identification: Schema.optionalKey(Identification1Schema),
  Name: Schema.optionalKey(Name1Schema),
  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
  LEI: Schema.optionalKey(LEISchema),
}).annotate({
  description:
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
})

export type OBBranchAndFinancialInstitutionIdentification60 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ExternalProxyAccountType1CodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalProxyAccountType1Code = Schema.Schema.Type<
  typeof ExternalProxyAccountType1CodeSchema
>

export const OBProxy1Schema = Schema.Struct({
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'Identification used to indicate the account identification under another specified name.',
  }),
  Code: ExternalProxyAccountType1CodeSchema,
  Type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Type of the proxy identification.' }),
  ),
}).annotate({
  description: 'Specifies an alternate assumed name for the identification of the account.',
})

export type OBProxy1 = Schema.Schema.Type<typeof OBProxy1Schema>

export const OBExternalStatusReason1CodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({
  description:
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  jsonSchemaExamples: ['U001'],
})

export type OBExternalStatusReason1Code = Schema.Schema.Type<
  typeof OBExternalStatusReason1CodeSchema
>

export const OBError1Schema = Schema.StructWithRest(
  Schema.Struct({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      }),
    ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ErrorCode', 'Message', 'Path', 'Url'].includes(key)),
  ),
)

export type OBError1 = Schema.Schema.Type<typeof OBError1Schema>

export const OBErrorResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
        jsonSchemaExamples: ['400 BadRequest'],
      }),
    ),
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description: 'Deprecated <br>Brief Error message',
        jsonSchemaExamples: ['There is something wrong with the request parameters provided'],
      }),
    ),
    Errors: Schema.Array(OBError1Schema).check(Schema.isMinLength(1)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Code', 'Message', 'Errors'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1 = Schema.Schema.Type<typeof OBErrorResponse1Schema>

export const OBInternalConsentStatus1CodeSchema = Schema.Literals([
  'AWAU',
  'RJCT',
  'AUTH',
  'CANC',
  'EXPD',
]).annotate({
  description:
    'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalConsentStatus1Code = Schema.Schema.Type<
  typeof OBInternalConsentStatus1CodeSchema
>

export const OBStatusReasonSchema = Schema.Struct({
  StatusReasonCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description:
        'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      jsonSchemaExamples: ['ERIN'],
    }),
  ),
  StatusReasonDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'Description supporting the StatusReasonCode.' }),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    }),
  ),
})

export type OBStatusReason = Schema.Schema.Type<typeof OBStatusReasonSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Schema.String.check(
  Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/),
).annotate({
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Schema.Schema.Type<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const ActiveOrHistoricCurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3,3}$/),
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Schema.Schema.Type<
  typeof ActiveOrHistoricCurrencyCodeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
})

export type OBActiveOrHistoricCurrencyAndAmount = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBVRPConsentTypeSchema = Schema.String

export type OBVRPConsentType = Schema.Schema.Type<typeof OBVRPConsentTypeSchema>

export const OBVRPAuthenticationMethodsSchema = Schema.String

export type OBVRPAuthenticationMethods = Schema.Schema.Type<typeof OBVRPAuthenticationMethodsSchema>

export const OBVRPInteractionTypesSchema = Schema.Literals(['InSession', 'OffSession']).annotate({
  description:
    'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
})

export type OBVRPInteractionTypes = Schema.Schema.Type<typeof OBVRPInteractionTypesSchema>

export const OBDomesticVRPControlParametersSchema = Schema.Struct({
  ValidFromDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '^ Start date time for which the consent remains valid.' }),
  ),
  ValidToDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '^ End date time for which the consent remains valid.' }),
  ),
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  PeriodicLimits: Schema.Array(
    Schema.Struct({
      PeriodType: Schema.Literals([
        'Day',
        'Week',
        'Fortnight',
        'Month',
        'Half-year',
        'Year',
      ]).annotate({ description: '^ Period type for this period limit' }),
      PeriodAlignment: Schema.Literals(['Consent', 'Calendar']).annotate({
        description:
          'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
      }),
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCodeSchema,
    }),
  ).check(Schema.isMinLength(1)),
  VRPType: Schema.Array(OBVRPConsentTypeSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
    }),
  PSUAuthenticationMethods: Schema.Array(OBVRPAuthenticationMethodsSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: '^ Indicates that the PSU authentication methods supported.' }),
  PSUInteractionTypes: Schema.optionalKey(
    Schema.Array(OBVRPInteractionTypesSchema).annotate({
      description:
        'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
    }),
  ),
  SupplementaryData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
    }),
  ),
})

export type OBDomesticVRPControlParameters = Schema.Schema.Type<
  typeof OBDomesticVRPControlParametersSchema
>

export const OBCashAccountDebtorWithNameSchema = Schema.Struct({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 350, {
        expected: 'a string of at most 350 characters',
      }),
    ).annotate({
      description:
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
  ),
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    }),
  ),
  Proxy: Schema.optionalKey(OBProxy1Schema),
})

export type OBCashAccountDebtorWithName = Schema.Schema.Type<
  typeof OBCashAccountDebtorWithNameSchema
>

export const OBCashAccountCreditor3Schema = Schema.Struct({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
  }),
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    }),
  ),
  Proxy: Schema.optionalKey(OBProxy1Schema),
})

export type OBCashAccountCreditor3 = Schema.Schema.Type<typeof OBCashAccountCreditor3Schema>

export const ExternalDocumentType1CodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalDocumentType1Code = Schema.Schema.Type<typeof ExternalDocumentType1CodeSchema>

export const ISODateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Schema.Schema.Type<typeof ISODateTimeSchema>

export const OBReferredDocumentInformationSchema = Schema.Struct({
  Code: Schema.optionalKey(ExternalDocumentType1CodeSchema),
  Issuer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of the issuer of the reference document type.' }),
  ),
  Number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Identification of the type specified for the referred document line.',
    }),
  ),
  RelatedDate: Schema.optionalKey(
    ISODateTimeSchema.annotate({ description: 'Date associated with the referred document line.' }),
  ),
  LineDetails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ),
    ).annotate({
      description: 'Set of elements used to provide the content of the referred document line.',
    }),
  ),
})

export type OBReferredDocumentInformation = Schema.Schema.Type<
  typeof OBReferredDocumentInformationSchema
>

export const ExternalCreditorReferenceType1CodeSchema = Schema.Literals([
  'DISP',
  'FXDR',
  'PUOR',
  'RPIN',
  'RADM',
  'SCOR',
]).annotate({
  description:
    'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalCreditorReferenceType1Code = Schema.Schema.Type<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const OBRemittanceInformationStructuredSchema = Schema.Struct({
  ReferredDocumentInformation: Schema.optionalKey(
    Schema.Array(OBReferredDocumentInformationSchema).annotate({
      description: 'Provides the identification and the content of the referred document.',
    }),
  ),
  ReferredDocumentAmount: Schema.optionalKey(OBActiveCurrencyAndAmountSimpleTypeSchema),
  CreditorReferenceInformation: Schema.optionalKey(
    Schema.Struct({
      Code: Schema.optionalKey(ExternalCreditorReferenceType1CodeSchema),
      Issuer: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ).annotate({ description: 'Entity that assigns the identification.' }),
      ),
      Reference: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ).annotate({
          description:
            'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
        }),
      ),
    }).annotate({
      description:
        'Reference information provided by the creditor to allow the identification of the underlying documents.',
    }),
  ),
  Invoicer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    }),
  ),
  Invoicee: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    }),
  ),
  TaxRemittance: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
  AdditionalRemittanceInformation: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).check(Schema.isMaxLength(3)),
  ),
})

export type OBRemittanceInformationStructured = Schema.Schema.Type<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = Schema.Struct({
  Structured: Schema.optionalKey(Schema.Array(OBRemittanceInformationStructuredSchema)),
  Unstructured: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).annotate({
      description:
        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
    }),
  ),
}).annotate({
  description:
    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
})

export type OBRemittanceInformation2 = Schema.Schema.Type<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description: 'Name of the entity requiring the regulatory reporting information.',
    }),
  ),
  CountryCode: Schema.optionalKey(
    CountryCodeSchema.annotate({
      description: 'Country of the entity that requires the regulatory reporting information.',
    }),
  ),
}).annotate({ description: 'Entity requiring the regulatory reporting information. ' })

export type OBRegulatoryAuthority2 = Schema.Schema.Type<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Specifies the type of the information supplied in the regulatory reporting details',
    }),
  ),
  Date: Schema.optionalKey(
    ISODateTimeSchema.annotate({
      description: 'Date related to the specified type of regulatory reporting details.',
    }),
  ),
  Country: Schema.optionalKey(
    CountryCodeSchema.annotate({
      description: 'Country related to the specified type of regulatory reporting details.',
    }),
  ),
  Amount: Schema.optionalKey(
    OBActiveOrHistoricCurrencyAndAmountSchema.annotate({
      description: 'Amount of money to be reported for regulatory and statutory requirements.',
    }),
  ),
  Information: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ),
    ).annotate({
      description: 'Additional details that cater for specific domestic regulatory requirements. ',
    }),
  ),
}).annotate({
  description: 'Set of elements used to provide details on the regulatory reporting information.',
})

export type OBStructuredRegulatoryReporting3 = Schema.Schema.Type<
  typeof OBStructuredRegulatoryReporting3Schema
>

export const OBRegulatoryReporting1Schema = Schema.Struct({
  DebitCreditReportingIndicator: Schema.optionalKey(
    Schema.Literals(['CRED', 'DEBT', 'BOTH']).annotate({
      description:
        'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  Authority: Schema.optionalKey(OBRegulatoryAuthority2Schema),
  Details: Schema.optionalKey(
    Schema.Array(OBStructuredRegulatoryReporting3Schema).annotate({
      description:
        'Set of elements used to provide details on the regulatory reporting information.',
    }),
  ),
}).annotate({ description: 'Information needed due to regulatory and statutory requirements' })

export type OBRegulatoryReporting1 = Schema.Schema.Type<typeof OBRegulatoryReporting1Schema>

export const OBDomesticVRPInitiationSchema = Schema.Struct({
  DebtorAccount: Schema.optionalKey(OBCashAccountDebtorWithNameSchema),
  CreditorAccount: Schema.optionalKey(OBCashAccountCreditor3Schema),
  CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
  UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
  UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
  RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
  RegulatoryReporting: Schema.optionalKey(
    Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
  ),
})

export type OBDomesticVRPInitiation = Schema.Schema.Type<typeof OBDomesticVRPInitiationSchema>

export const OBExternalPurpose1CodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBExternalPurpose1Code = Schema.Schema.Type<typeof OBExternalPurpose1CodeSchema>

export const ExternalCategoryPurpose1CodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalCategoryPurpose1Code = Schema.Schema.Type<
  typeof ExternalCategoryPurpose1CodeSchema
>

export const OBInternalExtendedAccountType1CodeSchema = Schema.Literals([
  'Business',
  'BusinessSavingsAccount',
  'Charity',
  'Collection',
  'Corporate',
  'Ewallet',
  'Government',
  'Investment',
  'ISA',
  'JointPersonal',
  'Pension',
  'Personal',
  'PersonalSavingsAccount',
  'Premier',
  'Wealth',
]).annotate({
  description:
    'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalExtendedAccountType1Code = Schema.Schema.Type<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBRisk1Schema = Schema.StructWithRest(
  Schema.Struct({
    PaymentContextCode: Schema.optionalKey(
      Schema.Literals([
        'BillingGoodsAndServicesInAdvance',
        'BillingGoodsAndServicesInArrears',
        'EcommerceMerchantInitiatedPayment',
        'FaceToFacePointOfSale',
        'TransferToSelf',
        'TransferToThirdParty',
        'BillPayment',
        'EcommerceGoods',
        'EcommerceServices',
        'PartyToParty',
        'PispPayee',
        'Other',
      ]).annotate({
        description:
          'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
      }),
    ),
    MerchantCategoryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ).annotate({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 70, {
          expected: 'a string of at most 70 characters',
        }),
      ).annotate({ description: 'The unique customer identifier of the PSU with the merchant.' }),
    ),
    ContractPresentIndicator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if Payee has a contractual relationship with the PISP.',
      }),
    ),
    BeneficiaryPrepopulatedIndicator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      }),
    ),
    PaymentPurposeCode: Schema.optionalKey(OBExternalPurpose1CodeSchema),
    CategoryPurposeCode: Schema.optionalKey(ExternalCategoryPurpose1CodeSchema),
    BeneficiaryAccountType: Schema.optionalKey(OBInternalExtendedAccountType1CodeSchema),
    DeliveryAddress: Schema.optionalKey(OBPostalAddress7Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'PaymentContextCode',
          'MerchantCategoryCode',
          'MerchantCustomerIdentification',
          'ContractPresentIndicator',
          'BeneficiaryPrepopulatedIndicator',
          'PaymentPurposeCode',
          'CategoryPurposeCode',
          'BeneficiaryAccountType',
          'DeliveryAddress',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  })

export type OBRisk1 = Schema.Schema.Type<typeof OBRisk1Schema>

export const LinksSchema = Schema.Struct({
  Self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  First: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  Prev: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  Next: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  Last: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ description: 'Links relevant to the payload' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({}).annotate({
  description: 'Meta Data relevant to the payload. At present no fields are used for VRP.',
})

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const OBDomesticVRPConsentResponseSchema = Schema.Struct({
  Data: Schema.Struct({
    ReadRefundAccount: Schema.optionalKey(
      Schema.Literals(['Yes', 'No']).annotate({
        description:
          'Indicates whether information about RefundAccount should be included in the payment response.\n',
      }),
    ),
    ConsentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
    }),
    CreationDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which the resource was created.\n' }),
    Status: OBInternalConsentStatus1CodeSchema,
    StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
    StatusUpdateDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which the resource status was updated.\n' }),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    DebtorAccount: Schema.optionalKey(
      (() => {
        const M0 = OBCashAccountDebtorWithNameSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }),
  Risk: OBRisk1Schema,
  Links: Schema.optionalKey(LinksSchema),
  Meta: Schema.optionalKey(MetaSchema),
})

export type OBDomesticVRPConsentResponse = Schema.Schema.Type<
  typeof OBDomesticVRPConsentResponseSchema
>

export const OBDomesticVRPConsentRequestSchema = Schema.Struct({
  Data: Schema.Struct({
    ReadRefundAccount: Schema.optionalKey(
      Schema.Literals(['Yes', 'No']).annotate({
        description:
          'Indicates whether the `RefundAccount` object should be included in the response\n',
      }),
    ),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPConsentRequest = Schema.Schema.Type<
  typeof OBDomesticVRPConsentRequestSchema
>

export const OBBranchAndFinancialInstitutionIdentification6Schema = Schema.Struct({
  SchemeName: Schema.optionalKey(OBInternalFinancialInstitutionIdentification4CodeSchema),
  Identification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        '^ Name by which an agent is known and which is usually used to identify that agent.',
    }),
  ),
  LEI: Schema.optionalKey(LEISchema),
  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
})

export type OBBranchAndFinancialInstitutionIdentification6 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification6Schema
>

export const OBInternalLocalInstrument1CodeSchema = Schema.String.annotate({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalLocalInstrument1Code = Schema.Schema.Type<
  typeof OBInternalLocalInstrument1CodeSchema
>

export const OBDomesticVRPInstructionSchema = Schema.Struct({
  InstructionIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description:
      'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
  }),
  EndToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description:
      'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
  }),
  RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
  LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
  CreditorAccount: OBCashAccountCreditor3Schema,
  UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
  SupplementaryData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
    }),
  ),
})

export type OBDomesticVRPInstruction = Schema.Schema.Type<typeof OBDomesticVRPInstructionSchema>

export const OBDomesticVRPRequestSchema = Schema.Struct({
  Data: Schema.Struct({
    ConsentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Identifier for the Domestic VRP Consent that this payment is made under.',
    }),
    PSUAuthenticationMethod: (() => {
      const M0 = OBVRPAuthenticationMethodsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The authentication method that was used to authenticate the PSU.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    PSUInteractionType: Schema.optionalKey(
      (() => {
        const M0 = OBVRPInteractionTypesSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    VRPType: OBVRPConsentTypeSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPRequest = Schema.Schema.Type<typeof OBDomesticVRPRequestSchema>

export const ExternalPaymentTransactionStatus5CodeSchema = Schema.Literals([
  'RCVD',
  'PDNG',
  'ACTC',
  'ACCP',
  'ACFC',
  'ACSP',
  'ACWC',
  'ACSC',
  'BLCK',
  'ACCC',
  'ACWP',
  'RJCT',
]).annotate({
  description:
    'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
})

export type ExternalPaymentTransactionStatus5Code = Schema.Schema.Type<
  typeof ExternalPaymentTransactionStatus5CodeSchema
>

export const OBInternalChargeBearerType1CodeSchema = Schema.Literals([
  'BorneByCreditor',
  'BorneByDebtor',
  'FollowingServiceLevel',
  'Shared',
]).annotate({
  description:
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
})

export type OBInternalChargeBearerType1Code = Schema.Schema.Type<
  typeof OBInternalChargeBearerType1CodeSchema
>

export const OBInternalPaymentChargeType1CodeSchema = Schema.Literals([
  'UK.OBIE.CHAPSOut',
  'UK.OBIE.BalanceTransferOut',
  'UK.OBIE.MoneyTransferOut',
])

export type OBInternalPaymentChargeType1Code = Schema.Schema.Type<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const OBDomesticVRPResponseSchema = Schema.Struct({
  Data: Schema.Struct({
    DomesticVRPId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
    }),
    ConsentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Identifier for the Domestic VRP Consent that this payment is made under.\n',
    }),
    CreationDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which the resource was created.\n' }),
    Status: ExternalPaymentTransactionStatus5CodeSchema,
    StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
    StatusUpdateDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which the resource status was updated.\n' }),
    ExpectedExecutionDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expected execution date and time for the payment resource.\n' }),
    ),
    ExpectedSettlementDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expected settlement date and time for the payment resource.\n' }),
    ),
    Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
    Charges: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ChargeBearer: OBInternalChargeBearerType1CodeSchema,
          Type: OBInternalPaymentChargeType1CodeSchema,
          Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a charge for the payment initiation.',
        }),
      ),
    ),
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
    DebtorAccount: Schema.optionalKey(OBCashAccountDebtorWithNameSchema),
  }).annotate({
    description:
      '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
  }),
  Risk: OBRisk1Schema,
  Links: Schema.optionalKey(LinksSchema),
  Meta: Schema.optionalKey(MetaSchema),
})

export type OBDomesticVRPResponse = Schema.Schema.Type<typeof OBDomesticVRPResponseSchema>

export const ExternalPaymentTransactionStatus1CodeSchema = Schema.Literals([
  'CANC',
  'RCVD',
  'ACTC',
  'PATC',
  'PDNG',
  'RJCT',
  'INFA',
  'INCO',
  'ACCP',
  'ACFC',
  'ACSP',
  'ACWC',
  'ACSC',
  'BLCK',
  'ACCC',
  'ACWP',
]).annotate({
  description:
    'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
})

export type ExternalPaymentTransactionStatus1Code = Schema.Schema.Type<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBDomesticVRPDetailsSchema = Schema.Struct({
  Data: Schema.Struct({
    PaymentStatus: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          PaymentTransactionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 210, {
              expected: 'a string of at most 210 characters',
            }),
          ).annotate({
            description:
              'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
          }),
          Status: ExternalPaymentTransactionStatus1CodeSchema,
          StatusUpdateDateTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date and time at which the status was assigned to the transfer.\n',
          }),
          StatusDetail: Schema.optionalKey(
            Schema.Struct({
              LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
              Status: ExternalPaymentTransactionStatus1CodeSchema,
              StatusReason: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Reason Code provided for the status of a transfer.',
                }),
              ),
              StatusReasonDescription: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ description: 'Reason provided for the status of a transfer.' }),
              ),
            }),
          ),
        }),
      ),
    ),
  }),
})

export type OBDomesticVRPDetails = Schema.Schema.Type<typeof OBDomesticVRPDetailsSchema>

export const OBVRPFundsConfirmationRequestSchema = Schema.Struct({
  Data: Schema.Struct({
    ConsentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
    }),
    Reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
      }),
    ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  }),
}).annotate({
  description:
    'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
})

export type OBVRPFundsConfirmationRequest = Schema.Schema.Type<
  typeof OBVRPFundsConfirmationRequestSchema
>

export const OBPAFundsAvailableResult1Schema = Schema.Struct({
  FundsAvailableDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date and time at which the funds availability check was generated.' }),
  FundsAvailable: Schema.Literals(['Available', 'NotAvailable']).annotate({
    description:
      'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  }),
}).annotate({
  description:
    'Availability result, clearly indicating the availability of funds given the Amount in the request.',
})

export type OBPAFundsAvailableResult1 = Schema.Schema.Type<typeof OBPAFundsAvailableResult1Schema>

export const OBVRPFundsConfirmationResponseSchema = Schema.Struct({
  Data: Schema.Struct({
    FundsConfirmationId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
    }),
    ConsentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
    }),
    CreationDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which the resource was created.' }),
    Reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
      }),
    ),
    FundsAvailableResult: OBPAFundsAvailableResult1Schema,
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  }),
}).annotate({
  description:
    'The confirmation of funds response contains the result of a funds availability check.',
})

export type OBVRPFundsConfirmationResponse = Schema.Schema.Type<
  typeof OBVRPFundsConfirmationResponseSchema
>

export const OBCharge2Schema = Schema.StructWithRest(
  Schema.Struct({ ChargeBearer: OBInternalChargeBearerType1CodeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['Type', 'Amount'].every((key) => key in input)))

export type OBCharge2 = Schema.Schema.Type<typeof OBCharge2Schema>

export const OBExternalStatus2CodeSchema = Schema.Literals(['AUTH', 'AWAU', 'RJCT'])

export type OBExternalStatus2Code = Schema.Schema.Type<typeof OBExternalStatus2CodeSchema>

export const OBExternalCreditorReferenceType1CodeSchema = Schema.Literals([
  'DISP',
  'FXDR',
  'PUOR',
  'RPIN',
  'RADM',
  'SCOR',
]).annotate({
  description:
    'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
})

export type OBExternalCreditorReferenceType1Code = Schema.Schema.Type<
  typeof OBExternalCreditorReferenceType1CodeSchema
>

export const OBVRPRemittanceInformationSchema = Schema.Struct({
  Code: Schema.optionalKey(ExternalDocumentType1CodeSchema),
  Issuer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
  Number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
  RelatedDate: Schema.optionalKey(ISODateTimeSchema),
  LineDetails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
}).annotate({
  description:
    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
})

export type OBVRPRemittanceInformation = Schema.Schema.Type<typeof OBVRPRemittanceInformationSchema>

export const OBExternalAccountType1CodeSchema = Schema.Literals(['Business', 'Personal']).annotate({
  description: 'Specifies the type of account (personal or business).',
})

export type OBExternalAccountType1Code = Schema.Schema.Type<typeof OBExternalAccountType1CodeSchema>

export const OBPaymentStatusReasonSchema = Schema.Struct({
  StatusReasonCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description:
        'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      jsonSchemaExamples: ['ERIN'],
    }),
  ),
  StatusReasonDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'Description supporting the StatusReasonCode.' }),
  ),
})

export type OBPaymentStatusReason = Schema.Schema.Type<typeof OBPaymentStatusReasonSchema>

export const OBAddressTypeCodeSchema = Schema.Literals([
  'Business',
  'Correspondence',
  'DeliveryTo',
  'MailTo',
  'POBox',
  'Postal',
  'Residential',
  'Statement',
]).annotate({ description: 'Identifies the nature of the postal address.' })

export type OBAddressTypeCode = Schema.Schema.Type<typeof OBAddressTypeCodeSchema>

export const OBVRPStatusReasonCodeSchema = Schema.String.annotate({
  description:
    'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
})

export type OBVRPStatusReasonCode = Schema.Schema.Type<typeof OBVRPStatusReasonCodeSchema>

export const ConsentIdParamsSchema = Schema.String
export const DomesticVRPIdParamsSchema = Schema.String
export const AuthorizationParamsSchema = Schema.String
export const XCustomerUserAgentParamsSchema = Schema.String
export const XFapiCustomerIpAddressParamsSchema = Schema.String
export const XFapiAuthDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiInteractionIdParamsSchema = Schema.String
export const XIdempotencyKeyParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?!\s)(.*)(\S)$/),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
)
export const XJwsSignatureParamsSchema = Schema.String
export const PayloadVersionParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['3.1.11'] })
export const XClientIdParamsSchema = Schema.String

export const RateLimitPolicyHeaderSchema = Schema.String
export const RateLimitHeaderSchema = Schema.String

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
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
    },
    'payload-version': {
      description:
        'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
      schema: Schema.String.annotate({ jsonSchemaExamples: ['3.1.11'] }),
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
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: Schema.String,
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBDomesticVRPConsentRequestSchema),
  response: Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema),
})

export const getDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema),
})

export const putDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBDomesticVRPConsentRequestSchema),
  response: Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema),
})

export const deleteDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
            description: 'The operation to perform',
          }),
          path: Schema.String.annotate({
            description:
              'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
          }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The value to add, replace, or test against. This may be a single string or an array of strings',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['op', 'path', 'from', 'value'].includes(key)),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema),
})

export const postDomesticVrpConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBVRPFundsConfirmationRequestSchema),
  response: Schema.toStandardSchemaV1(OBVRPFundsConfirmationResponseSchema),
})

export const postDomesticVrpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-jws-signature': Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-idempotency-key': Schema.String.check(
        Schema.isPattern(/^(?!\s)(.*)(\S)$/),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ),
      'payload-version': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['3.1.11'] }),
      ),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBDomesticVRPRequestSchema),
  response: Schema.toStandardSchemaV1(OBDomesticVRPResponseSchema),
})

export const getDomesticVrpsDomesticVRPIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBDomesticVRPResponseSchema),
})

export const getDomesticVrpsDomesticVRPIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'x-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBDomesticVRPDetailsSchema),
})
