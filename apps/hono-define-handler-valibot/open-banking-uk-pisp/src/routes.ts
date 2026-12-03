import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OBInternalAccountIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalAccountIdentification4Code = v.InferOutput<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  ),
)

export type Identification0 = v.InferOutput<typeof Identification0Schema>

export const SecondaryIdentificationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
  v.description(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  ),
)

export type SecondaryIdentification = v.InferOutput<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = v.pipe(
  v.strictObject({
    Account: v.pipe(
      v.strictObject({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
          v.description(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        ),
        SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
      }),
      v.description('Provides the details to identify an account.'),
    ),
  }),
  v.description(
    'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  ),
)

export type OBDomesticRefundAccount1 = v.InferOutput<typeof OBDomesticRefundAccount1Schema>

export const NumberOfPaymentsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description(
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  ),
)

export type NumberOfPayments = v.InferOutput<typeof NumberOfPaymentsSchema>

export const Frequency1Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
    ),
  ),
  v.description(
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  ),
)

export type Frequency1 = v.InferOutput<typeof Frequency1Schema>

export const LEISchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
    v.minCodePoints(1),
    v.maxCodePoints(20),
  ),
  v.description(
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
  ),
  v.metadata({ examples: ['IZ9Q00LZEVUKWCQY6X15'] }),
)

export type LEI = v.InferOutput<typeof LEISchema>

export const OBAddressType2CodeSchema = v.pipe(
  v.picklist(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT']),
  v.description(
    'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  ),
)

export type OBAddressType2Code = v.InferOutput<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a division of a large organisation or building.'),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const SubDepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a sub-division of a large organisation or building.'),
)

export type SubDepartment = v.InferOutput<typeof SubDepartmentSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a street or thoroughfare.'),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const BuildingNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Number that identifies the position of a building on a street.'),
)

export type BuildingNumber = v.InferOutput<typeof BuildingNumberSchema>

export const BuildingNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a referenced building.'),
)

export type BuildingName = v.InferOutput<typeof BuildingNameSchema>

export const FloorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Number that identifies the level within a building'),
)

export type Floor = v.InferOutput<typeof FloorSchema>

export const UnitNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Number that identifies the unit of a specific address .'),
)

export type UnitNumber = v.InferOutput<typeof UnitNumberSchema>

export const RoomSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Information that locates and identifies a room to form part of an address'),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const PostBoxSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description(
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  ),
)

export type PostBox = v.InferOutput<typeof PostBoxSchema>

export const TownNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a built-up area, with defined boundaries, and a local government.'),
)

export type TownName = v.InferOutput<typeof TownNameSchema>

export const DistrictNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    'Number that of the regional area, known as a district, which forms part of an address',
  ),
)

export type DistrictName = v.InferOutput<typeof DistrictNameSchema>

export const CareOfSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  ),
)

export type CareOf = v.InferOutput<typeof CareOfSchema>

export const PostCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  ),
)

export type PostCode = v.InferOutput<typeof PostCodeSchema>

export const CountrySubDivisionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Identifies a subdivision of a country such as state, region, county.'),
)

export type CountrySubDivision = v.InferOutput<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
  v.description('Nation with its own government.'),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = v.pipe(
  v.partial(
    v.strictObject({
      AddressType: OBAddressType2CodeSchema,
      Department: DepartmentSchema,
      SubDepartment: SubDepartmentSchema,
      StreetName: StreetNameSchema,
      BuildingNumber: BuildingNumberSchema,
      BuildingName: BuildingNameSchema,
      Floor: FloorSchema,
      UnitNumber: UnitNumberSchema,
      Room: RoomSchema,
      PostBox: PostBoxSchema,
      TownLocationName: TownNameSchema,
      DistrictName: DistrictNameSchema,
      CareOf: CareOfSchema,
      PostCode: PostCodeSchema,
      TownName: TownNameSchema,
      CountrySubDivision: CountrySubDivisionSchema,
      Country: CountryCodeSchema,
      AddressLine: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
            v.description(
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(7),
      ),
    }),
  ),
  v.description(
    'Information that locates and identifies a specific address, as defined by postal services.',
  ),
)

export type OBPostalAddress7 = v.InferOutput<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          'Name by which a party is known and which is usually used to identify that party.',
        ),
      ),
      Identification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Identification assigned by an institution.'),
      ),
      LEI: LEISchema,
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      PostalAddress: OBPostalAddress7Schema,
    }),
  ),
  v.description('Ultimate party to which an amount of money is due.'),
)

export type OBUltimateCreditor1 = v.InferOutput<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          'Name by which a party is known and which is usually used to identify that party.',
        ),
      ),
      Identification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Identification assigned by an institution.'),
      ),
      LEI: LEISchema,
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      PostalAddress: OBPostalAddress7Schema,
    }),
  ),
  v.description('Ultimate party that owes an amount of money to the (ultimate) creditor.'),
)

