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

export const NumberOfPaymentsSchema = Type.String({
  ref: 'NumberOfPayments',
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export type NumberOfPayments = Static<typeof NumberOfPaymentsSchema>

export const Frequency1Schema = Type.String({
  ref: 'Frequency_1',
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency1 = Static<typeof Frequency1Schema>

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
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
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

export const OBFrequency6CodeSchema = Type.Union(
  [
    Type.Literal('ADHO'),
    Type.Literal('YEAR'),
    Type.Literal('DAIL'),
    Type.Literal('FRTN'),
    Type.Literal('INDA'),
    Type.Literal('MNTH'),
    Type.Literal('QURT'),
    Type.Literal('MIAN'),
    Type.Literal('WEEK'),
    Type.Literal('WODL'),
    Type.Literal('FOWK'),
    Type.Literal('TWMH'),
    Type.Literal('FOMH'),
    Type.Literal('FIMH'),
    Type.Literal('ALMH'),
    Type.Literal('NONE'),
    Type.Literal('LWMH'),
    Type.Literal('LXMH'),
    Type.Literal('TWYR'),
  ],
  {
    ref: 'OBFrequency6Code',
    description:
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBFrequency6Code = Static<typeof OBFrequency6CodeSchema>

export const PointInTimeSchema = Type.String({
  ref: 'PointInTime',
  maxLength: 2,
  description:
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
  examples: ['00'],
})

export type PointInTime = Static<typeof PointInTimeSchema>

export const OBFrequency6Schema = Type.Object(
  {
    Type: Type.Union([OBFrequency6CodeSchema, Frequency1Schema]),
    CountPerPeriod: Type.Optional(
      Type.Integer({
        description:
          'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
        examples: [1],
      }),
    ),
    PointInTime: Type.Optional(PointInTimeSchema),
  },
  {
    ref: 'OBFrequency6',
    description:
      'Regularity with which credit transfer instructions are to be created and processed',
  },
)

export type OBFrequency6 = Static<typeof OBFrequency6Schema>

export const ActiveOrHistoricCurrencyCodeSchema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode',
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Static<typeof ActiveOrHistoricCurrencyCodeSchema>

export const DateSchema = Type.String({
  ref: 'Date',
  format: 'date',
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
})

export type Date = Static<typeof DateSchema>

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
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalCategoryPurpose1Code = Static<typeof ExternalCategoryPurpose1CodeSchema>

export const FileSchema = Type.Object({}, { ref: 'File', additionalProperties: false })

export type File = Static<typeof FileSchema>

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

export const Identification1Schema = Type.String({
  ref: 'Identification_1',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
})

export type Identification1 = Static<typeof Identification1Schema>

export const Identification3Schema = Type.String({
  ref: 'Identification_3',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
  examples: ['80200112344562'],
})

export type Identification3 = Static<typeof Identification3Schema>

export const Identification4Schema = Type.String({
  ref: 'Identification_4',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
  examples: ['80200112344562'],
})

export type Identification4 = Static<typeof Identification4Schema>

export const LinksSchema = Type.Object(
  {
    Self: Type.String({ format: 'uri' }),
    First: Type.Optional(Type.String({ format: 'uri' })),
    Prev: Type.Optional(Type.String({ format: 'uri' })),
    Next: Type.Optional(Type.String({ format: 'uri' })),
    Last: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'Links', additionalProperties: false, description: 'Links relevant to the payload' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    TotalPages: Type.Optional(Type.Integer()),
    FirstAvailableDateTime: Type.Optional(ISODateTimeSchema),
    LastAvailableDateTime: Type.Optional(ISODateTimeSchema),
  },
  { ref: 'Meta', additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export type Meta = Static<typeof MetaSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name = Static<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Type.String({
  ref: 'OBActiveCurrencyAndAmount_SimpleType',
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Static<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount',
    additionalProperties: false,
    description: 'Amount of money associated with the charge type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount = Static<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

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

export const OBInternalFinancialInstitutionIdentification4CodeSchema = Type.String({
  ref: 'OBInternalFinancialInstitutionIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBInternalFinancialInstitutionIdentification4Code = Static<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: Type.Optional(Identification1Schema),
    Name: Type.Optional(NameSchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
    LEI: Type.Optional(LEISchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_0',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification60 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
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
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBInternalChargeBearerType1Code = Static<typeof OBInternalChargeBearerType1CodeSchema>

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

export const OBCashAccountCreditor3Schema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Type.String({
      maxLength: 256,
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Type.String({
      description:
        'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
    SecondaryIdentification: Type.Optional(
      Type.String({
        maxLength: 34,
        description:
          'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      }),
    ),
    LEI: Type.Optional(LEISchema),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  { ref: 'OBCashAccountCreditor3' },
)

export type OBCashAccountCreditor3 = Static<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = Type.Object(
  {
    SchemeName: Type.Optional(
      Type.String({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
      }),
    ),
    Identification: Type.Optional(
      Type.String({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    ),
    SecondaryIdentification: Type.Optional(
      Type.String({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      }),
    ),
    LEI: Type.Optional(LEISchema),
  },
  {
    ref: 'OBCashAccountDebtor4',
    description:
      '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  },
)

export type OBCashAccountDebtor4 = Static<typeof OBCashAccountDebtor4Schema>

export const OBExternalMandateClassification1CodeSchema = Type.Union(
  [Type.Literal('FIXE'), Type.Literal('USGB'), Type.Literal('VARI')],
  { ref: 'OBExternalMandateClassification1Code' },
)

export type OBExternalMandateClassification1Code = Static<
  typeof OBExternalMandateClassification1CodeSchema
>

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
      'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalCreditorReferenceType1Code = Static<
  typeof ExternalCreditorReferenceType1CodeSchema
>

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
  ],
  {
    ref: 'ExternalDocumentType1Code',
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalDocumentType1Code = Static<typeof ExternalDocumentType1CodeSchema>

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
    description: 'Specifies the extended type of account.',
  },
)

export type OBInternalExtendedAccountType1Code = Static<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBInternalLocalInstrument1CodeSchema = Type.String({
  ref: 'OBInternalLocalInstrument1Code',
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalLocalInstrument1Code = Static<typeof OBInternalLocalInstrument1CodeSchema>

export const OBInternalPaymentChargeType1CodeSchema = Type.String({
  ref: 'OBInternalPaymentChargeType1Code',
  description:
    'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalPaymentChargeType1Code = Static<typeof OBInternalPaymentChargeType1CodeSchema>

export const ExternalPurpose1CodeSchema = Type.Union(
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
    ref: 'ExternalPurpose1Code',
    description:
      'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalPurpose1Code = Static<typeof ExternalPurpose1CodeSchema>

export const OBMandateRelatedInformation1Schema = Type.Object(
  {
    MandateIdentification: Type.Optional(Identification1Schema),
    Classification: Type.Optional(OBExternalMandateClassification1CodeSchema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    FirstPaymentDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    RecurringPaymentDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    FinalPaymentDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    Frequency: OBFrequency6Schema,
    Reason: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
      }),
    ),
  },
  { ref: 'OBMandateRelatedInformation1' },
)

export type OBMandateRelatedInformation1 = Static<typeof OBMandateRelatedInformation1Schema>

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
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
  },
  { ref: 'OBPaymentStatusReason' },
)

export type OBPaymentStatusReason = Static<typeof OBPaymentStatusReasonSchema>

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
    RelatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date associated with the referred document line.',
      }),
    ),
    LineDetails: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 2048 }), {
        description: 'Set of elements used to provide the content of the referred document line.',
      }),
    ),
  },
  { ref: 'OBReferredDocumentInformation' },
)

export type OBReferredDocumentInformation = Static<typeof OBReferredDocumentInformationSchema>

export const OBRemittanceInformationStructuredSchema = Type.Object(
  {
    ReferredDocumentInformation: Type.Optional(Type.Array(OBReferredDocumentInformationSchema)),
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
    Invoicer: Type.Optional(Identification3Schema),
    Invoicee: Type.Optional(Identification4Schema),
    TaxRemittance: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Provides remittance information about a payment made for tax-related purposes.',
      }),
    ),
    AdditionalRemittanceInformation: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 140 }), {
        maxItems: 3,
        description:
          'Additional information, in free text form, to complement the structured remittance information.',
      }),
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
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      }),
    ),
    Authority: Type.Optional(OBRegulatoryAuthority2Schema),
    Details: Type.Optional(Type.Array(OBStructuredRegulatoryReporting3Schema)),
  },
  {
    ref: 'OBRegulatoryReporting1',
    description: 'Information needed due to regulatory and statutory requirements',
  },
)

export type OBRegulatoryReporting1 = Static<typeof OBRegulatoryReporting1Schema>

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
            'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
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
    PaymentPurposeCode: Type.Optional(ExternalPurpose1CodeSchema),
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

export const OBSCASupportData1Schema = Type.Object(
  {
    RequestedSCAExemptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BillPayment'),
          Type.Literal('ContactlessTravel'),
          Type.Literal('EcommerceGoods'),
          Type.Literal('EcommerceServices'),
          Type.Literal('Kiosk'),
          Type.Literal('Parking'),
          Type.Literal('PartyToParty'),
        ],
        {
          description:
            'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        },
      ),
    ),
    AppliedAuthenticationApproach: Type.Optional(
      Type.Union([Type.Literal('CA'), Type.Literal('SCA')], {
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      }),
    ),
    ReferencePaymentOrderId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      }),
    ),
  },
  {
    ref: 'OBSCASupportData1',
    description: 'Supporting Data provided by TPP, when requesting SCA Exemption.',
  },
)

