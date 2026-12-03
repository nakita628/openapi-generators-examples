import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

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

export const NumberOfPaymentsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export type NumberOfPayments = Schema.Schema.Type<typeof NumberOfPaymentsSchema>

export const Frequency1Schema = Schema.String.check(
  Schema.isPattern(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  ),
).annotate({
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency1 = Schema.Schema.Type<typeof Frequency1Schema>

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
    'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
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

export const OBFrequency6CodeSchema = Schema.Literals([
  'ADHO',
  'YEAR',
  'DAIL',
  'FRTN',
  'INDA',
  'MNTH',
  'QURT',
  'MIAN',
  'WEEK',
  'WODL',
  'FOWK',
  'TWMH',
  'FOMH',
  'FIMH',
  'ALMH',
  'NONE',
  'LWMH',
  'LXMH',
  'TWYR',
]).annotate({
  description:
    'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBFrequency6Code = Schema.Schema.Type<typeof OBFrequency6CodeSchema>

export const PointInTimeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2, {
    expected: 'a string of at most 2 characters',
  }),
).annotate({
  description:
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
  jsonSchemaExamples: ['00'],
})

export type PointInTime = Schema.Schema.Type<typeof PointInTimeSchema>

export const OBFrequency6Schema = Schema.Struct({
  Type: Schema.Union([OBFrequency6CodeSchema, Frequency1Schema]),
  CountPerPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
      jsonSchemaExamples: [1],
    }),
  ),
  PointInTime: Schema.optionalKey(PointInTimeSchema),
}).annotate({
  description: 'Regularity with which credit transfer instructions are to be created and processed',
})

export type OBFrequency6 = Schema.Schema.Type<typeof OBFrequency6Schema>

export const ActiveOrHistoricCurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3,3}$/),
).annotate({
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Schema.Schema.Type<
  typeof ActiveOrHistoricCurrencyCodeSchema
>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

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
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalCategoryPurpose1Code = Schema.Schema.Type<
  typeof ExternalCategoryPurpose1CodeSchema
>

export const FileSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type File = Schema.Schema.Type<typeof FileSchema>

export const ISODateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Schema.Schema.Type<typeof ISODateTimeSchema>

export const Identification1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
})

export type Identification1 = Schema.Schema.Type<typeof Identification1Schema>

export const Identification3Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
  jsonSchemaExamples: ['80200112344562'],
})

export type Identification3 = Schema.Schema.Type<typeof Identification3Schema>

export const Identification4Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
  jsonSchemaExamples: ['80200112344562'],
})

export type Identification4 = Schema.Schema.Type<typeof Identification4Schema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    Self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    First: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Prev: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Last: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Self', 'First', 'Prev', 'Next', 'Last'].includes(key)),
    ),
  )
  .annotate({ description: 'Links relevant to the payload' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.StructWithRest(
  Schema.Struct({
    TotalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    FirstAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
    LastAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['TotalPages', 'FirstAvailableDateTime', 'LastAvailableDateTime'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Meta Data relevant to the payload' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const NameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Schema.String.check(
  Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/),
).annotate({
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Schema.Schema.Type<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
    ),
  )
  .annotate({ description: 'Amount of money associated with the charge type.' })

export type OBActiveOrHistoricCurrencyAndAmount = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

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

export const OBInternalFinancialInstitutionIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBInternalFinancialInstitutionIdentification4Code = Schema.Schema.Type<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Schema.Struct({
  SchemeName: Schema.optionalKey(OBInternalFinancialInstitutionIdentification4CodeSchema),
  Identification: Schema.optionalKey(Identification1Schema),
  Name: Schema.optionalKey(NameSchema),
  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
  LEI: Schema.optionalKey(LEISchema),
}).annotate({
  description:
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
})

export type OBBranchAndFinancialInstitutionIdentification60 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBInternalChargeBearerType1CodeSchema = Schema.Literals([
  'BorneByCreditor',
  'BorneByDebtor',
  'FollowingServiceLevel',
  'Shared',
]).annotate({
  description:
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalChargeBearerType1Code = Schema.Schema.Type<
  typeof OBInternalChargeBearerType1CodeSchema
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

export const OBCashAccountCreditor3Schema = Schema.Struct({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: Schema.String.annotate({
    description:
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  }),
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    }),
  ),
  LEI: Schema.optionalKey(LEISchema),
  Proxy: Schema.optionalKey(OBProxy1Schema),
})

export type OBCashAccountCreditor3 = Schema.Schema.Type<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = Schema.Struct({
  SchemeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
    }),
  ),
  Identification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
  ),
  SecondaryIdentification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
    }),
  ),
  LEI: Schema.optionalKey(LEISchema),
}).annotate({
  description:
    '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
})