export type OBUltimateDebtor1 = v.InferOutput<typeof OBUltimateDebtor1Schema>

export const OBFrequency6CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBFrequency6Code = v.InferOutput<typeof OBFrequency6CodeSchema>

export const PointInTimeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2)),
  v.description(
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
  ),
  v.metadata({ examples: ['00'] }),
)

export type PointInTime = v.InferOutput<typeof PointInTimeSchema>

export const OBFrequency6Schema = v.pipe(
  v.object({
    Type: v.union([OBFrequency6CodeSchema, Frequency1Schema]),
    CountPerPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    PointInTime: v.optional(PointInTimeSchema),
  }),
  v.description(
    'Regularity with which credit transfer instructions are to be created and processed',
  ),
)

export type OBFrequency6 = v.InferOutput<typeof OBFrequency6Schema>

export const ActiveOrHistoricCurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
  v.description(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  ),
)

export type ActiveOrHistoricCurrencyCode = v.InferOutput<typeof ActiveOrHistoricCurrencyCodeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const ExternalCategoryPurpose1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalCategoryPurpose1Code = v.InferOutput<typeof ExternalCategoryPurpose1CodeSchema>

export const FileSchema = v.partial(v.strictObject({}))

export type File = v.InferOutput<typeof FileSchema>

export const ISODateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
)

export type ISODateTime = v.InferOutput<typeof ISODateTimeSchema>

export const Identification1Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description(
    'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
  ),
)

export type Identification1 = v.InferOutput<typeof Identification1Schema>

export const Identification3Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
  ),
  v.metadata({ examples: ['80200112344562'] }),
)

export type Identification3 = v.InferOutput<typeof Identification3Schema>

export const Identification4Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
  ),
  v.metadata({ examples: ['80200112344562'] }),
)

export type Identification4 = v.InferOutput<typeof Identification4Schema>

export const LinksSchema = v.pipe(
  v.strictObject({
    Self: v.pipe(v.string(), v.url()),
    First: v.optional(v.pipe(v.string(), v.url())),
    Prev: v.optional(v.pipe(v.string(), v.url())),
    Next: v.optional(v.pipe(v.string(), v.url())),
    Last: v.optional(v.pipe(v.string(), v.url())),
  }),
  v.description('Links relevant to the payload'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.strictObject({
      TotalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      FirstAvailableDateTime: ISODateTimeSchema,
      LastAvailableDateTime: ISODateTimeSchema,
    }),
  ),
  v.description('Meta Data relevant to the payload'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    'Name by which an agent is known and which is usually used to identify that agent.',
  ),
)

export type Name = v.InferOutput<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
  v.description(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  ),
)

export type OBActiveCurrencyAndAmountSimpleType = v.InferOutput<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = v.pipe(
  v.strictObject({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  }),
  v.description('Amount of money associated with the charge type.'),
)

export type OBActiveOrHistoricCurrencyAndAmount = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBAddressTypeCodeSchema = v.pipe(
  v.picklist([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ]),
  v.description('Identifies the nature of the postal address.'),
)

export type OBAddressTypeCode = v.InferOutput<typeof OBAddressTypeCodeSchema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
)

export type OBInternalFinancialInstitutionIdentification4Code = v.InferOutput<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification60Schema = v.pipe(
  v.partial(
    v.object({
      SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
      Identification: Identification1Schema,
      Name: NameSchema,
      PostalAddress: OBPostalAddress7Schema,
      LEI: LEISchema,
    }),
  ),
  v.description(
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  ),
)

export type OBBranchAndFinancialInstitutionIdentification60 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBInternalChargeBearerType1CodeSchema = v.pipe(
  v.picklist(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared']),
  v.description(
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalChargeBearerType1Code = v.InferOutput<
  typeof OBInternalChargeBearerType1CodeSchema
>

export const ExternalProxyAccountType1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalProxyAccountType1Code = v.InferOutput<
  typeof ExternalProxyAccountType1CodeSchema
>

export const OBProxy1Schema = v.pipe(
  v.object({
    Identification: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description(
        'Identification used to indicate the account identification under another specified name.',
      ),
    ),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description('Type of the proxy identification.'),
      ),
    ),
  }),
  v.description('Specifies an alternate assumed name for the identification of the account.'),
)

export type OBProxy1 = v.InferOutput<typeof OBProxy1Schema>

export const OBCashAccountCreditor3Schema = v.object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    ),
  ),
  SecondaryIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(34)),
      v.description(
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      ),
    ),
  ),
  LEI: v.optional(LEISchema),
  Proxy: v.optional(OBProxy1Schema),
})