export type OBSCASupportData1 = Static<typeof OBSCASupportData1Schema>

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
          'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
      }),
    ),
  },
  { ref: 'OBStatusReason' },
)

export type OBStatusReason = Static<typeof OBStatusReasonSchema>

export const OBSupplementaryData1Schema = Type.Object(
  {},
  {
    ref: 'OBSupplementaryData1',
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export type OBSupplementaryData1 = Static<typeof OBSupplementaryData1Schema>

export const OBWriteDomestic2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomestic2', additionalProperties: false },
)

export type OBWriteDomestic2 = Static<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union(
                [Type.Literal('Any'), Type.Literal('Single'), Type.Literal('Multiple')],
                {
                  description:
                    'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticConsent4', additionalProperties: false },
)

export type OBWriteDomesticConsent4 = Static<typeof OBWriteDomesticConsent4Schema>

export const OBInternalConsentStatus2CodeSchema = Type.Union(
  [Type.Literal('AWAU'), Type.Literal('RJCT'), Type.Literal('AUTH'), Type.Literal('COND')],
  {
    ref: 'OBInternalConsentStatus2Code',
    description:
      'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBInternalConsentStatus2Code = Static<typeof OBInternalConsentStatus2CodeSchema>

export const OBWriteDomesticConsentResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union(
                [Type.Literal('Any'), Type.Literal('Single'), Type.Literal('Multiple')],
                {
                  description:
                    'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticConsentResponse5', additionalProperties: false },
)

export type OBWriteDomesticConsentResponse5 = Static<typeof OBWriteDomesticConsentResponse5Schema>

export const ExternalPaymentTransactionStatus3CodeSchema = Type.Union(
  [
    Type.Literal('RCVD'),
    Type.Literal('PDNG'),
    Type.Literal('ACTC'),
    Type.Literal('PATC'),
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
    ref: 'ExternalPaymentTransactionStatus3Code',
    description:
      'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  },
)

export type ExternalPaymentTransactionStatus3Code = Static<
  typeof ExternalPaymentTransactionStatus3CodeSchema
>

export const OBWriteDomesticResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        DomesticPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                {
                  description:
                    'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticResponse5', additionalProperties: false },
)

export type OBWriteDomesticResponse5 = Static<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticScheduled2', additionalProperties: false },
)

export type OBWriteDomesticScheduled2 = Static<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Permission: Type.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union(
                [Type.Literal('Any'), Type.Literal('Single'), Type.Literal('Multiple')],
                {
                  description:
                    'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticScheduledConsent4', additionalProperties: false },
)

export type OBWriteDomesticScheduledConsent4 = Static<typeof OBWriteDomesticScheduledConsent4Schema>

export const OBWriteDomesticScheduledConsentResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        Permission: Type.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union(
                [Type.Literal('Any'), Type.Literal('Single'), Type.Literal('Multiple')],
                {
                  description:
                    'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticScheduledConsentResponse5', additionalProperties: false },
)

export type OBWriteDomesticScheduledConsentResponse5 = Static<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus2CodeSchema = Type.Union(
  [
    Type.Literal('CANC'),
    Type.Literal('RCVD'),
    Type.Literal('PDNG'),
    Type.Literal('ACTC'),
    Type.Literal('PATC'),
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
    ref: 'ExternalPaymentTransactionStatus2Code',
    description:
      'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  },
)

export type ExternalPaymentTransactionStatus2Code = Static<
  typeof ExternalPaymentTransactionStatus2CodeSchema
>

export const OBWriteDomesticScheduledResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        DomesticScheduledPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress7Schema),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticScheduledResponse5', additionalProperties: false },
)

export type OBWriteDomesticScheduledResponse5 = Static<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticStandingOrder3', additionalProperties: false },
)

