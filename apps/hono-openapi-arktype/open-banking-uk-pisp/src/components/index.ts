import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OBInternalAccountIdentification4CodeSchema = type('string')
  .describe(
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBInternalAccountIdentification4Code' })

export type OBInternalAccountIdentification4Code =
  typeof OBInternalAccountIdentification4CodeSchema.infer

export const Identification0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  )
  .configure({ ref: 'Identification_0' })

export type Identification0 = typeof Identification0Schema.infer

export const SecondaryIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  )
  .configure({ ref: 'SecondaryIdentification' })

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
})
  .describe(
    'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  )
  .configure({ ref: 'OBDomesticRefundAccount1' })

export type OBDomesticRefundAccount1 = typeof OBDomesticRefundAccount1Schema.infer

export const NumberOfPaymentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  )
  .configure({ ref: 'NumberOfPayments' })

export type NumberOfPayments = typeof NumberOfPaymentsSchema.infer

export const Frequency1Schema = type('string')
  .and(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .describe(
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  )
  .configure({ ref: 'Frequency_1' })

export type Frequency1 = typeof Frequency1Schema.infer

export const LEISchema = type('string')
  .and(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .describe(
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
  )
  .configure({ ref: 'LEI' })

export type LEI = typeof LEISchema.infer

export const OBAddressType2CodeSchema = type(
  "'BIZZ' | 'DLVY' | 'MLTO' | 'PBOX' | 'ADDR' | 'HOME' | 'CORR' | 'STAT'",
)
  .describe(
    'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  )
  .configure({ ref: 'OBAddressType2Code' })

export type OBAddressType2Code = typeof OBAddressType2CodeSchema.infer

export const DepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a division of a large organisation or building.')
  .configure({ ref: 'Department' })

export type Department = typeof DepartmentSchema.infer

export const SubDepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a sub-division of a large organisation or building.')
  .configure({ ref: 'SubDepartment' })

export type SubDepartment = typeof SubDepartmentSchema.infer

export const StreetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a street or thoroughfare.')
  .configure({ ref: 'StreetName' })

export type StreetName = typeof StreetNameSchema.infer

export const BuildingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the position of a building on a street.')
  .configure({ ref: 'BuildingNumber' })

export type BuildingNumber = typeof BuildingNumberSchema.infer

export const BuildingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a referenced building.')
  .configure({ ref: 'BuildingName' })

export type BuildingName = typeof BuildingNameSchema.infer

export const FloorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Number that identifies the level within a building')
  .configure({ ref: 'Floor' })

export type Floor = typeof FloorSchema.infer

export const UnitNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the unit of a specific address .')
  .configure({ ref: 'UnitNumber' })

export type UnitNumber = typeof UnitNumberSchema.infer

export const RoomSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Information that locates and identifies a room to form part of an address')
  .configure({ ref: 'Room' })

export type Room = typeof RoomSchema.infer

export const PostBoxSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  )
  .configure({ ref: 'PostBox' })

export type PostBox = typeof PostBoxSchema.infer

export const TownNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name of a built-up area, with defined boundaries, and a local government.')
  .configure({ ref: 'TownName' })

export type TownName = typeof TownNameSchema.infer

export const DistrictNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Number that of the regional area, known as a district, which forms part of an address')
  .configure({ ref: 'DistrictName' })

export type DistrictName = typeof DistrictNameSchema.infer

export const CareOfSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe(
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  )
  .configure({ ref: 'CareOf' })

export type CareOf = typeof CareOfSchema.infer

export const PostCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  )
  .configure({ ref: 'PostCode' })

export type PostCode = typeof PostCodeSchema.infer

export const CountrySubDivisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identifies a subdivision of a country such as state, region, county.')
  .configure({ ref: 'CountrySubDivision' })

export type CountrySubDivision = typeof CountrySubDivisionSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2,2}$/)
  .describe('Nation with its own government.')
  .configure({ ref: 'CountryCode' })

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
})
  .describe(
    'Information that locates and identifies a specific address, as defined by postal services.',
  )
  .configure({ ref: 'OBPostalAddress7' })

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
})
  .describe('Ultimate party to which an amount of money is due.')
  .configure({ ref: 'OBUltimateCreditor1' })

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
})
  .describe('Ultimate party that owes an amount of money to the (ultimate) creditor.')
  .configure({ ref: 'OBUltimateDebtor1' })

