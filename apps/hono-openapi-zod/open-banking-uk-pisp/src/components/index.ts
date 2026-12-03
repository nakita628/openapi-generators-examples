import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OBInternalAccountIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalAccountIdentification4Code' })

export type OBInternalAccountIdentification4Code = z.infer<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  })
  .meta({ ref: 'Identification_0' })

export type Identification0 = z.infer<typeof Identification0Schema>

export const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .meta({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  })
  .meta({ ref: 'SecondaryIdentification' })

export type SecondaryIdentification = z.infer<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = z
  .strictObject({
    Account: z
      .strictObject({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: z
          .string()
          .min(1)
          .max(350)
          .meta({
            description:
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          }),
        SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
      })
      .meta({ description: 'Provides the details to identify an account.' }),
  })
  .meta({
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  })
  .meta({ ref: 'OBDomesticRefundAccount1' })

export type OBDomesticRefundAccount1 = z.infer<typeof OBDomesticRefundAccount1Schema>

export const NumberOfPaymentsSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  })
  .meta({ ref: 'NumberOfPayments' })

export type NumberOfPayments = z.infer<typeof NumberOfPaymentsSchema>

export const Frequency1Schema = z
  .string()
  .regex(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .meta({
    description:
      'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  })
  .meta({ ref: 'Frequency_1' })

export type Frequency1 = z.infer<typeof Frequency1Schema>

export const LEISchema = z
  .string()
  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .min(1)
  .max(20)
  .meta({
    description:
      'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
    examples: ['IZ9Q00LZEVUKWCQY6X15'],
  })
  .meta({ ref: 'LEI' })

export type LEI = z.infer<typeof LEISchema>

export const OBAddressType2CodeSchema = z
  .enum(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT'])
  .meta({
    description:
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  })
  .meta({ ref: 'OBAddressType2Code' })

export type OBAddressType2Code = z.infer<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a division of a large organisation or building.' })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const SubDepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a sub-division of a large organisation or building.' })
  .meta({ ref: 'SubDepartment' })

export type SubDepartment = z.infer<typeof SubDepartmentSchema>

export const StreetNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a street or thoroughfare.' })
  .meta({ ref: 'StreetName' })

export type StreetName = z.infer<typeof StreetNameSchema>

export const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the position of a building on a street.' })
  .meta({ ref: 'BuildingNumber' })

export type BuildingNumber = z.infer<typeof BuildingNumberSchema>

export const BuildingNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a referenced building.' })
  .meta({ ref: 'BuildingName' })

export type BuildingName = z.infer<typeof BuildingNameSchema>

export const FloorSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Number that identifies the level within a building' })
  .meta({ ref: 'Floor' })

export type Floor = z.infer<typeof FloorSchema>

export const UnitNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the unit of a specific address .' })
  .meta({ ref: 'UnitNumber' })

export type UnitNumber = z.infer<typeof UnitNumberSchema>

export const RoomSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description: 'Information that locates and identifies a room to form part of an address',
  })
  .meta({ ref: 'Room' })

export type Room = z.infer<typeof RoomSchema>

export const PostBoxSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  })
  .meta({ ref: 'PostBox' })

export type PostBox = z.infer<typeof PostBoxSchema>

export const TownNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
  })
  .meta({ ref: 'TownName' })

export type TownName = z.infer<typeof TownNameSchema>

export const DistrictNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Number that of the regional area, known as a district, which forms part of an address',
  })
  .meta({ ref: 'DistrictName' })

export type DistrictName = z.infer<typeof DistrictNameSchema>

export const CareOfSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  })
  .meta({ ref: 'CareOf' })

export type CareOf = z.infer<typeof CareOfSchema>

export const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  })
  .meta({ ref: 'PostCode' })

export type PostCode = z.infer<typeof PostCodeSchema>

export const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Identifies a subdivision of a country such as state, region, county.' })
  .meta({ ref: 'CountrySubDivision' })