export type OBWriteDomesticStandingOrder3 = Static<typeof OBWriteDomesticStandingOrder3Schema>

export const OBWriteDomesticStandingOrderConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Permission: Type.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union(
                [Type.Literal('Any'), Type.Literal('Single'), Type.Literal('Multiple')],
                {
                  description:
                    'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                },
              ),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticStandingOrderConsent5', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderConsent5 = Static<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        Permission: Type.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description:
              'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticStandingOrderConsentResponse6', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderConsentResponse6 = Static<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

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

export const OBWriteDomesticStandingOrderResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        DomesticStandingOrderId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticStandingOrderResponse6', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderResponse6 = Static<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'OBWriteFile2', additionalProperties: false },
)

export type OBWriteFile2 = Static<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Initiation: Type.Object(
          {
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'OBWriteFileConsent3', additionalProperties: false },
)

export type OBWriteFileConsent3 = Static<typeof OBWriteFileConsent3Schema>

export const OBInternalConsentStatus3CodeSchema = Type.Union(
  [
    Type.Literal('AWAU'),
    Type.Literal('AWUP'),
    Type.Literal('RJCT'),
    Type.Literal('AUTH'),
    Type.Literal('COND'),
  ],
  {
    ref: 'OBInternalConsentStatus3Code',
    description: 'Specifies the status of consent resource in code form.',
  },
)