export type OBCashAccountCreditor3 = v.InferOutput<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = v.pipe(
  v.partial(
    v.object({
      SchemeName: v.pipe(
        v.string(),
        v.description(
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
        ),
      ),
      Identification: v.pipe(
        v.string(),
        v.description(
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
        ),
      ),
      SecondaryIdentification: v.pipe(
        v.string(),
        v.description(
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
        ),
      ),
      LEI: LEISchema,
    }),
  ),
  v.description(
    '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  ),
)

export type OBCashAccountDebtor4 = v.InferOutput<typeof OBCashAccountDebtor4Schema>

export const OBExternalMandateClassification1CodeSchema = v.picklist(['FIXE', 'USGB', 'VARI'])

export type OBExternalMandateClassification1Code = v.InferOutput<
  typeof OBExternalMandateClassification1CodeSchema
>

export const OBExternalStatusReason1CodeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(4)),
  v.description(
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  v.metadata({ examples: ['U001'] }),
)

export type OBExternalStatusReason1Code = v.InferOutput<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = v.pipe(
  v.strictObject({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
        ),
      ),
    ),
    Path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
        ),
      ),
    ),
    Url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
        ),
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 1),
)

export type OBError1 = v.InferOutput<typeof OBError1Schema>

export const OBErrorResponse1Schema = v.pipe(
  v.strictObject({
    Id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
        ),
      ),
    ),
    Code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'Deprecated <br>High level textual error code, to help categorise the errors.',
        ),
        v.metadata({ examples: ['400 BadRequest'] }),
      ),
    ),
    Message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description('Deprecated <br>Brief Error message'),
        v.metadata({ examples: ['There is something wrong with the request parameters provided'] }),
      ),
    ),
    Errors: v.pipe(v.array(OBError1Schema), v.minLength(1)),
  }),
  v.description(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  ),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const ExternalCreditorReferenceType1CodeSchema = v.pipe(
  v.picklist(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR']),
  v.description(
    'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalCreditorReferenceType1Code = v.InferOutput<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const ExternalDocumentType1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalDocumentType1Code = v.InferOutput<typeof ExternalDocumentType1CodeSchema>

export const OBInternalExtendedAccountType1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Specifies the extended type of account.'),
)

export type OBInternalExtendedAccountType1Code = v.InferOutput<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBInternalLocalInstrument1CodeSchema = v.pipe(
  v.string(),
  v.description(
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalLocalInstrument1Code = v.InferOutput<
  typeof OBInternalLocalInstrument1CodeSchema
>

export const OBInternalPaymentChargeType1CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalPaymentChargeType1Code = v.InferOutput<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const ExternalPurpose1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalPurpose1Code = v.InferOutput<typeof ExternalPurpose1CodeSchema>

export const OBMandateRelatedInformation1Schema = v.object({
  MandateIdentification: v.optional(Identification1Schema),
  Classification: v.optional(OBExternalMandateClassification1CodeSchema),
  CategoryPurposeCode: v.optional(ExternalCategoryPurpose1CodeSchema),
  FirstPaymentDateTime: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  RecurringPaymentDateTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
  ),
  FinalPaymentDateTime: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Frequency: OBFrequency6Schema,
  Reason: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
      ),
    ),
  ),
})

export type OBMandateRelatedInformation1 = v.InferOutput<typeof OBMandateRelatedInformation1Schema>

export const OBPaymentStatusReasonSchema = v.partial(
  v.object({
    StatusReasonCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description(
        'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      v.metadata({ examples: ['ERIN'] }),
    ),
    StatusReasonDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('Description supporting the StatusReasonCode.'),
    ),
    Path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      ),
    ),
  }),
)

export type OBPaymentStatusReason = v.InferOutput<typeof OBPaymentStatusReasonSchema>

export const OBReferredDocumentInformationSchema = v.partial(
  v.object({
    Code: ExternalDocumentType1CodeSchema,
    Issuer: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Identification of the issuer of the reference document type.'),
    ),
    Number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Identification of the type specified for the referred document line.'),
    ),
    RelatedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date associated with the referred document line.'),
    ),
    LineDetails: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      v.description('Set of elements used to provide the content of the referred document line.'),
    ),
  }),
)

export type OBReferredDocumentInformation = v.InferOutput<
  typeof OBReferredDocumentInformationSchema
>

export const OBRemittanceInformationStructuredSchema = v.partial(
  v.object({
    ReferredDocumentInformation: v.array(OBReferredDocumentInformationSchema),
    ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    CreditorReferenceInformation: v.pipe(
      v.partial(
        v.object({
          Code: ExternalCreditorReferenceType1CodeSchema,
          Issuer: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description('Entity that assigns the identification.'),
          ),
          Reference: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
            ),
          ),
        }),
      ),
      v.description(
        'Reference information provided by the creditor to allow the identification of the underlying documents.',
      ),
    ),
    Invoicer: Identification3Schema,
    Invoicee: Identification4Schema,
    TaxRemittance: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.description(
        'Provides remittance information about a payment made for tax-related purposes.',
      ),
    ),
    AdditionalRemittanceInformation: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))), v.maxLength(3)),
      v.description(
        'Additional information, in free text form, to complement the structured remittance information.',
      ),
    ),
  }),
)