export type OBUltimateDebtor1 = typeof OBUltimateDebtor1Schema.infer

export const OBFrequency6CodeSchema = type
  .enumerated(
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
  )
  .describe(
    'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBFrequency6Code' })

export type OBFrequency6Code = typeof OBFrequency6CodeSchema.infer

export const PointInTimeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
  .describe(
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
  )
  .configure({ ref: 'PointInTime' })

export type PointInTime = typeof PointInTimeSchema.infer

export const OBFrequency6Schema = type({
  Type: type(OBFrequency6CodeSchema).or(Frequency1Schema),
  'CountPerPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
  ),
  'PointInTime?': PointInTimeSchema,
})
  .describe('Regularity with which credit transfer instructions are to be created and processed')
  .configure({ ref: 'OBFrequency6' })

export type OBFrequency6 = typeof OBFrequency6Schema.infer

export const ActiveOrHistoricCurrencyCodeSchema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  )
  .configure({ ref: 'ActiveOrHistoricCurrencyCode' })

export type ActiveOrHistoricCurrencyCode = typeof ActiveOrHistoricCurrencyCodeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
  .describe(
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
  )
  .configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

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
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'ExternalCategoryPurpose1Code' })

export type ExternalCategoryPurpose1Code = typeof ExternalCategoryPurpose1CodeSchema.infer

export const FileSchema = type({ '+': 'reject' }).configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  )
  .configure({ ref: 'ISODateTime' })

export type ISODateTime = typeof ISODateTimeSchema.infer

export const Identification1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
  )
  .configure({ ref: 'Identification_1' })

export type Identification1 = typeof Identification1Schema.infer

export const Identification3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
  )
  .configure({ ref: 'Identification_3' })

export type Identification3 = typeof Identification3Schema.infer

export const Identification4Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
  )
  .configure({ ref: 'Identification_4' })

export type Identification4 = typeof Identification4Schema.infer

export const LinksSchema = type({
  Self: 'string.url',
  'First?': 'string.url',
  'Prev?': 'string.url',
  'Next?': 'string.url',
  'Last?': 'string.url',
  '+': 'reject',
})
  .describe('Links relevant to the payload')
  .configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'TotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'FirstAvailableDateTime?': ISODateTimeSchema,
  'LastAvailableDateTime?': ISODateTimeSchema,
  '+': 'reject',
})
  .describe('Meta Data relevant to the payload')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name by which an agent is known and which is usually used to identify that agent.')
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const OBActiveCurrencyAndAmountSimpleTypeSchema = type('string')
  .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .describe(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  )
  .configure({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType =
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema.infer

export const OBActiveOrHistoricCurrencyAndAmountSchema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
  '+': 'reject',
})
  .describe('Amount of money associated with the charge type.')
  .configure({ ref: 'OBActiveOrHistoricCurrencyAndAmount' })

export type OBActiveOrHistoricCurrencyAndAmount =
  typeof OBActiveOrHistoricCurrencyAndAmountSchema.infer

export const OBAddressTypeCodeSchema = type(
  "'Business' | 'Correspondence' | 'DeliveryTo' | 'MailTo' | 'POBox' | 'Postal' | 'Residential' | 'Statement'",
)
  .describe('Identifies the nature of the postal address.')
  .configure({ ref: 'OBAddressTypeCode' })

export type OBAddressTypeCode = typeof OBAddressTypeCodeSchema.infer

export const OBInternalFinancialInstitutionIdentification4CodeSchema = type('string')
  .describe('Name of the identification scheme, in a coded form as published in an external list.')
  .configure({ ref: 'OBInternalFinancialInstitutionIdentification4Code' })

export type OBInternalFinancialInstitutionIdentification4Code =
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema.infer