export type OBInternalConsentStatus3Code = Static<typeof OBInternalConsentStatus3CodeSchema>

export const OBWriteFileConsentResponse4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus3CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFileConsentResponse4', additionalProperties: false },
)

export type OBWriteFileConsentResponse4 = Static<typeof OBWriteFileConsentResponse4Schema>

export const ExternalPaymentTransactionStatus4CodeSchema = Type.Union(
  [Type.Literal('PDNG'), Type.Literal('INFA'), Type.Literal('INCO')],
  {
    ref: 'ExternalPaymentTransactionStatus4Code',
    description:
      'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
  },
)

export type ExternalPaymentTransactionStatus4Code = Static<
  typeof ExternalPaymentTransactionStatus4CodeSchema
>

export const OBWriteFileResponse3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        FilePaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus4CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFileResponse3', additionalProperties: false },
)

export type OBWriteFileResponse3 = Static<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = Type.Object(
  {
    Data: Type.Object(
      {
        FundsAvailableResult: Type.Optional(
          Type.Object(
            {
              FundsAvailableDateTime: Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
              FundsAvailable: Type.Boolean({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
            },
            { additionalProperties: false, description: 'Result of a funds availability check.' },
          ),
        ),
        SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFundsConfirmationResponse1', additionalProperties: false },
)

export type OBWriteFundsConfirmationResponse1 = Static<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternational3', additionalProperties: false },
)

export type OBWriteInternational3 = Static<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalConsent5', additionalProperties: false },
)

export type OBWriteInternationalConsent5 = Static<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalConsentResponse6', additionalProperties: false },
)

export type OBWriteInternationalConsentResponse6 = Static<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        InternationalPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalResponse5', additionalProperties: false },
)

export type OBWriteInternationalResponse5 = Static<typeof OBWriteInternationalResponse5Schema>

export const OBWriteInternationalScheduled3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  LEI: Type.Optional(LEISchema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalScheduled3', additionalProperties: false },
)

export type OBWriteInternationalScheduled3 = Static<typeof OBWriteInternationalScheduled3Schema>

export const OBWriteInternationalScheduledConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  LEI: Type.Optional(LEISchema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalScheduledConsent5', additionalProperties: false },
)

export type OBWriteInternationalScheduledConsent5 = Static<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  LEI: Type.Optional(LEISchema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalScheduledConsentResponse6', additionalProperties: false },
)

export type OBWriteInternationalScheduledConsentResponse6 = Static<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        InternationalScheduledPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(Identification1Schema),
                  LEI: Type.Optional(LEISchema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalScheduledResponse6', additionalProperties: false },
)

export type OBWriteInternationalScheduledResponse6 = Static<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalStandingOrder4', additionalProperties: false },
)