export type CountrySubDivision = z.infer<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .meta({ description: 'Nation with its own government.' })
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = z
  .strictObject({
    AddressType: OBAddressType2CodeSchema.exactOptional(),
    Department: DepartmentSchema.exactOptional(),
    SubDepartment: SubDepartmentSchema.exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    BuildingName: BuildingNameSchema.exactOptional(),
    Floor: FloorSchema.exactOptional(),
    UnitNumber: UnitNumberSchema.exactOptional(),
    Room: RoomSchema.exactOptional(),
    PostBox: PostBoxSchema.exactOptional(),
    TownLocationName: TownNameSchema.exactOptional(),
    DistrictName: DistrictNameSchema.exactOptional(),
    CareOf: CareOfSchema.exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    TownName: TownNameSchema.exactOptional(),
    CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
    Country: CountryCodeSchema.exactOptional(),
    AddressLine: z
      .array(
        z
          .string()
          .min(1)
          .max(70)
          .meta({
            description:
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
          }),
      )
      .min(0)
      .max(7)
      .exactOptional(),
  })
  .meta({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })
  .meta({ ref: 'OBPostalAddress7' })

export type OBPostalAddress7 = z.infer<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party to which an amount of money is due.' })
  .meta({ ref: 'OBUltimateCreditor1' })

export type OBUltimateCreditor1 = z.infer<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.' })
  .meta({ ref: 'OBUltimateDebtor1' })

export type OBUltimateDebtor1 = z.infer<typeof OBUltimateDebtor1Schema>

export const OBFrequency6CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBFrequency6Code' })

export type OBFrequency6Code = z.infer<typeof OBFrequency6CodeSchema>

export const PointInTimeSchema = z
  .string()
  .max(2)
  .meta({
    description:
      'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
    examples: ['00'],
  })
  .meta({ ref: 'PointInTime' })

export type PointInTime = z.infer<typeof PointInTimeSchema>

export const OBFrequency6Schema = z
  .object({
    Type: z.xor([OBFrequency6CodeSchema, Frequency1Schema]),
    CountPerPeriod: z
      .int32()
      .meta({
        description:
          'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
        examples: [1],
      })
      .exactOptional(),
    PointInTime: PointInTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Regularity with which credit transfer instructions are to be created and processed',
  })
  .meta({ ref: 'OBFrequency6' })

export type OBFrequency6 = z.infer<typeof OBFrequency6Schema>

export const ActiveOrHistoricCurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode' })

export type ActiveOrHistoricCurrencyCode = z.infer<typeof ActiveOrHistoricCurrencyCodeSchema>

export const DateSchema = z.iso
  .date()
  .meta({
    description:
      'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
  })
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const ExternalCategoryPurpose1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalCategoryPurpose1Code' })

export type ExternalCategoryPurpose1Code = z.infer<typeof ExternalCategoryPurpose1CodeSchema>

export const FileSchema = z.strictObject({}).meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ISODateTime' })

export type ISODateTime = z.infer<typeof ISODateTimeSchema>

export const Identification1Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
  })
  .meta({ ref: 'Identification_1' })

export type Identification1 = z.infer<typeof Identification1Schema>

export const Identification3Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_3' })

export type Identification3 = z.infer<typeof Identification3Schema>

export const Identification4Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_4' })

export type Identification4 = z.infer<typeof Identification4Schema>