export const OBBranchAndFinancialInstitutionIdentification60Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': Identification1Schema,
  'Name?': NameSchema,
  'PostalAddress?': OBPostalAddress7Schema,
  'LEI?': LEISchema,
})
  .describe(
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  )
  .configure({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' })

export type OBBranchAndFinancialInstitutionIdentification60 =
  typeof OBBranchAndFinancialInstitutionIdentification60Schema.infer

export const OBInternalChargeBearerType1CodeSchema = type(
  "'BorneByCreditor' | 'BorneByDebtor' | 'FollowingServiceLevel' | 'Shared'",
)
  .describe(
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBInternalChargeBearerType1Code' })

export type OBInternalChargeBearerType1Code = typeof OBInternalChargeBearerType1CodeSchema.infer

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
  .configure({ ref: 'ExternalProxyAccountType1Code' })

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
})
  .describe('Specifies an alternate assumed name for the identification of the account.')
  .configure({ ref: 'OBProxy1' })

export type OBProxy1 = typeof OBProxy1Schema.infer

export const OBCashAccountCreditor3Schema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  Name: type('string').describe(
    'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  ),
  'SecondaryIdentification?': type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    ),
  'LEI?': LEISchema,
  'Proxy?': OBProxy1Schema,
}).configure({ ref: 'OBCashAccountCreditor3' })

export type OBCashAccountCreditor3 = typeof OBCashAccountCreditor3Schema.infer

export const OBCashAccountDebtor4Schema = type({
  'SchemeName?': type('string').describe(
    '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
  ),
  'Identification?': type('string').describe(
    '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
  ),
  'Name?': type('string').describe(
    '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  ),
  'SecondaryIdentification?': type('string').describe(
    '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
  ),
  'LEI?': LEISchema,
})
  .describe(
    '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  )
  .configure({ ref: 'OBCashAccountDebtor4' })

export type OBCashAccountDebtor4 = typeof OBCashAccountDebtor4Schema.infer

export const OBExternalMandateClassification1CodeSchema = type(
  "'FIXE' | 'USGB' | 'VARI'",
).configure({ ref: 'OBExternalMandateClassification1Code' })

export type OBExternalMandateClassification1Code =
  typeof OBExternalMandateClassification1CodeSchema.infer

export const OBExternalStatusReason1CodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe(
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBExternalStatusReason1Code' })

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
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'OBError1' })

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
})
  .describe(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  )
  .configure({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = typeof OBErrorResponse1Schema.infer

export const ExternalCreditorReferenceType1CodeSchema = type(
  "'DISP' | 'FXDR' | 'PUOR' | 'RPIN' | 'RADM' | 'SCOR'",
)
  .describe(
    'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'ExternalCreditorReferenceType1Code' })

export type ExternalCreditorReferenceType1Code =
  typeof ExternalCreditorReferenceType1CodeSchema.infer

export const ExternalDocumentType1CodeSchema = type(
  "'CINV' | 'CNFA' | 'CONT' | 'CREN' | 'DEBN' | 'DISP' | 'DNFA' | 'HIRI' | 'INVS' | 'MSIN' | 'PROF' | 'PUOR' | 'QUOT' | 'SBIN' | 'SPRR' | 'TISH'",
)
  .describe(
    'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'ExternalDocumentType1Code' })

export type ExternalDocumentType1Code = typeof ExternalDocumentType1CodeSchema.infer

export const OBInternalExtendedAccountType1CodeSchema = type(
  "'Business' | 'BusinessSavingsAccount' | 'Charity' | 'Collection' | 'Corporate' | 'Ewallet' | 'Government' | 'Investment' | 'ISA' | 'JointPersonal' | 'Pension' | 'Personal' | 'PersonalSavingsAccount' | 'Premier' | 'Wealth'",
)
  .describe('Specifies the extended type of account.')
  .configure({ ref: 'OBInternalExtendedAccountType1Code' })

export type OBInternalExtendedAccountType1Code =
  typeof OBInternalExtendedAccountType1CodeSchema.infer

export const OBInternalLocalInstrument1CodeSchema = type('string')
  .describe(
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBInternalLocalInstrument1Code' })

export type OBInternalLocalInstrument1Code = typeof OBInternalLocalInstrument1CodeSchema.infer

export const OBInternalPaymentChargeType1CodeSchema = type('string')
  .describe(
    'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBInternalPaymentChargeType1Code' })

export type OBInternalPaymentChargeType1Code = typeof OBInternalPaymentChargeType1CodeSchema.infer

export const ExternalPurpose1CodeSchema = type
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
    'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'ExternalPurpose1Code' })

export type ExternalPurpose1Code = typeof ExternalPurpose1CodeSchema.infer

export const OBMandateRelatedInformation1Schema = type({
  'MandateIdentification?': Identification1Schema,
  'Classification?': OBExternalMandateClassification1CodeSchema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'FirstPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'RecurringPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
  'FinalPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Frequency: OBFrequency6Schema,
  'Reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
    ),
}).configure({ ref: 'OBMandateRelatedInformation1' })

export type OBMandateRelatedInformation1 = typeof OBMandateRelatedInformation1Schema.infer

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
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
}).configure({ ref: 'OBPaymentStatusReason' })

export type OBPaymentStatusReason = typeof OBPaymentStatusReasonSchema.infer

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
  'RelatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date associated with the referred document line.'),
  'LineDetails?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  )
    .array()
    .describe('Set of elements used to provide the content of the referred document line.'),
}).configure({ ref: 'OBReferredDocumentInformation' })