export type OBCashAccountDebtor4 = Schema.Schema.Type<typeof OBCashAccountDebtor4Schema>

export const OBExternalMandateClassification1CodeSchema = Schema.Literals(['FIXE', 'USGB', 'VARI'])

export type OBExternalMandateClassification1Code = Schema.Schema.Type<
  typeof OBExternalMandateClassification1CodeSchema
>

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

export const ExternalCreditorReferenceType1CodeSchema = Schema.Literals([
  'DISP',
  'FXDR',
  'PUOR',
  'RPIN',
  'RADM',
  'SCOR',
]).annotate({
  description:
    'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalCreditorReferenceType1Code = Schema.Schema.Type<
  typeof ExternalCreditorReferenceType1CodeSchema
>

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
]).annotate({
  description:
    'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalDocumentType1Code = Schema.Schema.Type<typeof ExternalDocumentType1CodeSchema>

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
]).annotate({ description: 'Specifies the extended type of account.' })

export type OBInternalExtendedAccountType1Code = Schema.Schema.Type<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBInternalLocalInstrument1CodeSchema = Schema.String.annotate({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalLocalInstrument1Code = Schema.Schema.Type<
  typeof OBInternalLocalInstrument1CodeSchema
>

export const OBInternalPaymentChargeType1CodeSchema = Schema.String.annotate({
  description:
    'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalPaymentChargeType1Code = Schema.Schema.Type<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const ExternalPurpose1CodeSchema = Schema.Literals([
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
    'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type ExternalPurpose1Code = Schema.Schema.Type<typeof ExternalPurpose1CodeSchema>

export const OBMandateRelatedInformation1Schema = Schema.Struct({
  MandateIdentification: Schema.optionalKey(Identification1Schema),
  Classification: Schema.optionalKey(OBExternalMandateClassification1CodeSchema),
  CategoryPurposeCode: Schema.optionalKey(ExternalCategoryPurpose1CodeSchema),
  FirstPaymentDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  RecurringPaymentDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    }),
  ),
  FinalPaymentDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Frequency: OBFrequency6Schema,
  Reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
    }),
  ),
})

export type OBMandateRelatedInformation1 = Schema.Schema.Type<
  typeof OBMandateRelatedInformation1Schema
>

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

export type OBPaymentStatusReason = Schema.Schema.Type<typeof OBPaymentStatusReasonSchema>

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
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date associated with the referred document line.' }),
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

export const OBRemittanceInformationStructuredSchema = Schema.Struct({
  ReferredDocumentInformation: Schema.optionalKey(
    Schema.Array(OBReferredDocumentInformationSchema),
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
  Invoicer: Schema.optionalKey(Identification3Schema),
  Invoicee: Schema.optionalKey(Identification4Schema),
  TaxRemittance: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description: 'Provides remittance information about a payment made for tax-related purposes.',
    }),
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
    )
      .check(Schema.isMaxLength(3))
      .annotate({
        description:
          'Additional information, in free text form, to complement the structured remittance information.',
      }),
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
  CountryCode: Schema.optionalKey(CountryCodeSchema),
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
  Date: Schema.optionalKey(ISODateTimeSchema),
  Country: Schema.optionalKey(CountryCodeSchema),
  Amount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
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
        'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  Authority: Schema.optionalKey(OBRegulatoryAuthority2Schema),
  Details: Schema.optionalKey(Schema.Array(OBStructuredRegulatoryReporting3Schema)),
}).annotate({ description: 'Information needed due to regulatory and statutory requirements' })