export const LinksSchema = z
  .strictObject({
    Self: z.url(),
    First: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Last: z.url().exactOptional(),
  })
  .meta({ description: 'Links relevant to the payload' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .strictObject({
    TotalPages: z.int32().exactOptional(),
    FirstAvailableDateTime: ISODateTimeSchema.exactOptional(),
    LastAvailableDateTime: ISODateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const NameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .meta({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  })
  .meta({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType = z.infer<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = z
  .strictObject({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  })
  .meta({ description: 'Amount of money associated with the charge type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount' })

export type OBActiveOrHistoricCurrencyAndAmount = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBAddressTypeCodeSchema = z
  .enum([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ])
  .meta({ description: 'Identifies the nature of the postal address.' })
  .meta({ ref: 'OBAddressTypeCode' })

export type OBAddressTypeCode = z.infer<typeof OBAddressTypeCodeSchema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })
  .meta({ ref: 'OBInternalFinancialInstitutionIdentification4Code' })

export type OBInternalFinancialInstitutionIdentification4Code = z.infer<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification60Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification1Schema.exactOptional(),
    Name: NameSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' })

export type OBBranchAndFinancialInstitutionIdentification60 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBInternalChargeBearerType1CodeSchema = z
  .enum(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'])
  .meta({
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalChargeBearerType1Code' })

export type OBInternalChargeBearerType1Code = z.infer<typeof OBInternalChargeBearerType1CodeSchema>

export const ExternalProxyAccountType1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalProxyAccountType1Code' })

export type ExternalProxyAccountType1Code = z.infer<typeof ExternalProxyAccountType1CodeSchema>

export const OBProxy1Schema = z
  .object({
    Identification: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'Identification used to indicate the account identification under another specified name.',
      }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Type of the proxy identification.' })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies an alternate assumed name for the identification of the account.',
  })
  .meta({ ref: 'OBProxy1' })

export type OBProxy1 = z.infer<typeof OBProxy1Schema>

export const OBCashAccountCreditor3Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: z
      .string()
      .max(256)
      .meta({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    Name: z
      .string()
      .meta({
        description:
          'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    SecondaryIdentification: z
      .string()
      .max(34)
      .meta({
        description:
          'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .meta({ ref: 'OBCashAccountCreditor3' })

export type OBCashAccountCreditor3 = z.infer<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = z
  .object({
    SchemeName: z
      .string()
      .meta({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
      })
      .exactOptional(),
    Identification: z
      .string()
      .meta({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      })
      .exactOptional(),
    SecondaryIdentification: z
      .string()
      .meta({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .meta({
    description:
      '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  })
  .meta({ ref: 'OBCashAccountDebtor4' })

export type OBCashAccountDebtor4 = z.infer<typeof OBCashAccountDebtor4Schema>

export const OBExternalMandateClassification1CodeSchema = z
  .enum(['FIXE', 'USGB', 'VARI'])
  .meta({ ref: 'OBExternalMandateClassification1Code' })

export type OBExternalMandateClassification1Code = z.infer<
  typeof OBExternalMandateClassification1CodeSchema
>

export const OBExternalStatusReason1CodeSchema = z
  .string()
  .length(4)
  .meta({
    description:
      'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['U001'],
  })
  .meta({ ref: 'OBExternalStatusReason1Code' })

export type OBExternalStatusReason1Code = z.infer<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ ref: 'OBError1' })

export type OBError1 = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Id: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
        examples: ['400 BadRequest'],
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description: 'Deprecated <br>Brief Error message',
        examples: ['There is something wrong with the request parameters provided'],
      })
      .exactOptional(),
    Errors: z.array(OBError1Schema).min(1),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })
  .meta({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = z.infer<typeof OBErrorResponse1Schema>

export const ExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .meta({
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalCreditorReferenceType1Code' })

export type ExternalCreditorReferenceType1Code = z.infer<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const ExternalDocumentType1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalDocumentType1Code' })

export type ExternalDocumentType1Code = z.infer<typeof ExternalDocumentType1CodeSchema>

export const OBInternalExtendedAccountType1CodeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Specifies the extended type of account.' })
  .meta({ ref: 'OBInternalExtendedAccountType1Code' })

export type OBInternalExtendedAccountType1Code = z.infer<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBInternalLocalInstrument1CodeSchema = z
  .string()
  .meta({
    description:
      'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalLocalInstrument1Code' })

export type OBInternalLocalInstrument1Code = z.infer<typeof OBInternalLocalInstrument1CodeSchema>

export const OBInternalPaymentChargeType1CodeSchema = z
  .string()
  .meta({
    description:
      'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalPaymentChargeType1Code' })

export type OBInternalPaymentChargeType1Code = z.infer<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const ExternalPurpose1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalPurpose1Code' })

export type ExternalPurpose1Code = z.infer<typeof ExternalPurpose1CodeSchema>

export const OBMandateRelatedInformation1Schema = z
  .object({
    MandateIdentification: Identification1Schema.exactOptional(),
    Classification: OBExternalMandateClassification1CodeSchema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    FirstPaymentDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    RecurringPaymentDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    FinalPaymentDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    Frequency: OBFrequency6Schema,
    Reason: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBMandateRelatedInformation1' })

export type OBMandateRelatedInformation1 = z.infer<typeof OBMandateRelatedInformation1Schema>

export const OBPaymentStatusReasonSchema = z
  .object({
    StatusReasonCode: z
      .string()
      .min(1)
      .max(4)
      .meta({
        description:
          'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['ERIN'],
      })
      .exactOptional(),
    StatusReasonDescription: z
      .string()
      .min(1)
      .max(500)
      .meta({ description: 'Description supporting the StatusReasonCode.' })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBPaymentStatusReason' })

export type OBPaymentStatusReason = z.infer<typeof OBPaymentStatusReasonSchema>

export const OBReferredDocumentInformationSchema = z
  .object({
    Code: ExternalDocumentType1CodeSchema.exactOptional(),
    Issuer: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Identification of the issuer of the reference document type.' })
      .exactOptional(),
    Number: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Identification of the type specified for the referred document line.' })
      .exactOptional(),
    RelatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date associated with the referred document line.' })
      .exactOptional(),
    LineDetails: z
      .array(z.string().min(1).max(2048))
      .meta({
        description: 'Set of elements used to provide the content of the referred document line.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBReferredDocumentInformation' })

export type OBReferredDocumentInformation = z.infer<typeof OBReferredDocumentInformationSchema>

export const OBRemittanceInformationStructuredSchema = z
  .object({
    ReferredDocumentInformation: z.array(OBReferredDocumentInformationSchema).exactOptional(),
    ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema.exactOptional(),
    CreditorReferenceInformation: z
      .object({
        Code: ExternalCreditorReferenceType1CodeSchema.exactOptional(),
        Issuer: z
          .string()
          .min(1)
          .max(35)
          .meta({ description: 'Entity that assigns the identification.' })
          .exactOptional(),
        Reference: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Reference information provided by the creditor to allow the identification of the underlying documents.',
      })
      .exactOptional(),
    Invoicer: Identification3Schema.exactOptional(),
    Invoicee: Identification4Schema.exactOptional(),
    TaxRemittance: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Provides remittance information about a payment made for tax-related purposes.',
      })
      .exactOptional(),
    AdditionalRemittanceInformation: z
      .array(z.string().min(1).max(140))
      .max(3)
      .meta({
        description:
          'Additional information, in free text form, to complement the structured remittance information.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBRemittanceInformationStructured' })

export type OBRemittanceInformationStructured = z.infer<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = z
  .object({
    Structured: z.array(OBRemittanceInformationStructuredSchema).exactOptional(),
    Unstructured: z
      .array(z.string().min(1).max(140))
      .meta({
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  })
  .meta({ ref: 'OBRemittanceInformation2' })

export type OBRemittanceInformation2 = z.infer<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: 'Name of the entity requiring the regulatory reporting information.' })
      .exactOptional(),
    CountryCode: CountryCodeSchema.exactOptional(),
  })
  .meta({ description: 'Entity requiring the regulatory reporting information. ' })
  .meta({ ref: 'OBRegulatoryAuthority2' })

export type OBRegulatoryAuthority2 = z.infer<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = z
  .object({
    Type: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Specifies the type of the information supplied in the regulatory reporting details',
      })
      .exactOptional(),
    Date: ISODateTimeSchema.exactOptional(),
    Country: CountryCodeSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    Information: z
      .array(z.string().min(1).max(35))
      .meta({
        description:
          'Additional details that cater for specific domestic regulatory requirements. ',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Set of elements used to provide details on the regulatory reporting information.',
  })
  .meta({ ref: 'OBStructuredRegulatoryReporting3' })

export type OBStructuredRegulatoryReporting3 = z.infer<
  typeof OBStructuredRegulatoryReporting3Schema
>

export const OBRegulatoryReporting1Schema = z
  .object({
    DebitCreditReportingIndicator: z
      .enum(['CRED', 'DEBT', 'BOTH'])
      .meta({
        description:
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
    Authority: OBRegulatoryAuthority2Schema.exactOptional(),
    Details: z.array(OBStructuredRegulatoryReporting3Schema).exactOptional(),
  })
  .meta({ description: 'Information needed due to regulatory and statutory requirements' })
  .meta({ ref: 'OBRegulatoryReporting1' })

export type OBRegulatoryReporting1 = z.infer<typeof OBRegulatoryReporting1Schema>

export const OBRisk1Schema = z
  .strictObject({
    PaymentContextCode: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
      })
      .exactOptional(),
    MerchantCategoryCode: z
      .string()
      .min(3)
      .max(4)
      .meta({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      })
      .exactOptional(),
    MerchantCustomerIdentification: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'The unique customer identifier of the PSU with the merchant.' })
      .exactOptional(),
    ContractPresentIndicator: z
      .boolean()
      .meta({ description: 'Indicates if Payee has a contractual relationship with the PISP.' })
      .exactOptional(),
    BeneficiaryPrepopulatedIndicator: z
      .boolean()
      .meta({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      })
      .exactOptional(),
    PaymentPurposeCode: ExternalPurpose1CodeSchema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    BeneficiaryAccountType: OBInternalExtendedAccountType1CodeSchema.exactOptional(),
    DeliveryAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  })
  .meta({ ref: 'OBRisk1' })

export type OBRisk1 = z.infer<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = z
  .object({
    RequestedSCAExemptionType: z
      .enum([
        'BillPayment',
        'ContactlessTravel',
        'EcommerceGoods',
        'EcommerceServices',
        'Kiosk',
        'Parking',
        'PartyToParty',
      ])
      .meta({
        description:
          'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
    AppliedAuthenticationApproach: z
      .enum(['CA', 'SCA'])
      .meta({
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
    ReferencePaymentOrderId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' })
  .meta({ ref: 'OBSCASupportData1' })

export type OBSCASupportData1 = z.infer<typeof OBSCASupportData1Schema>

export const OBStatusReasonSchema = z
  .object({
    StatusReasonCode: z
      .string()
      .min(1)
      .max(4)
      .meta({
        description:
          'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['ERIN'],
      })
      .exactOptional(),
    StatusReasonDescription: z
      .string()
      .min(1)
      .max(500)
      .meta({ description: 'Description supporting the StatusReasonCode.' })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBStatusReason' })

export type OBStatusReason = z.infer<typeof OBStatusReasonSchema>

export const OBSupplementaryData1Schema = z
  .looseObject({})
  .meta({
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  })
  .meta({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = z.infer<typeof OBSupplementaryData1Schema>

export const OBWriteDomestic2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomestic2' })

export type OBWriteDomestic2 = z.infer<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = z
  .strictObject({
    Data: z.strictObject({
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single', 'Multiple'])
            .meta({
              description:
                'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticConsent4' })

export type OBWriteDomesticConsent4 = z.infer<typeof OBWriteDomesticConsent4Schema>

export const OBInternalConsentStatus2CodeSchema = z
  .enum(['AWAU', 'RJCT', 'AUTH', 'COND'])
  .meta({
    description:
      'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalConsentStatus2Code' })

export type OBInternalConsentStatus2Code = z.infer<typeof OBInternalConsentStatus2CodeSchema>

export const OBWriteDomesticConsentResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single', 'Multiple'])
            .meta({
              description:
                'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticConsentResponse5' })

export type OBWriteDomesticConsentResponse5 = z.infer<typeof OBWriteDomesticConsentResponse5Schema>

export const ExternalPaymentTransactionStatus3CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  })
  .meta({ ref: 'ExternalPaymentTransactionStatus3Code' })

export type ExternalPaymentTransactionStatus3Code = z.infer<
  typeof ExternalPaymentTransactionStatus3CodeSchema
>

export const OBWriteDomesticResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      DomesticPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus3CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({
              description:
                'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticResponse5' })

export type OBWriteDomesticResponse5 = z.infer<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticScheduled2' })

export type OBWriteDomesticScheduled2 = z.infer<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = z
  .strictObject({
    Data: z.strictObject({
      Permission: z
        .literal('Create')
        .meta({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single', 'Multiple'])
            .meta({
              description:
                'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticScheduledConsent4' })

export type OBWriteDomesticScheduledConsent4 = z.infer<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      Permission: z
        .literal('Create')
        .meta({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single', 'Multiple'])
            .meta({
              description:
                'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticScheduledConsentResponse5' })

export type OBWriteDomesticScheduledConsentResponse5 = z.infer<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus2CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  })
  .meta({ ref: 'ExternalPaymentTransactionStatus2Code' })

export type ExternalPaymentTransactionStatus2Code = z.infer<
  typeof ExternalPaymentTransactionStatus2CodeSchema
>

export const OBWriteDomesticScheduledResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      DomesticScheduledPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus2CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticScheduledResponse5' })

export type OBWriteDomesticScheduledResponse5 = z.infer<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticStandingOrder3' })

export type OBWriteDomesticStandingOrder3 = z.infer<typeof OBWriteDomesticStandingOrder3Schema>

export const OBWriteDomesticStandingOrderConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      Permission: z
        .literal('Create')
        .meta({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single', 'Multiple'])
            .meta({
              description:
                'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderConsent5' })

export type OBWriteDomesticStandingOrderConsent5 = z.infer<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      Permission: z
        .literal('Create')
        .meta({
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({
          description:
            'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderConsentResponse6' })

export type OBWriteDomesticStandingOrderConsentResponse6 = z.infer<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const ExternalPaymentTransactionStatus1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  })
  .meta({ ref: 'ExternalPaymentTransactionStatus1Code' })

export type ExternalPaymentTransactionStatus1Code = z.infer<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBWriteDomesticStandingOrderResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      DomesticStandingOrderId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus1CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          FirstPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the first Standing Order' }),
          RecurringPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the recurring Standing Order' })
            .exactOptional(),
          FinalPaymentAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({ description: 'The amount of the final Standing Order' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteDomesticStandingOrderResponse6' })

export type OBWriteDomesticStandingOrderResponse6 = z.infer<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
    }),
  })
  .meta({ ref: 'OBWriteFile2' })

export type OBWriteFile2 = z.infer<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = z
  .strictObject({
    Data: z.strictObject({
      Initiation: z
        .strictObject({
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
  })
  .meta({ ref: 'OBWriteFileConsent3' })

export type OBWriteFileConsent3 = z.infer<typeof OBWriteFileConsent3Schema>

export const OBInternalConsentStatus3CodeSchema = z
  .enum(['AWAU', 'AWUP', 'RJCT', 'AUTH', 'COND'])
  .meta({ description: 'Specifies the status of consent resource in code form.' })
  .meta({ ref: 'OBInternalConsentStatus3Code' })

export type OBInternalConsentStatus3Code = z.infer<typeof OBInternalConsentStatus3CodeSchema>

export const OBWriteFileConsentResponse4Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus3CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFileConsentResponse4' })

export type OBWriteFileConsentResponse4 = z.infer<typeof OBWriteFileConsentResponse4Schema>

export const ExternalPaymentTransactionStatus4CodeSchema = z
  .enum(['PDNG', 'INFA', 'INCO'])
  .meta({
    description:
      'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
  })
  .meta({ ref: 'ExternalPaymentTransactionStatus4Code' })

export type ExternalPaymentTransactionStatus4Code = z.infer<
  typeof ExternalPaymentTransactionStatus4CodeSchema
>

export const OBWriteFileResponse3Schema = z
  .strictObject({
    Data: z.strictObject({
      FilePaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus4CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          FileType: z.string().meta({ description: 'Specifies the payment file type.' }),
          FileHash: z
            .string()
            .min(1)
            .max(44)
            .meta({
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
          FileReference: z
            .string()
            .min(1)
            .max(40)
            .meta({ description: 'Reference for the file.' })
            .exactOptional(),
          NumberOfTransactions: z
            .string()
            .regex(/[0-9]{1,15}/)
            .meta({
              description:
                'Number of individual transactions contained in the payment information group.',
            })
            .exactOptional(),
          ControlSum: z
            .number()
            .meta({
              description:
                'Total of all individual amounts included in the group, irrespective of currencies.',
            })
            .exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFileResponse3' })

export type OBWriteFileResponse3 = z.infer<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = z
  .strictObject({
    Data: z.strictObject({
      FundsAvailableResult: z
        .strictObject({
          FundsAvailableDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
          FundsAvailable: z
            .boolean()
            .meta({
              description:
                'Flag to indicate the availability of funds given the Amount in the consent request.',
            }),
        })
        .meta({ description: 'Result of a funds availability check.' })
        .exactOptional(),
      SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteFundsConfirmationResponse1' })

export type OBWriteFundsConfirmationResponse1 = z.infer<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternational3' })

export type OBWriteInternational3 = z.infer<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalConsent5' })

export type OBWriteInternationalConsent5 = z.infer<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalConsentResponse6' })

export type OBWriteInternationalConsentResponse6 = z.infer<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = z
  .strictObject({
    Data: z.strictObject({
      InternationalPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus3CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalResponse5' })

export type OBWriteInternationalResponse5 = z.infer<typeof OBWriteInternationalResponse5Schema>

export const OBWriteInternationalScheduled3Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalScheduled3' })

export type OBWriteInternationalScheduled3 = z.infer<typeof OBWriteInternationalScheduled3Schema>

export const OBWriteInternationalScheduledConsent5Schema = z
  .strictObject({
    Data: z.strictObject({
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalScheduledConsent5' })

export type OBWriteInternationalScheduledConsent5 = z.infer<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalScheduledConsentResponse6' })

export type OBWriteInternationalScheduledConsentResponse6 = z.infer<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = z
  .strictObject({
    Data: z.strictObject({
      InternationalScheduledPaymentId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus2CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      ExchangeRateInformation: z
        .strictObject({
          UnitCurrency: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            }),
          ExchangeRate: z
            .number()
            .meta({
              description:
                'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            }),
          RateType: z
            .enum(['Actual', 'Agreed', 'Indicative'])
            .meta({ description: 'Specifies the type used to complete the currency exchange.' }),
          ContractIdentification: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description:
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Further detailed information on the exchange rate that has been used in the payment transaction.',
        })
        .exactOptional(),
      Initiation: z
        .strictObject({
          InstructionIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
          EndToEndIdentification: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            })
            .exactOptional(),
          LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
          InstructionPriority: z
            .enum(['Normal', 'Urgent'])
            .meta({
              description:
                'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            })
            .exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          RequestedExecutionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          ExchangeRateInformation: z
            .strictObject({
              UnitCurrency: z
                .string()
                .regex(/^[A-Z]{3,3}$/)
                .meta({
                  description:
                    'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                }),
              ExchangeRate: z
                .number()
                .meta({
                  description:
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                })
                .exactOptional(),
              RateType: z
                .enum(['Actual', 'Agreed', 'Indicative'])
                .meta({
                  description: 'Specifies the type used to complete the currency exchange.',
                }),
              ContractIdentification: z
                .string()
                .min(1)
                .max(256)
                .meta({
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Provides details on the currency exchange rate and contract.' })
            .exactOptional(),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: Identification1Schema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              Name: NameSchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Financial institution servicing an account for the creditor.' })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({
              description:
                'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
            }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalScheduledResponse6' })

export type OBWriteInternationalScheduledResponse6 = z.infer<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalStandingOrder4' })

export type OBWriteInternationalStandingOrder4 = z.infer<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = z
  .strictObject({
    Data: z.strictObject({
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderConsent6' })

export type OBWriteInternationalStandingOrderConsent6 = z.infer<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = z
  .strictObject({
    Data: z.strictObject({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: OBInternalConsentStatus2CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Permission: z
        .literal('Create')
        .meta({ description: 'Specifies the Open Banking service request types.' }),
      ReadRefundAccount: z
        .enum(['No', 'Yes'])
        .meta({ description: 'Specifies to share the refund account details with PISP' })
        .exactOptional(),
      CutOffDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      Authorisation: z
        .strictObject({
          AuthorisationType: z
            .enum(['Any', 'Single'])
            .meta({ description: 'Type of authorisation flow requested.' }),
          CompletionDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The authorisation type request from the TPP.' })
        .exactOptional(),
      SCASupportData: OBSCASupportData1Schema.exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderConsentResponse7' })

export type OBWriteInternationalStandingOrderConsentResponse7 = z.infer<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = z
  .strictObject({
    Data: z.strictObject({
      InternationalStandingOrderId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      Status: ExternalPaymentTransactionStatus1CodeSchema,
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .strictObject({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: z
        .strictObject({
          RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
          NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
          ExtendedPurpose: z
            .string()
            .min(1)
            .max(140)
            .meta({
              description:
                'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            })
            .exactOptional(),
          ChargeBearer: OBInternalChargeBearerType1CodeSchema.exactOptional(),
          CurrencyOfTransfer: z
            .string()
            .regex(/^[A-Z]{3,3}$/)
            .meta({
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
          DestinationCountryCode: z
            .string()
            .regex(/^[A-Z]{2,2}$/)
            .meta({
              description:
                'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            })
            .exactOptional(),
          InstructedAmount: z
            .strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            })
            .meta({
              description:
                'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
            }),
          DebtorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                })
                .exactOptional(),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the debtor account.' })
            .exactOptional(),
          Creditor: z
            .strictObject({
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'Name by which a party is known and which is usually used to identify that party.',
                })
                .exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({ description: 'Party to which an amount of money is due.' })
            .exactOptional(),
          CreditorAgent: z
            .strictObject({
              SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
              Identification: z
                .string()
                .min(1)
                .max(35)
                .meta({
                  description:
                    'Unique and unambiguous identification of the servicing institution.',
                })
                .exactOptional(),
              Name: NameSchema.exactOptional(),
              LEI: LEISchema.exactOptional(),
              PostalAddress: OBPostalAddress7Schema.exactOptional(),
            })
            .meta({
              description:
                'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            })
            .exactOptional(),
          CreditorAccount: z
            .strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: z
                .string()
                .min(1)
                .max(350)
                .meta({
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
              SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
              Proxy: OBProxy1Schema.exactOptional(),
            })
            .meta({ description: 'Provides the details to identify the beneficiary account.' }),
          UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
          UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
          RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
          MandateRelatedInformation: OBMandateRelatedInformation1Schema,
          SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
        })
        .meta({
          description:
            'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
        }),
      MultiAuthorisation: z
        .strictObject({
          Status: z
            .enum(['AUTH', 'AWAF', 'RJCT'])
            .meta({ description: 'Specifies the status of the authorisation flow in code form.' }),
          NumberRequired: z
            .int()
            .meta({
              description:
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
            })
            .exactOptional(),
          NumberReceived: z
            .int()
            .meta({ description: 'Number of authorisations received.' })
            .exactOptional(),
          LastUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
          ExpirationDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            })
            .exactOptional(),
        })
        .meta({ description: 'The multiple authorisation flow response from the ASPSP.' })
        .exactOptional(),
      Debtor: OBCashAccountDebtor4Schema.exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWriteInternationalStandingOrderResponse7' })

export type OBWriteInternationalStandingOrderResponse7 = z.infer<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetails1Schema = z
  .object({
    PaymentTransactionId: z
      .string()
      .min(1)
      .max(210)
      .meta({
        description:
          'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
      }),
    Status: ExternalPaymentTransactionStatus1CodeSchema,
    StatusUpdateDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time at which the status was assigned to the transfer.\n' }),
    StatusDetail: z
      .object({
        LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusReason: z
          .string()
          .min(1)
          .max(4)
          .meta({
            description:
              'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          })
          .exactOptional(),
        StatusReasonDescription: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'Reason provided for the status of a transfer. For a full list of values see the code name entries for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
          })
          .exactOptional(),
      })
      .meta({ description: 'Payment status details as per underlying Payment Rail.' })
      .exactOptional(),
  })
  .meta({ ref: 'OBWritePaymentDetails1' })

export type OBWritePaymentDetails1 = z.infer<typeof OBWritePaymentDetails1Schema>

export const OBWritePaymentDetailsResponse1Schema = z
  .object({
    Data: z.strictObject({ PaymentStatus: z.array(OBWritePaymentDetails1Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBWritePaymentDetailsResponse1' })

export type OBWritePaymentDetailsResponse1 = z.infer<typeof OBWritePaymentDetailsResponse1Schema>

export const TimeSchema = z
  .string()
  .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/)
  .meta({
    description:
      'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
  })
  .meta({ ref: 'Time' })

export type Time = z.infer<typeof TimeSchema>

export const ConsentIdParamsSchema = resolver(z.string())
export const DomesticPaymentIdParamsSchema = resolver(z.string())
export const DomesticScheduledPaymentIdParamsSchema = resolver(z.string())
export const DomesticStandingOrderIdParamsSchema = resolver(z.string())
export const FilePaymentIdParamsSchema = resolver(z.string())
export const InternationalPaymentIdParamsSchema = resolver(z.string())
export const InternationalScheduledPaymentIdParamsSchema = resolver(z.string())
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(z.string())
export const AuthorizationParamsSchema = resolver(z.string())
export const XCustomerUserAgentParamsSchema = resolver(z.string())
export const XFapiCustomerIpAddressParamsSchema = resolver(z.string())
export const XFapiAuthDateParamsSchema = resolver(
  z
    .string()
    .regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
)
export const XFapiInteractionIdParamsSchema = resolver(z.string())
export const XIdempotencyKeyParamsSchema = resolver(
  z
    .string()
    .regex(/^(?!\s)(.*)(\S)$/)
    .max(40),
)
export const XJwsSignatureParamsSchema = resolver(z.string())
export const XClientIdParamsSchema = resolver(z.string())

export const RateLimitPolicyHeaderSchema = resolver(z.string())
export const RateLimitHeaderSchema = resolver(z.string())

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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
        schema: resolver(z.string()),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
        schema: resolver(z.string()),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(z.string()),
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
      schema: resolver(z.string()),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: resolver(z.string()),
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
    'Retry-After': { description: 'Number in seconds to wait', schema: resolver(z.int()) },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: resolver(z.string()),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