export type OBRemittanceInformationStructured = v.InferOutput<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = v.pipe(
  v.partial(
    v.object({
      Structured: v.array(OBRemittanceInformationStructuredSchema),
      Unstructured: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))),
        v.description(
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
        ),
      ),
    }),
  ),
  v.description(
    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  ),
)

export type OBRemittanceInformation2 = v.InferOutput<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description('Name of the entity requiring the regulatory reporting information.'),
      ),
      CountryCode: CountryCodeSchema,
    }),
  ),
  v.description('Entity requiring the regulatory reporting information. '),
)

export type OBRegulatoryAuthority2 = v.InferOutput<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = v.pipe(
  v.partial(
    v.object({
      Type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Specifies the type of the information supplied in the regulatory reporting details',
        ),
      ),
      Date: ISODateTimeSchema,
      Country: CountryCodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
      Information: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          'Additional details that cater for specific domestic regulatory requirements. ',
        ),
      ),
    }),
  ),
  v.description('Set of elements used to provide details on the regulatory reporting information.'),
)

export type OBStructuredRegulatoryReporting3 = v.InferOutput<
  typeof OBStructuredRegulatoryReporting3Schema
>

export const OBRegulatoryReporting1Schema = v.pipe(
  v.partial(
    v.object({
      DebitCreditReportingIndicator: v.pipe(
        v.picklist(['CRED', 'DEBT', 'BOTH']),
        v.description(
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
      Authority: OBRegulatoryAuthority2Schema,
      Details: v.array(OBStructuredRegulatoryReporting3Schema),
    }),
  ),
  v.description('Information needed due to regulatory and statutory requirements'),
)

export type OBRegulatoryReporting1 = v.InferOutput<typeof OBRegulatoryReporting1Schema>

export const OBRisk1Schema = v.pipe(
  v.partial(
    v.strictObject({
      PaymentContextCode: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
        ),
      ),
      MerchantCategoryCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(4)),
        v.description(
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
        ),
      ),
      MerchantCustomerIdentification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
        v.description('The unique customer identifier of the PSU with the merchant.'),
      ),
      ContractPresentIndicator: v.pipe(
        v.boolean(),
        v.description('Indicates if Payee has a contractual relationship with the PISP.'),
      ),
      BeneficiaryPrepopulatedIndicator: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
        ),
      ),
      PaymentPurposeCode: ExternalPurpose1CodeSchema,
      CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema,
      BeneficiaryAccountType: OBInternalExtendedAccountType1CodeSchema,
      DeliveryAddress: OBPostalAddress7Schema,
    }),
  ),
  v.description(
    'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  ),
)

export type OBRisk1 = v.InferOutput<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = v.pipe(
  v.partial(
    v.object({
      RequestedSCAExemptionType: v.pipe(
        v.picklist([
          'BillPayment',
          'ContactlessTravel',
          'EcommerceGoods',
          'EcommerceServices',
          'Kiosk',
          'Parking',
          'PartyToParty',
        ]),
        v.description(
          'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
      AppliedAuthenticationApproach: v.pipe(
        v.picklist(['CA', 'SCA']),
        v.description(
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
      ReferencePaymentOrderId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
        ),
      ),
    }),
  ),
  v.description('Supporting Data provided by TPP, when requesting SCA Exemption.'),
)

export type OBSCASupportData1 = v.InferOutput<typeof OBSCASupportData1Schema>

export const OBStatusReasonSchema = v.partial(
  v.object({
    StatusReasonCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description(
        'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      v.metadata({ examples: ['ERIN'] }),
    ),
    StatusReasonDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('Description supporting the StatusReasonCode.'),
    ),
    Path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
      ),
    ),
  }),
)

export type OBStatusReason = v.InferOutput<typeof OBStatusReasonSchema>

export const OBSupplementaryData1Schema = v.pipe(
  v.partial(v.looseObject({})),
  v.description(
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
  ),
)

export type OBSupplementaryData1 = v.InferOutput<typeof OBSupplementaryData1Schema>