export type OBWriteInternationalStandingOrder4 = Static<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalStandingOrderConsent6', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderConsent6 = Static<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalStandingOrderConsentResponse7', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderConsentResponse7 = Static<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = Type.Object(
  {
    Data: Type.Object(
      {
        InternationalStandingOrderId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: Type.Optional(Type.Array(OBStatusReasonSchema)),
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
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        Initiation: Type.Object(
          {
            RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: Type.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                  Proxy: Type.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  SchemeName: Type.Optional(
                    OBInternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  LEI: Type.Optional(LEISchema),
                  PostalAddress: Type.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                Proxy: Type.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: Type.Optional(
              Type.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              Status: Type.Union(
                [Type.Literal('AUTH'), Type.Literal('AWAF'), Type.Literal('RJCT')],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalStandingOrderResponse7', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderResponse7 = Static<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetails1Schema = Type.Object(
  {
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
      Type.Object(
        {
          LocalInstrument: Type.Optional(OBInternalLocalInstrument1CodeSchema),
          Status: ExternalPaymentTransactionStatus1CodeSchema,
          StatusReason: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 4,
              description:
                'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          ),
          StatusReasonDescription: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 256,
              description:
                'Reason provided for the status of a transfer. For a full list of values see the code name entries for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
            }),
          ),
        },
        { description: 'Payment status details as per underlying Payment Rail.' },
      ),
    ),
  },
  { ref: 'OBWritePaymentDetails1' },
)

export type OBWritePaymentDetails1 = Static<typeof OBWritePaymentDetails1Schema>

export const OBWritePaymentDetailsResponse1Schema = Type.Object(
  {
    Data: Type.Object(
      { PaymentStatus: Type.Optional(Type.Array(OBWritePaymentDetails1Schema)) },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWritePaymentDetailsResponse1' },
)

export type OBWritePaymentDetailsResponse1 = Static<typeof OBWritePaymentDetailsResponse1Schema>

export const TimeSchema = Type.String({
  ref: 'Time',
  format: 'time',
  description:
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
})

export type Time = Static<typeof TimeSchema>

export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticScheduledPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticStandingOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilePaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InternationalPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InternationalScheduledPaymentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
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

export const _201DomesticPaymentConsentsCreatedResponse = {
  description: 'Domestic Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
  },
}
export const _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)) },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)) },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)) },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)) },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  description: 'File Payment Consents Read\n\nASPSP will specify all available content types.\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(FileSchema)) },
  },
}
export const _201FilePaymentsCreatedResponse = {
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  description: 'File Payments Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(FileSchema)) },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/jose+jwe': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
    },
  }
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/jose+jwe': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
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
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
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