export type OBRegulatoryReporting1 = Schema.Schema.Type<typeof OBRegulatoryReporting1Schema>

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
          'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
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
    PaymentPurposeCode: Schema.optionalKey(ExternalPurpose1CodeSchema),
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

export const OBSCASupportData1Schema = Schema.Struct({
  RequestedSCAExemptionType: Schema.optionalKey(
    Schema.Literals([
      'BillPayment',
      'ContactlessTravel',
      'EcommerceGoods',
      'EcommerceServices',
      'Kiosk',
      'Parking',
      'PartyToParty',
    ]).annotate({
      description:
        'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  AppliedAuthenticationApproach: Schema.optionalKey(
    Schema.Literals(['CA', 'SCA']).annotate({
      description:
        'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  ReferencePaymentOrderId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
    }),
  ),
}).annotate({ description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' })

export type OBSCASupportData1 = Schema.Schema.Type<typeof OBSCASupportData1Schema>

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
        'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
    }),
  ),
})

export type OBStatusReason = Schema.Schema.Type<typeof OBStatusReasonSchema>

export const OBSupplementaryData1Schema = Schema.Struct({}).annotate({
  description:
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
})

export type OBSupplementaryData1 = Schema.Schema.Type<typeof OBSupplementaryData1Schema>

export const OBWriteDomestic2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAgent',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomestic2 = Schema.Schema.Type<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAgent',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single', 'Multiple']).annotate({
                description:
                  'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['ReadRefundAccount', 'Initiation', 'Authorisation', 'SCASupportData'].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticConsent4 = Schema.Schema.Type<typeof OBWriteDomesticConsent4Schema>

export const OBInternalConsentStatus2CodeSchema = Schema.Literals([
  'AWAU',
  'RJCT',
  'AUTH',
  'COND',
]).annotate({
  description:
    'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalConsentStatus2Code = Schema.Schema.Type<
  typeof OBInternalConsentStatus2CodeSchema
>

export const OBWriteDomesticConsentResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAgent',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single', 'Multiple']).annotate({
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusReason',
            'StatusUpdateDateTime',
            'ReadRefundAccount',
            'CutOffDateTime',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Charges',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticConsentResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus3CodeSchema = Schema.Literals([
  'RCVD',
  'PDNG',
  'ACTC',
  'PATC',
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
    'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
})

export type ExternalPaymentTransactionStatus3Code = Schema.Schema.Type<
  typeof ExternalPaymentTransactionStatus3CodeSchema
>