export const OBWriteDomestic2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomestic2 = v.InferOutput<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = v.strictObject({
  Data: v.strictObject({
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single', 'Multiple']),
            v.description(
              'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticConsent4 = v.InferOutput<typeof OBWriteDomesticConsent4Schema>

export const OBInternalConsentStatus2CodeSchema = v.pipe(
  v.picklist(['AWAU', 'RJCT', 'AUTH', 'COND']),
  v.description(
    'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalConsentStatus2Code = v.InferOutput<typeof OBInternalConsentStatus2CodeSchema>

export const OBWriteDomesticConsentResponse5Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single', 'Multiple']),
            v.description(
              'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticConsentResponse5 = v.InferOutput<
  typeof OBWriteDomesticConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus3CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  ),
)

export type ExternalPaymentTransactionStatus3Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus3CodeSchema
>

export const OBWriteDomesticResponse5Schema = v.strictObject({
  Data: v.strictObject({
    DomesticPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus3CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description(
              'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticResponse5 = v.InferOutput<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticScheduled2 = v.InferOutput<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = v.strictObject({
  Data: v.strictObject({
    Permission: v.pipe(
      v.literal('Create'),
      v.description(
        'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single', 'Multiple']),
            v.description(
              'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticScheduledConsent4 = v.InferOutput<
  typeof OBWriteDomesticScheduledConsent4Schema
>

export const OBWriteDomesticScheduledConsentResponse5Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    Permission: v.pipe(
      v.literal('Create'),
      v.description(
        'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single', 'Multiple']),
            v.description(
              'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticScheduledConsentResponse5 = v.InferOutput<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const ExternalPaymentTransactionStatus2CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  ),
)

export type ExternalPaymentTransactionStatus2Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus2CodeSchema
>

export const OBWriteDomesticScheduledResponse5Schema = v.strictObject({
  Data: v.strictObject({
    DomesticScheduledPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus2CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticScheduledResponse5 = v.InferOutput<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticStandingOrder3 = v.InferOutput<
  typeof OBWriteDomesticStandingOrder3Schema
>

export const OBWriteDomesticStandingOrderConsent5Schema = v.strictObject({
  Data: v.strictObject({
    Permission: v.pipe(
      v.literal('Create'),
      v.description(
        'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single', 'Multiple']),
            v.description(
              'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteDomesticStandingOrderConsent5 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    Permission: v.pipe(
      v.literal('Create'),
      v.description(
        'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description(
          'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticStandingOrderConsentResponse6 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const ExternalPaymentTransactionStatus1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  ),
)

export type ExternalPaymentTransactionStatus1Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBWriteDomesticStandingOrderResponse6Schema = v.strictObject({
  Data: v.strictObject({
    DomesticStandingOrderId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus1CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        FirstPaymentAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description('The amount of the first Standing Order'),
        ),
        RecurringPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the recurring Standing Order'),
          ),
        ),
        FinalPaymentAmount: v.optional(
          v.pipe(
            v.strictObject({
              Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
              Currency: ActiveOrHistoricCurrencyCodeSchema,
            }),
            v.description('The amount of the final Standing Order'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteDomesticStandingOrderResponse6 = v.InferOutput<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
  }),
})

export type OBWriteFile2 = v.InferOutput<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = v.strictObject({
  Data: v.strictObject({
    Initiation: v.pipe(
      v.strictObject({
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
})

export type OBWriteFileConsent3 = v.InferOutput<typeof OBWriteFileConsent3Schema>

export const OBInternalConsentStatus3CodeSchema = v.pipe(
  v.picklist(['AWAU', 'AWUP', 'RJCT', 'AUTH', 'COND']),
  v.description('Specifies the status of consent resource in code form.'),
)

export type OBInternalConsentStatus3Code = v.InferOutput<typeof OBInternalConsentStatus3CodeSchema>

export const OBWriteFileConsentResponse4Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus3CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFileConsentResponse4 = v.InferOutput<typeof OBWriteFileConsentResponse4Schema>

export const ExternalPaymentTransactionStatus4CodeSchema = v.pipe(
  v.picklist(['PDNG', 'INFA', 'INCO']),
  v.description(
    'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
  ),
)

export type ExternalPaymentTransactionStatus4Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus4CodeSchema
>

export const OBWriteFileResponse3Schema = v.strictObject({
  Data: v.strictObject({
    FilePaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus4CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        FileType: v.pipe(v.string(), v.description('Specifies the payment file type.')),
        FileHash: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(44)),
          v.description('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
        ),
        FileReference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('Reference for the file.'),
          ),
        ),
        NumberOfTransactions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{1,15}/)),
            v.description(
              'Number of individual transactions contained in the payment information group.',
            ),
          ),
        ),
        ControlSum: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total of all individual amounts included in the group, irrespective of currencies.',
            ),
          ),
        ),
        RequestedExecutionDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFileResponse3 = v.InferOutput<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = v.strictObject({
  Data: v.partial(
    v.strictObject({
      FundsAvailableResult: v.pipe(
        v.strictObject({
          FundsAvailableDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            ),
          ),
          FundsAvailable: v.pipe(
            v.boolean(),
            v.description(
              'Flag to indicate the availability of funds given the Amount in the consent request.',
            ),
          ),
        }),
        v.description('Result of a funds availability check.'),
      ),
      SupplementaryData: OBSupplementaryData1Schema,
    }),
  ),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteFundsConfirmationResponse1 = v.InferOutput<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternational3 = v.InferOutput<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = v.strictObject({
  Data: v.strictObject({
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalConsent5 = v.InferOutput<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalConsentResponse6 = v.InferOutput<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = v.strictObject({
  Data: v.strictObject({
    InternationalPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus3CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalResponse5 = v.InferOutput<
  typeof OBWriteInternationalResponse5Schema
>

export const OBWriteInternationalScheduled3Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                LEI: LEISchema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalScheduled3 = v.InferOutput<
  typeof OBWriteInternationalScheduled3Schema
>

export const OBWriteInternationalScheduledConsent5Schema = v.strictObject({
  Data: v.strictObject({
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                LEI: LEISchema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalScheduledConsent5 = v.InferOutput<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                LEI: LEISchema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalScheduledConsentResponse6 = v.InferOutput<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = v.strictObject({
  Data: v.strictObject({
    InternationalScheduledPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus2CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    ExpectedExecutionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    ExpectedSettlementDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    ExchangeRateInformation: v.optional(
      v.pipe(
        v.strictObject({
          UnitCurrency: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
            v.description(
              'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
            ),
          ),
          ExchangeRate: v.pipe(
            v.number(),
            v.description(
              'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
            ),
          ),
          RateType: v.pipe(
            v.picklist(['Actual', 'Agreed', 'Indicative']),
            v.description('Specifies the type used to complete the currency exchange.'),
          ),
          ContractIdentification: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.description(
                'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Specified date and time the exchange rate agreement will expire. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description(
          'Further detailed information on the exchange rate that has been used in the payment transaction.',
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        InstructionIdentification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
          ),
        ),
        EndToEndIdentification: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
            v.description(
              'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            ),
          ),
        ),
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        InstructionPriority: v.optional(
          v.pipe(
            v.picklist(['Normal', 'Urgent']),
            v.description(
              'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
            ),
          ),
        ),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        RequestedExecutionDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
          ),
        ),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        ExchangeRateInformation: v.optional(
          v.pipe(
            v.strictObject({
              UnitCurrency: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
                v.description(
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                ),
              ),
              ExchangeRate: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                  ),
                ),
              ),
              RateType: v.pipe(
                v.picklist(['Actual', 'Agreed', 'Indicative']),
                v.description('Specifies the type used to complete the currency exchange.'),
              ),
              ContractIdentification: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description(
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                  ),
                ),
              ),
            }),
            v.description('Provides details on the currency exchange rate and contract.'),
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description(
              'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
            ),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: Identification1Schema,
                LEI: LEISchema,
                Name: NameSchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Financial institution servicing an account for the creditor.'),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description(
            'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
          ),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalScheduledResponse6 = v.InferOutput<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalStandingOrder4 = v.InferOutput<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = v.strictObject({
  Data: v.strictObject({
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
  }),
  Risk: OBRisk1Schema,
})

export type OBWriteInternationalStandingOrderConsent6 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = v.strictObject({
  Data: v.strictObject({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: OBInternalConsentStatus2CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Permission: v.pipe(
      v.literal('Create'),
      v.description('Specifies the Open Banking service request types.'),
    ),
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['No', 'Yes']),
        v.description('Specifies to share the refund account details with PISP'),
      ),
    ),
    CutOffDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    Authorisation: v.optional(
      v.pipe(
        v.strictObject({
          AuthorisationType: v.pipe(
            v.picklist(['Any', 'Single']),
            v.description('Type of authorisation flow requested.'),
          ),
          CompletionDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The authorisation type request from the TPP.'),
      ),
    ),
    SCASupportData: v.optional(OBSCASupportData1Schema),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalStandingOrderConsentResponse7 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = v.strictObject({
  Data: v.strictObject({
    InternationalStandingOrderId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    Status: ExternalPaymentTransactionStatus1CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    Refund: v.optional(OBDomesticRefundAccount1Schema),
    Charges: v.optional(
      v.array(
        v.pipe(
          v.strictObject({
            ChargeBearer: OBInternalChargeBearerType1CodeSchema,
            Type: OBInternalPaymentChargeType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
          v.description(
            'Set of elements used to provide details of a charge for the payment initiation.',
          ),
        ),
      ),
    ),
    Initiation: v.pipe(
      v.strictObject({
        RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
        NumberOfPayments: v.optional(NumberOfPaymentsSchema),
        ExtendedPurpose: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
            v.description(
              'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
            ),
          ),
        ),
        ChargeBearer: v.optional(OBInternalChargeBearerType1CodeSchema),
        CurrencyOfTransfer: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
          ),
        ),
        DestinationCountryCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
            v.description(
              'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
            ),
          ),
        ),
        InstructedAmount: v.pipe(
          v.strictObject({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
          ),
        ),
        DebtorAccount: v.optional(
          v.pipe(
            v.strictObject({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                  ),
                ),
              ),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
              Proxy: v.optional(OBProxy1Schema),
            }),
            v.description('Provides the details to identify the debtor account.'),
          ),
        ),
        Creditor: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                Name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description(
                    'Name by which a party is known and which is usually used to identify that party.',
                  ),
                ),
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description('Party to which an amount of money is due.'),
          ),
        ),
        CreditorAgent: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
                Identification: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                  v.description(
                    'Unique and unambiguous identification of the servicing institution.',
                  ),
                ),
                Name: NameSchema,
                LEI: LEISchema,
                PostalAddress: OBPostalAddress7Schema,
              }),
            ),
            v.description(
              'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
            ),
          ),
        ),
        CreditorAccount: v.pipe(
          v.strictObject({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
              v.description(
                'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
              ),
            ),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            Proxy: v.optional(OBProxy1Schema),
          }),
          v.description('Provides the details to identify the beneficiary account.'),
        ),
        UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
        UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
        RegulatoryReporting: v.optional(
          v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
        ),
        MandateRelatedInformation: OBMandateRelatedInformation1Schema,
        SupplementaryData: v.optional(OBSupplementaryData1Schema),
      }),
      v.description(
        'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
      ),
    ),
    MultiAuthorisation: v.optional(
      v.pipe(
        v.strictObject({
          Status: v.pipe(
            v.picklist(['AUTH', 'AWAF', 'RJCT']),
            v.description('Specifies the status of the authorisation flow in code form.'),
          ),
          NumberRequired: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
              ),
            ),
          ),
          NumberReceived: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of authorisations received.'),
            ),
          ),
          LastUpdateDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
          ExpirationDateTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date and time at which the requested authorisation flow must be completed. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              ),
            ),
          ),
        }),
        v.description('The multiple authorisation flow response from the ASPSP.'),
      ),
    ),
    Debtor: v.optional(OBCashAccountDebtor4Schema),
  }),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWriteInternationalStandingOrderResponse7 = v.InferOutput<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetails1Schema = v.object({
  PaymentTransactionId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
    v.description(
      'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
    ),
  ),
  Status: ExternalPaymentTransactionStatus1CodeSchema,
  StatusUpdateDateTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date and time at which the status was assigned to the transfer.\n'),
  ),
  StatusDetail: v.optional(
    v.pipe(
      v.object({
        LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusReason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
            v.description(
              'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            ),
          ),
        ),
        StatusReasonDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Reason provided for the status of a transfer. For a full list of values see the code name entries for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
            ),
          ),
        ),
      }),
      v.description('Payment status details as per underlying Payment Rail.'),
    ),
  ),
})

export type OBWritePaymentDetails1 = v.InferOutput<typeof OBWritePaymentDetails1Schema>

export const OBWritePaymentDetailsResponse1Schema = v.object({
  Data: v.partial(v.strictObject({ PaymentStatus: v.array(OBWritePaymentDetails1Schema) })),
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBWritePaymentDetailsResponse1 = v.InferOutput<
  typeof OBWritePaymentDetailsResponse1Schema
>

export const TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ),
  v.description(
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const ConsentIdParamsSchema = v.string()
export const DomesticPaymentIdParamsSchema = v.string()
export const DomesticScheduledPaymentIdParamsSchema = v.string()
export const DomesticStandingOrderIdParamsSchema = v.string()
export const FilePaymentIdParamsSchema = v.string()
export const InternationalPaymentIdParamsSchema = v.string()
export const InternationalScheduledPaymentIdParamsSchema = v.string()
export const InternationalStandingOrderPaymentIdParamsSchema = v.string()
export const AuthorizationParamsSchema = v.string()
export const XCustomerUserAgentParamsSchema = v.string()
export const XFapiCustomerIpAddressParamsSchema = v.string()
export const XFapiAuthDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiInteractionIdParamsSchema = v.string()
export const XIdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s)(.*)(\S)$/),
  v.maxCodePoints(40),
)
export const XJwsSignatureParamsSchema = v.string()
export const XClientIdParamsSchema = v.string()

export const RateLimitPolicyHeaderSchema = v.string()
export const RateLimitHeaderSchema = v.string()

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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
        schema: v.string(),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
        schema: v.string(),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        required: true,
        schema: v.string(),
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
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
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
      schema: v.pipe(v.number(), v.integer()),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}

export const postDomesticPaymentConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomesticConsent4Schema,
  response: OBWriteDomesticConsentResponse5Schema,
})

export const getDomesticPaymentConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticConsentResponse5Schema,
})

export const getDomesticPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteFundsConfirmationResponse1Schema,
})