export type OBReferredDocumentInformation = typeof OBReferredDocumentInformationSchema.infer

export const OBRemittanceInformationStructuredSchema = type({
  'ReferredDocumentInformation?': type(OBReferredDocumentInformationSchema).array(),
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
  'Invoicer?': Identification3Schema,
  'Invoicee?': Identification4Schema,
  'TaxRemittance?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Provides remittance information about a payment made for tax-related purposes.'),
  'AdditionalRemittanceInformation?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    ).array(),
  )
    .and(type('unknown[] <= 3'))
    .describe(
      'Additional information, in free text form, to complement the structured remittance information.',
    ),
}).configure({ ref: 'OBRemittanceInformationStructured' })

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
})
  .describe(
    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  )
  .configure({ ref: 'OBRemittanceInformation2' })

export type OBRemittanceInformation2 = typeof OBRemittanceInformation2Schema.infer

export const OBRegulatoryAuthority2Schema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Name of the entity requiring the regulatory reporting information.'),
  'CountryCode?': CountryCodeSchema,
})
  .describe('Entity requiring the regulatory reporting information. ')
  .configure({ ref: 'OBRegulatoryAuthority2' })

export type OBRegulatoryAuthority2 = typeof OBRegulatoryAuthority2Schema.infer

export const OBStructuredRegulatoryReporting3Schema = type({
  'Type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Specifies the type of the information supplied in the regulatory reporting details'),
  'Date?': ISODateTimeSchema,
  'Country?': CountryCodeSchema,
  'Amount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  'Information?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .array()
    .describe('Additional details that cater for specific domestic regulatory requirements. '),
})
  .describe('Set of elements used to provide details on the regulatory reporting information.')
  .configure({ ref: 'OBStructuredRegulatoryReporting3' })

export type OBStructuredRegulatoryReporting3 = typeof OBStructuredRegulatoryReporting3Schema.infer

export const OBRegulatoryReporting1Schema = type({
  'DebitCreditReportingIndicator?': type("'CRED' | 'DEBT' | 'BOTH'").describe(
    'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'Authority?': OBRegulatoryAuthority2Schema,
  'Details?': type(OBStructuredRegulatoryReporting3Schema).array(),
})
  .describe('Information needed due to regulatory and statutory requirements')
  .configure({ ref: 'OBRegulatoryReporting1' })

export type OBRegulatoryReporting1 = typeof OBRegulatoryReporting1Schema.infer

export const OBRisk1Schema = type({
  'PaymentContextCode?': type(
    "'BillingGoodsAndServicesInAdvance' | 'BillingGoodsAndServicesInArrears' | 'EcommerceMerchantInitiatedPayment' | 'FaceToFacePointOfSale' | 'TransferToSelf' | 'TransferToThirdParty' | 'BillPayment' | 'EcommerceGoods' | 'EcommerceServices' | 'PartyToParty' | 'PispPayee' | 'Other'",
  ).describe(
    'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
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
  'PaymentPurposeCode?': ExternalPurpose1CodeSchema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'BeneficiaryAccountType?': OBInternalExtendedAccountType1CodeSchema,
  'DeliveryAddress?': OBPostalAddress7Schema,
  '+': 'reject',
})
  .describe(
    'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  )
  .configure({ ref: 'OBRisk1' })

export type OBRisk1 = typeof OBRisk1Schema.infer

export const OBSCASupportData1Schema = type({
  'RequestedSCAExemptionType?': type(
    "'BillPayment' | 'ContactlessTravel' | 'EcommerceGoods' | 'EcommerceServices' | 'Kiosk' | 'Parking' | 'PartyToParty'",
  ).describe(
    'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'AppliedAuthenticationApproach?': type("'CA' | 'SCA'").describe(
    'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'ReferencePaymentOrderId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
    ),
})
  .describe('Supporting Data provided by TPP, when requesting SCA Exemption.')
  .configure({ ref: 'OBSCASupportData1' })

export type OBSCASupportData1 = typeof OBSCASupportData1Schema.infer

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
      'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
    ),
}).configure({ ref: 'OBStatusReason' })