export const OBWriteDomesticResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        DomesticPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAgent',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description:
                  'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'DomesticPaymentId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Refund',
            'Charges',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticResponse5 = Schema.Schema.Type<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'RequestedExecutionDateTime',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'RegulatoryReporting',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticScheduled2 = Schema.Schema.Type<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Permission: Schema.Literal('Create').annotate({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'RequestedExecutionDateTime',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single', 'Multiple']).annotate({
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Permission',
            'ReadRefundAccount',
            'Initiation',
            'Authorisation',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticScheduledConsent4 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        Permission: Schema.Literal('Create').annotate({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'RequestedExecutionDateTime',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single', 'Multiple']).annotate({
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'Permission',
            'ReadRefundAccount',
            'CutOffDateTime',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Charges',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticScheduledConsentResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus2CodeSchema = Schema.Literals([
  'CANC',
  'RCVD',
  'PDNG',
  'ACTC',
  'PATC',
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
    'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
})

export type ExternalPaymentTransactionStatus2Code = Schema.Schema.Type<
  typeof ExternalPaymentTransactionStatus2CodeSchema
>

export const OBWriteDomesticScheduledResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        DomesticScheduledPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            CreditorPostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'RequestedExecutionDateTime',
                  'InstructedAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'CreditorPostalAddress',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'DomesticScheduledPaymentId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Refund',
            'Charges',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticScheduledResponse5 = Schema.Schema.Type<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'FirstPaymentAmount',
                  'RecurringPaymentAmount',
                  'FinalPaymentAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticStandingOrder3 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrder3Schema
>

export const OBWriteDomesticStandingOrderConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Permission: Schema.Literal('Create').annotate({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'FirstPaymentAmount',
                  'RecurringPaymentAmount',
                  'FinalPaymentAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single', 'Multiple']).annotate({
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Permission',
            'ReadRefundAccount',
            'Initiation',
            'Authorisation',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteDomesticStandingOrderConsent5 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        Permission: Schema.Literal('Create').annotate({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description:
              'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'FirstPaymentAmount',
                  'RecurringPaymentAmount',
                  'FinalPaymentAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'Permission',
            'ReadRefundAccount',
            'CutOffDateTime',
            'Charges',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticStandingOrderConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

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

export const OBWriteDomesticStandingOrderResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        DomesticStandingOrderId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            FirstPaymentAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({ description: 'The amount of the first Standing Order' }),
            RecurringPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the recurring Standing Order' }),
            ),
            FinalPaymentAmount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                  ),
                )
                .annotate({ description: 'The amount of the final Standing Order' }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'FirstPaymentAmount',
                  'RecurringPaymentAmount',
                  'FinalPaymentAmount',
                  'DebtorAccount',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'DomesticStandingOrderId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'Refund',
            'Charges',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteDomesticStandingOrderResponse6 = Schema.Schema.Type<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'FileType',
                  'FileHash',
                  'FileReference',
                  'NumberOfTransactions',
                  'ControlSum',
                  'RequestedExecutionDateTime',
                  'LocalInstrument',
                  'CreditorAgent',
                  'DebtorAccount',
                  'UltimateDebtor',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBWriteFile2 = Schema.Schema.Type<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'FileType',
                  'FileHash',
                  'FileReference',
                  'NumberOfTransactions',
                  'ControlSum',
                  'RequestedExecutionDateTime',
                  'LocalInstrument',
                  'CreditorAgent',
                  'DebtorAccount',
                  'UltimateDebtor',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['Initiation', 'Authorisation', 'SCASupportData'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data'].includes(key))))

export type OBWriteFileConsent3 = Schema.Schema.Type<typeof OBWriteFileConsent3Schema>

export const OBInternalConsentStatus3CodeSchema = Schema.Literals([
  'AWAU',
  'AWUP',
  'RJCT',
  'AUTH',
  'COND',
]).annotate({ description: 'Specifies the status of consent resource in code form.' })

export type OBInternalConsentStatus3Code = Schema.Schema.Type<
  typeof OBInternalConsentStatus3CodeSchema
>

export const OBWriteFileConsentResponse4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus3CodeSchema,
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'FileType',
                  'FileHash',
                  'FileReference',
                  'NumberOfTransactions',
                  'ControlSum',
                  'RequestedExecutionDateTime',
                  'LocalInstrument',
                  'CreditorAgent',
                  'DebtorAccount',
                  'UltimateDebtor',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusReason',
            'StatusUpdateDateTime',
            'CutOffDateTime',
            'Charges',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFileConsentResponse4 = Schema.Schema.Type<
  typeof OBWriteFileConsentResponse4Schema
>

export const ExternalPaymentTransactionStatus4CodeSchema = Schema.Literals([
  'PDNG',
  'INFA',
  'INCO',
]).annotate({
  description:
    'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
})

export type ExternalPaymentTransactionStatus4Code = Schema.Schema.Type<
  typeof ExternalPaymentTransactionStatus4CodeSchema
>

export const OBWriteFileResponse3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        FilePaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus4CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            FileType: Schema.String.annotate({ description: 'Specifies the payment file type.' }),
            FileHash: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 44, {
                expected: 'a string of at most 44 characters',
              }),
            ).annotate({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({ description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[0-9]{1,15}/)).annotate({
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'FileType',
                  'FileHash',
                  'FileReference',
                  'NumberOfTransactions',
                  'ControlSum',
                  'RequestedExecutionDateTime',
                  'LocalInstrument',
                  'DebtorAccount',
                  'CreditorAgent',
                  'UltimateDebtor',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'FilePaymentId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'Charges',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFileResponse3 = Schema.Schema.Type<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        FundsAvailableResult: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              FundsAvailableDateTime: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
              FundsAvailable: Schema.Boolean.annotate({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['FundsAvailableDateTime', 'FundsAvailable'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'Result of a funds availability check.' }),
        ),
        SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['FundsAvailableResult', 'SupplementaryData'].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteFundsConfirmationResponse1 = Schema.Schema.Type<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternational3 = Schema.Schema.Type<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['ReadRefundAccount', 'Initiation', 'Authorisation', 'SCASupportData'].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalConsent5 = Schema.Schema.Type<
  typeof OBWriteInternationalConsent5Schema
>

export const OBWriteInternationalConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'UnitCurrency',
                    'ExchangeRate',
                    'RateType',
                    'ContractIdentification',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusReason',
            'StatusUpdateDateTime',
            'ReadRefundAccount',
            'CutOffDateTime',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Charges',
            'ExchangeRateInformation',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        InternationalPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'UnitCurrency',
                    'ExchangeRate',
                    'RateType',
                    'ContractIdentification',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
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
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'InternationalPaymentId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Refund',
            'Charges',
            'ExchangeRateInformation',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalResponse5 = Schema.Schema.Type<
  typeof OBWriteInternationalResponse5Schema
>

export const OBWriteInternationalScheduled3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  LEI: Schema.optionalKey(LEISchema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'LEI', 'Name', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'RequestedExecutionDateTime',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalScheduled3 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduled3Schema
>

export const OBWriteInternationalScheduledConsent5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  LEI: Schema.optionalKey(LEISchema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'LEI', 'Name', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'RequestedExecutionDateTime',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Permission',
            'ReadRefundAccount',
            'Initiation',
            'Authorisation',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalScheduledConsent5 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'UnitCurrency',
                    'ExchangeRate',
                    'RateType',
                    'ContractIdentification',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  LEI: Schema.optionalKey(LEISchema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'LEI', 'Name', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'RequestedExecutionDateTime',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusReason',
            'StatusUpdateDateTime',
            'Permission',
            'ReadRefundAccount',
            'CutOffDateTime',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Charges',
            'ExchangeRateInformation',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalScheduledConsentResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        InternationalScheduledPaymentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        ExchangeRateInformation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Schema.Number.annotate({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                description: 'Specifies the type used to complete the currency exchange.',
              }),
              ContractIdentification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'UnitCurrency',
                    'ExchangeRate',
                    'RateType',
                    'ContractIdentification',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            InstructionIdentification: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Schema.optionalKey(
              Schema.Literals(['Normal', 'Urgent']).annotate({
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            ExchangeRateInformation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  UnitCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Schema.Literals(['Actual', 'Agreed', 'Indicative']).annotate({
                    description: 'Specifies the type used to complete the currency exchange.',
                  }),
                  ContractIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'UnitCurrency',
                        'ExchangeRate',
                        'RateType',
                        'ContractIdentification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Provides details on the currency exchange rate and contract.',
                }),
            ),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Schema.optionalKey(Identification1Schema),
                  LEI: Schema.optionalKey(LEISchema),
                  Name: Schema.optionalKey(NameSchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'LEI', 'Name', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description: 'Financial institution servicing an account for the creditor.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'InstructionIdentification',
                  'EndToEndIdentification',
                  'LocalInstrument',
                  'InstructionPriority',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'RequestedExecutionDateTime',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'ExchangeRateInformation',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'RemittanceInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'InternationalScheduledPaymentId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'ExpectedExecutionDateTime',
            'ExpectedSettlementDateTime',
            'Refund',
            'Charges',
            'ExchangeRateInformation',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalScheduledResponse6 = Schema.Schema.Type<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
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
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['ConsentId', 'Initiation'].includes(key)),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalStandingOrder4 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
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
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Permission',
            'ReadRefundAccount',
            'Initiation',
            'Authorisation',
            'SCASupportData',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBWriteInternationalStandingOrderConsent6 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        ConsentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: Schema.Literal('Create').annotate({
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Schema.optionalKey(
          Schema.Literals(['No', 'Yes']).annotate({
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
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
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        Authorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              AuthorisationType: Schema.Literals(['Any', 'Single']).annotate({
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['AuthorisationType', 'CompletionDateTime'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The authorisation type request from the TPP.' }),
        ),
        SCASupportData: Schema.optionalKey(OBSCASupportData1Schema),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusReason',
            'StatusUpdateDateTime',
            'Permission',
            'ReadRefundAccount',
            'CutOffDateTime',
            'Charges',
            'Initiation',
            'Authorisation',
            'SCASupportData',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Risk: OBRisk1Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Risk', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalStandingOrderConsentResponse7 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.StructWithRest(
      Schema.Struct({
        InternationalStandingOrderId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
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
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Schema.optionalKey(Schema.Array(OBStatusReasonSchema)),
        Refund: Schema.optionalKey(OBDomesticRefundAccount1Schema),
        Charges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ChargeBearer', 'Type', 'Amount'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          ),
        ),
        Initiation: Schema.StructWithRest(
          Schema.Struct({
            RemittanceInformation: Schema.optionalKey(OBRemittanceInformation2Schema),
            NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
            ExtendedPurpose: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Schema.optionalKey(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Schema.StructWithRest(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              }),
            DebtorAccount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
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
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                  Proxy: Schema.optionalKey(OBProxy1Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'SchemeName',
                        'Identification',
                        'Name',
                        'SecondaryIdentification',
                        'Proxy',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Provides the details to identify the debtor account.' }),
            ),
            Creditor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Name', 'LEI', 'PostalAddress'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Party to which an amount of money is due.' }),
            ),
            CreditorAgent: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  SchemeName: Schema.optionalKey(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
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
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Schema.optionalKey(NameSchema),
                  LEI: Schema.optionalKey(LEISchema),
                  PostalAddress: Schema.optionalKey(OBPostalAddress7Schema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['SchemeName', 'Identification', 'Name', 'LEI', 'PostalAddress'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                }),
            ),
            CreditorAccount: Schema.StructWithRest(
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
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
                Proxy: Schema.optionalKey(OBProxy1Schema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'SchemeName',
                      'Identification',
                      'Name',
                      'SecondaryIdentification',
                      'Proxy',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Provides the details to identify the beneficiary account.',
              }),
            UltimateCreditor: Schema.optionalKey(OBUltimateCreditor1Schema),
            UltimateDebtor: Schema.optionalKey(OBUltimateDebtor1Schema),
            RegulatoryReporting: Schema.optionalKey(
              Schema.Array(OBRegulatoryReporting1Schema).check(Schema.isMaxLength(10)),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'RemittanceInformation',
                  'NumberOfPayments',
                  'ExtendedPurpose',
                  'ChargeBearer',
                  'CurrencyOfTransfer',
                  'DestinationCountryCode',
                  'InstructedAmount',
                  'DebtorAccount',
                  'Creditor',
                  'CreditorAgent',
                  'CreditorAccount',
                  'UltimateCreditor',
                  'UltimateDebtor',
                  'RegulatoryReporting',
                  'MandateRelatedInformation',
                  'SupplementaryData',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          }),
        MultiAuthorisation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              Status: Schema.Literals(['AUTH', 'AWAF', 'RJCT']).annotate({
                description: 'Specifies the status of the authorisation flow in code form.',
              }),
              NumberRequired: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'Status',
                    'NumberRequired',
                    'NumberReceived',
                    'LastUpdateDateTime',
                    'ExpirationDateTime',
                  ].includes(key),
                ),
              ),
            )
            .annotate({ description: 'The multiple authorisation flow response from the ASPSP.' }),
        ),
        Debtor: Schema.optionalKey(OBCashAccountDebtor4Schema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'InternationalStandingOrderId',
            'ConsentId',
            'CreationDateTime',
            'Status',
            'StatusUpdateDateTime',
            'StatusReason',
            'Refund',
            'Charges',
            'Initiation',
            'MultiAuthorisation',
            'Debtor',
          ].includes(key),
        ),
      ),
    ),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBWriteInternationalStandingOrderResponse7 = Schema.Schema.Type<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetails1Schema = Schema.Struct({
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
  ).annotate({ description: 'Date and time at which the status was assigned to the transfer.\n' }),
  StatusDetail: Schema.optionalKey(
    Schema.Struct({
      LocalInstrument: Schema.optionalKey(OBInternalLocalInstrument1CodeSchema),
      Status: ExternalPaymentTransactionStatus1CodeSchema,
      StatusReason: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 4, {
            expected: 'a string of at most 4 characters',
          }),
        ).annotate({
          description:
            'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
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
        ).annotate({
          description:
            'Reason provided for the status of a transfer. For a full list of values see the code name entries for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
        }),
      ),
    }).annotate({ description: 'Payment status details as per underlying Payment Rail.' }),
  ),
})

export type OBWritePaymentDetails1 = Schema.Schema.Type<typeof OBWritePaymentDetails1Schema>

export const OBWritePaymentDetailsResponse1Schema = Schema.Struct({
  Data: Schema.StructWithRest(
    Schema.Struct({
      PaymentStatus: Schema.optionalKey(Schema.Array(OBWritePaymentDetails1Schema)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PaymentStatus'].includes(key)),
    ),
  ),
  Links: Schema.optionalKey(LinksSchema),
  Meta: Schema.optionalKey(MetaSchema),
})

export type OBWritePaymentDetailsResponse1 = Schema.Schema.Type<
  typeof OBWritePaymentDetailsResponse1Schema
>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ),
).annotate({
  description:
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
})

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const ConsentIdParamsSchema = Schema.String
export const DomesticPaymentIdParamsSchema = Schema.String
export const DomesticScheduledPaymentIdParamsSchema = Schema.String
export const DomesticStandingOrderIdParamsSchema = Schema.String
export const FilePaymentIdParamsSchema = Schema.String
export const InternationalPaymentIdParamsSchema = Schema.String
export const InternationalScheduledPaymentIdParamsSchema = Schema.String
export const InternationalStandingOrderPaymentIdParamsSchema = Schema.String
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

export const _201DomesticPaymentConsentsCreatedResponse = {
  description: 'Domestic Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticConsentResponse5Schema },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticConsentResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticConsentResponse5Schema },
  },
}
export const _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticResponse5Schema },
    'application/json': { schema: OBWriteDomesticResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticResponse5Schema },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticResponse5Schema },
    'application/json': { schema: OBWriteDomesticResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticResponse5Schema },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticScheduledConsentResponse5Schema },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticScheduledResponse5Schema },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/json': { schema: OBWriteDomesticScheduledResponse5Schema },
    'application/jose+jwe': { schema: OBWriteDomesticScheduledResponse5Schema },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteDomesticStandingOrderConsentResponse6Schema,
    },
    'application/json': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteDomesticStandingOrderConsentResponse6Schema,
    },
    'application/json': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderConsentResponse6Schema },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderResponse6Schema },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/json': { schema: OBWriteDomesticStandingOrderResponse6Schema },
    'application/jose+jwe': { schema: OBWriteDomesticStandingOrderResponse6Schema },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFileConsentResponse4Schema },
    'application/json': { schema: OBWriteFileConsentResponse4Schema },
    'application/jose+jwe': { schema: OBWriteFileConsentResponse4Schema },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFileConsentResponse4Schema },
    'application/json': { schema: OBWriteFileConsentResponse4Schema },
    'application/jose+jwe': { schema: OBWriteFileConsentResponse4Schema },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  description: 'File Payment Consents Read\n\nASPSP will specify all available content types.\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: FileSchema },
    'application/json': { schema: FileSchema },
    'application/jose+jwe': { schema: FileSchema },
  },
}
export const _201FilePaymentsCreatedResponse = {
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFileResponse3Schema },
    'application/json': { schema: OBWriteFileResponse3Schema },
    'application/jose+jwe': { schema: OBWriteFileResponse3Schema },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFileResponse3Schema },
    'application/json': { schema: OBWriteFileResponse3Schema },
    'application/jose+jwe': { schema: OBWriteFileResponse3Schema },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  description: 'File Payments Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: FileSchema },
    'application/json': { schema: FileSchema },
    'application/jose+jwe': { schema: FileSchema },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalConsentResponse6Schema },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/json': { schema: OBWriteInternationalConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalConsentResponse6Schema },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalResponse5Schema },
    'application/json': { schema: OBWriteInternationalResponse5Schema },
    'application/jose+jwe': { schema: OBWriteInternationalResponse5Schema },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalResponse5Schema },
    'application/json': { schema: OBWriteInternationalResponse5Schema },
    'application/jose+jwe': { schema: OBWriteInternationalResponse5Schema },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
    'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalScheduledConsentResponse6Schema,
    },
    'application/json': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalScheduledConsentResponse6Schema,
    },
    'application/json': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalScheduledConsentResponse6Schema },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/json': { schema: OBWriteFundsConfirmationResponse1Schema },
    'application/jose+jwe': { schema: OBWriteFundsConfirmationResponse1Schema },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalScheduledResponse6Schema },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/json': { schema: OBWriteInternationalScheduledResponse6Schema },
    'application/jose+jwe': { schema: OBWriteInternationalScheduledResponse6Schema },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: Schema.String,
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: Schema.String,
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
    },
  }
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalStandingOrderConsentResponse7Schema,
    },
    'application/json': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: OBWriteInternationalStandingOrderConsentResponse7Schema,
    },
    'application/json': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderConsentResponse7Schema },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderResponse7Schema },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: Schema.String,
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/json': { schema: OBWriteInternationalStandingOrderResponse7Schema },
    'application/jose+jwe': { schema: OBWriteInternationalStandingOrderResponse7Schema },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: Schema.String,
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: Schema.String,
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/json': { schema: OBWritePaymentDetailsResponse1Schema },
      'application/jose+jwe': { schema: OBWritePaymentDetailsResponse1Schema },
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
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: Schema.String,
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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