export const postDomesticPaymentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomestic2Schema,
  response: OBWriteDomesticResponse5Schema,
})

export const getDomesticPaymentsDomesticPaymentIdHandler = defineHandler({
  param: v.object({ DomesticPaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticResponse5Schema,
})

export const getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ DomesticPaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postDomesticScheduledPaymentConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomesticScheduledConsent4Schema,
  response: OBWriteDomesticScheduledConsentResponse5Schema,
})

export const getDomesticScheduledPaymentConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticScheduledConsentResponse5Schema,
})

export const postDomesticScheduledPaymentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomesticScheduled2Schema,
  response: OBWriteDomesticScheduledResponse5Schema,
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler = defineHandler({
  param: v.object({ DomesticScheduledPaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticScheduledResponse5Schema,
})

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ DomesticScheduledPaymentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })

export const postDomesticStandingOrderConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomesticStandingOrderConsent5Schema,
  response: OBWriteDomesticStandingOrderConsentResponse6Schema,
})

export const getDomesticStandingOrderConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticStandingOrderConsentResponse6Schema,
})

export const postDomesticStandingOrdersHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteDomesticStandingOrder3Schema,
  response: OBWriteDomesticStandingOrderResponse6Schema,
})

export const getDomesticStandingOrdersDomesticStandingOrderIdHandler = defineHandler({
  param: v.object({ DomesticStandingOrderId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteDomesticStandingOrderResponse6Schema,
})

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler = defineHandler({
  param: v.object({ DomesticStandingOrderId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postFilePaymentConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteFileConsent3Schema,
  response: OBWriteFileConsentResponse4Schema,
})

export const getFilePaymentConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteFileConsentResponse4Schema,
})

export const getFilePaymentConsentsConsentIdFileHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: FileSchema,
})

export const postFilePaymentConsentsConsentIdFileHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: FileSchema,
})

export const postFilePaymentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteFile2Schema,
  response: OBWriteFileResponse3Schema,
})

export const getFilePaymentsFilePaymentIdHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteFileResponse3Schema,
})

export const getFilePaymentsFilePaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const getFilePaymentsFilePaymentIdReportFileHandler = defineHandler({
  param: v.object({ FilePaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: FileSchema,
})

export const postInternationalPaymentConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternationalConsent5Schema,
  response: OBWriteInternationalConsentResponse6Schema,
})

export const getInternationalPaymentConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteInternationalConsentResponse6Schema,
})

export const getInternationalPaymentConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteFundsConfirmationResponse1Schema,
})

export const postInternationalPaymentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternational3Schema,
  response: OBWriteInternationalResponse5Schema,
})

export const getInternationalPaymentsInternationalPaymentIdHandler = defineHandler({
  param: v.object({ InternationalPaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteInternationalResponse5Schema,
})

export const getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler = defineHandler({
  param: v.object({ InternationalPaymentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWritePaymentDetailsResponse1Schema,
})

export const postInternationalScheduledPaymentConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternationalScheduledConsent5Schema,
  response: OBWriteInternationalScheduledConsentResponse6Schema,
})

export const getInternationalScheduledPaymentConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteInternationalScheduledConsentResponse6Schema,
})

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler =
  defineHandler({
    param: v.object({ ConsentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWriteFundsConfirmationResponse1Schema,
  })

export const postInternationalScheduledPaymentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternationalScheduled3Schema,
  response: OBWriteInternationalScheduledResponse6Schema,
})

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler =
  defineHandler({
    param: v.object({ InternationalScheduledPaymentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWriteInternationalScheduledResponse6Schema,
  })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ InternationalScheduledPaymentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })

export const postInternationalStandingOrderConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternationalStandingOrderConsent6Schema,
  response: OBWriteInternationalStandingOrderConsentResponse7Schema,
})

export const getInternationalStandingOrderConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBWriteInternationalStandingOrderConsentResponse7Schema,
})

export const postInternationalStandingOrdersHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBWriteInternationalStandingOrder4Schema,
  response: OBWriteInternationalStandingOrderResponse7Schema,
})

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler =
  defineHandler({
    param: v.object({ InternationalStandingOrderPaymentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWriteInternationalStandingOrderResponse7Schema,
  })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler =
  defineHandler({
    param: v.object({ InternationalStandingOrderPaymentId: v.string() }),
    header: v.object({
      'x-fapi-auth-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      authorization: v.string(),
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
    response: OBWritePaymentDetailsResponse1Schema,
  })