export type OBStatusReason = typeof OBStatusReasonSchema.infer

export const OBSupplementaryData1Schema = type({ '+': 'delete' })
  .describe(
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
  )
  .configure({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = typeof OBSupplementaryData1Schema.infer

export const OBWriteDomestic2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomestic2' })

export type OBWriteDomestic2 = typeof OBWriteDomestic2Schema.infer

export const OBWriteDomesticConsent4Schema = type({
  Data: type({
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single' | 'Multiple'").describe(
        'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticConsent4' })

export type OBWriteDomesticConsent4 = typeof OBWriteDomesticConsent4Schema.infer

export const OBInternalConsentStatus2CodeSchema = type("'AWAU' | 'RJCT' | 'AUTH' | 'COND'")
  .describe(
    'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )
  .configure({ ref: 'OBInternalConsentStatus2Code' })

export type OBInternalConsentStatus2Code = typeof OBInternalConsentStatus2CodeSchema.infer

export const OBWriteDomesticConsentResponse5Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single' | 'Multiple'").describe(
        'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticConsentResponse5' })

export type OBWriteDomesticConsentResponse5 = typeof OBWriteDomesticConsentResponse5Schema.infer

export const ExternalPaymentTransactionStatus3CodeSchema = type(
  "'RCVD' | 'PDNG' | 'ACTC' | 'PATC' | 'ACCP' | 'ACFC' | 'ACSP' | 'ACWC' | 'ACSC' | 'BLCK' | 'ACCC' | 'ACWP' | 'RJCT'",
)
  .describe(
    'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  )
  .configure({ ref: 'ExternalPaymentTransactionStatus3Code' })

export type ExternalPaymentTransactionStatus3Code =
  typeof ExternalPaymentTransactionStatus3CodeSchema.infer

export const OBWriteDomesticResponse5Schema = type({
  Data: type({
    DomesticPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus3CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticResponse5' })

export type OBWriteDomesticResponse5 = typeof OBWriteDomesticResponse5Schema.infer

export const OBWriteDomesticScheduled2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduled2' })

export type OBWriteDomesticScheduled2 = typeof OBWriteDomesticScheduled2Schema.infer

export const OBWriteDomesticScheduledConsent4Schema = type({
  Data: type({
    Permission: type("'Create'").describe(
      'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single' | 'Multiple'").describe(
        'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledConsent4' })

export type OBWriteDomesticScheduledConsent4 = typeof OBWriteDomesticScheduledConsent4Schema.infer

export const OBWriteDomesticScheduledConsentResponse5Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    Permission: type("'Create'").describe(
      'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single' | 'Multiple'").describe(
        'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledConsentResponse5' })

export type OBWriteDomesticScheduledConsentResponse5 =
  typeof OBWriteDomesticScheduledConsentResponse5Schema.infer

export const ExternalPaymentTransactionStatus2CodeSchema = type(
  "'CANC' | 'RCVD' | 'PDNG' | 'ACTC' | 'PATC' | 'ACCP' | 'ACFC' | 'ACSP' | 'ACWC' | 'ACSC' | 'BLCK' | 'ACCC' | 'ACWP' | 'RJCT'",
)
  .describe(
    'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  )
  .configure({ ref: 'ExternalPaymentTransactionStatus2Code' })

export type ExternalPaymentTransactionStatus2Code =
  typeof ExternalPaymentTransactionStatus2CodeSchema.infer

export const OBWriteDomesticScheduledResponse5Schema = type({
  Data: type({
    DomesticScheduledPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus2CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress7Schema,
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledResponse5' })

export type OBWriteDomesticScheduledResponse5 = typeof OBWriteDomesticScheduledResponse5Schema.infer

export const OBWriteDomesticStandingOrder3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrder3' })

export type OBWriteDomesticStandingOrder3 = typeof OBWriteDomesticStandingOrder3Schema.infer

export const OBWriteDomesticStandingOrderConsent5Schema = type({
  Data: type({
    Permission: type("'Create'").describe(
      'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single' | 'Multiple'").describe(
        'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderConsent5' })

export type OBWriteDomesticStandingOrderConsent5 =
  typeof OBWriteDomesticStandingOrderConsent5Schema.infer

export const OBWriteDomesticStandingOrderConsentResponse6Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    Permission: type("'Create'").describe(
      'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderConsentResponse6' })

export type OBWriteDomesticStandingOrderConsentResponse6 =
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema.infer

export const ExternalPaymentTransactionStatus1CodeSchema = type(
  "'CANC' | 'RCVD' | 'ACTC' | 'PATC' | 'PDNG' | 'RJCT' | 'INFA' | 'INCO' | 'ACCP' | 'ACFC' | 'ACSP' | 'ACWC' | 'ACSC' | 'BLCK' | 'ACCC' | 'ACWP'",
)
  .describe(
    'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  )
  .configure({ ref: 'ExternalPaymentTransactionStatus1Code' })

export type ExternalPaymentTransactionStatus1Code =
  typeof ExternalPaymentTransactionStatus1CodeSchema.infer

export const OBWriteDomesticStandingOrderResponse6Schema = type({
  Data: type({
    DomesticStandingOrderId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus1CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderResponse6' })

export type OBWriteDomesticStandingOrderResponse6 =
  typeof OBWriteDomesticStandingOrderResponse6Schema.infer

export const OBWriteFile2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      FileType: type('string').describe('Specifies the payment file type.'),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'OBWriteFile2' })

export type OBWriteFile2 = typeof OBWriteFile2Schema.infer

export const OBWriteFileConsent3Schema = type({
  Data: type({
    Initiation: type({
      FileType: type('string').describe('Specifies the payment file type.'),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'OBWriteFileConsent3' })

export type OBWriteFileConsent3 = typeof OBWriteFileConsent3Schema.infer

export const OBInternalConsentStatus3CodeSchema = type("'AWAU' | 'AWUP' | 'RJCT' | 'AUTH' | 'COND'")
  .describe('Specifies the status of consent resource in code form.')
  .configure({ ref: 'OBInternalConsentStatus3Code' })

export type OBInternalConsentStatus3Code = typeof OBInternalConsentStatus3CodeSchema.infer

export const OBWriteFileConsentResponse4Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus3CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      FileType: type('string').describe('Specifies the payment file type.'),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFileConsentResponse4' })

export type OBWriteFileConsentResponse4 = typeof OBWriteFileConsentResponse4Schema.infer

export const ExternalPaymentTransactionStatus4CodeSchema = type("'PDNG' | 'INFA' | 'INCO'")
  .describe(
    'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
  )
  .configure({ ref: 'ExternalPaymentTransactionStatus4Code' })

export type ExternalPaymentTransactionStatus4Code =
  typeof ExternalPaymentTransactionStatus4CodeSchema.infer

export const OBWriteFileResponse3Schema = type({
  Data: type({
    FilePaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus4CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      FileType: type('string').describe('Specifies the payment file type.'),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFileResponse3' })

export type OBWriteFileResponse3 = typeof OBWriteFileResponse3Schema.infer

export const OBWriteFundsConfirmationResponse1Schema = type({
  Data: type({
    'FundsAvailableResult?': type({
      FundsAvailableDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FundsAvailable: type('boolean').describe(
        'Flag to indicate the availability of funds given the Amount in the consent request.',
      ),
      '+': 'reject',
    }).describe('Result of a funds availability check.'),
    'SupplementaryData?': OBSupplementaryData1Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFundsConfirmationResponse1' })

export type OBWriteFundsConfirmationResponse1 = typeof OBWriteFundsConfirmationResponse1Schema.infer

export const OBWriteInternational3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternational3' })

export type OBWriteInternational3 = typeof OBWriteInternational3Schema.infer

export const OBWriteInternationalConsent5Schema = type({
  Data: type({
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalConsent5' })

export type OBWriteInternationalConsent5 = typeof OBWriteInternationalConsent5Schema.infer

export const OBWriteInternationalConsentResponse6Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    'ExchangeRateInformation?': type({
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalConsentResponse6' })

export type OBWriteInternationalConsentResponse6 =
  typeof OBWriteInternationalConsentResponse6Schema.infer

export const OBWriteInternationalResponse5Schema = type({
  Data: type({
    InternationalPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus3CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    'ExchangeRateInformation?': type({
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalResponse5' })

export type OBWriteInternationalResponse5 = typeof OBWriteInternationalResponse5Schema.infer

export const OBWriteInternationalScheduled3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'LEI?': LEISchema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduled3' })

export type OBWriteInternationalScheduled3 = typeof OBWriteInternationalScheduled3Schema.infer

export const OBWriteInternationalScheduledConsent5Schema = type({
  Data: type({
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'LEI?': LEISchema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledConsent5' })

export type OBWriteInternationalScheduledConsent5 =
  typeof OBWriteInternationalScheduledConsent5Schema.infer

export const OBWriteInternationalScheduledConsentResponse6Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    'ExchangeRateInformation?': type({
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'LEI?': LEISchema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledConsentResponse6' })

export type OBWriteInternationalScheduledConsentResponse6 =
  typeof OBWriteInternationalScheduledConsentResponse6Schema.infer

export const OBWriteInternationalScheduledResponse6Schema = type({
  Data: type({
    InternationalScheduledPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus2CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    'ExchangeRateInformation?': type({
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    Initiation: type({
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'LocalInstrument?': OBInternalLocalInstrument1CodeSchema,
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'ExchangeRateInformation?': type({
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': Identification1Schema,
        'LEI?': LEISchema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledResponse6' })

export type OBWriteInternationalScheduledResponse6 =
  typeof OBWriteInternationalScheduledResponse6Schema.infer

export const OBWriteInternationalStandingOrder4Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrder4' })

export type OBWriteInternationalStandingOrder4 =
  typeof OBWriteInternationalStandingOrder4Schema.infer

export const OBWriteInternationalStandingOrderConsent6Schema = type({
  Data: type({
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderConsent6' })

export type OBWriteInternationalStandingOrderConsent6 =
  typeof OBWriteInternationalStandingOrderConsent6Schema.infer

export const OBWriteInternationalStandingOrderConsentResponse7Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array(),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'SCASupportData?': OBSCASupportData1Schema,
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderConsentResponse7' })

export type OBWriteInternationalStandingOrderConsentResponse7 =
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema.infer

export const OBWriteInternationalStandingOrderResponse7Schema = type({
  Data: type({
    InternationalStandingOrderId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
      ),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: ExternalPaymentTransactionStatus1CodeSchema,
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'StatusReason?': type(OBStatusReasonSchema).array(),
    'Refund?': OBDomesticRefundAccount1Schema,
    'Charges?': type(
      type({
        ChargeBearer: OBInternalChargeBearerType1CodeSchema,
        Type: OBInternalPaymentChargeType1CodeSchema,
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    Initiation: type({
      'RemittanceInformation?': OBRemittanceInformation2Schema,
      'NumberOfPayments?': NumberOfPaymentsSchema,
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'ChargeBearer?': OBInternalChargeBearerType1CodeSchema,
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DestinationCountryCode?': type('string')
        .and(/^[A-Z]{2,2}$/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'DebtorAccount?': type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      'CreditorAgent?': type({
        'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'LEI?': LEISchema,
        'PostalAddress?': OBPostalAddress7Schema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CreditorAccount: type({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        'Proxy?': OBProxy1Schema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'UltimateCreditor?': OBUltimateCreditor1Schema,
      'UltimateDebtor?': OBUltimateDebtor1Schema,
      'RegulatoryReporting?': type(type(OBRegulatoryReporting1Schema).array()).and(
        type('unknown[] <= 10'),
      ),
      MandateRelatedInformation: OBMandateRelatedInformation1Schema,
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    'MultiAuthorisation?': type({
      Status: type("'AUTH' | 'AWAF' | 'RJCT'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Debtor?': OBCashAccountDebtor4Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderResponse7' })

export type OBWriteInternationalStandingOrderResponse7 =
  typeof OBWriteInternationalStandingOrderResponse7Schema.infer

export const OBWritePaymentDetails1Schema = type({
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
    'StatusReason?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
      .describe(
        'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
    'StatusReasonDescription?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe(
        'Reason provided for the status of a transfer. For a full list of values see the code name entries for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
      ),
  }).describe('Payment status details as per underlying Payment Rail.'),
}).configure({ ref: 'OBWritePaymentDetails1' })

export type OBWritePaymentDetails1 = typeof OBWritePaymentDetails1Schema.infer

export const OBWritePaymentDetailsResponse1Schema = type({
  Data: type({ 'PaymentStatus?': type(OBWritePaymentDetails1Schema).array(), '+': 'reject' }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
}).configure({ ref: 'OBWritePaymentDetailsResponse1' })

export type OBWritePaymentDetailsResponse1 = typeof OBWritePaymentDetailsResponse1Schema.infer

export const TimeSchema = type(
  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
)
  .describe(
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
  )
  .configure({ ref: 'Time' })

export type Time = typeof TimeSchema.infer

export const ConsentIdParamsSchema = resolver(type('string'))
export const DomesticPaymentIdParamsSchema = resolver(type('string'))
export const DomesticScheduledPaymentIdParamsSchema = resolver(type('string'))
export const DomesticStandingOrderIdParamsSchema = resolver(type('string'))
export const FilePaymentIdParamsSchema = resolver(type('string'))
export const InternationalPaymentIdParamsSchema = resolver(type('string'))
export const InternationalScheduledPaymentIdParamsSchema = resolver(type('string'))
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(type('string'))
export const AuthorizationParamsSchema = resolver(type('string'))
export const XCustomerUserAgentParamsSchema = resolver(type('string'))
export const XFapiCustomerIpAddressParamsSchema = resolver(type('string'))
export const XFapiAuthDateParamsSchema = resolver(
  type('string').and(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiInteractionIdParamsSchema = resolver(type('string'))
export const XIdempotencyKeyParamsSchema = resolver(
  type('string')
    .and(/^(?!\s)(.*)(\S)$/)
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
)
export const XJwsSignatureParamsSchema = resolver(type('string'))
export const XClientIdParamsSchema = resolver(type('string'))

export const RateLimitPolicyHeaderSchema = resolver(type('string'))
export const RateLimitHeaderSchema = resolver(type('string'))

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
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
  },
}
export const _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticResponse5Schema) },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticResponse5Schema) },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledResponse5Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledResponse5Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema) },
    'application/jose+jwe': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema) },
    'application/jose+jwe': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFileConsentResponse4Schema) },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFileConsentResponse4Schema) },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  description: 'File Payment Consents Read\n\nASPSP will specify all available content types.\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/jose+jwe': { schema: resolver(FileSchema) },
  },
}
export const _201FilePaymentsCreatedResponse = {
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFileResponse3Schema) },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFileResponse3Schema) },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  description: 'File Payments Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/jose+jwe': { schema: resolver(FileSchema) },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalResponse5Schema) },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalResponse5Schema) },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema) },
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema) },
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: resolver(type('string')),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(type('string')),
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    },
  }
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderResponse7Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderResponse7Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/jose+jwe': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        required: true,
        schema: resolver(type('string')),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(type('string')),
      },
      'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
      RateLimit: { $ref: '#/components/headers/RateLimit' },
    },
    content: {
      'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    },
  }
export const _400ErrorResponse = {
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(type('string')),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(type('string')),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(type('number.integer')),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(type('string')),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