export const postDomesticPaymentConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomesticConsent4Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema),
})

export const getDomesticPaymentConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema),
})

export const getDomesticPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
})

export const postDomesticPaymentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomestic2Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema),
})

export const getDomesticPaymentsDomesticPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema),
})

export const getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postDomesticScheduledPaymentConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsent4Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema),
})

export const getDomesticScheduledPaymentConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema),
})

export const postDomesticScheduledPaymentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomesticScheduled2Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema),
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema),
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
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
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })

export const postDomesticStandingOrderConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema),
})

export const getDomesticStandingOrderConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema),
})

export const postDomesticStandingOrdersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrder3Schema),
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema),
})

export const getDomesticStandingOrdersDomesticStandingOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema),
})

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postFilePaymentConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteFileConsent3Schema),
  response: Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema),
})

export const getFilePaymentConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema),
})

export const getFilePaymentConsentsConsentIdFileHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const postFilePaymentConsentsConsentIdFileHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(FileSchema),
})

export const postFilePaymentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteFile2Schema),
  response: Schema.toStandardSchemaV1(OBWriteFileResponse3Schema),
})

export const getFilePaymentsFilePaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWriteFileResponse3Schema),
})

export const getFilePaymentsFilePaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const getFilePaymentsFilePaymentIdReportFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const postInternationalPaymentConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternationalConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema),
})

export const getInternationalPaymentConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema),
})

export const getInternationalPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
})

export const postInternationalPaymentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternational3Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema),
})

export const getInternationalPaymentsInternationalPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema),
})

export const getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
})

export const postInternationalScheduledPaymentConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsent5Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema),
})

export const getInternationalScheduledPaymentConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema),
})

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler =
  defineHandler({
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
    response: Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema),
  })

export const postInternationalScheduledPaymentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternationalScheduled3Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema),
})

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalScheduledPaymentId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema),
  })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalScheduledPaymentId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })

export const postInternationalStandingOrderConsentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsent6Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema),
})

export const getInternationalStandingOrderConsentsConsentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema),
})

export const postInternationalStandingOrdersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrder4Schema),
  response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema),
})

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema),
  })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema),
  })
